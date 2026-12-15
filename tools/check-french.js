// Checks the French version by walking through every screen in the browser.
// Not loaded by the site. To run it: serve the project, open it, and in the browser
// console paste   (await import('/tools/check-french.js')).default()
// It returns every phrase that has no French yet (an empty list is the goal), and
// whether the page goes back to exactly the same English afterwards ("restored"), and
// sentences that came out partly in English ("mixed").
// It clicks through the tool, so run it in a tab with nothing you want to keep.

export default async function checkFrench() {
    const tick = () => new Promise(r => setTimeout(r, 0));
    const run = async f => { f(); await tick(); };
    const errors = [];
    const realAlert = window.alert, realConfirm = window.confirm;
    const dialogs = [];
    window.confirm = m => { dialogs.push(String(m)); return true; };
    window.alert = m => { dialogs.push(String(m)); };
    document.getElementById('disclaimerOverlay')?.remove();

    I18N.setLang('en');
    await tick();
    const before = document.body.innerHTML;
    I18N.clearMissing();
    I18N.setLang('fr');
    await tick();
    I18N.setLang('en');
    await tick();
    const plain = html => html.replace(/ ?aria-pressed="\w+"| ?class=""/g, '');
    const restored = plain(document.body.innerHTML) === plain(before);
    I18N.setLang('fr');
    await tick();

    try {
        // Eligibility
        sInput.focus(); await tick();
        for (const dx of Object.keys(dxMapping)) {
            for (const a of [['no'], ['yes', 'aj'], ['no', 'aj'], ['yes']]) await run(() => { selectDx(dx); setEligAnswer('no'); setEligAnswer(...a); });
        }
        await run(showPolyposisTable); await run(closePolyposisTable);

        // Solid tumour variants, in both views: every gene and every answer path
        const base = { clinvarDone: true, clinvarId: '1', clinvarTotal: 2, clinvarSummary: '1× Pathogenic, 1× Likely pathogenic' };
        const cards = async (v, states) => {
            germlineViews[v].states = states;
            renderVariantCards(v); updateResultsPanel(v);
            await tick();
        };
        const genes = [...allGenes, 'XYZ1'];
        for (const v of ['std', 'local']) {
            for (const gene of genes) {
                const walk = async answers => {
                    const s = { ...createVariantState(gene, 'c.999A>G'), ...base, clinvarClass: 'Pathogenic', clinvarSignificance: 'plp', plpConfirmed: true, answers };
                    await cards(v, [s]);
                    const r = germlineViews[v].evaluate(s);
                    if (r.result.pending) for (const a of ['yes', 'no']) await walk({ ...answers, [r.questions.at(-1).key]: a });
                };
                await walk({});
            }
            for (const f of founderVariants) for (const c of [f.name, f.aka].filter(Boolean)) for (const plp of [true, false]) {
                await cards(v, [{ ...createVariantState(f.gene, c), ...base, clinvarClass: 'Conflicting classifications of pathogenicity; association; risk factor', clinvarSignificance: 'conflicting', plpConfirmed: plp }]);
            }
            for (const [cls, sig, plp] of [['Pathogenic/Likely pathogenic', 'plp', true], ['Likely pathogenic', 'plp', true], ['Uncertain significance', 'vus', false],
                ['Benign', 'benign', false], ['Likely benign', 'benign', false], ['Benign/Likely benign', 'benign', false], ['Conflicting classifications of pathogenicity', 'conflicting', null],
                ['Pathogenic/Likely pathogenic/Pathogenic, low penetrance', 'plp', true], ['Pathogenic/Likely pathogenic; association', 'plp', true], ['Uncertain significance/Uncertain risk allele', 'vus', false],
                ['drug response', 'unknown', null], ['not provided', 'unknown', null], [null, 'none', null], [null, 'error', null]]) {
                const s = (gene, extra = {}) => ({ ...createVariantState(gene, 'c.999A>G'), ...base, clinvarSummary: cls ? `3× ${cls.split(/[;/]/)[0]}, 1× not provided` : '', clinvarClass: cls, clinvarSignificance: sig, plpConfirmed: plp, clinvarId: cls ? '1' : null, ...extra });
                await cards(v, [s('ATM')]);
                await cards(v, [s('ATM'), s('BRCA1', { clinvarSignificance: 'plp', clinvarClass: 'Pathogenic', plpConfirmed: true })]);
            }
            // Mixed results in the overall box
            const nf1 = { ...createVariantState('NF1', ''), plpConfirmed: true };
            nf1.answers = { [germlineViews[v].evaluate(nf1).questions[0].key]: 'no' };
            const mk = (g, plp) => ({ ...createVariantState(g, ''), plpConfirmed: plp });
            await cards(v, [nf1]); await cards(v, [nf1, mk('ATM', false)]); await cards(v, [nf1, mk('BRCA1', true), mk('ATM', false)]);
            await cards(v, [mk('ATM', false), mk('ATM', false)]);
            await cards(v, []);
            // Input messages
            const row = document.querySelector(`#${germlineViews[v].ids.rows} [data-vrow]`);
            const set = (g, c) => { row.querySelector('[data-gene]').value = g; row.querySelector('[data-coding]').value = c; };
            set('', ''); await lookupAllVariants(v); bypassAllVariants(v);
            set('ATM', 'p.Gly1'); await lookupAllVariants(v);
            set('ATM', ''); await lookupAllVariants(v);
            addVariantRow(v); await tick();
            set('', '');
        }

        // Hematologic, in both views
        for (const v of ['std', 'local']) {
            for (const d of hhmViews[v].diagnoses()) {
                const walk = async answers => {
                    const st = hhmViews[v].state; st.dx = d.key; st.answers = answers; renderHHM(v); await tick();
                    if (d.key === 'unaffected') return;
                    const r = hhmViews[v].evaluate(d.key, answers);
                    if (!r.outcome) for (const a of ['yes', 'no']) await walk({ ...answers, [r.questions.at(-1).key]: a });
                };
                await walk({});
            }
            hhmViews[v].features().forEach(f => { hhmViews[v].state.dx = 'myeloid'; hhmViews[v].state.features[f.key] = true; });
            for (const sc of hhmSpecimenScenarios) { hhmViews[v].state.specimen = { [sc.key]: true }; renderHHM(v); await tick(); }
            hhmSpecimenScenarios.forEach(sc => { hhmViews[v].state.specimen[sc.key] = true; });
            renderHHM(v); await tick();
            await run(() => resetHHM(v));
        }

        // Local workflows: editors, changes, messages
        const bar = k => run(() => renderWorkflowBar(k));
        for (const k of ['solid', 'heme']) {
            await run(() => startWorkflowEdit(k));
            await run(() => cancelWorkflowEdit(k));
            await run(() => resetToOriginal(k));
        }
        await run(() => startWorkflowEdit('solid'));
        for (const kind of ['main', 'age']) for (const e of [...draftList(kind)]) { await run(() => openGeneEditor(kind, e.gene)); await run(closeGeneEditor); }
        await run(() => openGeneEditor('main', 'ATM'));
        for (const t of Object.keys(CONDITION_TYPES)) { await run(geneEdAddCondition); const i = geneEd.entry.conditions.length - 1; await run(() => geneEdSetType(i, t)); }
        await run(geneEdDone);
        await run(closeGeneEditor);
        for (const g of ['', '!!', 'BRCA1', 'APC', 'ZZZ9']) await run(() => { document.getElementById('wfAdd-main').value = g; addWorkflowGene('main'); });
        await run(() => addWorkflowGene('main', true));
        await run(() => { document.getElementById('wfAdd-age').value = 'KIT'; addWorkflowGene('age'); });
        await run(() => setDraftMaxAge('500')); await run(() => setDraftMaxAge('40'));
        const D = g => draftList('main').find(e => e.gene === g);
        D('ATM').conditions = [{ type: 'tumourOnly', tumour: 'XX' }, { type: 'tumourExclude', tumour: 'XX' }, { type: 'ageMax', age: 50 }, { type: 'custom', title: 'XX', prompt: 'XX', criteria: ['XX'] }];
        D('ATM').onFail = 'judgement'; D('BRCA1').conditions = [{ type: 'ageMax', age: 50 }]; D('BRCA2').note = 'XX'; D('CDH1').conditions = [];
        draftList('age').find(e => e.gene === 'APC').boxA = ['XX']; draftList('age').find(e => e.gene === 'APC').excludeTumour = 'XX';
        draftList('age').find(e => e.gene === 'RB1').note = 'XX';
        draftList('age').find(e => e.gene === 'TP53').excludeTumour = ''; draftList('age').find(e => e.gene === 'KIT').boxA = ['XX']; draftList('age').find(e => e.gene === 'KIT').excludeTumour = 'XX';
        await run(() => renderWorkflowTree());
        for (const g of ['ATM', 'ZZZ9']) { await run(() => openGeneEditor('main', g)); await run(closeGeneEditor); }
        await run(() => removeWorkflowGene('main', 'PALB2')); await run(() => removeWorkflowGene('main', 'MSH2')); await run(() => removeWorkflowGene('age', 'PTEN'));
        await run(() => { document.getElementById('wfAdd-age').value = 'MSH2'; addWorkflowGene('age'); }); await run(() => restoreWorkflowGene('main', 'MSH2'));
        workflowDifferences(wfState.draft).forEach(d => I18N.frText(d));
        await run(() => applyWorkflowEdit('solid'));                  // no name yet
        await run(() => { wfState.draft.name = 'XX'; applyWorkflowEdit('solid'); });
        for (const g of ['ATM', 'BRCA1', 'CDH1', 'PALB2', 'PTEN', 'APC', 'TP53', 'KIT', 'RB1', 'ZZZ9', 'BRCA2', 'CDKN2A']) {
            const walk = async answers => {
                const s = { ...createVariantState(g, ''), plpConfirmed: true, answers };
                await cards('local', [s]);
                const r = germlineViews.local.evaluate(s);
                if (r.result.pending) for (const a of ['yes', 'no']) await walk({ ...answers, [r.questions.at(-1).key]: a });
            };
            await walk({});
        }
        await cards('local', []);

        await run(() => startWorkflowEdit('heme'));
        for (const [i, d] of hemeDraft().diagnoses.entries()) {
            const visit = async (n, p) => { await run(() => openHemeStep(i, p)); await run(closeHemeStep); if (n.type === 'question') { await visit(n.yes, p + 'y'); await visit(n.no, p + 'n'); } };
            await visit(d.tree, '');
        }
        await run(() => openHemeStep(0, 'y'));
        for (const t of ['judgement', 'none', 'question']) await run(() => setHemeStepType(t));
        await run(hemeStepDone); await run(() => setHemeStepType('panel')); await run(hemeStepDone); await run(closeHemeStep);
        await run(() => { hemeDraft().diagnoses[0].tree.yes = { type: 'judgement', text: 'XX' }; hemeDraft().diagnoses[0].tree.no.q.prompt = 'XX'; hemeDraft().diagnoses[1].label = 'XX'; hemeDraft().diagnoses[1].tree.yes = { type: 'none' }; renderHemeTree(); });
        await run(() => removeHemeDiagnosis(2));
        await run(addHemeDiagnosis);
        await run(() => { document.getElementById('hwfAddDx').value = 'XX'; addHemeDiagnosis(); });
        await run(() => { document.getElementById('hwfAddDx').value = 'XX2'; addHemeDiagnosis(); });
        await run(() => { hemeDraft().features[0].genes = ['XX']; removeHemeFeature(1); });
        await run(() => { addHemeFeature(); hemeDraft().features.at(-1).label = 'XX'; hemeDraft().unaffected = ['XX']; renderHemeTree(); });
        hemeWorkflowDifferences(hemeDraft()).forEach(d => I18N.frText(d));
        await run(() => applyWorkflowEdit('heme'));
        await run(() => { hemeDraft().name = 'XX'; applyWorkflowEdit('heme'); });
        await run(() => { hhmViews.local.state.dx = 'myeloid'; const q = hhmViews.local.evaluate('myeloid', {}).questions[0]; hhmViews.local.state.answers = { [q.key]: 'yes' }; renderHHM('local'); });

        // Saving, defaults and messages, on a temporary copy of the saved workflows
        for (const k of ['solid', 'heme']) {
            const key = WF[k].storeKey, keep = localStorage.getItem(key);
            try {
                await run(() => saveActiveWorkflow(k)); await run(() => setDefaultWorkflow(k)); await run(() => clearDefaultWorkflow(k)); await run(() => setDefaultWorkflow(k));
                const id = WF[k].state.savedId;
                await run(() => resetToOriginal(k)); await run(() => openSavedWorkflow(id, k)); await run(() => startWorkflowEdit(k)); await run(() => cancelWorkflowEdit(k));
                await run(() => resetToOriginal(k)); await run(() => deleteSavedWorkflow(id, k));
                WF[k].state.active = { ...WF[k].original(), name: 'XX', edited: new Date().toISOString() };
                await bar(k); await run(() => wfNotice('info', `Opened your default workflow “XX”.`, k)); await bar(k);
                const load = async (text, size) => { await loadWorkflowFile({ files: [{ size: size || text.length, text: async () => text }], value: '' }, k); await tick(); };
                await load('x', 600000); await load('x'); await load('[]'); await load('{}');
                await load(JSON.stringify({ ...WF[k].original(), schema: 9 }));
                await load(JSON.stringify({ ...WF[k].original(), name: 'XX' }));
                await run(() => { wfNotice('error', STORAGE_BLOCKED, k); renderWorkflowBar(k); });
            } finally {
                if (keep === null) localStorage.removeItem(key); else localStorage.setItem(key, keep);
                WF[k].state.notice = null;
                await run(() => setActiveWorkflow(WF[k].original(), null, k));
            }
        }

        // Validation messages
        const bad = (f, o) => f(o).errors.forEach(e => I18N.frText(e));
        const S = originalWorkflow(), H = originalHemeWorkflow();
        const long = 'x'.repeat(2000), g = (gene, extra) => ({ gene, conditions: [], ...extra });
        [{ name: '' }, { name: 5 }, { name: long }, { maxAge: 0 }, { mainList: 1 }, { ageList: 1 }, { mainList: Array(301).fill(g('ATM')) }, { ageList: Array(301).fill(g('ATM')) },
            { mainList: [1, g('!!'), g('ATM'), g('ATM'), g('BRCA1', { conditions: 1 }), g('BRCA2', { onFail: 'x' })], ageList: [1, g('??')] },
            { mainList: [g('ATM', { conditions: [{ type: 'x' }, { type: 'tumourOnly' }, { type: 'ageMax', age: 0 }, { type: 'custom', title: long, criteria: 1 }, { type: 'custom', prompt: 'x', criteria: ['', 5] }], note: long })], ageList: [] },
            { mainList: [g('ATM', { conditions: [{ type: 'custom', prompt: 'x', criteria: Array(21).fill('x') }] })], ageList: [{ gene: 'APC', excludeTumour: long, boxA: 1, note: 5 }, { gene: 'RB1', boxA: [''] }] }
        ].forEach(x => bad(validateWorkflow, { ...S, ...x }));
        const dx = (tree, extra) => ({ diagnoses: [{ key: 'a', label: 'XX', tree, ...extra }] });
        let deep = { type: 'none' }; for (let i = 0; i < 14; i++) deep = { type: 'question', q: { prompt: 'x' }, yes: deep, no: { type: 'none' } };
        [{ name: '' }, { unaffected: 1 }, { unaffected: Array(31).fill('x') }, { unaffected: ['', 5] }, { diagnoses: [] }, { diagnoses: Array(21).fill({ key: 'a', label: 'XX', tree: { type: 'none' } }) },
            dx(undefined), dx({ type: 'x' }), dx({ type: 'judgement', text: long }), dx({ type: 'panel', detail: long }), dx({ type: 'question', q: { title: long, criteria: [''], note: long }, yes: { type: 'none' }, no: { type: 'none' } }),
            dx({ type: 'question', q: { prompt: 'x', criteria: Array(21).fill('x') }, yes: { type: 'none' }, no: { type: 'none' } }), dx({ type: 'question', q: { prompt: 'x', criteria: 1 }, yes: { type: 'none' }, no: { type: 'none' } }),
            dx(deep), dx({ type: 'none' }, { label: '' }), dx({ type: 'none' }, { key: '!' }), { features: 1 }, { features: [{ key: '!', label: 'XX' }, { key: 'a', label: '' }, { key: 'b', label: 'XX', genes: 1 }, { key: 'c', label: '', genes: [''] }] }
        ].forEach(x => bad(validateHemeWorkflow, { ...H, ...x }));
    } catch (e) {
        errors.push(String(e.stack || e));
    } finally {
        window.alert = realAlert; window.confirm = realConfirm;
    }
    dialogs.forEach(d => I18N.frLines(d));
    const missing = I18N.missing();
    const dash = document.body.textContent.includes('—') || JSON.stringify(FR.text).includes('—');
    // English words left inside an otherwise French sentence
    const mixed = I18N.shown().filter(([en, fr]) => FR.text[en] === undefined && !missing.includes(en)
        && /(?<!\p{L})(the|and|of|is|are|with|not|for|any|changed|added|removed|workflow|testing|tumour|years)(?!\p{L})/iu.test(fr));
    I18N.setLang('en');
    return { restored, errors, dash, missingCount: missing.length, missing, mixed };
}
