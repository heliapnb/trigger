// ─── FRENCH VERSION: TRANSLATION LAYER ───────────────────────────────────────
// The tool is written in English. This file turns what is on screen into French and
// back; the French text itself is in fr.js. No clinical rule, question or result is
// decided here: the rules run in English exactly as before, and only the finished text
// is swapped, so both languages always give the same recommendation.
//
// How it works
//  - A "unit" is an element that holds text directly (a paragraph, button, label…). Its
//    text becomes a key in which child tags are numbered: "Click <1>Save as PDF</1>…".
//    Genes, variants and other children that are not plain text become "<1/>".
//  - frText(key) finds the French: an exact entry in FR.text, then an entry with a
//    placeholder such as § for a gene (explained in fr.js), then sentence by sentence.
//  - Anything without a translation stays in English and is listed by I18N.missing().
//  - A MutationObserver translates whatever the tool draws later.
// The language is kept in the address (?lang=fr), never in browser storage.

const I18N = (() => {
    let lang = 'en';
    const missing = new Set();
    const cache = new Map();

    // ── Finding the French for a piece of text ──

    const clean = s => s.replace(/[\s ]+/g, ' ').trim();

    // Canadian French spacing: a no-break space before ":" and inside « »
    const typography = s => s.replace(/ :/g, ' :').replace(/« /g, '« ').replace(/ »/g, ' »').replace(/ ([%↗])/g, ' $1');

    // Text with nothing to translate: gene names, cDNA changes, numbers, symbols (but not
    // abbreviations that differ in French, such as VUS)
    const isNeutral = s => !s.split(/[^A-Za-z-]+/).some(w => w && Object.hasOwn(FR.text, w) && FR.text[w] !== w) && !/[a-zà-ÿ]{2,}/i.test(s.replace(/<\/?\d+\/?>/g, ' ').replace(/\b(?:c|p|g)\.\S+/g, ' ').replace(/\b[A-Z][A-Z0-9-]*[0-9][A-Z0-9-]*\b/g, ' ').replace(/\b[A-Z]{2,}\b/g, ' '));

    // Entries of FR.text with placeholders, as patterns. The most specific (longest
    // fixed text) is tried first.
    const PLACEHOLDER = /§\*|§|\{[a-z]\}/g;
    const GENE = '[A-Z][A-Z0-9-]*';
    const SHAPES = {
        '§*': `(${GENE}(?:, ${GENE})*)`, '{n}': '(\\d+)', '{x}': '((?:(?!</?\\d|\\. [A-Z“])[^;×])+?)', '{t}': '((?:(?!\\. [A-Z“]).)+?)', '{d}': '([\\p{L}\\d., /-]+?)',
        '{v}': '(is required\\.|must be [a-z ]+\\.|(?:is too long|(?:has )?too many entries) \\(maximum .+)', '{h}': '(first step|after “.+” (?:Yes|No))'
    };
    const patterns = Object.keys(FR.text).filter(k => k.search(PLACEHOLDER) >= 0).map(k => {
        const kinds = [];
        let gene = 0, groups = 0, re = '', at = 0;
        for (const m of k.matchAll(PLACEHOLDER)) {
            re += k.slice(at, m.index).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            at = m.index + m[0].length;
            if (m[0] === '§' && gene) { re += `\\${gene}`; continue; }  // the same gene again
            groups++;
            if (m[0] === '§') gene = groups;
            kinds.push(m[0]);
            const before = k[m.index - 1];
            re += m[0] === '§' ? `(${GENE})`
                : m[0] === '{x}' && before === '“' ? '([^”]+?)'      // a name in quotation marks or bold
                : m[0] === '{x}' && before === '>' ? '([^<]+?)' : SHAPES[m[0]];
        }
        re += k.slice(at).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return { re: new RegExp(`^${re}$`, 'u'), kinds, fr: FR.text[k], fixed: k.replace(PLACEHOLDER, '').length };
    }).sort((a, b) => b.fixed - a.fixed);

    function frDate(s) {
        const d = new Date(s);
        return isNaN(d) ? s : d.toLocaleDateString('fr-CA', { year: 'numeric', month: /^[A-Z][a-z]{2} /.test(s) ? 'short' : 'long', day: 'numeric' });
    }
    const frPlace = s => s === 'first step' ? 'première étape'
        : s.replace(/^after /, 'après ').replace(/“(.+?)” (Yes|No)/g, (_, q, a) => `« ${frText(q).text} » ${a === 'Yes' ? 'Oui' : 'Non'}`);

    function fill({ kinds, fr }, m) {
        let gene = '', genes = '';
        const parts = [];
        kinds.forEach((kind, i) => {
            const v = m[i + 1];
            if (kind === '§') gene = v;
            else if (kind === '§*') genes = v;
            else parts.push(kind === '{t}' || kind === '{v}' ? frText(v).text : kind === '{d}' ? frDate(v) : kind === '{h}' ? frPlace(v) : v);
        });
        if (/^[AEIO]/.test(gene)) fr = fr.replace(/\bde §(?!\*)/g, 'd’§');  // d’ATM, d’APC
        return fr.replace(/§\*|§|\{(\d)\}/g, (p, n) => p === '§*' ? genes : p === '§' ? gene : parts[n - 1]);
    }

    function lookup(key) {
        if (Object.hasOwn(FR.text, key)) return FR.text[key];
        // The same phrase with punctuation added
        const end = key.match(/^(.+?)([.:;,])$/);
        const endFr = fr => fr + (end[2] === ':' ? ' :' : end[2]);
        if (end && Object.hasOwn(FR.text, end[1])) return endFr(FR.text[end[1]]);
        for (const p of patterns) {
            const m = key.match(p.re);
            if (m && m.slice(1).every(v => (v.match(/<\d+>/g) || []).length === (v.match(/<\/\d+>/g) || []).length)) return fill(p, m);
        }
        // A box or icon before the text
        const lead = key.match(/^(<\d+\/>\s*)(?=[^<\s])(.+)$/);
        if (lead) { const r = frText(lead[2]); return r.ok ? lead[1] + r.text : null; }
        const wrapped = key.match(/^<(\d+)>(.*)<\/\1>$/);
        if (wrapped) { const r = frText(wrapped[2]); return r.ok ? `<${wrapped[1]}>${r.text}</${wrapped[1]}>` : null; }
        if (end) {
            const fr = lookup(end[1]);
            if (fr !== null && fr !== end[1]) return endFr(fr);
        }
        return isNeutral(key) ? key : null;
    }

    // Longest match first, over sentence and list boundaries
    function bySentence(key) {
        const parts = key.split(/((?<=[.?!:;,>”)])\s+|\s·\s)/);
        if (parts.length < 3) return null;
        let out = '', ok = true;
        for (let i = 0; i < parts.length;) {
            let hit = null, j = parts.length;
            for (; j > i; j -= 2) {
                if (i === 0 && j === parts.length) continue;
                hit = lookup(parts.slice(i, j).join(''));
                if (hit !== null) break;
            }
            if (hit === null) { ok = false; hit = parts[i]; j = i + 1; }
            if (hit === parts[i]) hit = hit.replace(/(\S):$/, '$1 :');
            out += hit + (parts[j] ?? '');
            i = j + 1;
        }
        return { text: out, ok };
    }

    // → { text, ok }; text is the English itself when there is no French for it
    function frText(raw) {
        const key = clean(raw);
        if (!key) return { text: raw, ok: true };
        if (cache.has(key)) return cache.get(key);
        const hit = lookup(key);
        const res = hit !== null ? { text: hit, ok: true } : bySentence(key) || { text: key, ok: false };
        if (!res.ok) missing.add(key);
        res.text = typography(res.text);
        cache.set(key, res);
        return res;
    }

    // For attributes and dialogs, where line breaks matter
    const frLines = s => s.split(/(\n+)/).map(p => /^\n*$/.test(p) ? p : frText(p).text).join('');

    // ── Translating elements ──

    const INLINE = new Set(['A', 'STRONG', 'B', 'EM', 'I', 'SPAN', 'SUP', 'SUB', 'SMALL']);
    const VERBATIM = '.gene, .coding, .mono, .o-gene-suggest, .o-placeholder, [data-lang-switch]';
    const ATTRS = ['title', 'placeholder', 'aria-label', 'data-tip', 'alt'];
    const units = new WeakMap();   // element → its English child nodes
    const attrs = new WeakMap();   // element → { attribute: English value }
    const values = new WeakMap();  // editor field → { en, fr }

    const hasText = el => [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim());
    const isGeneTag = el => el.tagName === 'I' && !el.className && /^[A-Z][A-Z0-9]{1,9}$/.test(el.textContent.trim());
    const isPlainInline = el => INLINE.has(el.tagName) && !el.matches(VERBATIM) && el.textContent.trim() !== ''
        && [...el.children].every(isPlainInline) && !/\bo-print-only\b/.test(el.className);

    function readUnit(el) {
        const kids = [], genes = new Set();
        const read = node => [...node.childNodes].map(n => {
            if (n.nodeType === 3) return n.data;
            if (n.nodeType !== 1) return '';
            if (isGeneTag(n)) { genes.add(n.textContent.trim()); return n.textContent; }
            kids.push(n);
            const id = kids.length;
            return isPlainInline(n) ? `<${id}>${read(n)}</${id}>` : `<${id}/>`;
        }).join('');
        return { key: read(el), kids, genes };
    }

    // Text → nodes, with the gene names that were in italics put back in italics
    function textNodes(text, genes) {
        if (!genes.size) return [document.createTextNode(text)];
        return text.split(new RegExp(`\\b(${[...genes].join('|')})\\b`)).filter(Boolean).map(p => {
            if (!genes.has(p)) return document.createTextNode(p);
            const i = document.createElement('i');
            i.textContent = p;
            return i;
        });
    }

    function translateUnit(el) {
        if ([...el.childNodes].some(n => n.nodeType === 3 && /<\/?\d+\/?>/.test(n.data))) return [];
        const { key, kids, genes } = readUnit(el);
        const fr = frText(key).text;
        const expanded = kids.filter(isPlainInline);
        const save = n => units.set(n, [...n.childNodes]);
        save(el);
        expanded.forEach(save);
        // Rebuild with the same child elements, so links and buttons keep working
        const stack = [{ el, nodes: [] }];
        fr.split(/(<\/?\d+\/?>)/).forEach(tok => {
            const m = tok.match(/^<(\/?)(\d+)(\/?)>$/);
            const top = stack[stack.length - 1];
            if (!m) { if (tok) top.nodes.push(...textNodes(tok, genes)); return; }
            const kid = kids[m[2] - 1];
            if (m[1]) { stack.pop(); top.el.replaceChildren(...top.nodes); }
            else { top.nodes.push(kid); if (!m[3]) stack.push({ el: kid, nodes: [] }); }
        });
        el.replaceChildren(...stack[0].nodes);
        return expanded;
    }

    function translateAttrs(el) {
        for (const name of ATTRS) {
            const en = el.getAttribute(name);
            if (!en || !en.trim()) continue;
            const known = attrs.get(el) || {};
            if (known[name] !== undefined && known[name + '.fr'] === en) continue;  // already French
            const fr = frLines(en);
            known[name] = en; known[name + '.fr'] = fr;
            attrs.set(el, known);
            if (fr !== en) el.setAttribute(name, fr);
        }
    }

    // Fields in the workflow editors show built-in text in French. Until someone types in
    // one, the workflow keeps the English text; toEnglish() below covers the rest.
    function translateValue(el) {
        if (values.has(el) || !el.value.trim()) return;
        const { toFr } = builtInText();
        const part = s => toFr.get(clean(s));
        let fr = part(el.value);
        if (!fr && el.tagName === 'TEXTAREA') fr = el.value.split('\n').map(l => part(l) || l).join('\n');
        else if (!fr && el.value.includes(', ')) fr = el.value.split(', ').map(p => part(p) || p).join(', ');
        if (!fr || fr === el.value) return;
        values.set(el, { en: el.value, fr });
        el.value = fr;
    }

    function walk(el, inUnit = false) {
        if (el.nodeType !== 1 || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.matches('[data-lang-switch]')) return;
        translateAttrs(el);
        if (el.tagName === 'OPTION' && el.parentElement?.tagName === 'DATALIST') {
            const fr = builtInText().toFr.get(clean(el.value));
            if (fr) el.value = fr;
            return;
        }
        if (el.matches('input.o-wf-input, textarea.o-wf-input')) return translateValue(el);
        if (el.matches('.gene, .coding, .mono, .o-gene-suggest, .o-placeholder, textarea')) return;
        let expanded = [];
        if (!inUnit && hasText(el) && !units.has(el)) expanded = translateUnit(el);
        [...el.children].forEach(c => walk(c, inUnit || expanded.includes(c) || units.has(c)));
    }

    const observer = new MutationObserver(records => {
        records.forEach(r => {
            if (r.type === 'attributes') { if (r.target.isConnected) translateAttrs(r.target); return; }
            const el = r.type === 'characterData' ? r.target.parentElement : r.target;
            if (!el?.isConnected) return;
            if (units.has(el) || hasText(el)) { units.delete(el); walk(el); }
            else r.addedNodes.forEach(n => n.isConnected && walk(n));
        });
        observer.takeRecords();  // ignore our own changes
    });
    const observe = () => observer.observe(document.body, {
        childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS
    });

    function restoreEnglish() {
        document.body.querySelectorAll('*').forEach(el => {
            if (units.has(el)) { el.replaceChildren(...units.get(el)); units.delete(el); }
        });
        document.body.querySelectorAll('*').forEach(el => {
            const a = attrs.get(el);
            if (a) { ATTRS.forEach(n => a[n] !== undefined && el.setAttribute(n, a[n])); attrs.delete(el); }
            const v = values.get(el);
            if (v) { if (el.value === v.fr) el.value = v.en; values.delete(el); }
            if (el.tagName === 'OPTION' && el.parentElement?.tagName === 'DATALIST') {
                const en = builtInText().toEn.get(el.value);
                if (en) el.value = en;
            }
        });
    }

    // ── Built-in workflow text, in both directions ──
    // A built-in question or finding typed (or left) in French in an editor is stored in
    // English, so it still counts as the built-in rule and keeps its guideline references.

    let builtIn = null;
    function builtInText() {
        if (builtIn) return builtIn;
        builtIn = { toFr: new Map(), toEn: new Map() };
        const add = x => {
            if (Array.isArray(x)) x.forEach(add);
            else if (x && typeof x === 'object') Object.values(x).forEach(add);
            else if (typeof x === 'string' && x.trim()) {
                const fr = lookup(clean(x));
                if (!fr || fr === x) return;
                const shown = typography(fr);
                builtIn.toFr.set(clean(x), shown);
                if (!builtIn.toEn.has(shown)) builtIn.toEn.set(shown, x);
            }
        };
        const solid = originalWorkflow(), heme = originalHemeWorkflow();
        add([solid.mainList, solid.ageList, heme.diagnoses, heme.features, heme.unaffected, hemePanelChoices]);
        return builtIn;
    }

    const plainSpaces = s => s.replace(/ /g, ' ');
    function toEnglish(x) {
        if (Array.isArray(x)) return x.map(toEnglish);
        if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, toEnglish(v)]));
        if (typeof x !== 'string') return x;
        const { toEn } = builtInText();
        if (toEn.has(x)) return toEn.get(x);
        const s = plainSpaces(x.trim());
        for (const [fr, en] of toEn) if (plainSpaces(fr) === s) return en;
        return x;
    }

    // ── Switching ──

    function setLang(next) {
        if (next !== 'fr') next = 'en';
        if (next === lang) return;
        observer.disconnect();
        lang = next;
        document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
        if (lang === 'fr') {
            titleEn = document.title;
            document.title = frText(titleEn).text;
            walk(document.body);
            observe();
        } else {
            restoreEnglish();
            document.title = titleEn;
        }
        document.querySelectorAll('.o-logo').forEach(img => { img.src = lang === 'fr' ? 'assets/trigger-logo-fr.png' : 'assets/trigger-logo.png'; });
        document.querySelectorAll('[data-lang-switch] button').forEach(b => {
            const on = b.dataset.lang === lang;
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', String(on));
        });
        const url = new URL(location.href);
        if (lang === 'fr') url.searchParams.set('lang', 'fr'); else url.searchParams.delete('lang');
        history.replaceState(null, '', url);
    }
    let titleEn = document.title;

    // Browser pop-ups
    const nativeAlert = window.alert.bind(window), nativeConfirm = window.confirm.bind(window);
    window.alert = m => nativeAlert(lang === 'fr' ? frLines(String(m)) : m);
    window.confirm = m => nativeConfirm(lang === 'fr' ? frLines(String(m)) : m);

    return {
        get lang() { return lang; },
        setLang, frText, frLines, toEnglish,
        missing: () => [...missing],
        shown: () => [...cache].map(([en, r]) => [en, r.text]),  // for tools/check-french.js
        clearMissing: () => { missing.clear(); cache.clear(); }
    };
})();

if (new URLSearchParams(location.search).get('lang') === 'fr') I18N.setLang('fr');
