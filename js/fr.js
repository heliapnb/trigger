// ─── FRENCH (CANADIAN) TEXT ──────────────────────────────────────────────────
// Every English sentence the site can show, with its French. js/i18n.js does the
// switching; nothing here changes a clinical rule or result. To correct the French, edit
// the text on the right. If English text changes anywhere on the site, change it on the
// left here too, or it will stay in English (tools/check-french.js lists what is missing).
//
// UNOFFICIAL TRANSLATION. CCO publishes its criteria in English only. This text must be
// reviewed by a French-speaking genetics professional before anyone relies on it.
//
// In both languages:
//   §      a gene name              §*   a list of genes
//   {n}    a number                 {d}  a date
//   {x}    text a user typed (kept as typed)
//   {t}    text that is itself translated        {v}  what is wrong (file checks)
//   {h}    a place in a decision tree ("after “Family history” Yes")
// In the French, {1}, {2}… are those pieces in the order they appear in the English.
// <1>…</1> and <1/> mark bold text, links and boxes: keep them.

const FR = {
    text: {
        // Header, navigation
        "TRIGGER: Clinical Decision Support": "TRIGGER : aide à la décision clinique",
        "Open menu": "Ouvrir le menu",
        "TRIGGER: Triage Resource Integrating Guidelines for Germline Evaluation and Referral":
            "TRIGGER : ressource de triage intégrant les lignes directrices pour l’évaluation et l’orientation en génétique germinale",
        "Generated {d}": "Généré le {1}",
        "Save the current results as a PDF": "Enregistrer les résultats affichés en PDF",
        "Save as PDF": "Enregistrer en PDF",
        "Sections": "Sections",
        "Collapse sidebar": "Réduire le menu latéral",
        "Expand sidebar": "Agrandir le menu latéral",
        "Close menu": "Fermer le menu",
        "Collapse": "Réduire",
        "Expand": "Agrandir",
        "Tools": "Outils",
        "CCO Eligibility Criteria for Germline Testing": "Critères d’admissibilité de CCO aux tests germinaux",
        "CCO Eligibility Criteria": "Critères d’admissibilité de CCO",
        "Solid Tumour Variants: Germline Confirmation": "Variants de tumeurs solides : confirmation germinale",
        "Solid Tumour Variants": "Variants de tumeurs solides",
        "Solid Tumour Variants: Local Workflow": "Variants de tumeurs solides : flux de travail local",
        "Local Workflow": "Flux de travail local",
        "Solid Tumour Variants: Known Founder Variants": "Variants de tumeurs solides : variants fondateurs connus",
        "Founder Variants": "Variants fondateurs",
        "Hematologic Malignancies": "Hémopathies malignes",
        "Hematologic Malignancies: Local Workflow": "Hémopathies malignes : flux de travail local",
        "Help": "Aide",
        "Frequently Asked Questions": "Foire aux questions",
        "About TRIGGER": "À propos de TRIGGER",
        "About": "À propos",
        "FAQ": "FAQ",
        "Language / Langue": "Langue / Language",

        // Eligibility screen
        "Patient's Primary Diagnosis": "Diagnostic primaire du patient",
        "Enter patient's primary diagnosis to see CCO eligibility criteria for germline testing (e.g. Colon, Breast…)":
            "Entrer le diagnostic primaire du patient pour voir les critères d’admissibilité de CCO aux tests germinaux (p. ex. côlon, sein…)",
        "Reset": "Réinitialiser",
        "Source: Hereditary Cancer Testing Eligibility Criteria v4.0 (Ontario Health – Cancer Care Ontario, June 2026).":
            "Source : Hereditary Cancer Testing Eligibility Criteria v4.0 (Santé Ontario – Action Cancer Ontario, juin 2026). Ce document est publié en anglais seulement : les critères affichés ici en français sont une traduction non officielle. En cas de doute, la version anglaise prévaut.",
        "General criteria for any cancer ({n})": "Critères généraux pour tout cancer ({1})",

        // Variant entry and ClinVar
        "Tumour Variant(s)": "Variant(s) tumoral(aux)",
        "Enter the gene name and the cDNA change for each variant to see the recommendations for germline confirmation. Example: <1/> <2/>":
            "Entrer le nom du gène et le changement d’ADNc de chaque variant pour voir les recommandations de confirmation germinale. Exemple : <1/> <2/>",
        "Enter only the cDNA change, starting with <1/> Do not include the protein change (<2/>), or the variant may not be found in ClinVar.":
            "Entrer uniquement le changement d’ADNc, en commençant par <1/> Ne pas inclure le changement protéique (<2/>), sinon le variant pourrait ne pas être trouvé dans ClinVar.",
        "Remove variant": "Retirer le variant",
        "+ Add another variant": "+ Ajouter un autre variant",
        "Look Up in ClinVar": "Rechercher dans ClinVar",
        "Skip (Genes Only)": "Passer (gènes seulement)",
        "Awaiting lookup": "En attente de la recherche",
        "Enter variant(s) and look up in ClinVar to begin.":
            "Entrer un ou plusieurs variants et lancer la recherche dans ClinVar pour commencer.",
        "Variant classifications retrieved from <1>NCBI ClinVar</1>. Primary data are obtained from the National Center for Biotechnology Information, U.S. National Library of Medicine.":
            "Classifications des variants provenant de <1>NCBI ClinVar</1>. Les données primaires proviennent du National Center for Biotechnology Information, U.S. National Library of Medicine.",
        "Variant classifications retrieved from <1>NCBI ClinVar</1>.":
            "Classifications des variants provenant de <1>NCBI ClinVar</1>.",
        "ClinVar Germline": "ClinVar (germinal)",
        "ClinVar record ↗": "Fiche ClinVar ↗",
        "Open ClinVar record": "Ouvrir la fiche ClinVar",
        "Founder variant": "Variant fondateur",
        "Is this a known founder variant?": "S’agit-il d’un variant fondateur connu?",
        "This entry does not match the tool’s list (see the Founder Variants tab). Answer Yes only if another source identifies it as a founder variant.":
            "Cette entrée ne correspond pas à la liste de l’outil (voir l’onglet Variants fondateurs). Répondre Oui seulement si une autre source l’identifie comme variant fondateur.",
        "Variant Summary": "Résumé des variants",
        "cDNA": "ADNc",
        "ClinVar": "ClinVar",
        "Recommendation & Rationale": "Recommandation et justification",
        "Loading": "Chargement",
        "Pending": "En attente",
        "Awaiting Input": "En attente de réponses",
        "Answer the questions for each variant to see the final recommendation.":
            "Répondre aux questions de chaque variant pour voir la recommandation finale.",
        "ClinVar lookup failed. Check your connection.":
            "La recherche dans ClinVar a échoué. Vérifier la connexion Internet.",
        "ClinVar name: {x}": "Nom dans ClinVar : {1}",
        "Varsome ↗": "Varsome ↗",
        "Varsome": "Varsome",
        "P / LP": "P / PP",
        "P/LP": "P/PP",
        "Not P / LP": "Ni P ni PP",
        "Not P/LP": "Ni P ni PP",
        "Conflicting": "Discordant",
        "Not found": "Introuvable",
        "Pathogenic": "Pathogène",
        "Likely pathogenic": "Probablement pathogène",
        "Pathogenic/Likely pathogenic": "Pathogène/Probablement pathogène",
        "Uncertain significance": "Signification incertaine",
        "Benign": "Bénin",
        "Likely benign": "Probablement bénin",
        "Benign/Likely benign": "Bénin/Probablement bénin",
        "Conflicting classifications of pathogenicity": "Classifications de pathogénicité discordantes",
        "Pathogenic/Likely pathogenic/Pathogenic, low penetrance":
            "Pathogène/Probablement pathogène/Pathogène à faible pénétrance",
        "Uncertain significance/Uncertain risk allele": "Signification incertaine/Allèle de risque incertain",
        "drug response": "réponse aux médicaments",
        "not provided": "non fournie",
        "association": "association",
        "risk factor": "facteur de risque",
        "{n}× {t}": "{1}× {2}",
        "ClinVar submitters have reported conflicting classifications for this variant, so it cannot be classified automatically.":
            "Les soumissionnaires de ClinVar ont signalé des classifications discordantes pour ce variant; il ne peut donc pas être classé automatiquement.",
        "<1>This is a known founder variant, so it is treated as P/LP.</1> CCO v4.0 gives known founder variants as an example of variants that may be clearly pathogenic or likely pathogenic. If you disagree after checking <2>ClinVar</2> or other resources, change the classification below.":
            "<1>Il s’agit d’un variant fondateur connu; il est donc traité comme P/PP.</1> Les critères v4.0 de CCO citent les variants fondateurs connus comme exemple de variants pouvant être clairement pathogènes ou probablement pathogènes. En cas de désaccord après vérification dans <2>ClinVar</2> ou d’autres ressources, modifier la classification ci-dessous.",
        "Please confirm variant pathogenicity by searching <1>ClinVar</1> manually, searching Varsome, or using other resources as you see fit, and indicate the classification below.":
            "Confirmer la pathogénicité du variant en cherchant manuellement dans <1>ClinVar</1>, dans Varsome ou dans toute autre ressource jugée utile, puis indiquer la classification ci-dessous.",
        "ClinVar’s classification for this variant ({t}) could not be interpreted automatically.":
            "La classification de ClinVar pour ce variant ({1}) n’a pas pu être interprétée automatiquement.",
        "The automatic ClinVar search could not find an exact match for this variant. It may be listed under different notation (e.g. another transcript), or may not be on ClinVar.":
            "La recherche automatique dans ClinVar n’a pas trouvé de correspondance exacte pour ce variant. Il peut y figurer sous une autre notation (p. ex. un autre transcrit) ou ne pas être dans ClinVar.",
        "Please enter at least one variant.": "Entrer au moins un variant.",
        "Please enter the cDNA change (starting with \"c.\") for: {x}":
            "Entrer le changement d’ADNc (commençant par « c. ») pour : {1}",
        "Protein changes (starting with \"p.\") cannot be looked up in ClinVar. Example: c.5266dupC, not p.Gln1756fs.":
            "Les changements protéiques (commençant par « p. ») ne peuvent pas être recherchés dans ClinVar. Exemple : c.5266dupC, et non p.Gln1756fs.",
        "ClinVar lookup requires a cDNA change for each variant.":
            "La recherche dans ClinVar exige un changement d’ADNc pour chaque variant.",
        "Missing cDNA for: {x}": "ADNc manquant pour : {1}",
        "Use \"Skip\" to check gene recommendations without a specific variant.":
            "Utiliser « Passer » pour vérifier les recommandations par gène sans variant précis.",

        // Results
        "Recommended": "Recommandé",
        "Not Required": "Non requis",
        "Not required": "Non requis",
        "RECOMMENDED": "RECOMMANDÉ",
        "NOT REQUIRED": "NON REQUIS",
        "REFER TO CLINICAL JUDGEMENT": "JUGEMENT CLINIQUE REQUIS",
        "VUS": "VSI",
        "GENE": "GÈNE",
        "Refer to Clinical Judgement": "Jugement clinique requis",
        "Refer to clinical judgement": "S’en remettre au jugement clinique",
        "Clinical judgement": "Jugement clinique",
        "Germline Confirmation Recommended": "Confirmation germinale recommandée",
        "Germline Follow-up Not Required": "Suivi germinal non requis",
        "None of the identified variants meet criteria for germline confirmation.":
            "Aucun des variants identifiés ne répond aux critères de confirmation germinale.",
        "Recommended: §*": "Recommandé : §*",
        "Not required: §*": "Non requis : §*",
        "Refer to clinical judgement: §*": "Jugement clinique requis : §*",
        "Yes": "Oui",
        "No": "Non",
        "Note:": "Note :",
        "CCO 2026 (HCT Eligibility Criteria v4.0)": "CCO 2026 (critères d’admissibilité v4.0)",
        "ESMO 2022 (Kuzbari et al.)": "ESMO 2022 (Kuzbari et al.)",
        "ASCO 2024 (Ricker et al.)": "ASCO 2024 (Ricker et al.)",
        "UKCGG 2026 (McVeigh et al.)": "UKCGG 2026 (McVeigh et al.)",

        // Questions
        "Was a Pathogenic or Likely Pathogenic genetic variant identified in the tumour?":
            "Un variant génétique pathogène ou probablement pathogène a-t-il été identifié dans la tumeur?",
        "Clinical suspicion": "Suspicion clinique",
        "Are there any other clinical suspicions for a germline origin for the variant?":
            "Existe-t-il une autre suspicion clinique d’origine germinale du variant?",
        "Are there any clinical suspicions for a germline origin for the variant?":
            "Existe-t-il une suspicion clinique d’origine germinale du variant?",
        "Age at diagnosis": "Âge au diagnostic",
        "Age at diagnosis: §": "Âge au diagnostic : §",
        "Was the patient {n} years old or younger at the time of this diagnosis?":
            "Le patient avait-il {1} ans ou moins au moment de ce diagnostic?",
        "Was the patient ≤{n} years old at the time of this diagnosis?":
            "Le patient avait-il ≤ {1} ans au moment de ce diagnostic?",
        "Additional criteria: §": "Critères supplémentaires : §",
        "Clinical suspicion of a germline origin for the variant": "Suspicion clinique d’origine germinale du variant",
        "Does this case meet one or more of the above?": "Ce cas répond-il à un ou plusieurs des éléments ci-dessus?",
        "Tumour type: §": "Type de tumeur : §",
        "Zygosity: §": "Zygosité : §",
        "Clinical context: §": "Contexte clinique : §",
        "Zygosity": "Zygosité",
        "Clinical context": "Contexte clinique",
        "Is this an esophagogastric or colorectal cancer?": "S’agit-il d’un cancer œsogastrique ou colorectal?",
        "Is this a non-small cell lung carcinoma?": "S’agit-il d’un carcinome pulmonaire non à petites cellules?",
        "Is this a brain tumour?": "S’agit-il d’une tumeur cérébrale?",
        "Is this a renal (kidney) cancer?": "S’agit-il d’un cancer du rein?",
        "Is this a {x}?": "S’agit-il du type de tumeur suivant : {1}?",
        "Is this an {x}?": "S’agit-il du type de tumeur suivant : {1}?",
        "Is the § variant biallelic (homozygous, or with a second § variant)?":
            "Le variant § est-il biallélique (homozygote, ou avec un second variant §)?",
        "Clinical manifestations of neurofibromatosis type 1": "Manifestations cliniques de la neurofibromatose de type 1",
        "Associated tumour type (breast cancer, central nervous system (CNS) cancer, gastrointestinal stromal tumour (GIST), glioma, nerve sheath tumour, peripheral nervous system tumour, pheochromocytoma/paraganglioma (PHEO-PGL))":
            "Type de tumeur associé (cancer du sein, cancer du système nerveux central (SNC), tumeur stromale gastro-intestinale (GIST), gliome, tumeur des gaines nerveuses, tumeur du système nerveux périphérique, phéochromocytome/paragangliome (PHEO-PGL))",
        "Strong clinical suspicion of germline origin": "Forte suspicion clinique d’origine germinale",
        "Non-small cell lung carcinoma, at any age (ESMO)": "Carcinome pulmonaire non à petites cellules, à tout âge (ESMO)",
        "Melanoma, at any age (ESMO)": "Mélanome, à tout âge (ESMO)",
        "Breast cancer, at any age (ESMO)": "Cancer du sein, à tout âge (ESMO)",
        "Pancreatic adenocarcinoma (ASCO 2024)": "Adénocarcinome du pancréas (ASCO 2024)",
        "Soft tissue tumour, at any age (ESMO)": "Tumeur des tissus mous, à tout âge (ESMO)",
        "Embryonal tumour, at any age (ESMO)": "Tumeur embryonnaire, à tout âge (ESMO)",

        // Rationale sentences
        "ESMO and CCO recommend germline confirmation for § tumour variants in any tumour context.":
            "L’ESMO et CCO recommandent la confirmation germinale des variants tumoraux de § dans tout contexte tumoral.",
        "ESMO recommends germline confirmation for § tumour variants in any tumour context.":
            "L’ESMO recommande la confirmation germinale des variants tumoraux de § dans tout contexte tumoral.",
        "ESMO, CCO and ASCO recommend germline confirmation for § tumour variants in any tumour context.":
            "L’ESMO, CCO et l’ASCO recommandent la confirmation germinale des variants tumoraux de § dans tout contexte tumoral.",
        "ESMO, CCO, ASCO and UKCGG recommend germline confirmation for § tumour variants in any tumour context.":
            "L’ESMO, CCO, l’ASCO et l’UKCGG recommandent la confirmation germinale des variants tumoraux de § dans tout contexte tumoral.",
        "ESMO, CCO and ASCO recommend germline confirmation for § tumour variants in tumours diagnosed at or below 30 years.":
            "L’ESMO, CCO et l’ASCO recommandent la confirmation germinale des variants tumoraux de § pour les tumeurs diagnostiquées à 30 ans ou moins.",
        "ESMO and CCO recommend germline confirmation for § tumour variants in tumours diagnosed at or below 30 years.":
            "L’ESMO et CCO recommandent la confirmation germinale des variants tumoraux de § pour les tumeurs diagnostiquées à 30 ans ou moins.",
        "ESMO, CCO and ASCO recommend germline confirmation for biallelic § tumour variants.":
            "L’ESMO, CCO et l’ASCO recommandent la confirmation germinale des variants tumoraux bialléliques de §.",
        "ESMO, CCO and ASCO recommend germline confirmation for § tumour variants in all tumour contexts excluding renal cancers.":
            "L’ESMO, CCO et l’ASCO recommandent la confirmation germinale des variants tumoraux de § dans tous les contextes tumoraux, à l’exclusion des cancers du rein.",
        "ASCO 2024 states germline testing may be offered in any tumour, or limited to associated tumour types if a conservative approach is desired.":
            "Selon l’ASCO 2024, le test germinal peut être offert pour toute tumeur, ou limité aux types de tumeurs associés si une approche conservatrice est souhaitée.",
        "ASCO 2024 suggests germline testing if a less conservative testing approach is preferred.":
            "L’ASCO 2024 suggère le test germinal si une approche moins conservatrice est privilégiée.",
        "ESMO’s data supports germline confirmation of § tumour variants in esophagogastric and colorectal cancers only, at any age.":
            "Les données de l’ESMO appuient la confirmation germinale des variants tumoraux de § dans les cancers œsogastriques et colorectaux seulement, à tout âge.",
        "ESMO’s data supports germline confirmation of § tumour variants in non-small cell lung carcinoma only, at any age.":
            "Les données de l’ESMO appuient la confirmation germinale des variants tumoraux de § dans le carcinome pulmonaire non à petites cellules seulement, à tout âge.",
        "ESMO: brain tumours may be excluded from germline confirmation of TP53 tumour variants (also ASCO 2024; UKCGG 2026 notes a low germline conversion rate for TP53 in brain tumours).":
            "ESMO : les tumeurs cérébrales peuvent être exclues de la confirmation germinale des variants tumoraux de TP53 (également ASCO 2024; l’UKCGG 2026 note un faible taux de conversion germinale de TP53 dans les tumeurs cérébrales).",
        "NF manifestations, an associated tumour type or strong clinical suspicion is present.":
            "Présence de manifestations de NF, d’un type de tumeur associé ou d’une forte suspicion clinique.",
        "However, germline testing may reasonably be omitted in the absence of clinical NF manifestations, an associated tumour type or strong clinical suspicion: ASCO 2024 allows § testing to be limited to associated tumour types or patients with NF manifestations for a conservative approach, and the UKCGG 2026 framework does not routinely recommend follow-up germline testing for §.":
            "Toutefois, le test germinal peut raisonnablement être omis en l’absence de manifestations cliniques de NF, d’un type de tumeur associé ou d’une forte suspicion clinique : l’ASCO 2024 permet, dans une approche conservatrice, de limiter le test de § aux types de tumeurs associés ou aux patients présentant des manifestations de NF, et le cadre UKCGG 2026 ne recommande pas systématiquement un test germinal de suivi pour §.",
        "There is a clinical suspicion of a germline origin for the variant; CCO supports germline testing based on clinical judgement in such cases.":
            "Il existe une suspicion clinique d’origine germinale du variant; dans de tels cas, CCO appuie le test germinal fondé sur le jugement clinique.",
        "There is a clinical suspicion of a germline origin for the § variant; CCO supports germline testing based on clinical judgement in such cases.":
            "Il existe une suspicion clinique d’origine germinale du variant §; dans de tels cas, CCO appuie le test germinal fondé sur le jugement clinique.",
        "The § variant meets an additional criterion supported by ESMO, or there is a clinical suspicion of germline origin; CCO supports germline testing based on clinical judgement in such cases.":
            "Le variant § répond à un critère supplémentaire appuyé par l’ESMO, ou il existe une suspicion clinique d’origine germinale; dans de tels cas, CCO appuie le test germinal fondé sur le jugement clinique.",
        "The § variant meets an additional criterion supported by ESMO and ASCO, or there is a clinical suspicion of germline origin; CCO supports germline testing based on clinical judgement in such cases.":
            "Le variant § répond à un critère supplémentaire appuyé par l’ESMO et l’ASCO, ou il existe une suspicion clinique d’origine germinale; dans de tels cas, CCO appuie le test germinal fondé sur le jugement clinique.",
        "The § variant meets an additional criterion in the local workflow, or there is a clinical suspicion of germline origin; CCO supports germline testing based on clinical judgement in such cases.":
            "Le variant § répond à un critère supplémentaire du flux de travail local, ou il existe une suspicion clinique d’origine germinale; dans de tels cas, CCO appuie le test germinal fondé sur le jugement clinique.",
        "The variant is a known founder variant.": "Le variant est un variant fondateur connu.",
        "CCO recognises known founder variants as tumour-detected variants that may be clearly pathogenic and warrant germline testing.":
            "CCO reconnaît les variants fondateurs connus comme des variants détectés dans la tumeur pouvant être clairement pathogènes et justifiant un test germinal.",
        "This is also a known founder variant.": "Il s’agit aussi d’un variant fondateur connu.",
        "This is a known founder variant, but it is marked as not P/LP.":
            "Il s’agit d’un variant fondateur connu, mais il est marqué comme n’étant ni P ni PP.",
        "Please check the classification before ruling out germline follow-up.":
            "Vérifier la classification avant d’écarter un suivi germinal.",
        "Germline follow-up is not required for tumour variants that are not pathogenic or likely pathogenic.":
            "Le suivi germinal n’est pas requis pour les variants tumoraux qui ne sont ni pathogènes ni probablement pathogènes.",
        "Germline follow-up is not required for the tumour variant detected.":
            "Le suivi germinal n’est pas requis pour le variant tumoral détecté.",
        "Germline confirmation of the tumour variant is recommended.":
            "La confirmation germinale du variant tumoral est recommandée.",
        "§ is not on the main germline confirmation gene list.":
            "§ ne figure pas sur la liste principale de gènes à confirmer en germinal.",
        "The variant is not a known founder variant, and there is no other clinical suspicion of germline origin.":
            "Le variant n’est pas un variant fondateur connu et il n’y a aucune autre suspicion clinique d’origine germinale.",
        "§ germline confirmation is supported in esophagogastric and colorectal cancers only.":
            "La confirmation germinale de § est appuyée dans les cancers œsogastriques et colorectaux seulement.",
        "§ germline confirmation is supported in non-small cell lung carcinoma only.":
            "La confirmation germinale de § est appuyée dans le carcinome pulmonaire non à petites cellules seulement.",
        "§ germline confirmation is recommended for biallelic variants only.":
            "La confirmation germinale de § est recommandée pour les variants bialléliques seulement.",
        "§ germline confirmation is not recommended for renal cancers.":
            "La confirmation germinale de § n’est pas recommandée pour les cancers du rein.",
        "§: the tumour was diagnosed after age {n}, the variant is not a known founder variant, and no additional criterion or clinical suspicion of germline origin was identified.":
            "§ : la tumeur a été diagnostiquée après {1} ans, le variant n’est pas un variant fondateur connu, et aucun critère supplémentaire ni aucune suspicion clinique d’origine germinale n’a été relevé.",
        "§: brain tumours are excluded from the age criterion, the variant is not a known founder variant, and no additional criterion or clinical suspicion of germline origin was identified.":
            "§ : les tumeurs cérébrales sont exclues du critère d’âge, le variant n’est pas un variant fondateur connu, et aucun critère supplémentaire ni aucune suspicion clinique d’origine germinale n’a été relevé.",
        "§: the age criterion does not apply to {x}, the variant is not a known founder variant, and no additional criterion or clinical suspicion of germline origin was identified.":
            "§ : le critère d’âge ne s’applique pas au contexte suivant : {1}; le variant n’est pas un variant fondateur connu, et aucun critère supplémentaire ni aucune suspicion clinique d’origine germinale n’a été relevé.",
        "CCO excludes endometrial cancer >50 years in their recommendation for germline confirmation of § tumour variants.":
            "CCO exclut le cancer de l’endomètre après 50 ans de sa recommandation de confirmation germinale des variants tumoraux de §.",
        "However, this exclusion is not supported by ESMO’s dataset.":
            "Toutefois, cette exclusion n’est pas appuyée par les données de l’ESMO.",
        "CCO does not include § variants in their recommendations.":
            "CCO n’inclut pas les variants de § dans ses recommandations.",
        "Although not cancer-related, § has a pan-tumour GCR of 13% and is highly actionable for Loeys-Dietz syndrome 3 and non-syndromic thoracic aortic aneurysms.":
            "Bien qu’il ne soit pas lié au cancer, § a un taux de conversion germinale de 13 % toutes tumeurs confondues et son résultat a une grande utilité clinique pour la prise en charge du syndrome de Loeys-Dietz de type 3 et des anévrismes de l’aorte thoracique non syndromiques.",
        "UKCGG 2026: § has a low germline conversion rate but high cancer risk; follow-up germline testing is unlikely to be indicated, but may be appropriate in some circumstances, and should be reserved for strong clinical suspicion (considering VAF, tumour fraction and phenotype).":
            "UKCGG 2026 : § a un faible taux de conversion germinale, mais un risque de cancer élevé; un test germinal de suivi est peu susceptible d’être indiqué, mais peut être approprié dans certaines circonstances, et devrait être réservé aux cas de forte suspicion clinique (en tenant compte de la fréquence allélique du variant (VAF), de la fraction tumorale et du phénotype).",
        "UKCGG 2026: § is grouped with genes of high germline conversion rate and context-dependent clinical utility; follow-up germline testing is not routinely recommended, but may be appropriate in some circumstances.":
            "UKCGG 2026 : § est classé parmi les gènes à taux de conversion germinale élevé et à utilité clinique dépendant du contexte; un test germinal de suivi n’est pas recommandé systématiquement, mais peut être approprié dans certaines circonstances.",

        // Local workflow: results
        "Local workflow: {x}": "Flux de travail local : {1}",
        "Local workflow note: {x}": "Note du flux de travail local : {1}",
        "Local note: {x}": "Note locale : {1}",
        "The local workflow’s condition for § tumour variants was not met, and the local workflow refers such cases to clinical judgement.":
            "La condition du flux de travail local pour les variants tumoraux de § n’est pas remplie, et le flux de travail local s’en remet au jugement clinique dans de tels cas.",
        "The local workflow’s condition for § tumour variants was not met.":
            "La condition du flux de travail local pour les variants tumoraux de § n’est pas remplie.",
        "The local workflow recommends germline confirmation for § tumour variants in any tumour context.":
            "Le flux de travail local recommande la confirmation germinale des variants tumoraux de § dans tout contexte tumoral.",
        "The local workflow recommends germline confirmation for § tumour variants ({t}).":
            "Le flux de travail local recommande la confirmation germinale des variants tumoraux de § ({1}).",
        "The local workflow recommends germline confirmation for § tumour variants in tumours diagnosed at or below {n} years.":
            "Le flux de travail local recommande la confirmation germinale des variants tumoraux de § pour les tumeurs diagnostiquées à {1} ans ou moins.",
        "This rule differs from the built-in TRIGGER workflow.": "Cette règle diffère du flux de travail TRIGGER intégré.",
        "The built-in TRIGGER workflow uses an age cutoff of {n} years.":
            "Le flux de travail TRIGGER intégré utilise un seuil d’âge de {1} ans.",
        "This gene is not on the built-in TRIGGER age-dependent gene list.":
            "Ce gène ne figure pas sur la liste TRIGGER intégrée des gènes dépendants de l’âge.",
        "This gene is not on the built-in TRIGGER main gene list.":
            "Ce gène ne figure pas sur la liste principale de gènes TRIGGER intégrée.",
        "§ has been removed from the main gene list in the local workflow.":
            "§ a été retiré de la liste principale de gènes dans le flux de travail local.",
        "§ has been removed from the age-dependent gene list in the local workflow.":
            "§ a été retiré de la liste des gènes dépendants de l’âge dans le flux de travail local.",

        // Local workflow: summary bar and buttons
        "Active workflow": "Flux de travail actif",
        "Original TRIGGER workflow": "Flux de travail TRIGGER original",
        "Original TRIGGER hematologic workflow": "Flux de travail hématologique TRIGGER original",
        "Built-in flowchart, unchanged": "Algorithme intégré, inchangé",
        "Editing (changes not applied yet)": "Modification en cours (changements non appliqués)",
        "Custom, edited {d}": "Personnalisé, modifié le {1}",
        "edited {d}": "modifié le {1}",
        "{n} differences from the original": "{1} différences par rapport à l’original",
        "{n} difference from the original": "{1} différence par rapport à l’original",
        "Not saved on this computer": "Non enregistré sur cet ordinateur",
        "Saved on this computer": "Enregistré sur cet ordinateur",
        "Default on this computer": "Par défaut sur cet ordinateur",
        "Not available right now: {t}": "Non disponible pour l’instant : {1}",
        "The original workflow is built in, so there is nothing to save.":
            "Le flux de travail original est intégré; il n’y a donc rien à enregistrer.",
        "The original workflow already opens when no default is set.":
            "Le flux de travail original s’ouvre déjà lorsqu’aucun flux par défaut n’est défini.",
        "You are already using the original workflow.": "Le flux de travail original est déjà utilisé.",
        "Apply or cancel your edits to the decision tree first.":
            "Appliquer ou annuler d’abord les modifications de l’arbre décisionnel.",
        "This workflow is already saved on this computer.": "Ce flux de travail est déjà enregistré sur cet ordinateur.",
        "This workflow is already open.": "Ce flux de travail est déjà ouvert.",
        "Save on this computer": "Enregistrer sur cet ordinateur",
        "Keeps this workflow in this browser so you can reopen it later from “Saved on this computer”.":
            "Conserve ce flux de travail dans ce navigateur pour pouvoir le rouvrir plus tard à partir de « Enregistré sur cet ordinateur ».",
        "Saved workflows live only in this browser on this computer: clearing browser data (cache/cookies), a private window, or another browser or device will not have them.":
            "Les flux de travail enregistrés n’existent que dans ce navigateur, sur cet ordinateur : ils sont perdus si les données de navigation (cache, témoins) sont effacées, et ne sont pas accessibles dans une fenêtre privée, un autre navigateur ou un autre appareil.",
        "Download the file to keep a permanent copy.": "Télécharger le fichier pour conserver une copie permanente.",
        "Set as default": "Définir par défaut",
        "Opens this workflow automatically in this tab next time, on this browser and computer only (it is saved here first if needed).":
            "Ouvre automatiquement ce flux de travail dans cet onglet la prochaine fois, dans ce navigateur et sur cet ordinateur seulement (il est d’abord enregistré ici au besoin).",
        "Download file": "Télécharger le fichier",
        "Recommended.": "Recommandé.",
        "Saves the workflow as a file on your computer: a permanent copy you can back up, email to colleagues, and open in any browser or device with “Load file”.":
            "Enregistre le flux de travail dans un fichier sur l’ordinateur : une copie permanente à sauvegarder, à envoyer par courriel à des collègues et à ouvrir dans n’importe quel navigateur ou appareil avec « Charger un fichier ».",
        "Load file…": "Charger un fichier…",
        "Load file": "Charger un fichier",
        "Opens a workflow file downloaded earlier (yours or a colleague’s).":
            "Ouvre un fichier de flux de travail téléchargé précédemment (le vôtre ou celui d’un collègue).",
        "It replaces the active workflow, so save or download the current one first if you want to keep it.":
            "Il remplace le flux de travail actif; enregistrer ou télécharger d’abord le flux actuel pour le conserver.",
        "Reset to original": "Revenir à l’original",
        "Switches this tab back to the built-in TRIGGER flowchart.": "Ramène cet onglet à l’algorithme TRIGGER intégré.",
        "Switches this tab back to the built-in hematologic flowcharts.":
            "Ramène cet onglet aux algorithmes hématologiques intégrés.",
        "Saved workflows and downloaded files are not deleted.":
            "Les flux de travail enregistrés et les fichiers téléchargés ne sont pas supprimés.",
        "<1>Download your workflow to keep it.</1> Workflows saved on this computer are kept only in this browser. Clearing your browser data (cache, cookies or site data), using a private/incognito window, or switching to another browser or device will remove them. “Download file” saves a permanent copy you can keep, share with colleagues, and open anywhere with “Load file”.":
            "<1>Télécharger le flux de travail pour le conserver.</1> Les flux de travail enregistrés sur cet ordinateur sont conservés uniquement dans ce navigateur. Effacer les données de navigation (cache, témoins ou données de sites), utiliser une fenêtre privée ou changer de navigateur ou d’appareil les fera disparaître. « Télécharger le fichier » crée une copie permanente à conserver, à partager avec des collègues et à ouvrir n’importe où avec « Charger un fichier ».",
        "Download your workflow to keep it.": "Télécharger le flux de travail pour le conserver.",
        "Decision tree": "Arbre décisionnel",
        "Decision trees": "Arbres décisionnels",
        "Run variants": "Analyser des variants",
        "Run a case": "Évaluer un cas",
        "Edit decision tree": "Modifier l’arbre décisionnel",
        "Edit workflow": "Modifier le flux de travail",
        "Add or remove genes, change a gene’s conditions, the age cutoff or Box A.":
            "Ajouter ou retirer des gènes, modifier les conditions d’un gène, le seuil d’âge ou l’encadré A.",
        "Nothing changes until you click Apply changes.":
            "Rien ne change avant d’avoir cliqué sur Appliquer les modifications.",
        "Add or remove genes, set or remove conditions for a gene, change the age cutoff or Box A. Your version becomes the rules used in Run variants.":
            "Ajouter ou retirer des gènes, définir ou retirer des conditions pour un gène, modifier le seuil d’âge ou l’encadré A. Cette version devient l’ensemble des règles utilisées dans Analyser des variants.",
        "Change questions and results, add or remove diagnoses, and edit targeted history findings and the guidance for unaffected individuals.":
            "Modifier les questions et les résultats, ajouter ou retirer des diagnostics, et modifier les antécédents ciblés et les conseils pour les personnes non atteintes.",
        "Change questions and results, add or remove diagnoses, edit targeted history findings and the guidance for unaffected individuals. Your version becomes the rules used in Run a case.":
            "Modifier les questions et les résultats, ajouter ou retirer des diagnostics, modifier les antécédents ciblés et les conseils pour les personnes non atteintes. Cette version devient l’ensemble des règles utilisées dans Évaluer un cas.",
        "Workflow name": "Nom du flux de travail",
        "e.g. Hospital X local workflow": "p. ex. Flux de travail local de l’hôpital X",
        "e.g. Hospital X hematology workflow": "p. ex. Flux de travail en hématologie de l’hôpital X",
        "Apply changes": "Appliquer les modifications",
        "Makes the run view follow your edited decision tree.": "La vue d’analyse suivra l’arbre décisionnel modifié.",
        "This does not save it; save it on this computer or download the file afterwards.":
            "Cela ne l’enregistre pas; l’enregistrer ensuite sur cet ordinateur ou télécharger le fichier.",
        "Cancel": "Annuler",
        "Discards your unapplied edits and keeps the active workflow as it was.":
            "Abandonne les modifications non appliquées et conserve le flux de travail actif tel quel.",
        "Open": "Ouvrir",
        "Makes this saved workflow the active one.": "Fait de ce flux de travail enregistré le flux actif.",
        "Make default": "Définir par défaut",
        "Stop using as default": "Ne plus utiliser par défaut",
        "This tab will open with the original TRIGGER workflow next time.":
            "Cet onglet s’ouvrira avec le flux de travail TRIGGER original la prochaine fois.",
        "Your saved workflow is kept.": "Le flux de travail enregistré est conservé.",
        "Delete": "Supprimer",
        "Removes this workflow from this browser.": "Retire ce flux de travail de ce navigateur.",
        "This cannot be undone.": "Cette action est irréversible.",
        "A downloaded copy of the file is not affected.": "Une copie téléchargée du fichier n’est pas touchée.",
        "Default": "Par défaut",
        "{x}<1>Open</1> <2>edited {d}</2>": "{1}<1>Ouvrir</1> <2>modifié le {2}</2>",
        "{x}<1>Default</1><2>Open</2> <3>edited {d}</3>": "{1}<1>Par défaut</1><2>Ouvrir</2> <3>modifié le {2}</3>",
        "{x}<1>Default</1> <2>edited {d}</2>": "{1}<1>Par défaut</1> <2>modifié le {2}</2>",
        "{x} <1>edited {d}</1>": "{1} <1>modifié le {2}</1>",

        // Local workflow: messages
        "Switched to the Original TRIGGER workflow.": "Retour au flux de travail TRIGGER original.",
        "Switched to the Original TRIGGER hematologic workflow.":
            "Retour au flux de travail hématologique TRIGGER original.",
        "Your default workflow will still open next time.":
            "Le flux de travail par défaut s’ouvrira quand même la prochaine fois.",
        "Use “Stop using as default” on it to change that.": "Utiliser « Ne plus utiliser par défaut » pour changer cela.",
        "Saved “{x}” on this computer.": "« {1} » est enregistré sur cet ordinateur.",
        "It is kept in this browser only and will be lost if browser data is cleared, so <1>download the file as well</1> to keep a permanent copy.":
            "Il est conservé uniquement dans ce navigateur et sera perdu si les données de navigation sont effacées; <1>télécharger aussi le fichier</1> pour conserver une copie permanente.",
        "download the file as well": "télécharger aussi le fichier",
        "download the file": "télécharger le fichier",
        "Changes applied.": "Modifications appliquées.",
        "The Run variants view now follows this workflow.":
            "La vue Analyser des variants suit maintenant ce flux de travail.",
        "The Run a case view now follows this workflow.": "La vue Évaluer un cas suit maintenant ce flux de travail.",
        "It is not saved yet: <1>download the file</1> to keep a permanent copy, and/or save it on this computer.":
            "Il n’est pas encore enregistré : <1>télécharger le fichier</1> pour conserver une copie permanente, ou l’enregistrer sur cet ordinateur.",
        "“{x}” will open automatically in this tab on this browser and computer.":
            "« {1} » s’ouvrira automatiquement dans cet onglet, dans ce navigateur et sur cet ordinateur.",
        "The original Solid Tumour section is not affected.":
            "La section originale Variants de tumeurs solides n’est pas touchée.",
        "The original Hematologic Malignancies section is not affected.":
            "La section originale Hémopathies malignes n’est pas touchée.",
        "If browser data is cleared the default is lost, so <1>download the file as well</1>.":
            "Si les données de navigation sont effacées, le flux par défaut est perdu; <1>télécharger aussi le fichier</1>.",
        "No default is set, so this tab will open with the original workflow next time.":
            "Aucun flux par défaut n’est défini; cet onglet s’ouvrira avec le flux de travail original la prochaine fois.",
        "Opened “{x}”.": "« {1} » est ouvert.",
        "Opened your default workflow “{x}”.": "Le flux de travail par défaut « {1} » est ouvert.",
        "Deleted “{x}” from this computer.": "« {1} » a été supprimé de cet ordinateur.",
        "Loaded “{x}” from file.": "« {1} » a été chargé à partir du fichier.",
        "Save it on this computer if you want it available next time.":
            "L’enregistrer sur cet ordinateur pour l’avoir la prochaine fois.",
        "Delete “{x}” from this computer?": "Supprimer « {1} » de cet ordinateur?",
        "(A downloaded copy of the file, if you have one, is not affected.)":
            "(Une copie téléchargée du fichier, s’il y en a une, n’est pas touchée.)",
        "That file is too large to be a workflow file.":
            "Ce fichier est trop volumineux pour être un fichier de flux de travail.",
        "That file could not be read as a workflow file.":
            "Ce fichier n’a pas pu être lu comme un fichier de flux de travail.",
        "That workflow file could not be loaded:": "Ce fichier de flux de travail n’a pas pu être chargé :",
        "That workflow file could not be loaded:<1/>": "Ce fichier de flux de travail n’a pas pu être chargé :<1/>",
        "This is not a workflow file.": "Ce n’est pas un fichier de flux de travail.",
        "This is not a TRIGGER solid-tumour workflow file.":
            "Ce n’est pas un fichier de flux de travail TRIGGER pour les tumeurs solides.",
        "This is not a TRIGGER hematologic workflow file.":
            "Ce n’est pas un fichier de flux de travail hématologique TRIGGER.",
        "This workflow file was made by a different version of the tool.":
            "Ce fichier de flux de travail a été créé par une autre version de l’outil.",
        "This browser did not allow the workflow to be saved (storage may be turned off, for example in a private window).":
            "Ce navigateur n’a pas permis d’enregistrer le flux de travail (le stockage est peut-être désactivé, par exemple dans une fenêtre privée).",
        "Use “Download file” instead.": "Utiliser plutôt « Télécharger le fichier ».",
        "Give your local workflow a name, so results and PDFs show which rules were used.":
            "Donner un nom au flux de travail local, afin que les résultats et les PDF indiquent les règles utilisées.",

        // Solid-tumour decision tree and editor
        "No →": "Non →",
        "Yes →": "Oui →",
        "<1>↓</1>Yes": "<1>↓</1>Oui",
        "<1>↓</1>No": "<1>↓</1>Non",
        "Is the variant in one of the following genes, or a known founder variant?":
            "Le variant se trouve-t-il dans l’un des gènes suivants, ou s’agit-il d’un variant fondateur connu?",
        "Is the variant in one of the following genes?": "Le variant se trouve-t-il dans l’un des gènes suivants?",
        "esophagogastric or colorectal cancer only": "cancer œsogastrique ou colorectal seulement",
        "non-small cell lung carcinoma only": "carcinome pulmonaire non à petites cellules seulement",
        "not renal (kidney) cancer": "sauf cancer du rein",
        "esophagogastric or colorectal cancer": "cancer œsogastrique ou colorectal",
        "non-small cell lung carcinoma": "carcinome pulmonaire non à petites cellules",
        "renal (kidney) cancer": "cancer du rein",
        "brain tumour": "tumeur cérébrale",
        "{x} only": "{1} seulement",
        "not {x}": "sauf {1}",
        "≤{n} y": "≤ {1} ans",
        "Only in esophagogastric or colorectal cancer.": "Seulement dans le cancer œsogastrique ou colorectal.",
        "Only in non-small cell lung carcinoma.": "Seulement dans le carcinome pulmonaire non à petites cellules.",
        "Excluding renal (kidney) cancer.": "À l’exclusion du cancer du rein.",
        "Only in {x}.": "Seulement dans : {1}.",
        "Excluding {x}.": "À l’exclusion de : {1}.",
        "Diagnosed at or below {n} years.": "Diagnostic à {1} ans ou moins.",
        "If not met: continue down the flowchart (founder variant, then clinical suspicion).":
            "Si non rempli : poursuivre l’algorithme (variant fondateur, puis suspicion clinique).",
        "If not met: refer to clinical judgement.": "Si non rempli : s’en remettre au jugement clinique.",
        "Asks: {t} Qualifies on Yes.": "Question : {1} Admissible si la réponse est Oui.",
        "§: {t}": "§ : {1}",
        "A gene with conditions is only on the list when they are met; each condition is asked as a yes/no question.":
            "Un gène assorti de conditions ne figure sur la liste que si elles sont remplies; chaque condition est posée sous forme de question oui/non.",
        "age not applied in brain tumour": "critère d’âge non appliqué : tumeur cérébrale",
        "age not applied in {x}": "critère d’âge non appliqué : {1}",
        "Go to step 5": "Passer à l’étape 5",
        "§ in brain tumour: the age criterion is not applied (goes straight to step 5).":
            "§ dans une tumeur cérébrale : le critère d’âge n’est pas appliqué (passe directement à l’étape 5).",
        "§ in {x}: the age criterion is not applied (goes straight to step 5).":
            "§ dans le contexte suivant : {1}; le critère d’âge n’est pas appliqué (passe directement à l’étape 5).",
        "Does the variant meet a criterion listed in Box A, or are there clinical suspicions for a germline origin?":
            "Le variant répond-il à un critère de l’encadré A, ou existe-t-il une suspicion clinique d’origine germinale?",
        "Genes on neither list (and main-list genes whose condition was not met) are asked whether there is any other clinical suspicion of a germline origin.":
            "Pour les gènes qui ne figurent sur aucune des listes (et ceux de la liste principale dont la condition n’est pas remplie), on demande s’il existe une autre suspicion clinique d’origine germinale.",
        "Box A": "Encadré A",
        "Differences from the built-in TRIGGER flowchart": "Différences par rapport à l’algorithme TRIGGER intégré",
        "None. This matches the built-in TRIGGER flowchart.": "Aucune. Identique à l’algorithme TRIGGER intégré.",
        "None. This matches the built-in hematologic flowcharts.":
            "Aucune. Identique aux algorithmes hématologiques intégrés.",
        "Differences from the built-in hematologic flowcharts":
            "Différences par rapport aux algorithmes hématologiques intégrés",
        "Recommendations here follow the active local workflow shown above.":
            "Les recommandations suivent ici le flux de travail local actif indiqué ci-dessus.",
        "Example: <1/> <2/>": "Exemple : <1/> <2/>",
        "A local workflow is an editable copy of the TRIGGER solid-tumour flowchart.":
            "Un flux de travail local est une copie modifiable de l’algorithme TRIGGER pour les tumeurs solides.",
        "A local workflow is an editable copy of the hematologic flowcharts.":
            "Un flux de travail local est une copie modifiable des algorithmes hématologiques.",
        "Workflows saved on this computer stay in this browser, and downloaded files stay wherever you keep them.":
            "Les flux de travail enregistrés sur cet ordinateur restent dans ce navigateur, et les fichiers téléchargés restent là où ils sont conservés.",
        "Nothing is sent anywhere.": "Rien n’est envoyé.",
        "Click a gene to change its conditions, notes or Box A criteria; × removes it. Changes reach the Run variants view only after <1>Apply changes</1>. The original Solid Tumour tab is never changed.":
            "Cliquer sur un gène pour modifier ses conditions, ses notes ou ses critères de l’encadré A; × le retire. Les changements ne s’appliquent à la vue Analyser des variants qu’après avoir cliqué sur <1>Appliquer les modifications</1>. L’onglet original Variants de tumeurs solides n’est jamais modifié.",
        "Edit the rule for §": "Modifier la règle de §",
        "Remove § from this list": "Retirer § de cette liste",
        "Remove §": "Retirer §",
        "Gene name, e.g. §": "Nom du gène, p. ex. §",
        "Add gene": "Ajouter le gène",
        "Was the patient ≤ <1/><2/> years old at the time of this diagnosis?":
            "Le patient avait-il ≤ <1/><2/> ans au moment de ce diagnostic?",
        "Age cutoff in years": "Seuil d’âge en années",
        "To edit Box A, click a gene in step 3.": "Pour modifier l’encadré A, cliquer sur un gène à l’étape 3.",
        "§: main gene list": "§ : liste principale de gènes",
        "§: age-dependent gene list": "§ : liste des gènes dépendants de l’âge",
        "Conditions": "Conditions",
        "With no conditions, a P/LP variant in § is recommended for germline confirmation in any tumour context.":
            "Sans condition, la confirmation germinale d’un variant P/PP de § est recommandée dans tout contexte tumoral.",
        "With conditions, every one must be met; each is asked as a yes/no question.":
            "Avec des conditions, toutes doivent être remplies; chacune est posée sous forme de question oui/non.",
        "+ Add condition": "+ Ajouter une condition",
        "Local note (optional)": "Note locale (facultative)",
        "Shown with this gene’s recommendation.": "Affichée avec la recommandation de ce gène.",
        "Remove from list": "Retirer de la liste",
        "Done": "Terminé",
        "Close": "Fermer",
        "Condition type": "Type de condition",
        "Only in a tumour type": "Seulement dans un type de tumeur",
        "Excluding a tumour type": "À l’exclusion d’un type de tumeur",
        "Age at diagnosis at or below": "Âge au diagnostic inférieur ou égal à",
        "Age at diagnosis at or below (years)": "Âge au diagnostic inférieur ou égal à (années)",
        "Custom yes/no question": "Question oui/non personnalisée",
        "Remove this condition": "Retirer cette condition",
        "Tumour type": "Type de tumeur",
        "e.g. breast cancer": "p. ex. cancer du sein",
        "e.g. brain tumour": "p. ex. tumeur cérébrale",
        "Asked as “Is this a/an [tumour type]?”":
            "Posée sous la forme « S’agit-il du type de tumeur suivant : [type de tumeur]? »",
        "The gene qualifies on Yes.": "Le gène est admissible si la réponse est Oui.",
        "The gene qualifies on No.": "Le gène est admissible si la réponse est Non.",
        "If a condition is not met": "Si une condition n’est pas remplie",
        "<1/> Continue down the flowchart (founder variant, then clinical suspicion)":
            "<1/> Poursuivre l’algorithme (variant fondateur, puis suspicion clinique)",
        "<1/> Refer to clinical judgement": "<1/> S’en remettre au jugement clinique",
        "Short title (optional)": "Titre court (facultatif)",
        "e.g. Family history": "p. ex. Antécédents familiaux",
        "Question": "Question",
        "Phrase it so that Yes means the gene qualifies":
            "Formuler la question de sorte que Oui signifie que le gène est admissible",
        "Criteria listed above the question (optional, one per line)":
            "Critères affichés au-dessus de la question (facultatif, un par ligne)",
        "Age-criterion exception (optional)": "Exception au critère d’âge (facultatif)",
        "A tumour type in which the age criterion is not applied. The variant goes straight to the Box A / clinical-suspicion question. Built-in example: TP53 in brain tumours.":
            "Type de tumeur pour lequel le critère d’âge n’est pas appliqué. Le variant passe directement à la question sur l’encadré A et la suspicion clinique. Exemple intégré : TP53 dans les tumeurs cérébrales.",
        "Box A criteria (optional, one per line)": "Critères de l’encadré A (facultatif, un par ligne)",
        "Additional contexts that support germline confirmation at any age. “Clinical suspicion of a germline origin” is always offered as well.":
            "Contextes supplémentaires appuyant la confirmation germinale à tout âge. « Suspicion clinique d’origine germinale » est toujours proposée également.",
        "Restore built-in rule": "Rétablir la règle intégrée",
        "Type a gene name first.": "Entrer d’abord un nom de gène.",
        "“{x}” is not a valid gene name (letters, numbers and hyphens only).":
            "« {1} » n’est pas un nom de gène valide (lettres, chiffres et traits d’union seulement).",
        "§ is already on this list.": "§ figure déjà sur cette liste.",
        "§ is on the age-dependent gene list; a gene can only be on one list, so remove it there first.":
            "§ figure sur la liste des gènes dépendants de l’âge; un gène ne peut figurer que sur une seule liste, il faut donc d’abord l’en retirer.",
        "§ is on the main gene list; a gene can only be on one list, so remove it there first.":
            "§ figure sur la liste principale de gènes; un gène ne peut figurer que sur une seule liste, il faut donc d’abord l’en retirer.",
        "§ is on the age-dependent gene list; remove it there first.":
            "§ figure sur la liste des gènes dépendants de l’âge; l’en retirer d’abord.",
        "§ is on the main gene list; remove it there first.":
            "§ figure sur la liste principale de gènes; l’en retirer d’abord.",
        "§ is not in the tool’s gene list. Please check the spelling. <1/>":
            "§ ne figure pas dans la liste de gènes de l’outil. Vérifier l’orthographe. <1/>",
        "Add § anyway": "Ajouter § quand même",
        "added": "ajouté",
        "edited": "modifié",
        "§ added to the main gene list.": "§ ajouté à la liste principale de gènes.",
        "§ added to the age-dependent gene list.": "§ ajouté à la liste des gènes dépendants de l’âge.",
        "§ removed from the main gene list.": "§ retiré de la liste principale de gènes.",
        "§ removed from the age-dependent gene list.": "§ retiré de la liste des gènes dépendants de l’âge.",
        "§ added to the age-dependent gene list ({t}), with {n} Box A criteria.":
            "§ ajouté à la liste des gènes dépendants de l’âge ({1}), avec critères de l’encadré A ({2}).",
        "§ added to the age-dependent gene list, with {n} Box A criteria.":
            "§ ajouté à la liste des gènes dépendants de l’âge, avec critères de l’encadré A ({1}).",
        "§ added to the age-dependent gene list ({t}).": "§ ajouté à la liste des gènes dépendants de l’âge ({1}).",
        "§ added to the main gene list ({t}).": "§ ajouté à la liste principale de gènes ({1}).",
        "age criterion not applied in {x}": "critère d’âge non appliqué : {1}",
        "The age cutoff must be a whole number of years between {n} and {n}.":
            "Le seuil d’âge doit être un nombre entier d’années entre {1} et {2}.",
        "Age cutoff changed from {n} to {n} years.": "Seuil d’âge passé de {1} à {2} ans.",
        "§ (main list): rule changed to {t}.": "§ (liste principale) : nouvelle règle : {1}.",
        "only in {x}": "seulement dans : {1}",
        "excluding {x}": "à l’exclusion de : {1}",
        "diagnosed at or below {n} years": "diagnostic à {1} ans ou moins",
        "“{x}” answered yes": "réponse Oui à « {1} »",
        "refer to clinical judgement if not met": "s’en remettre au jugement clinique si non rempli",
        "any tumour context, no conditions": "tout contexte tumoral, sans condition",
        "§: local note added.": "§ : note locale ajoutée.",
        "§: local note changed.": "§ : note locale modifiée.",
        "§: local note removed.": "§ : note locale retirée.",
        "§: age criterion not applied in {x}.": "§ : critère d’âge non appliqué : {1}.",
        "§: Box A criteria changed.": "§ : critères de l’encadré A modifiés.",
        "§: age-criterion exception removed.": "§ : exception au critère d’âge retirée.",
        "This gene is not on this list in the built-in TRIGGER flowchart.":
            "Ce gène ne figure pas sur cette liste dans l’algorithme TRIGGER intégré.",
        "This gene’s rule was changed from the built-in TRIGGER flowchart.":
            "La règle de ce gène diffère de l’algorithme TRIGGER intégré.",
        "Removed from the built-in list: {t}": "Retirés de la liste intégrée : {1}",
        "Put § back with its built-in rule": "Remettre § avec sa règle intégrée",
        "Workflow: <1>Original TRIGGER workflow</1> (the built-in TRIGGER solid-tumour flowchart, unchanged).":
            "Flux de travail : <1>Flux de travail TRIGGER original</1> (algorithme TRIGGER intégré pour les tumeurs solides, inchangé).",
        "Workflow: <1>Original TRIGGER hematologic workflow</1> (the built-in hematologic flowcharts, unchanged).":
            "Flux de travail : <1>Flux de travail hématologique TRIGGER original</1> (algorithmes hématologiques intégrés, inchangés).",
        "Workflow: <1>{x}</1> (custom local workflow, edited {d}).":
            "Flux de travail : <1>{1}</1> (flux de travail local personnalisé, modifié le {2}).",
        "Workflow: <1>{x}</1> (custom local workflow).":
            "Flux de travail : <1>{1}</1> (flux de travail local personnalisé).",
        "{n} differences from the built-in TRIGGER flowchart: <2/>":
            "{1} différences par rapport à l’algorithme TRIGGER intégré : <2/>",
        "{n} difference from the built-in TRIGGER flowchart: <2/>":
            "{1} différence par rapport à l’algorithme TRIGGER intégré : <2/>",
        "{n} differences from the built-in hematologic flowcharts: <2/>":
            "{1} différences par rapport aux algorithmes hématologiques intégrés : <2/>",
        "{n} difference from the built-in hematologic flowcharts: <2/>":
            "{1} différence par rapport aux algorithmes hématologiques intégrés : <2/>",
        "…and {n} more (see the decision tree).": "…et {1} de plus (voir l’arbre décisionnel).",
        "…and {n} more (see the decision trees).": "…et {1} de plus (voir les arbres décisionnels).",

        // Founder variants
        "Known Founder Variants": "Variants fondateurs connus",
        "A founder variant is more common in a particular population because it was passed down from a shared ancestor. The Solid Tumour Variants section and its Local Workflow recognise the variants below automatically, label them, and take this into account in the recommendation.":
            "Un variant fondateur est plus fréquent dans une population donnée parce qu’il a été transmis par un ancêtre commun. La section Variants de tumeurs solides et son flux de travail local reconnaissent automatiquement les variants ci-dessous, les signalent et en tiennent compte dans la recommandation.",
        "A name in parentheses is another name for the same variant. You can enter either one; the first is the name used in ClinVar.":
            "Un nom entre parenthèses est un autre nom du même variant. L’un ou l’autre peut être entré; le premier est celui utilisé dans ClinVar.",
        "Gene": "Gène",
        "Variant (cDNA)": "Variant (ADNc)",

        // Hematologic
        "Hereditary Hematologic Malignancy: Panel Selection": "Hémopathie maligne héréditaire : choix du panel",
        "Hereditary Hematologic Malignancy: Local Workflow": "Hémopathie maligne héréditaire : flux de travail local",
        "Select the patient's hematologic diagnosis and family history to see the recommended germline testing panel.":
            "Sélectionner le diagnostic hématologique et les antécédents familiaux du patient pour voir le panel de tests germinaux recommandé.",
        "Diagnosis": "Diagnostic",
        "Select diagnosis…": "Sélectionner un diagnostic…",
        "Bone marrow failure, or acute myeloid malignancy (AML, MDS) [2]":
            "Insuffisance médullaire ou hémopathie myéloïde aiguë (LMA, SMD) [2]",
        "Myeloproliferative neoplasm (ET, PV, PMF, CMML) [3]": "Néoplasme myéloprolifératif (TE, PV, MFP, LMMC) [3]",
        "Bone marrow failure, or acute myeloid malignancy (AML, MDS)":
            "Insuffisance médullaire ou hémopathie myéloïde aiguë (LMA, SMD)",
        "Myeloproliferative neoplasm (ET, PV, PMF, CMML)": "Néoplasme myéloprolifératif (TE, PV, MFP, LMMC)",
        "Lymphoma (Hodgkin, non-Hodgkin)": "Lymphome (hodgkinien, non hodgkinien)",
        "Acute lymphoblastic leukemia (ALL)": "Leucémie aiguë lymphoblastique (LAL)",
        "CLL, myeloma (other lymphoid)": "LLC, myélome (autres hémopathies lymphoïdes)",
        "Unaffected individual or donor (no personal hematologic diagnosis)":
            "Personne non atteinte ou donneur (aucun diagnostic hématologique personnel)",
        "Definitions": "Définitions",
        "<1>a</1>Hematologic diagnosis: any myeloid malignancy, lymphoid malignancy, or bone marrow failure.":
            "<1>a</1>Diagnostic hématologique : toute hémopathie maligne myéloïde ou lymphoïde, ou insuffisance médullaire.",
        "Hematologic diagnosis: any myeloid malignancy, lymphoid malignancy, or bone marrow failure.":
            "Diagnostic hématologique : toute hémopathie maligne myéloïde ou lymphoïde, ou insuffisance médullaire.",
        "<1>2</1>AML excluding de novo AML with core binding factor t(8;21) or inv(16), and APL t(15;17).":
            "<1>2</1>LMA, à l’exclusion de la LMA de novo à core binding factor t(8;21) ou inv(16) et de la LAP t(15;17).",
        "<1>3</1>MPN includes ET, PV, PMF, CMML.": "<1>3</1>Les NMP comprennent la TE, la PV, la MFP et la LMMC.",
        "<1>*</1>Confirm the 73-gene Comprehensive Cancer Panel covers the NSGC minimum myeloid gene list, IKZF1/PAX5/ETV6 (ALL) and POT1 (CLL/lymphoma with family melanoma, glioma or angiosarcoma); otherwise order a custom panel. See “Items to confirm locally”.":
            "<1>*</1>Confirmer que le panel complet de 73 gènes couvre la liste minimale de gènes myéloïdes de la NSGC, IKZF1/PAX5/ETV6 (LAL) et POT1 (LLC ou lymphome avec antécédents familiaux de mélanome, de gliome ou d’angiosarcome); sinon, demander un panel personnalisé. Voir « Éléments à confirmer localement ».",
        "Confirm the 73-gene Comprehensive Cancer Panel covers the NSGC minimum myeloid gene list, IKZF1/PAX5/ETV6 (ALL) and POT1 (CLL/lymphoma with family melanoma, glioma or angiosarcoma); otherwise order a custom panel. See “Items to confirm locally”.":
            "Confirmer que le panel complet de 73 gènes couvre la liste minimale de gènes myéloïdes de la NSGC, IKZF1/PAX5/ETV6 (LAL) et POT1 (LLC ou lymphome avec antécédents familiaux de mélanome, de gliome ou d’angiosarcome); sinon, demander un panel personnalisé. Voir « Éléments à confirmer localement ».",
        "Box 2: Somatic (bone marrow / blood NGS) findings. Consider germline testing at any age":
            "Encadré 2 : résultats somatiques (SNG sur moelle osseuse ou sang). Envisager un test germinal à tout âge",
        "P/LP variant in a predisposition gene (e.g. ANKRD26, CEBPA, DDX41, ETV6, GATA2, RUNX1, SAMD9/9L, TERC, TERT), especially if it persists in remission: order the IBMF panel (195 genes).":
            "Variant P/PP dans un gène de prédisposition (p. ex. ANKRD26, CEBPA, DDX41, ETV6, GATA2, RUNX1, SAMD9/9L, TERC, TERT), surtout s’il persiste en rémission : demander le panel IBMF (195 gènes).",
        "DDX41: two or more DDX41 variants can be presumed germline. Offer confirmation; if not confirmed, document possible germline origin.":
            "DDX41 : deux variants DDX41 ou plus peuvent être présumés germinaux. Offrir une confirmation; si elle n’est pas faite, consigner l’origine germinale possible.",
        "CEBPA: biallelic or N-terminal (5′) variant.": "CEBPA : variant biallélique ou N-terminal (5′).",
        "High tumour mutational burden / hypermutated: MMR genes and MBD4 (CMMRD, Lynch, MBD4 deficiency).":
            "Charge mutationnelle tumorale élevée / hypermutation : gènes MMR et MBD4 (CMMRD, Lynch, déficit en MBD4).",
        "§: decide with an MDT including genetics, using age, personal and family history.":
            "§ : décider en équipe multidisciplinaire incluant la génétique, selon l’âge et les antécédents personnels et familiaux.",
        "Single LOF variant in MPL or CSF3R in MPN: interpret with phenotype (may be recessive carrier status).":
            "Un seul variant avec perte de fonction dans MPL ou CSF3R dans un NMP : interpréter selon le phénotype (peut correspondre à un statut de porteur récessif).",
        "A negative somatic panel does not exclude HHM (misses deletions, intronic GATA2, ANKRD26 5′UTR, non-panel genes).":
            "Un panel somatique négatif n’exclut pas une HHM (il ne détecte pas les délétions, les variants introniques de GATA2, la région 5′UTR d’ANKRD26 ni les gènes hors panel).",
        "Items to confirm locally": "Éléments à confirmer localement",
        "Does the Comprehensive Cancer Panel include the NSGC minimum myeloid list (ANKRD26, CEBPA, DDX41, DKC1, ELANE, ERCC6L2, ETV6, GATA2, MBD4, MLH1, MSH2, MSH6, PMS2, RPS19, RTEL1, RUNX1, SAMD9, SAMD9L, SBDS, TERC, TERT, TINF2, TP53), the ALL genes IKZF1, PAX5 and ETV6, and POT1?":
            "Le panel complet comprend-il la liste minimale de gènes myéloïdes de la NSGC (ANKRD26, CEBPA, DDX41, DKC1, ELANE, ERCC6L2, ETV6, GATA2, MBD4, MLH1, MSH2, MSH6, PMS2, RPS19, RTEL1, RUNX1, SAMD9, SAMD9L, SBDS, TERC, TERT, TINF2, TP53), les gènes de LAL IKZF1, PAX5 et ETV6, et POT1?",
        "Do the IBMF and comprehensive panels detect CNVs, deep intronic GATA2 and ANKRD26 5′UTR variants?":
            "Les panels IBMF et complet détectent-ils les CNV, les variants introniques profonds de GATA2 et les variants 5′UTR d’ANKRD26?",
        "References": "Références",
        "Based on the hereditary hematologic malignancy (HHM) flowcharts, informed by NSGC 2025, UKCGG/CanGene-CanVar 2026 and 2023, ASCO 2024 and Park 2022 (see References above).":
            "Fondé sur les algorithmes d’hémopathie maligne héréditaire (HHM), appuyés par la NSGC 2025, l’UKCGG/CanGene-CanVar 2026 et 2023, l’ASCO 2024 et Park 2022 (voir les références ci-dessus).",
        "Each diagnosis starts at its first question; follow Yes or No to a result.":
            "Chaque diagnostic commence par sa première question; suivre Oui ou Non jusqu’à un résultat.",
        "Family history": "Antécédents familiaux",
        "Personal history": "Antécédents personnels",
        "Personal or somatic trigger": "Élément déclencheur personnel ou somatique",
        "Somatic findings": "Résultats somatiques",
        "Is there a family history of a shared clinical presentation / hematologic diagnosis in a 1st/2nd-degree relative, or at least two relatives on the same side with any hematologic diagnosis?":
            "Existe-t-il des antécédents familiaux de présentation clinique ou de diagnostic hématologique commun chez un apparenté du 1er ou 2e degré, ou au moins deux apparentés du même côté ayant un diagnostic hématologique quelconque?",
        "Is there a family history of a hematologic diagnosis in a 1st/2nd-degree relative, or in two or more relatives on the same side?":
            "Existe-t-il des antécédents familiaux de diagnostic hématologique chez un apparenté du 1er ou 2e degré, ou chez deux apparentés ou plus du même côté?",
        "Was the bone marrow failure or acute myeloid malignancy diagnosed before age 50?":
            "L’insuffisance médullaire ou l’hémopathie myéloïde aiguë a-t-elle été diagnostiquée avant 50 ans?",
        "Is any of the personal triggers above, or a Box 2 somatic finding, present?":
            "L’un des éléments déclencheurs personnels ci-dessus, ou un résultat somatique de l’encadré 2, est-il présent?",
        "Is there a non-canonical JAK2, MPL, or SH2B3 variant?": "Y a-t-il un variant non canonique de JAK2, MPL ou SH2B3?",
        "Do the hematologic diagnoses in the family include at least two 1st/2nd-degree relatives with lymphoma?":
            "Les diagnostics hématologiques dans la famille comprennent-ils au moins deux apparentés du 1er ou 2e degré atteints d’un lymphome?",
        "Does the patient have a personal history of immunodeficiency / recurrent infections?":
            "Le patient a-t-il des antécédents personnels d’immunodéficience ou d’infections récurrentes?",
        "Does the patient have a personal history of hypodiploid ALL or immunodeficiency?":
            "Le patient a-t-il des antécédents personnels de LAL hypodiploïde ou d’immunodéficience?",
        "Cytogenetic abnormalities in chromosome 7": "Anomalies cytogénétiques du chromosome 7",
        "Hypocellular bone marrow": "Moelle osseuse hypocellulaire",
        "Persistent cytopenias or thrombocytopenia": "Cytopénies ou thrombopénie persistantes",
        "Immunodeficiency": "Immunodéficience",
        "Pulmonary or hepatic fibrosis": "Fibrose pulmonaire ou hépatique",
        "Mucocutaneous findings": "Manifestations cutanéomuqueuses",
        "Congenital anomalies": "Anomalies congénitales",
        "Inordinate toxicities from chemotherapy or radiation":
            "Toxicité excessive de la chimiothérapie ou de la radiothérapie",
        "Multiple cancer diagnoses": "Diagnostics de cancer multiples",
        "A Box 2 somatic finding (see Box 2 below)": "Un résultat somatique de l’encadré 2 (voir l’encadré 2 ci-dessous)",
        "Testing not required": "Test non requis",
        "Testing recommended": "Test recommandé",
        "<1>Testing recommended:</1> {t}": "<1>Test recommandé :</1> {1}",
        "IBMF panel (195 genes)": "Panel IBMF (195 gènes)",
        "Comprehensive Cancer Panel (73 genes)": "Panel oncologique complet (73 gènes)",
        "Custom panel": "Panel personnalisé",
        "Custom panel ({t})": "Panel personnalisé ({1})",
        "Custom panel: {t}": "Panel personnalisé : {1}",
        "MPN genes + Comprehensive Cancer Panel (73 genes)": "gènes de NMP + panel oncologique complet (73 gènes)",
        "Lymphoma genes + Comprehensive Cancer Panel (73 genes)": "gènes de lymphome + panel oncologique complet (73 gènes)",
        "Immunodeficiency genes + Comprehensive Cancer Panel (73 genes)":
            "gènes d’immunodéficience + panel oncologique complet (73 gènes)",
        "ALL + immunodeficiency genes + Comprehensive Cancer Panel (73 genes)":
            "gènes de LAL et d’immunodéficience + panel oncologique complet (73 gènes)",
        "Testing is not required: low likelihood of HHM.": "Test non requis : faible probabilité d’HHM.",
        "Targeted personal and family history": "Antécédents personnels et familiaux ciblés",
        "Check any finding in the patient or a blood relative.":
            "Cocher tout élément présent chez le patient ou un parent de sang.",
        "The associated genes or syndromes are listed with the recommendation.":
            "Les gènes ou syndromes associés sont indiqués avec la recommandation.",
        "Easy bleeding or bruising / lifelong thrombocytopenia":
            "Saignements ou ecchymoses faciles / thrombopénie depuis toujours",
        "Recurrent or persistent infections / immunodeficiency": "Infections récurrentes ou persistantes / immunodéficience",
        "Hearing loss": "Perte auditive",
        "Skin or hair findings (pigment changes, eczema, early greying, nail dysplasia)":
            "Manifestations cutanées ou capillaires (changements de pigmentation, eczéma, grisonnement précoce, dysplasie unguéale)",
        "Pulmonary fibrosis or liver disease (self or family)": "Fibrose pulmonaire ou maladie du foie (patient ou famille)",
        "Persistent or unexplained cytopenias, macrocytosis, past transfusions, or cytopenias that resolved on their own":
            "Cytopénies persistantes ou inexpliquées, macrocytose, transfusions antérieures ou cytopénies résolues spontanément",
        "Prior cancer, multiple primaries, or excess chemotherapy/radiation toxicity":
            "Cancer antérieur, tumeurs primitives multiples ou toxicité excessive de la chimiothérapie ou de la radiothérapie",
        "Family solid tumours: early-onset / LFS pattern; melanoma, glioma, cardiac angiosarcoma; colorectal or brain tumours":
            "Tumeurs solides dans la famille : apparition précoce ou profil de Li-Fraumeni; mélanome, gliome, angiosarcome cardiaque; tumeurs colorectales ou cérébrales",
        "Consanguinity; adoption or limited family history": "Consanguinité; adoption ou antécédents familiaux limités",
        "DDX41 pattern: older male, hypocellular marrow, normal karyotype, earlier cytopenias (family history often absent)":
            "Profil DDX41 : homme âgé, moelle hypocellulaire, caryotype normal, cytopénies antérieures (antécédents familiaux souvent absents)",
        "Bloom syndrome": "syndrome de Bloom",
        "A-T": "ataxie-télangiectasie",
        "Telomere biology disorders": "maladies de la biologie des télomères",
        "Fanconi anemia": "anémie de Fanconi",
        "Diamond-Blackfan anemia": "anémie de Diamond-Blackfan",
        "Shwachman-Diamond syndrome": "syndrome de Shwachman-Diamond",
        "RASopathies": "RASopathies",
        "LFS": "syndrome de Li-Fraumeni",
        "CMMRD/Lynch": "CMMRD/Lynch",
        "Unaffected individuals and donors": "Personnes non atteintes et donneurs",
        "Known familial P/LP variant: offer targeted testing.": "Variant P/PP familial connu : offrir un test ciblé.",
        "Relative has a bone marrow variant suspicious for germline: confirm in the proband first where possible. If confirmation is not possible (e.g. DDX41), targeted testing can be offered from the somatic report after counselling.":
            "Un apparenté est porteur, dans la moelle osseuse, d’un variant évoquant une origine germinale : confirmer d’abord chez le cas index si possible. Si la confirmation est impossible (p. ex. DDX41), un test ciblé peut être offert à partir du rapport somatique après un conseil génétique.",
        "Offer panel testing (by family diagnoses) when a 1st-degree relative meets criteria but is unavailable, or there are ≥2 acute leukemias, MDS or BMF on the same side.":
            "Offrir un panel (selon les diagnostics familiaux) lorsqu’un apparenté du 1er degré répond aux critères mais n’est pas disponible, ou en présence de ≥ 2 leucémies aiguës, SMD ou insuffisances médullaires du même côté.",
        "Related HSCT donor candidates: offer testing for the familial variant. If transplant is urgent, test recipient and donors concurrently. Carriers are generally not used as donors when alternatives exist.":
            "Donneurs apparentés potentiels pour une greffe de cellules souches hématopoïétiques : offrir le test du variant familial. Si la greffe est urgente, tester le receveur et les donneurs en même temps. Les porteurs ne sont généralement pas retenus comme donneurs lorsqu’il existe d’autres options.",
        "Adult-onset genes (e.g. DDX41): testing of minors is generally deferred.":
            "Gènes à manifestation adulte (p. ex. DDX41) : le test des mineurs est généralement reporté.",
        "If somatic reversion is suspected in the family (e.g. monosomy 7 in a young relative, cytopenias that resolved spontaneously), test unaffected relatives on skin, not blood.":
            "Si une réversion somatique est soupçonnée dans la famille (p. ex. monosomie 7 chez un jeune apparenté, cytopénies résolues spontanément), tester les apparentés non atteints sur la peau et non sur le sang.",
        "Specimen type": "Type d’échantillon",
        "Check all that apply.": "Cocher tout ce qui s’applique.",
        "If a skin-biopsy or buccal scenario is present alongside a blood scenario, the skin biopsy or buccal swab is preferred.":
            "Si une situation nécessitant une biopsie cutanée ou un frottis buccal coexiste avec une situation permettant le sang, la biopsie cutanée ou le frottis buccal est à privilégier.",
        "Patient had an allogeneic (donor) stem cell transplant":
            "Le patient a reçu une allogreffe (donneur) de cellules souches",
        "Active leukemia (AML/MDS, ALL), MPN, or bone marrow failure (BMF), with testing performed out of country (OOC)":
            "Leucémie active (LMA/SMD, LAL), NMP ou insuffisance médullaire, avec test effectué à l’extérieur du pays",
        "Active lymphoid malignancy, stage IV with bone marrow involvement":
            "Hémopathie lymphoïde maligne active, stade IV avec atteinte de la moelle osseuse",
        "Active lymphoma (stage I, II, III), with testing performed out of country (OOC)":
            "Lymphome actif (stade I, II ou III), avec test effectué à l’extérieur du pays",
        "Hematologic malignancy now in remission": "Hémopathie maligne maintenant en rémission",
        "Chronic leukemia, myeloma, or other hematologic disorder (e.g. MGUS, lymphocytosis), with testing performed in Ontario (ON)":
            "Leucémie chronique, myélome ou autre trouble hématologique (p. ex. MGUS, lymphocytose), avec test effectué en Ontario",
        "Patient had an autologous stem cell transplant": "Le patient a reçu une autogreffe de cellules souches",
        "Case summary": "Résumé du cas",
        "If performing germline testing, make sure the following genes or syndromes are covered, based on targeted history:":
            "Si un test germinal est effectué, s’assurer que les gènes ou syndromes suivants sont couverts, selon les antécédents ciblés :",
        "Also noted for genetics review:": "Également noté pour l’évaluation en génétique :",
        "Recommended specimen:": "Échantillon recommandé :",
        "Recommended specimen": "Échantillon recommandé",
        "Skin biopsy (cultured fibroblasts)": "Biopsie cutanée (fibroblastes en culture)",
        "Buccal swab": "Frottis buccal",
        "Peripheral blood": "Sang périphérique",
        "Counsel the patient that testing may need to be repeated on a skin biopsy.":
            "Informer le patient qu’il pourrait être nécessaire de répéter le test sur une biopsie cutanée.",
        "Preferred over the other selected specimen scenario(s).":
            "À privilégier par rapport aux autres situations sélectionnées.",
        "Targeted history": "Antécédents ciblés",
        "Specimen scenario(s)": "Situation(s) liée(s) à l’échantillon",
        "Refer to clinical judgement. {x}": "S’en remettre au jugement clinique. {1}",
        "<1>Refer to clinical judgement</1>: {x}": "<1>S’en remettre au jugement clinique</1> : {1}",

        // Hematologic local workflow editor
        "Click <1>Edit</1> on any question or result to change it. A result can become a new question, and a question can be replaced by a result. Changes reach Run a case only after <2>Apply changes</2>. The original Hematologic Malignancies section is never changed.":
            "Cliquer sur <1>Modifier</1> à côté d’une question ou d’un résultat pour le changer. Un résultat peut devenir une nouvelle question, et une question peut être remplacée par un résultat. Les changements ne s’appliquent à la vue Évaluer un cas qu’après avoir cliqué sur <2>Appliquer les modifications</2>. La section originale Hémopathies malignes n’est jamais modifiée.",
        "Diagnosis name": "Nom du diagnostic",
        "Remove this diagnosis": "Retirer ce diagnostic",
        "First step <1/>": "Première étape <1/>",
        "Edit first step": "Modifier la première étape",
        "Edit step": "Modifier l’étape",
        "Edit": "Modifier",
        "New diagnosis, e.g. Histiocytic neoplasm": "Nouveau diagnostic, p. ex. néoplasme histiocytaire",
        "Add diagnosis": "Ajouter le diagnostic",
        "Finding": "Élément",
        "Genes or syndromes, comma-separated": "Gènes ou syndromes, séparés par des virgules",
        "Genes or syndromes": "Gènes ou syndromes",
        "Remove this finding": "Retirer cet élément",
        "+ Add finding": "+ Ajouter un élément",
        "One point per line.": "Un point par ligne.",
        "{t}: first step": "{1} : première étape",
        "{t}: edit step": "{1} : modifier l’étape",
        "This step is": "Cette étape est",
        "<1/> A Yes/No question": "<1/> Une question oui/non",
        "<1/> Testing recommended: a panel": "<1/> Test recommandé : un panel",
        "<1/> Testing not required": "<1/> Test non requis",
        "A Yes/No question": "Une question oui/non",
        "Note shown under the question (optional)": "Note affichée sous la question (facultative)",
        "Panel": "Panel",
        "Choose or type a panel name": "Choisir ou entrer un nom de panel",
        "Details (optional, e.g. genes to add to a custom panel)":
            "Détails (facultatif, p. ex. gènes à ajouter à un panel personnalisé)",
        "Explanation (optional)": "Explication (facultative)",
        "Both answers lead to “Testing not required” until you edit them in the tree.":
            "Les deux réponses mènent à « Test non requis » jusqu’à leur modification dans l’arbre.",
        "Enter the question.": "Entrer la question.",
        "Enter or choose a panel.": "Entrer ou choisir un panel.",
        "Removed built-in diagnoses: {t}": "Diagnostics intégrés retirés : {1}",
        "Put it back with its built-in flowchart": "Le remettre avec son algorithme intégré",
        "{t} ↺": "{1} ↺",
        "{t} removed.": "{1} : retiré.",
        "{t} added.": "{1} : ajouté.",
        "Type a diagnosis name first.": "Entrer d’abord un nom de diagnostic.",
        "That diagnosis is already in the workflow.": "Ce diagnostic figure déjà dans le flux de travail.",
        "“{t}” renamed to “{x}”.": "« {1} » renommé « {2} ».",
        "{t}, {h}: {t} changed to {t}.": "{1}, {2} : « {3} » remplacé par « {4} ».",
        "{t}, {h}: question “{t}” changed.": "{1}, {2} : question « {3} » modifiée.",
        "refer to clinical judgement": "s’en remettre au jugement clinique",
        "testing not required": "test non requis",
        "Targeted history finding changed: {t}.": "Antécédent ciblé modifié : {1}.",
        "Targeted history finding removed: {t}.": "Antécédent ciblé retiré : {1}.",
        "Targeted history finding added: {t}.": "Antécédent ciblé ajouté : {1}.",
        "Guidance for unaffected individuals and donors changed.":
            "Conseils pour les personnes non atteintes et les donneurs modifiés.",
        "Replacing this question with a result removes the question and every step after it. Continue?":
            "Remplacer cette question par un résultat supprime la question et toutes les étapes qui suivent. Continuer?",
        "Remove “{t}” and its flowchart from this workflow?": "Retirer « {1} » et son algorithme de ce flux de travail?",

        // Validation messages
        "Workflow name {v}": "Nom du flux de travail : {1}",
        "Age cutoff must be a whole number of years between {n} and {n}.":
            "Le seuil d’âge doit être un nombre entier d’années entre {1} et {2}.",
        "The main gene list is missing.": "La liste principale de gènes est manquante.",
        "The age-dependent gene list is missing.": "La liste des gènes dépendants de l’âge est manquante.",
        "The main gene list has too many genes.": "La liste principale de gènes contient trop de gènes.",
        "The age-dependent gene list has too many genes.": "La liste des gènes dépendants de l’âge contient trop de gènes.",
        "Main gene list entry {n} is not valid.": "Liste principale de gènes, entrée {1} : non valide.",
        "Age-dependent gene list entry {n} is not valid.": "Liste des gènes dépendants de l’âge, entrée {1} : non valide.",
        "Main gene list entry {n}: \"{x}\" is not a valid gene name.":
            "Liste principale de gènes, entrée {1} : « {2} » n’est pas un nom de gène valide.",
        "Age-dependent gene list entry {n}: \"{x}\" is not a valid gene name.":
            "Liste des gènes dépendants de l’âge, entrée {1} : « {2} » n’est pas un nom de gène valide.",
        "§ appears more than once; a gene can only be in one list.":
            "§ figure plus d’une fois; un gène ne peut figurer que sur une seule liste.",
        "§: conditions must be a list.": "§ : les conditions doivent former une liste.",
        "§: unknown outcome for an unmet condition.": "§ : résultat inconnu pour une condition non remplie.",
        "§ condition {n} has an unknown type.": "§, condition {1} : type inconnu.",
        "§ condition {n} tumour type {v}": "§, condition {1}, type de tumeur : {2}",
        "§ condition {n} question {v}": "§, condition {1}, question : {2}",
        "§ condition {n} title {v}": "§, condition {1}, titre : {2}",
        "§ condition {n} age must be a whole number of years between {n} and {n}.":
            "§, condition {1} : l’âge doit être un nombre entier d’années entre {2} et {3}.",
        "§ condition {n} criterion {v}": "§, condition {1}, critères : {2}",
        "§ condition {n} criterion {n} {v}": "§, condition {1}, critère {2} : {3}",
        "§ note {v}": "§, note : {1}",
        "§ age-criterion exception {v}": "§, exception au critère d’âge : {1}",
        "§ Box A criterion {v}": "§, critères de l’encadré A : {1}",
        "§ Box A criterion {n} {v}": "§, critère {1} de l’encadré A : {2}",
        "Unaffected guidance {v}": "Conseils aux personnes non atteintes : {1}",
        "Unaffected guidance: {v}": "Conseils aux personnes non atteintes : {1}",
        "Unaffected guidance {n} {v}": "Conseils aux personnes non atteintes, point {1} : {2}",
        "The workflow needs at least one diagnosis.": "Le flux de travail doit comprendre au moins un diagnostic.",
        "The workflow has too many diagnoses (maximum {n}).":
            "Le flux de travail comprend trop de diagnostics (maximum {1}).",
        "{x}: a step is missing.": "{1} : une étape est manquante.",
        "{x}: unknown step type.": "{1} : type d’étape inconnu.",
        "{x}: clinical judgement text {v}": "{1}, texte du jugement clinique : {2}",
        "{x}: panel name {v}": "{1}, nom du panel : {2}",
        "{x}: panel details {v}": "{1}, détails du panel : {2}",
        "{x}: question title {v}": "{1}, titre de la question : {2}",
        "{x}: question {v}": "{1}, question : {2}",
        "{x}: criterion {n} {v}": "{1}, critère {2} : {3}",
        "{x}: criterion {v}": "{1}, critères : {2}",
        "{x}: criterion: {v}": "{1}, critères : {2}",
        "{x}: note {v}": "{1}, note : {2}",
        "{x}: too many questions in a row (maximum {n}).": "{1} : trop de questions à la suite (maximum {2}).",
        "Diagnosis {n} name {v}": "Diagnostic {1}, nom : {2}",
        "{x}: invalid or repeated identifier.": "{1} : identifiant non valide ou répété.",
        "Targeted history finding {n}: invalid or repeated identifier.":
            "Antécédent ciblé {1} : identifiant non valide ou répété.",
        "Targeted history finding {n} {v}": "Antécédent ciblé {1} : {2}",
        "Targeted history findings {v}": "Antécédents ciblés : {1}",
        "{x} gene {v}": "{1}, gènes : {2}",
        "{x} gene {n} {v}": "{1}, gène {2} : {3}",
        "Finding gene {n} {v}": "Élément, gène {1} : {2}",
        "is required.": "élément obligatoire.",
        "must be text.": "doit être du texte.",
        "must be a list.": "doit être une liste.",
        "is too long (maximum {n} characters).": "trop long (maximum {1} caractères).",
        "has too many entries (maximum {n}).": "trop d’entrées (maximum {1}).",
        "too many entries (maximum {n}).": "trop d’entrées (maximum {1}).",

        // Eligibility: general criteria (CCO v4.0)
        "Empirical evidence or an established risk model estimates a ≥ 5% likelihood of a P/LP variant":
            "Des données empiriques ou un modèle de risque établi estiment à ≥ 5 % la probabilité d’un variant P/PP",
        "A blood relative has a known P/LP variant in a cancer susceptibility gene on the approved gene list":
            "Un parent de sang est porteur d’un variant P/PP connu dans un gène de prédisposition au cancer figurant sur la liste de gènes approuvée",
        "Testing would aid systemic therapy planning: the patient may benefit from a targeted therapy based on germline variant status and meets all other criteria for that therapy":
            "Le test aiderait à planifier le traitement systémique : le patient pourrait bénéficier d’un traitement ciblé selon son statut germinal et répond à tous les autres critères de ce traitement",
        "Previously uninformative testing was done with older methods (e.g. single-gene, no del/dup analysis) and updated testing has a reasonable likelihood of clinical benefit":
            "Un test antérieur non informatif a été réalisé avec des méthodes plus anciennes (p. ex. un seul gène, sans analyse des délétions et duplications) et un test à jour a une probabilité raisonnable d’apporter un bénéfice clinique",
        "Carrier of reproductive age, or planning a pregnancy, for a gene linked to an autosomal recessive condition: consider actionability, consanguinity, founder variants, carrier frequency, and penetrance; full testing of the gene is offered to the other genetic contributor":
            "Porteur en âge de procréer, ou planifiant une grossesse, pour un gène lié à une maladie autosomique récessive : tenir compte de la possibilité d’intervention, de la consanguinité, des variants fondateurs, de la fréquence des porteurs et de la pénétrance; l’analyse complète du gène est offerte à l’autre contributeur génétique",
        "Clinical judgement supports testing in a family suspicious for hereditary risk, even when established criteria are not met":
            "Le jugement clinique appuie le test dans une famille où l’on soupçonne un risque héréditaire, même si les critères établis ne sont pas remplis",
        "A clinically significant IHC deficiency (e.g. mismatch repair loss) suggests a hereditary cancer syndrome":
            "Un déficit cliniquement significatif à l’immunohistochimie (IHC) (p. ex. perte d’une protéine de réparation des mésappariements) évoque un syndrome de cancer héréditaire",
        "A clinically significant variant identified on a tumour/somatic molecular report warrants confirmatory germline testing":
            "Un variant cliniquement significatif signalé dans un rapport moléculaire tumoral (somatique) justifie un test germinal de confirmation",

        // Eligibility: breast, ovarian, prostate, biliary tract, pancreatic
        "Personal history of breast cancer ≤ 50y": "Antécédents personnels de cancer du sein à ≤ 50 ans",
        "Breast cancer at any age that is triple negative invasive, OR ≥ 2 primary (non-recurrent) breast cancers, OR breast cancer in a person assigned male at birth":
            "Cancer du sein à tout âge qui est invasif triple négatif, OU ≥ 2 cancers du sein primitifs (non récidivants), OU cancer du sein chez une personne de sexe masculin assigné à la naissance",
        "Invasive epithelial ovarian cancer (any grade), fallopian tube cancer, or primary peritoneal cancer (any age)":
            "Cancer épithélial invasif de l’ovaire (tout grade), cancer de la trompe de Fallope ou cancer péritonéal primitif (à tout âge)",
        "Exocrine pancreatic cancer (any age)": "Cancer exocrine du pancréas (à tout âge)",
        "Biliary tract cancer, e.g. cholangiocarcinoma or gallbladder cancer (any age)":
            "Cancer des voies biliaires, p. ex. cholangiocarcinome ou cancer de la vésicule biliaire (à tout âge)",
        "Prostate cancer ≤ 50y": "Cancer de la prostate à ≤ 50 ans",
        "High-risk prostate cancer (any age): metastatic; OR high-risk locally advanced with ≥ 1 of T3 or higher staging, Grade Group 4 or 5 (Gleason 8–10), lymph node involvement, or PSA ≥ 20":
            "Cancer de la prostate à haut risque (à tout âge) : métastatique; OU localement avancé à haut risque avec ≥ 1 des éléments suivants : stade T3 ou plus, groupe de grade 4 ou 5 (Gleason 8 à 10), atteinte ganglionnaire ou APS ≥ 20",
        "Breast or prostate cancer (any age) with ≥ 1 FDR/SDR whose cancer meets any criterion above, OR ≥ 2 FDR/SDR with prostate and/or breast cancer (any age or stage)":
            "Cancer du sein ou de la prostate (à tout âge) avec ≥ 1 apparenté du 1er ou 2e degré dont le cancer répond à l’un des critères ci-dessus, OU ≥ 2 apparentés du 1er ou 2e degré atteints d’un cancer de la prostate et/ou du sein (à tout âge ou stade)",

        // Eligibility: colorectal, polyposis, Lynch
        "Personal history of colorectal cancer ≤ 50y": "Antécédents personnels de cancer colorectal à ≤ 50 ans",
        "Personal history of endometrial cancer ≤ 50y": "Antécédents personnels de cancer de l’endomètre à ≤ 50 ans",
        "Mismatch repair (MMR) deficient tumour (any age): MSH2, MSH6, or isolated PMS2 IHC-deficient Lynch tumour (excluding sebaceous neoplasm); OR MLH1 ± PMS2 IHC-deficient Lynch tumour with unmethylated MLH1 promoter (for colorectal tumours, also absence of BRAF V600E)":
            "Tumeur avec déficit de la réparation des mésappariements (MMR) (à tout âge) : tumeur de type Lynch avec déficit isolé de MSH2, MSH6 ou PMS2 à l’IHC (à l’exclusion des néoplasmes sébacés); OU tumeur de type Lynch avec déficit de MLH1 ± PMS2 à l’IHC et promoteur de MLH1 non méthylé (pour les tumeurs colorectales, également absence de BRAF V600E)",
        "MMR IHC-deficient sebaceous neoplasm plus ≥ 1 of: diagnosis ≤ 60y; ≥ 2 primary sebaceous neoplasms; or personal and/or family history (FDR/SDR) of a Lynch-associated cancer":
            "Néoplasme sébacé avec déficit du système MMR à l’IHC et ≥ 1 des éléments suivants : diagnostic à ≤ 60 ans; ≥ 2 néoplasmes sébacés primitifs; ou antécédents personnels et/ou familiaux (apparenté du 1er ou 2e degré) d’un cancer associé au syndrome de Lynch",
        "Amsterdam I/II family: ≥ 3 affected FDR/SDR with colorectal, endometrial, small bowel, ureter, or renal pelvis cancer over two successive generations, ≥ 1 diagnosed under 50y, and ≥ 1 an FDR of the other two":
            "Famille répondant aux critères d’Amsterdam I/II : ≥ 3 apparentés du 1er ou 2e degré atteints d’un cancer colorectal, de l’endomètre, de l’intestin grêle, de l’uretère ou du bassinet du rein sur deux générations successives, dont ≥ 1 diagnostiqué avant 50 ans et ≥ 1 apparenté au 1er degré aux deux autres",
        "Suspicious extracolonic tumour: cribriform-morular variant of papillary thyroid cancer; hepatoblastoma; desmoid ≤ 40y; or retinal pigment epithelium (RPE) hamartomas associated with FAP":
            "Tumeur extracolique évocatrice : variante cribriforme-morulaire du cancer papillaire de la thyroïde; hépatoblastome; tumeur desmoïde à ≤ 40 ans; ou hamartomes de l’épithélium pigmentaire rétinien (EPR) associés à la PAF",
        "Personal history of polyps with relevant additional risk factors. Polyp histology must be confirmed by pathology. <1>View the full polyposis criteria table →</1>":
            "Antécédents personnels de polypes avec des facteurs de risque supplémentaires pertinents. L’histologie des polypes doit être confirmée en pathologie. <1>Voir le tableau complet des critères de polypose →</1>",

        // Eligibility: gastric
        "Diagnosis ≤ 50y of gastric adenocarcinoma, gastroesophageal junction adenocarcinoma, gastric in situ signet ring cells, or gastric pagetoid spread of signet ring cells":
            "Diagnostic à ≤ 50 ans d’un adénocarcinome gastrique, d’un adénocarcinome de la jonction gastro-œsophagienne, de cellules en bague à chaton gastriques in situ ou d’une extension pagétoïde gastrique de cellules en bague à chaton",
        "Both diffuse gastric cancer (DGC) and lobular breast cancer, diagnosed ≤ 70y":
            "À la fois un cancer gastrique diffus (CGD) et un cancer lobulaire du sein, diagnostiqués à ≤ 70 ans",
        "DGC (any age) with Māori ancestry, OR a personal or family history of cleft lip/palate":
            "CGD (à tout âge) avec ascendance maorie, OU antécédents personnels ou familiaux de fente labiale ou palatine",
        "Family history: ≥ 2 FDR/SDR with gastric cancer (any age), ≥ 1 confirmed DGC; OR ≥ 1 FDR/SDR with DGC (any age) plus ≥ 1 FDR/SDR with lobular breast cancer ≤ 70y in different family members on the same side; OR ≥ 2 FDR/SDR with lobular breast cancer ≤ 50y; OR ≥ 3 FDR/SDR with gastric cancer (any type)":
            "Antécédents familiaux : ≥ 2 apparentés du 1er ou 2e degré atteints d’un cancer gastrique (à tout âge), dont ≥ 1 CGD confirmé; OU ≥ 1 apparenté du 1er ou 2e degré atteint d’un CGD (à tout âge) et ≥ 1 apparenté du 1er ou 2e degré atteint d’un cancer lobulaire du sein à ≤ 70 ans, chez des membres différents du même côté de la famille; OU ≥ 2 apparentés du 1er ou 2e degré atteints d’un cancer lobulaire du sein à ≤ 50 ans; OU ≥ 3 apparentés du 1er ou 2e degré atteints d’un cancer gastrique (tout type)",

        // Eligibility: other sections
        "Renal tumour with ≥ 1 of: bilateral or multifocal disease; diagnosis ≤ 45y; ≥ 1 FDR/SDR with a renal tumour; non-clear cell pathology (papillary, chromophobe, oncocytic, hybrid); evidence of syndromic presentation (e.g. seizures, pneumothorax); or personal/family history of associated tumours (e.g. hemangioblastoma, leiomyomas, angiomyolipomas)":
            "Tumeur rénale avec ≥ 1 des éléments suivants : maladie bilatérale ou multifocale; diagnostic à ≤ 45 ans; ≥ 1 apparenté du 1er ou 2e degré atteint d’une tumeur rénale; histologie autre qu’à cellules claires (papillaire, chromophobe, oncocytaire, hybride); signes d’une présentation syndromique (p. ex. convulsions, pneumothorax); ou antécédents personnels ou familiaux de tumeurs associées (p. ex. hémangioblastome, léiomyomes, angiomyolipomes)",
        "≥ 2 primary GISTs": "≥ 2 GIST primitives",
        "GIST diagnosed ≤ 18y": "GIST diagnostiquée à ≤ 18 ans",
        "GIST with syndromic manifestations": "GIST avec manifestations syndromiques",
        "SDH-deficient GIST, or GIST with tumour-detected variants in NF1, SDHA, SDHAF2, SDHB, SDHC, or SDHD":
            "GIST avec déficit en SDH, ou GIST avec variants détectés dans la tumeur dans NF1, SDHA, SDHAF2, SDHB, SDHC ou SDHD",
        "GIST (any age) with ≥ 1 FDR/SDR with a GIST, pheochromocytoma, or paraganglioma (any age)":
            "GIST (à tout âge) avec ≥ 1 apparenté du 1er ou 2e degré atteint d’une GIST, d’un phéochromocytome ou d’un paragangliome (à tout âge)",
        "≥ 3 primary malignant cutaneous melanomas": "≥ 3 mélanomes cutanés malins primitifs",
        "Uveal melanoma (any age)": "Mélanome uvéal (à tout âge)",
        "Malignant cutaneous melanoma ≤ 18y": "Mélanome cutané malin à ≤ 18 ans",
        "Malignant cutaneous melanoma ≤ 40y with ≥ 1 FDR/SDR with malignant melanoma (any age)":
            "Mélanome cutané malin à ≤ 40 ans avec ≥ 1 apparenté du 1er ou 2e degré atteint d’un mélanome malin (à tout âge)",
        "Malignant melanoma (any age) with ≥ 1 of: ≥ 1 FDR with uveal melanoma; ≥ 1 FDR/SDR with malignant cutaneous melanoma ≤ 40y; ≥ 1 FDR/SDR with exocrine pancreatic cancer or a neural system tumour; or ≥ 2 FDR/SDR with any combination of malignant cutaneous melanoma, exocrine pancreatic cancer, or neural system tumour":
            "Mélanome malin (à tout âge) avec ≥ 1 des éléments suivants : ≥ 1 apparenté du 1er degré atteint d’un mélanome uvéal; ≥ 1 apparenté du 1er ou 2e degré atteint d’un mélanome cutané malin à ≤ 40 ans; ≥ 1 apparenté du 1er ou 2e degré atteint d’un cancer exocrine du pancréas ou d’une tumeur du système nerveux; ou ≥ 2 apparentés du 1er ou 2e degré présentant toute combinaison de mélanome cutané malin, de cancer exocrine du pancréas ou de tumeur du système nerveux",
        "Personal history of a pheochromocytoma and/or paraganglioma at any age":
            "Antécédents personnels de phéochromocytome et/ou de paragangliome à tout âge",
        "Personal history of medullary thyroid cancer at any age":
            "Antécédents personnels de cancer médullaire de la thyroïde à tout âge",
        "Brain tumour with ≥ 1 of: a personal history of ≥ 1 additional primary tumour and/or cancer (e.g. brain, soft tissue, Lynch-associated); ≥ 1 FDR/SDR with ≥ 2 primary tumours or cancers in one person; or ≥ 2 FDR/SDR with brain tumours and/or associated cancers (Lynch, Li-Fraumeni, soft tissue) on the same side of the family":
            "Tumeur cérébrale avec ≥ 1 des éléments suivants : antécédents personnels de ≥ 1 autre tumeur primitive et/ou cancer (p. ex. cerveau, tissus mous, associé au syndrome de Lynch); ≥ 1 apparenté du 1er ou 2e degré ayant eu ≥ 2 tumeurs primitives ou cancers chez une même personne; ou ≥ 2 apparentés du 1er ou 2e degré atteints de tumeurs cérébrales et/ou de cancers associés (Lynch, Li-Fraumeni, tissus mous) du même côté de la famille",
        "Lung adenocarcinoma (regardless of smoking history) diagnosed ≤ 45y with ≥ 1 of: a personal history of pre-menopausal breast cancer, glioma, adrenocortical carcinoma, acute leukemia, or choroid plexus tumour; OR ≥ 1 FDR/SDR with pre-menopausal breast cancer, glioma, sarcoma, adrenocortical carcinoma, acute leukemia, choroid plexus tumour, or lung adenocarcinoma diagnosed ≤ 55y":
            "Adénocarcinome pulmonaire (peu importe les antécédents de tabagisme) diagnostiqué à ≤ 45 ans avec ≥ 1 des éléments suivants : antécédents personnels de cancer du sein préménopausique, de gliome, de carcinome corticosurrénalien, de leucémie aiguë ou de tumeur du plexus choroïde; OU ≥ 1 apparenté du 1er ou 2e degré atteint d’un cancer du sein préménopausique, d’un gliome, d’un sarcome, d’un carcinome corticosurrénalien, d’une leucémie aiguë, d’une tumeur du plexus choroïde ou d’un adénocarcinome pulmonaire diagnostiqué à ≤ 55 ans",
        "Lung adenocarcinoma diagnosed ≤ 50y with a somatic EGFR-activating variant or deletion (e.g. p.L858R, p.G719A/C/S, exon 19 deletion)":
            "Adénocarcinome pulmonaire diagnostiqué à ≤ 50 ans avec un variant somatique activateur ou une délétion d’EGFR (p. ex. p.L858R, p.G719A/C/S, délétion de l’exon 19)",
        "EGFR T790M variant in the associated lung tumour in a tyrosine kinase inhibitor treatment-naïve patient":
            "Variant EGFR T790M dans la tumeur pulmonaire associée chez un patient n’ayant jamais reçu d’inhibiteur de tyrosine kinase",
        "Sarcoma ≤ 45y with ≥ 1 of: a family history of young-onset malignancy in a FDR/SDR; or congenital anomalies":
            "Sarcome à ≤ 45 ans avec ≥ 1 des éléments suivants : antécédents familiaux de cancer à un jeune âge chez un apparenté du 1er ou 2e degré; ou anomalies congénitales",
        "Osteosarcoma ≤ 18y": "Ostéosarcome à ≤ 18 ans",
        "Rhabdomyosarcoma with ≥ 1 of: diagnosis ≤ 4y; anaplastic histology; or gynecologic site":
            "Rhabdomyosarcome avec ≥ 1 des éléments suivants : diagnostic à ≤ 4 ans; histologie anaplasique; ou siège gynécologique",
        "WNT-subgroup medulloblastoma with ≥ 1 of: no somatic CTNNB1 activating variant (if somatic sequencing done); beta-catenin IHC showing lack of nuclear staining (if somatic sequencing not done); or a family history suspicious of FAP":
            "Médulloblastome du sous-groupe WNT avec ≥ 1 des éléments suivants : aucun variant somatique activateur de CTNNB1 (si le séquençage somatique a été fait); absence de marquage nucléaire de la bêta-caténine à l’IHC (si le séquençage somatique n’a pas été fait); ou antécédents familiaux évocateurs de PAF",
        "SHH-subgroup medulloblastoma": "Médulloblastome du sous-groupe SHH",
        "Group 3 or 4 medulloblastoma with a family history suspicious of hereditary breast and ovarian cancer":
            "Médulloblastome du groupe 3 ou 4 avec antécédents familiaux évocateurs d’un cancer héréditaire du sein et de l’ovaire",
        "Personal history of a Wilms tumour (nephroblastoma). All patients should also have concurrent testing for Beckwith-Wiedemann syndrome":
            "Antécédents personnels de tumeur de Wilms (néphroblastome). Tous les patients devraient aussi passer en même temps un test de dépistage du syndrome de Beckwith-Wiedemann",
        "Neuroblastic tumour (neuroblastoma, ganglioneuroblastoma, or ganglioneuroma) with ≥ 1 of: bilateral or multifocal disease; or a FDR/SDR with a neuroblastic tumour":
            "Tumeur neuroblastique (neuroblastome, ganglioneuroblastome ou ganglioneurome) avec ≥ 1 des éléments suivants : maladie bilatérale ou multifocale; ou apparenté du 1er ou 2e degré atteint d’une tumeur neuroblastique",
        "Neuroblastic tumour with features consistent with Noonan syndrome or other RASopathies, NF1, or Weaver syndrome":
            "Tumeur neuroblastique avec des caractéristiques compatibles avec le syndrome de Noonan ou une autre RASopathie, la NF1 ou le syndrome de Weaver",
        "Neuroblastic tumour with ≥ 1 of: Hirschsprung disease or unexplained significant constipation; or congenital central hypoventilation syndrome or sleep apnea requiring ventilation aids":
            "Tumeur neuroblastique avec ≥ 1 des éléments suivants : maladie de Hirschsprung ou constipation importante inexpliquée; ou syndrome d’hypoventilation centrale congénitale ou apnée du sommeil nécessitant une assistance ventilatoire",
        "Ashkenazi Jewish descent (≥ 1 grandparent of Ashkenazi Jewish descent on the side of the family with a cancer history) with a personal history of breast, prostate, or colorectal cancer and/or GI polyposis at any age":
            "Ascendance juive ashkénaze (≥ 1 grand-parent d’ascendance juive ashkénaze du côté de la famille ayant des antécédents de cancer) avec antécédents personnels de cancer du sein, de la prostate ou colorectal et/ou de polypose gastro-intestinale à tout âge",

        // Eligibility: section headings and notes
        "General criteria for all disease sites": "Critères généraux pour tous les sièges de cancer",
        "Hereditary breast, ovarian, prostate, biliary tract, and pancreatic cancers":
            "Cancers héréditaires du sein, de l’ovaire, de la prostate, des voies biliaires et du pancréas",
        "Hereditary colorectal cancer / polyposis and associated cancers (including Lynch syndrome)":
            "Cancer colorectal et polypose héréditaires et cancers associés (y compris le syndrome de Lynch)",
        "Hereditary gastric cancer": "Cancer gastrique héréditaire",
        "Hereditary renal tumour syndromes": "Syndromes de tumeurs rénales héréditaires",
        "Hereditary gastrointestinal stromal tumours": "Tumeurs stromales gastro-intestinales héréditaires",
        "Hereditary melanoma": "Mélanome héréditaire",
        "Hereditary pheochromocytoma and paraganglioma": "Phéochromocytome et paragangliome héréditaires",
        "Medullary thyroid cancer (local addition, not in the CCO v4.0 document)":
            "Cancer médullaire de la thyroïde (ajout local, ne figure pas dans le document v4.0 de CCO)",
        "Hereditary central nervous system tumour syndromes": "Syndromes de tumeurs héréditaires du système nerveux central",
        "Hereditary lung cancer": "Cancer du poumon héréditaire",
        "Hereditary sarcomas": "Sarcomes héréditaires",
        "Hereditary medulloblastoma": "Médulloblastome héréditaire",
        "Hereditary nephroblastoma (Wilms tumour)": "Néphroblastome héréditaire (tumeur de Wilms)",
        "Hereditary neuroblastoma": "Neuroblastome héréditaire",
        "Lynch syndrome: criteria that also apply to this tumour type":
            "Syndrome de Lynch : critères qui s’appliquent aussi à ce type de tumeur",
        "Lynch syndrome: criteria that also apply if this is a high-grade glioma":
            "Syndrome de Lynch : critères qui s’appliquent aussi s’il s’agit d’un gliome de haut grade",
        "Hereditary gastric cancer: criteria that also apply to lobular breast cancer":
            "Cancer gastrique héréditaire : critères qui s’appliquent aussi au cancer lobulaire du sein",
        "Hereditary gastric cancer: criteria that also apply if the breast cancer is lobular":
            "Cancer gastrique héréditaire : critères qui s’appliquent aussi si le cancer du sein est lobulaire",
        "Ashkenazi Jewish panel: for patients who do not meet any of the criteria above":
            "Panel juif ashkénaze : pour les patients qui ne répondent à aucun des critères ci-dessus",
        "<1>Referral to clinical genetics:</1> A separate referral to clinical genetics may be required for broader assessment and genetic testing for children with a sarcoma. Patients with syndromic presentations may require a physical exam by a clinical geneticist or physician with specialized training in genetics. Alternative testing may be prioritized based on genetics assessment (e.g., single gene testing, genome-wide sequencing).":
            "<1>Orientation en génétique clinique :</1> Une demande de consultation distincte en génétique clinique peut être nécessaire pour une évaluation et des tests génétiques plus larges chez les enfants atteints d’un sarcome. Les patients ayant une présentation syndromique peuvent nécessiter un examen physique par un généticien clinicien ou un médecin ayant une formation spécialisée en génétique. D’autres tests peuvent être priorisés selon l’évaluation génétique (p. ex. analyse d’un seul gène, séquençage du génome entier).",
        "<1>If the patient is under 18 (pediatric):</1> In the pediatric context, consider ordering a combination of panels and/or single genes (e.g., GIST, Schwannomatosis, Rhabdoid Panels) or the Comprehensive Panel for specific non-rhabdomyosarcoma soft tissue sarcomas.":
            "<1>Si le patient a moins de 18 ans (pédiatrie) :</1> En contexte pédiatrique, envisager de demander une combinaison de panels et/ou de gènes uniques (p. ex. panels GIST, schwannomatose, tumeurs rhabdoïdes) ou le panel complet pour certains sarcomes des tissus mous autres que le rhabdomyosarcome.",
        "CCO eligibility criteria for this diagnosis": "Critères d’admissibilité de CCO pour ce diagnostic",
        "Does this case meet one or more of the above criteria, in any section?":
            "Ce cas répond-il à un ou plusieurs des critères ci-dessus, dans n’importe quelle section?",
        "Does this case meet one or more of the above criteria, in any section other than the Ashkenazi Jewish panel?":
            "Ce cas répond-il à un ou plusieurs des critères ci-dessus, dans n’importe quelle section autre que le panel juif ashkénaze?",
        "Does this case meet the Ashkenazi Jewish panel criterion?": "Ce cas répond-il au critère du panel juif ashkénaze?",
        "Not Met": "Non rempli",
        "Does not meet any of the criteria listed for this diagnosis.":
            "Ne répond à aucun des critères énumérés pour ce diagnostic.",
        "Confirmed: 9-variant panel only": "Confirmé : panel de 9 variants seulement",
        "Patient meets the Provincial HCT criterion for the Ashkenazi Jewish panel only. This tests 9 specific variants; it is not a full gene panel.":
            "Le patient répond uniquement au critère provincial du panel juif ashkénaze. Ce test recherche 9 variants précis; il ne s’agit pas d’un panel de gènes complet.",
        "Confirmed": "Confirmé",
        "Patient meets Provincial HCT criteria.":
            "Le patient répond aux critères provinciaux pour les tests de cancer héréditaire.",

        // Eligibility: polyposis table
        "Table 1: Polyposis Criteria": "Tableau 1 : Critères de polypose",
        "Polyp histology": "Histologie des polypes",
        "No. of polyps": "Nombre de polypes",
        "Additional risk factors required": "Facteurs de risque supplémentaires exigés",
        "Adenomatous polyps / colorectal adenomas<1/>": "Polypes adénomateux / adénomes colorectaux<1/>",
        "Includes tubular (TA), tubulovillous (TVA), and villous (VA) adenomas":
            "Comprend les adénomes tubuleux (AT), tubulovilleux (ATV) et villeux (AV)",
        "None": "Aucun",
        "Diagnosed ≤ 60 years of age": "Diagnostic à ≤ 60 ans",
        "Diagnosed ≤ 40y with an extracolonic manifestation commonly associated with familial adenomatous polyposis (FAP) or MUTYH-associated polyposis (MAP)":
            "Diagnostic à ≤ 40 ans avec une manifestation extracolique couramment associée à la polypose adénomateuse familiale (PAF) ou à la polypose associée à MUTYH (PAM)",
        "Diagnosed ≤ 50y plus ≥ 1 of: endometrial cancer ≤ 60y; glioblastoma or astrocytoma; or ≥ 10 additional polyps (e.g. serrated adenoma, hyperplastic, or unbiopsied polyps that could represent additional adenomas)":
            "Diagnostic à ≤ 50 ans et ≥ 1 des éléments suivants : cancer de l’endomètre à ≤ 60 ans; glioblastome ou astrocytome; ou ≥ 10 polypes supplémentaires (p. ex. adénome festonné, polypes hyperplasiques ou polypes non biopsiés pouvant représenter d’autres adénomes)",
        "Diagnosed at any age with ≥ 1 FDR with CRC ≤ 50, EC ≤ 60, or high-grade glioma; or > 2 FDR/SDR with CRC or EC at any age":
            "Diagnostic à tout âge avec ≥ 1 apparenté du 1er degré atteint d’un cancer colorectal à ≤ 50 ans, d’un cancer de l’endomètre à ≤ 60 ans ou d’un gliome de haut grade; ou > 2 apparentés du 1er ou 2e degré atteints d’un cancer colorectal ou de l’endomètre à tout âge",
        "Fundic gland polyps (FGP)": "Polypes des glandes fundiques (PGF)",
        "Carpeting / clustering observed in the absence of proton pump inhibitor (PPI) use, sparing the antrum and lesser curvature of the stomach":
            "Polypes en tapis ou en amas observés en l’absence de prise d’inhibiteurs de la pompe à protons (IPP), épargnant l’antre et la petite courbure de l’estomac",
        "Observed in the absence of PPI use, sparing the antrum and curvature of the stomach, plus ≥ 1 FDR with pathology-confirmed gastric cancer under age 50 or pathology-confirmed fundic gland polyposis":
            "Observés en l’absence de prise d’IPP, épargnant l’antre et la courbure de l’estomac, avec ≥ 1 apparenté du 1er degré atteint d’un cancer gastrique confirmé en pathologie avant 50 ans ou d’une polypose des glandes fundiques confirmée en pathologie",
        "Peutz-Jeghers hamartoma": "Hamartome de Peutz-Jeghers",
        "Personal history of mucocutaneous pigmentation, OR ≥ 1 FDR/SDR with Peutz-Jeghers syndrome (PJS)":
            "Antécédents personnels de pigmentation cutanéomuqueuse, OU ≥ 1 apparenté du 1er ou 2e degré atteint du syndrome de Peutz-Jeghers (SPJ)",
        "Juvenile polyps hamartoma": "Hamartomes de type polypes juvéniles",
        "Located in the colorectum, or multiple polyps located in ≥ 2 organs of the gastrointestinal tract":
            "Situés dans le côlon ou le rectum, ou polypes multiples dans ≥ 2 organes du tractus gastro-intestinal",
        "With a family history of juvenile polyposis syndrome (JPS)":
            "Avec antécédents familiaux de syndrome de polypose juvénile (SPJu)",
        "Other hamartomas": "Autres hamartomes",
        "Not specified": "Non précisé",
        "Hamartoma and ganglioneuroma are minor criteria in PTEN hamartoma tumour syndrome (see Appendix D)":
            "L’hamartome et le ganglioneurome sont des critères mineurs du syndrome des tumeurs hamartomateuses PTEN (voir l’annexe D)",
        "Serrated (sessile) adenomas / polyps<1/>": "Adénomes / polypes festonnés (sessiles)<1/>",
        "Serrated polyps include hyperplastic polyps (HPs), sessile serrated polyps (SSPs/SSAs), and traditional serrated adenomas (TSAs)":
            "Les polypes festonnés comprennent les polypes hyperplasiques (PH), les polypes festonnés sessiles (PFS) et les adénomes festonnés traditionnels (AFT)",
        "Located in the colon/rectum, with ≥ 5 proximal to the rectum":
            "Situés dans le côlon ou le rectum, dont ≥ 5 en amont du rectum",
        "Located proximal to the rectum, with all polyps ≥ 5 mm and ≥ 2 polyps measuring ≥ 10 mm":
            "Situés en amont du rectum, tous les polypes mesurant ≥ 5 mm et ≥ 2 polypes mesurant ≥ 10 mm",
        "Polyp histology must be confirmed by pathology. Source: Hereditary Cancer Testing Eligibility Criteria v4.0 (Ontario Health – Cancer Care Ontario, June 2026), Table 1.":
            "L’histologie des polypes doit être confirmée en pathologie. Source : tableau 1 des Hereditary Cancer Testing Eligibility Criteria v4.0 (Santé Ontario – Action Cancer Ontario, juin 2026; en anglais seulement). Traduction non officielle.",

        // Diagnoses
        "General Criteria (All Disease Sites)": "Critères généraux (tous les sièges de cancer)",
        "Breast Adenocarcinoma": "Adénocarcinome du sein",
        "Lobular Breast Cancer": "Cancer lobulaire du sein",
        "Ovarian Serous Carcinoma": "Carcinome séreux de l’ovaire",
        "Fallopian Tube Cancer": "Cancer de la trompe de Fallope",
        "Peritoneal Cancer": "Cancer du péritoine",
        "Prostate Cancer": "Cancer de la prostate",
        "Pancreatic Duct Adenocarcinoma": "Adénocarcinome canalaire du pancréas",
        "Pancreatic Adenocarcinoma": "Adénocarcinome du pancréas",
        "Cholangiocarcinoma": "Cholangiocarcinome",
        "Gallbladder Cancer": "Cancer de la vésicule biliaire",
        "Biliary Tract Cancer": "Cancer des voies biliaires",
        "Diffuse Gastric Cancer": "Cancer gastrique diffus",
        "Gastric Adenocarcinoma": "Adénocarcinome gastrique",
        "Gastroesophageal Junction Adenocarcinoma": "Adénocarcinome de la jonction gastro-œsophagienne",
        "Colon Adenocarcinoma": "Adénocarcinome du côlon",
        "Colorectal Cancer": "Cancer colorectal",
        "Endometrial Cancer": "Cancer de l’endomètre",
        "Sebaceous Neoplasm": "Néoplasme sébacé",
        "Small Bowel Cancer": "Cancer de l’intestin grêle",
        "Clear Cell Renal Cell Carcinoma": "Carcinome rénal à cellules claires",
        "Papillary Renal Cell Carcinoma": "Carcinome rénal papillaire",
        "Chromophobe Renal Cell Carcinoma": "Carcinome rénal chromophobe",
        "Renal Cell Carcinoma": "Carcinome à cellules rénales",
        "Gastrointestinal Stromal Tumour": "Tumeur stromale gastro-intestinale",
        "Malignant Melanoma": "Mélanome malin",
        "Cutaneous Melanoma": "Mélanome cutané",
        "Uveal Melanoma": "Mélanome uvéal",
        "Pheochromocytoma": "Phéochromocytome",
        "Paraganglioma": "Paragangliome",
        "Medullary Thyroid Cancer": "Cancer médullaire de la thyroïde",
        "Glioblastoma": "Glioblastome",
        "Glioma": "Gliome",
        "Brain Tumour": "Tumeur cérébrale",
        "Lung Adenocarcinoma": "Adénocarcinome pulmonaire",
        "Soft Tissue Sarcoma": "Sarcome des tissus mous",
        "Leiomyosarcoma": "Léiomyosarcome",
        "Rhabdomyosarcoma": "Rhabdomyosarcome",
        "Liposarcoma": "Liposarcome",
        "Osteosarcoma": "Ostéosarcome",
        "Medulloblastoma": "Médulloblastome",
        "Wilms Tumour": "Tumeur de Wilms",
        "Nephroblastoma": "Néphroblastome",
        "Neuroblastoma": "Neuroblastome",
        "Ganglioneuroblastoma": "Ganglioneuroblastome",
        "Ganglioneuroma": "Ganglioneurome",

        // Disclaimer pop-up
        "Prototype: Not for Clinical Use": "Prototype : ne pas utiliser en clinique",
        "This tool is an <1>unvalidated prototype</1> made available for evaluation and feedback only. It has not been approved or endorsed by Ontario Health – Cancer Care Ontario.":
            "Cet outil est un <1>prototype non validé</1>, offert uniquement à des fins d’évaluation et de rétroaction. Il n’a été ni approuvé ni endossé par Santé Ontario – Action Cancer Ontario.",
        "It must <1>not</1> be used to guide patient care, testing decisions, or clinical management.":
            "Il ne doit <1>pas</1> servir à orienter les soins aux patients, les décisions relatives aux tests ou la prise en charge clinique.",
        "Some recommendations reflect local interpretation and may differ from published guidance. Always refer to the current published eligibility criteria and consult your clinical genetics service.":
            "Certaines recommandations reflètent une interprétation locale et peuvent différer des lignes directrices publiées. Toujours se reporter aux critères d’admissibilité publiés en vigueur et consulter le service de génétique clinique. La version française est une traduction non officielle.",
        "To learn more about the tool and how to use it, see <1>About</1> and <2>FAQ</2> in the menu.":
            "Pour en savoir plus sur l’outil et son utilisation, voir <1>À propos</1> et la <2>FAQ</2> dans le menu.",
        "I understand": "Je comprends",

        // FAQ
        "General": "Général",
        "Can I use this tool to make clinical decisions?":
            "Puis-je utiliser cet outil pour prendre des décisions cliniques?",
        "No. TRIGGER is an unvalidated prototype made available for evaluation and feedback only. It has not been approved or endorsed by Ontario Health – Cancer Care Ontario and must not be used to guide patient care, testing decisions or clinical management. Always refer to the current published criteria and consult your clinical genetics service.":
            "Non. TRIGGER est un prototype non validé, offert uniquement à des fins d’évaluation et de rétroaction. Il n’a été ni approuvé ni endossé par Santé Ontario – Action Cancer Ontario et ne doit pas servir à orienter les soins aux patients, les décisions relatives aux tests ou la prise en charge clinique. Toujours se reporter aux critères publiés en vigueur et consulter votre service de génétique clinique.",
        "Is any patient information stored or sent anywhere?":
            "Des renseignements sur les patients sont-ils conservés ou envoyés quelque part?",
        "No patient information is stored. Nothing you enter is saved once you close or refresh the page, and there are no accounts. The only information that leaves your computer is the gene name and cDNA change sent to NCBI ClinVar when you click “Look Up in ClinVar”. Local workflows saved in your browser contain only rules, never patient details.":
            "Aucun renseignement sur les patients n’est conservé. Rien de ce que vous entrez n’est gardé après la fermeture ou l’actualisation de la page, et il n’y a pas de comptes. Les seuls renseignements qui quittent votre ordinateur sont le nom du gène et le changement d’ADNc, envoyés à NCBI ClinVar lorsque vous cliquez sur « Rechercher dans ClinVar ». Les flux de travail locaux enregistrés dans votre navigateur ne contiennent que des règles, jamais de renseignements sur les patients.",
        "How do I save or print my results?": "Comment enregistrer ou imprimer mes résultats?",
        "Click <1>Save as PDF</1> at the top right. It prints the tab you are on; choose “Save as PDF” in your browser’s print window. Buttons and input boxes are left out; the results, rationale and references are kept.":
            "Cliquez sur <1>Enregistrer en PDF</1> en haut à droite. L’onglet affiché est imprimé; choisissez « Enregistrer au format PDF » dans la fenêtre d’impression de votre navigateur. Les boutons et les champs de saisie sont omis; les résultats, les justifications et les références sont conservés.",
        "Which guidelines does the tool follow?": "Quelles lignes directrices l’outil suit-il?",
        "The eligibility tab follows the Hereditary Cancer Testing Eligibility Criteria v4.0 (Ontario Health – Cancer Care Ontario, June 2026). The solid tumour tab follows the TRIGGER solid-tumour flowchart, informed by ESMO 2022 (Kuzbari et al.), CCO v4.0, ASCO 2024 (Ricker et al.) and the UKCGG/CanVIG-UK 2026 framework (McVeigh et al.). The hematologic tab follows the hereditary hematologic malignancy flowcharts, informed by NSGC 2025, UKCGG/CanGene-CanVar 2026 and 2023, ASCO 2024 and Park 2022. See the <1>About</1> tab for links.":
            "L’onglet d’admissibilité suit les Hereditary Cancer Testing Eligibility Criteria v4.0 (Santé Ontario – Action Cancer Ontario, juin 2026). L’onglet sur les tumeurs solides suit l’algorithme TRIGGER pour les tumeurs solides, appuyé par l’ESMO 2022 (Kuzbari et al.), CCO v4.0, l’ASCO 2024 (Ricker et al.) et le cadre UKCGG/CanVIG-UK 2026 (McVeigh et al.). L’onglet hématologique suit les algorithmes d’hémopathie maligne héréditaire, appuyés par la NSGC 2025, l’UKCGG/CanGene-CanVar 2026 et 2023, l’ASCO 2024 et Park 2022. Voir l’onglet <1>À propos</1> pour les liens.",
        "Eligibility criteria": "Critères d’admissibilité",
        "My patient’s diagnosis isn’t in the list. What should I do?":
            "Le diagnostic de mon patient ne figure pas dans la liste. Que faire?",
        "Try a different name or abbreviation; the search understands many everyday terms (for example “bowel cancer”, “TNBC” or “GIST”). If the diagnosis still isn’t listed, select <1>General Criteria (All Disease Sites)</1>, which apply to any cancer.":
            "Essayez un autre nom ou une abréviation; la recherche reconnaît de nombreux termes courants (par exemple « cancer de l’intestin », « CSTN » ou « GIST »). Si le diagnostic n’y figure toujours pas, sélectionnez <1>Critères généraux (tous les sièges de cancer)</1>, qui s’appliquent à tout cancer.",
        "Does the patient need to meet every criterion listed?": "Le patient doit-il répondre à tous les critères énumérés?",
        "No. Meeting any one of the listed criteria, in any section, is enough. The one exception is the Ashkenazi Jewish panel, which is for patients who don’t meet any of the other criteria. The tool asks about it separately, after you answer No to the rest, and a Yes there means the 9-variant panel only, not a full gene panel.":
            "Non. Il suffit de répondre à un seul des critères énumérés, dans n’importe quelle section. La seule exception est le panel juif ashkénaze, destiné aux patients qui ne répondent à aucun des autres critères. L’outil pose cette question séparément, après une réponse Non aux autres critères; un Oui donne alors accès au panel de 9 variants seulement, et non à un panel de gènes complet.",
        "Is every criterion in this tab from the CCO document?":
            "Tous les critères de cet onglet proviennent-ils du document de CCO?",
        "Almost all of them. Medullary thyroid cancer has been added as a local decision; it is not listed in the CCO v4.0 document.":
            "Presque tous. Le cancer médullaire de la thyroïde a été ajouté par décision locale; il ne figure pas dans le document v4.0 de CCO. Ce document est publié en anglais seulement : le texte français des critères est une traduction non officielle.",
        "Solid tumour variants": "Variants de tumeurs solides",
        "Why can’t the tool find my variant in ClinVar?": "Pourquoi l’outil ne trouve-t-il pas mon variant dans ClinVar?",
        "The most common reasons are:": "Les raisons les plus fréquentes sont :",
        "<1>The protein change was entered.</1> Enter only the cDNA change, starting with <2/> (for example <3/>), not the protein change (<4/>).":
            "<1>Le changement protéique a été entré.</1> Entrez uniquement le changement d’ADNc, en commençant par <2/> (par exemple <3/>), et non le changement protéique (<4/>).",
        "<1>A typing or formatting difference.</1> Check the position and bases against the report. Both <2/> and <3/> styles are accepted.":
            "<1>Une différence de saisie ou de format.</1> Comparez la position et les bases avec le rapport. Les formes <2/> et <3/> sont toutes deux acceptées.",
        "<1>A different transcript.</1> Reports sometimes number variants on a different transcript from the one ClinVar uses, so the same variant can have a different c. position.":
            "<1>Un transcrit différent.</1> Les rapports numérotent parfois les variants selon un autre transcrit que celui utilisé par ClinVar; un même variant peut donc avoir une position c. différente.",
        "<1>The variant isn’t in ClinVar.</1> Some rare variants have no ClinVar record.":
            "<1>Le variant n’est pas dans ClinVar.</1> Certains variants rares n’ont pas de fiche ClinVar.",
        "The protein change was entered.": "Le changement protéique a été entré.",
        "A typing or formatting difference.": "Une différence de saisie ou de format.",
        "A different transcript.": "Un transcrit différent.",
        "The variant isn’t in ClinVar.": "Le variant n’est pas dans ClinVar.",
        "When a variant isn’t found, the tool asks you to check it yourself (a ClinVar search link and a Varsome link are provided) and to mark it as P/LP or not, so you can continue.":
            "Lorsqu’un variant n’est pas trouvé, l’outil vous demande de le vérifier vous-même (des liens vers une recherche ClinVar et vers Varsome sont fournis) et d’indiquer s’il est P/PP ou non, afin de pouvoir continuer.",
        "Should I include the protein change (p.)?": "Dois-je inclure le changement protéique (p.)?",
        "No. Enter only the cDNA change, starting with <1/>. If a protein change is typed after it, the tool removes it before searching. If only a protein change is entered, the tool asks for the c. change instead.":
            "Non. Entrez uniquement le changement d’ADNc, en commençant par <1/>. Si un changement protéique est saisi à la suite, l’outil le retire avant la recherche. Si seul un changement protéique est entré, l’outil demande plutôt le changement c.",
        "What does “Skip (Genes Only)” do?": "À quoi sert « Passer (gènes seulement) »?",
        "It skips the ClinVar lookup and treats every variant you entered as pathogenic or likely pathogenic, so you go straight to the questions and recommendation. Use it only when the variant classification has already been confirmed.":
            "Ce bouton saute la recherche dans ClinVar et traite chaque variant entré comme pathogène ou probablement pathogène, pour passer directement aux questions et à la recommandation. À utiliser seulement lorsque la classification du variant a déjà été confirmée.",
        "ClinVar shows a conflicting or uncertain classification. What happens?":
            "ClinVar indique une classification discordante ou incertaine. Que se passe-t-il?",
        "For conflicting classifications (or ones the tool cannot interpret), you are asked to confirm the classification yourself before continuing. Variants of uncertain significance, likely benign and benign variants do not need germline follow-up, so the result is “Not required”.":
            "Pour les classifications discordantes (ou celles que l’outil ne peut pas interpréter), vous devez confirmer vous-même la classification avant de continuer. Les variants de signification incertaine, probablement bénins et bénins n’exigent pas de suivi germinal; le résultat est donc « Non requis ».",
        "What does “Refer to clinical judgement” mean?": "Que signifie « Jugement clinique requis »?",
        "The guidelines differ or leave room for local practice in this situation, so the tool does not make a firm recommendation. Currently this applies to NF1 when there are no clinical NF manifestations, no associated tumour type and no strong clinical suspicion: ESMO and CCO recommend testing, while ASCO 2024 and UKCGG 2026 allow a more conservative approach. The rationale shown with the result explains the reasoning.":
            "Dans cette situation, les lignes directrices divergent ou laissent place à la pratique locale; l’outil ne formule donc pas de recommandation ferme. Actuellement, cela s’applique à NF1 en l’absence de manifestations cliniques de NF, de type de tumeur associé et de forte suspicion clinique : l’ESMO et CCO recommandent le test, tandis que l’ASCO 2024 et l’UKCGG 2026 permettent une approche plus conservatrice. La justification affichée avec le résultat explique le raisonnement.",
        "Why is a gene recommended only in some tumour types or ages?":
            "Pourquoi un gène n’est-il recommandé que pour certains types de tumeurs ou certains âges?",
        "How often a tumour variant turns out to be inherited (the germline conversion rate) varies by gene, tumour type and age. For some genes the rate is only high enough in certain tumours or in patients diagnosed young, so the tool asks about the tumour type or age before recommending testing.":
            "La fréquence à laquelle un variant tumoral se révèle héréditaire (le taux de conversion germinale) varie selon le gène, le type de tumeur et l’âge. Pour certains gènes, ce taux n’est suffisamment élevé que dans certaines tumeurs ou chez les patients diagnostiqués jeunes; l’outil demande donc le type de tumeur ou l’âge avant de recommander le test.",
        "Why do different genes show different references?": "Pourquoi les références diffèrent-elles d’un gène à l’autre?",
        "Each recommendation cites only the guidelines that cover that gene in that situation, and the rationale names which ones recommend testing. Where the UKCGG 2026 framework takes a more conservative position for a gene, this is shown as a note.":
            "Chaque recommandation cite uniquement les lignes directrices qui couvrent ce gène dans cette situation, et la justification nomme celles qui recommandent le test. Lorsque le cadre UKCGG 2026 adopte une position plus conservatrice pour un gène, cela est indiqué dans une note.",
        "Local workflow": "Flux de travail local",
        "What is the difference between the Solid Tumour tab and the Local Workflow tab?":
            "Quelle est la différence entre l’onglet Variants de tumeurs solides et l’onglet Flux de travail local?",
        "The Solid Tumour tab always follows the TRIGGER flowchart and cannot be changed. The Local Workflow tab starts as a copy of the same flowchart that you can edit to match your centre’s criteria (adding or removing genes, changing a gene’s conditions, the age cutoff or Box A) and then run variants against your version. The Hematologic Malignancies section has its own Local Workflow, which works the same way for the hematologic flowcharts; the two are saved and shared separately.":
            "L’onglet Variants de tumeurs solides suit toujours l’algorithme TRIGGER et ne peut pas être modifié. L’onglet Flux de travail local commence comme une copie de ce même algorithme, que vous pouvez adapter aux critères de votre centre (ajouter ou retirer des gènes, modifier les conditions d’un gène, le seuil d’âge ou l’encadré A), puis utiliser pour analyser des variants. La section Hémopathies malignes a son propre flux de travail local, qui fonctionne de la même façon pour les algorithmes hématologiques; les deux sont enregistrés et partagés séparément.",
        "Where are my saved workflows kept? Can I lose them?":
            "Où mes flux de travail sont-ils conservés? Puis-je les perdre?",
        "“Save on this computer” and “Set as default” keep the workflow in your web browser only. It will be lost if you clear your browser data (cache, cookies or site data), and it is not available in a private/incognito window, in another browser or on another device. <1>Always use “Download file” to keep a permanent copy</1>. You can open it again at any time with “Load file”.":
            "« Enregistrer sur cet ordinateur » et « Définir par défaut » conservent le flux de travail dans votre navigateur seulement. Il sera perdu si vous effacez vos données de navigation (cache, témoins ou données de sites), et il n’est pas accessible dans une fenêtre privée, un autre navigateur ou un autre appareil. <1>Utilisez toujours « Télécharger le fichier » pour conserver une copie permanente</1>. Vous pouvez la rouvrir en tout temps avec « Charger un fichier ».",
        "How do I share a workflow with colleagues?": "Comment partager un flux de travail avec des collègues?",
        "Click <1>Download file</1> and send the file to your colleagues (for example by email). They open the Local Workflow tab, click <2>Load file</2> and choose the file. They can then save it on their own computer or set it as their default.":
            "Cliquez sur <1>Télécharger le fichier</1> et envoyez le fichier à vos collègues (par exemple par courriel). Ils ouvrent l’onglet Flux de travail local, cliquent sur <2>Charger un fichier</2> et choisissent le fichier. Ils peuvent ensuite l’enregistrer sur leur propre ordinateur ou le définir par défaut.",
        "Why does a result say “Local workflow” instead of citing a guideline?":
            "Pourquoi un résultat indique-t-il « Flux de travail local » au lieu de citer une ligne directrice?",
        "When a gene’s rule has been changed or a gene has been added, the published guidelines no longer support that exact rule, so the result cites your local workflow instead. Genes whose rules you have not changed keep their guideline references. Results also list every difference between your workflow and the original, including in saved PDFs.":
            "Lorsque la règle d’un gène a été modifiée ou qu’un gène a été ajouté, les lignes directrices publiées n’appuient plus cette règle exacte; le résultat cite donc votre flux de travail local. Les gènes dont vous n’avez pas modifié les règles conservent leurs références. Les résultats énumèrent aussi toutes les différences entre votre flux de travail et l’original, y compris dans les PDF enregistrés.",
        "Does editing a local workflow change the Solid Tumour tab?":
            "La modification d’un flux de travail local change-t-elle l’onglet Variants de tumeurs solides?",
        "No. The Solid Tumour tab always follows the original flowchart, whatever you do in the Local Workflow tab.":
            "Non. L’onglet Variants de tumeurs solides suit toujours l’algorithme original, quoi que vous fassiez dans l’onglet Flux de travail local.",
        "Help and feedback": "Aide et rétroaction",
        "I found an error, or have a suggestion. How do I contact the team?":
            "J’ai trouvé une erreur ou j’ai une suggestion. Comment joindre l’équipe?",
        "Please email us at <1/>. Include the tab you were using and, if possible, the gene, variant or diagnosis involved, but no patient-identifying information.":
            "Écrivez-nous à <1/>. Indiquez l’onglet que vous utilisiez et, si possible, le gène, le variant ou le diagnostic concerné, mais aucun renseignement permettant d’identifier un patient.",
        "TRIGGER is an unvalidated prototype and is not for clinical use.":
            "TRIGGER est un prototype non validé et ne doit pas être utilisé en clinique.",

        // About
        "TRIGGER (Triage Resource Integrating Guidelines for Germline Evaluation and Referral) is a clinical decision support prototype for hereditary cancer genetic testing. It brings together, in one place, the Ontario eligibility criteria for germline testing, recommendations on when a variant found in a tumour should be confirmed with germline testing, and panel selection for hereditary hematologic malignancies.":
            "TRIGGER (Triage Resource Integrating Guidelines for Germline Evaluation and Referral, soit « ressource de triage intégrant les lignes directrices pour l’évaluation et l’orientation en génétique germinale ») est un prototype d’aide à la décision clinique pour les tests génétiques de cancer héréditaire. Il réunit en un seul endroit les critères d’admissibilité de l’Ontario aux tests germinaux, des recommandations sur les cas où un variant trouvé dans une tumeur devrait être confirmé par un test germinal, et le choix du panel pour les hémopathies malignes héréditaires.",
        "It is designed for clinicians, genetic counsellors and laboratory staff. Each recommendation shows its reasoning and the guidelines it is based on.":
            "Il s’adresse aux cliniciens, aux conseillers en génétique et au personnel de laboratoire. Chaque recommandation présente son raisonnement et les lignes directrices sur lesquelles elle se fonde.",
        "<1>Prototype: not for clinical use.</1> This tool has not been validated or approved, and must not be used to guide patient care. Always refer to the current published criteria and consult your clinical genetics service.":
            "<1>Prototype : ne pas utiliser en clinique.</1> Cet outil n’a été ni validé ni approuvé et ne doit pas servir à orienter les soins aux patients. Toujours se reporter aux critères publiés en vigueur et consulter votre service de génétique clinique. La version française est une traduction non officielle.",
        "Prototype: not for clinical use.": "Prototype : ne pas utiliser en clinique.",
        "What the tool does": "Ce que fait l’outil",
        "Shows the Ontario Health – Cancer Care Ontario eligibility criteria for hereditary cancer testing that apply to a patient’s diagnosis.":
            "Affiche les critères d’admissibilité de Santé Ontario – Action Cancer Ontario aux tests de cancer héréditaire qui s’appliquent au diagnostic du patient.",
        "For variants found in a solid tumour, looks up each variant in ClinVar and recommends whether germline confirmation is needed, following the TRIGGER solid-tumour flowchart.":
            "Pour les variants trouvés dans une tumeur solide, recherche chaque variant dans ClinVar et indique si une confirmation germinale est nécessaire, selon l’algorithme TRIGGER pour les tumeurs solides.",
        "Local Workflows": "Flux de travail locaux",
        "Editable copies of the solid-tumour and hematologic flowcharts. Adapt them to your centre’s criteria, run cases against your version, and save or share them.":
            "Copies modifiables des algorithmes pour les tumeurs solides et les hémopathies. Adaptez-les aux critères de votre centre, évaluez des cas avec votre version, et enregistrez-les ou partagez-les.",
        "Recommends whether germline testing is needed for hereditary hematologic malignancy, which panel to order, and the specimen type, based on the diagnosis, personal and family history, and somatic findings. Also gives guidance for unaffected relatives and donors.":
            "Indique si un test germinal est nécessaire pour une hémopathie maligne héréditaire, quel panel demander et quel type d’échantillon utiliser, selon le diagnostic, les antécédents personnels et familiaux et les résultats somatiques. Donne aussi des conseils pour les apparentés non atteints et les donneurs.",
        "How to use it": "Mode d’emploi",
        "Type the patient’s primary diagnosis. Everyday terms and abbreviations work (for example “bowel cancer” or “TNBC”).":
            "Entrez le diagnostic primaire du patient. Les termes courants et les abréviations fonctionnent (par exemple « cancer de l’intestin » ou « CSTN »).",
        "Choose the diagnosis from the list to see its criteria. If the cancer appears in more than one section of the CCO document, every section that applies is shown, each under its own heading. The general criteria, which apply to any cancer, can be opened at the bottom of the list.":
            "Choisissez le diagnostic dans la liste pour voir ses critères. Si le cancer figure dans plus d’une section du document de CCO, chaque section applicable est affichée sous son propre titre. Les critères généraux, qui s’appliquent à tout cancer, peuvent être ouverts au bas de la liste.",
        "Answer <1>Yes</1> if the patient meets <2>any one</2> of the criteria, or <3>No</3> if they meet none. For breast, prostate and colorectal cancers, answering No brings up a second question about the Ashkenazi Jewish panel.":
            "Répondez <1>Oui</1> si le patient répond à <2>au moins un</2> des critères, ou <3>Non</3> s’il ne répond à aucun. Pour les cancers du sein, de la prostate et colorectaux, répondre Non fait apparaître une deuxième question sur le panel juif ashkénaze.",
        "If the diagnosis isn’t listed, use <1>General Criteria (All Disease Sites)</1>.":
            "Si le diagnostic ne figure pas dans la liste, utilisez <1>Critères généraux (tous les sièges de cancer)</1>.",
        "Enter the gene and the cDNA change for each variant found in the tumour, for example <1/> <2/>. <3>Enter only the c. change; do not include the protein change (p.).</3> Use “+ Add another variant” for more.":
            "Entrez le gène et le changement d’ADNc de chaque variant trouvé dans la tumeur, par exemple <1/> <2/>. <3>Entrez uniquement le changement c.; n’incluez pas le changement protéique (p.).</3> Utilisez « + Ajouter un autre variant » pour en ajouter.",
        "Enter only the c. change; do not include the protein change (p.).":
            "Entrez uniquement le changement c.; n’incluez pas le changement protéique (p.).",
        "Click <1>Look Up in ClinVar</1>. If the classification has already been confirmed, you can click <2>Skip (Genes Only)</2> instead.":
            "Cliquez sur <1>Rechercher dans ClinVar</1>. Si la classification a déjà été confirmée, vous pouvez plutôt cliquer sur <2>Passer (gènes seulement)</2>.",
        "If ClinVar can’t classify a variant automatically (not found or conflicting), check it yourself using the links provided and mark it as P/LP or not.":
            "Si ClinVar ne permet pas de classer un variant automatiquement (introuvable ou discordant), vérifiez-le vous-même à l’aide des liens fournis et indiquez s’il est P/PP ou non.",
        "Answer any questions that appear for each variant (for example the tumour type or age at diagnosis). Known founder variants listed in the <1>Founder Variants</1> tab are recognised and labelled automatically.":
            "Répondez aux questions qui s’affichent pour chaque variant (par exemple le type de tumeur ou l’âge au diagnostic). Les variants fondateurs connus figurant dans l’onglet <1>Variants fondateurs</1> sont reconnus et signalés automatiquement.",
        "Read the recommendation for each variant in the summary table, with its rationale and references, and the overall recommendation below it.":
            "Consultez la recommandation pour chaque variant dans le tableau récapitulatif, avec sa justification et ses références, puis la recommandation globale au-dessous.",
        "The <1>Decision tree</1> view shows the rules in use. Click <2>Edit decision tree</2> to change them.":
            "La vue <1>Arbre décisionnel</1> montre les règles utilisées. Cliquez sur <2>Modifier l’arbre décisionnel</2> pour les changer.",
        "Add or remove genes in each box. Click a gene to change its conditions (tumour type, age, or your own yes/no question), what happens if they aren’t met, its Box A criteria, or to add a note. You can also change the age cutoff.":
            "Ajoutez ou retirez des gènes dans chaque encadré. Cliquez sur un gène pour modifier ses conditions (type de tumeur, âge ou votre propre question oui/non), ce qui se passe si elles ne sont pas remplies, ses critères de l’encadré A, ou pour ajouter une note. Vous pouvez aussi modifier le seuil d’âge.",
        "Give your workflow a name and click <1>Apply changes</1>.":
            "Donnez un nom à votre flux de travail et cliquez sur <1>Appliquer les modifications</1>.",
        "Open <1>Run variants</1> and enter variants as in the Solid Tumour tab. Results follow your workflow and list how it differs from the original.":
            "Ouvrez <1>Analyser des variants</1> et entrez des variants comme dans l’onglet Variants de tumeurs solides. Les résultats suivent votre flux de travail et énumèrent ses différences avec l’original.",
        "<1>Click “Download file” to keep a permanent copy</1>, and to share it with colleagues, who open it with “Load file”. “Save on this computer” and “Set as default” keep it in your browser only; it is lost if browser data is cleared or you switch browser or device.":
            "<1>Cliquez sur « Télécharger le fichier » pour conserver une copie permanente</1> et la partager avec des collègues, qui l’ouvrent avec « Charger un fichier ». « Enregistrer sur cet ordinateur » et « Définir par défaut » la conservent dans votre navigateur seulement; elle est perdue si les données de navigation sont effacées ou si vous changez de navigateur ou d’appareil.",
        "<1>Reset to original</1> switches back to the built-in flowchart at any time.":
            "<1>Revenir à l’original</1> ramène en tout temps à l’algorithme intégré.",
        "The Hematologic Malignancies section has its own <1>Local Workflow</1> that works the same way. Click <2>Edit</2> on any question or result to change it (a result can become a new question and a question can be replaced by a result), and add or remove diagnoses, targeted history findings and the guidance for unaffected individuals. Use <3>Run a case</3> to try it.":
            "La section Hémopathies malignes a son propre <1>Flux de travail local</1>, qui fonctionne de la même façon. Cliquez sur <2>Modifier</2> à côté d’une question ou d’un résultat pour le changer (un résultat peut devenir une nouvelle question et une question peut être remplacée par un résultat), et ajoutez ou retirez des diagnostics, des antécédents ciblés et des conseils pour les personnes non atteintes. Utilisez <3>Évaluer un cas</3> pour l’essayer.",
        "Select the patient’s hematologic diagnosis, or “Unaffected individual or donor” for guidance on testing relatives and donors.":
            "Sélectionnez le diagnostic hématologique du patient, ou « Personne non atteinte ou donneur » pour des conseils sur le test des apparentés et des donneurs.",
        "Answer the Yes/No questions, which follow the flowchart for that diagnosis (family history, then personal history or somatic findings).":
            "Répondez aux questions oui/non, qui suivent l’algorithme de ce diagnostic (antécédents familiaux, puis antécédents personnels ou résultats somatiques).",
        "Tick any targeted personal or family history findings, and the specimen situation that applies.":
            "Cochez les antécédents personnels ou familiaux ciblés et la situation d’échantillon qui s’applique.",
        "Read the recommendation (panel, or testing not required), any genes or syndromes to make sure are covered, and the recommended specimen. Box 2 (somatic findings), definitions and references are listed below the result.":
            "Consultez la recommandation (panel, ou test non requis), les gènes ou syndromes dont il faut s’assurer qu’ils sont couverts, et l’échantillon recommandé. L’encadré 2 (résultats somatiques), les définitions et les références figurent sous le résultat.",
        "To keep a record, click <1>Save as PDF</1> at the top right. It saves the tab you are on.":
            "Pour conserver une trace, cliquez sur <1>Enregistrer en PDF</1> en haut à droite. L’onglet affiché est enregistré.",
        "Sources": "Sources",
        "Hereditary Cancer Testing Eligibility Criteria, v4.0": "Hereditary Cancer Testing Eligibility Criteria, v4.0",
        "Ontario Health – Cancer Care Ontario. <1>Hereditary Cancer Testing Eligibility Criteria, v4.0</1> (June 2026).":
            "Santé Ontario – Action Cancer Ontario. <1>Hereditary Cancer Testing Eligibility Criteria, v4.0</1> (juin 2026; en anglais seulement).",
        "Annals of Oncology": "Annals of Oncology",
        "JCO Oncology Practice": "JCO Oncology Practice",
        "Journal of Medical Genetics": "Journal of Medical Genetics",
        "J Genet Couns": "J Genet Couns",
        "Br J Haematol": "Br J Haematol",
        "Blood Res": "Blood Res",
        "ASCO Educational Book": "ASCO Educational Book",
        "Kuzbari Z, et al. <1>Germline-focused analysis of tumour-detected variants in 49,264 cancer patients: ESMO Precision Medicine Working Group recommendations</1>. <2>Annals of Oncology</2> (2022).":
            "Kuzbari Z, et al. <1>Germline-focused analysis of tumour-detected variants in 49,264 cancer patients: ESMO Precision Medicine Working Group recommendations</1>. <2>Annals of Oncology</2> (2022).",
        "Ricker C, et al. <1>Selection of Germline Genetic Testing Panels in Patients With Cancer: ASCO Guideline Clinical Insights</1>. <2>JCO Oncology Practice</2> (2024).":
            "Ricker C, et al. <1>Selection of Germline Genetic Testing Panels in Patients With Cancer: ASCO Guideline Clinical Insights</1>. <2>JCO Oncology Practice</2> (2024).",
        "McVeigh et al. <1>UKCGG/CanVIG-UK framework for germline follow-up of tumour-detected variants (2026 refinement)</1>. <2>Journal of Medical Genetics</2> (2026).":
            "McVeigh et al. <1>UKCGG/CanVIG-UK framework for germline follow-up of tumour-detected variants (2026 refinement)</1>. <2>Journal of Medical Genetics</2> (2026).",
        "Stewart BL, Smith-Simmer K, et al. Risk assessment and genetic counseling for hematologic malignancies: practice resource of the National Society of Genetic Counselors. J Genet Couns. 2025;34:e1959. <1>doi:10.1002/jgc4.1959</1>":
            "Stewart BL, Smith-Simmer K, et al. Risk assessment and genetic counseling for hematologic malignancies: practice resource of the National Society of Genetic Counselors. J Genet Couns. 2025;34:e1959. <1>doi:10.1002/jgc4.1959</1>",
        "Speight B, et al. Somatic and germline genetic testing pathways in haematological malignancies: best practice consensus guidelines (UKCGG, CanGene-CanVar, NHS England). Br J Haematol. 2026;208:1211-1222. <1>doi:10.1111/bjh.70404</1>":
            "Speight B, et al. Somatic and germline genetic testing pathways in haematological malignancies: best practice consensus guidelines (UKCGG, CanGene-CanVar, NHS England). Br J Haematol. 2026;208:1211-1222. <1>doi:10.1111/bjh.70404</1>",
        "Godley LA, DiNardo CD, Bolton K. Germline predisposition in hematologic malignancies: testing, management, and implications. ASCO Educ Book. 2024;44:e432218. <1>doi:10.1200/EDBK_432218</1>":
            "Godley LA, DiNardo CD, Bolton K. Germline predisposition in hematologic malignancies: testing, management, and implications. ASCO Educ Book. 2024;44:e432218. <1>doi:10.1200/EDBK_432218</1>",
        "Clark A, et al. Management of patients with germline predisposition to haematological malignancies considered for allogeneic blood and marrow transplantation: best practice consensus guidelines (UKCGG, CanGene-CanVar, NHS England GLH Haematological Malignancies Working Group, BSBMTCT). Br J Haematol. 2023;201(1):35–44. <1>doi:10.1111/bjh.18682</1>":
            "Clark A, et al. Management of patients with germline predisposition to haematological malignancies considered for allogeneic blood and marrow transplantation: best practice consensus guidelines (UKCGG, CanGene-CanVar, NHS England GLH Haematological Malignancies Working Group, BSBMTCT). Br J Haematol. 2023;201(1):35–44. <1>doi:10.1111/bjh.18682</1>",
        "Park M. Overview of inherited bone marrow failure syndromes. Blood Res. 2022;57:S49-S54. <1>doi:10.5045/br.2022.2022012</1>":
            "Park M. Overview of inherited bone marrow failure syndromes. Blood Res. 2022;57:S49-S54. <1>doi:10.5045/br.2022.2022012</1>",
        "doi:10.1002/jgc4.1959": "doi:10.1002/jgc4.1959",
        "doi:10.1111/bjh.70404": "doi:10.1111/bjh.70404",
        "doi:10.1200/EDBK_432218": "doi:10.1200/EDBK_432218",
        "doi:10.1111/bjh.18682": "doi:10.1111/bjh.18682",
        "doi:10.5045/br.2022.2022012": "doi:10.5045/br.2022.2022012",
        "Hematologic malignancies: Stewart BL, et al. <1>NSGC practice resource</1>, <2>J Genet Couns</2> (2025); Speight B, et al. <3>UKCGG/CanGene-CanVar/NHS England consensus guidelines</3>, <4>Br J Haematol</4> (2026); Godley LA, et al. <5>ASCO Educational Book</5> (2024); Clark A, et al. <6>UKCGG/BSBMTCT transplant consensus guidelines</6>, <7>Br J Haematol</7> (2023); Park M. <8>Overview of inherited bone marrow failure syndromes</8>, <9>Blood Res</9> (2022).":
            "Hémopathies malignes : Stewart BL, et al. <1>Guide de pratique de la NSGC</1>, <2>J Genet Couns</2> (2025); Speight B, et al. <3>Lignes directrices consensuelles UKCGG/CanGene-CanVar/NHS England</3>, <4>Br J Haematol</4> (2026); Godley LA, et al. <5>ASCO Educational Book</5> (2024); Clark A, et al. <6>Lignes directrices consensuelles UKCGG/BSBMTCT sur la greffe</6>, <7>Br J Haematol</7> (2023); Park M. <8>Overview of inherited bone marrow failure syndromes</8>, <9>Blood Res</9> (2022). Ces documents sont en anglais.",
        "Variant classifications from <1>NCBI ClinVar</1>, National Center for Biotechnology Information, U.S. National Library of Medicine.":
            "Classifications des variants : <1>NCBI ClinVar</1>, National Center for Biotechnology Information, U.S. National Library of Medicine.",
        "Privacy": "Confidentialité",
        "No patient information is stored, and there are no accounts. Everything you enter is cleared when you close or refresh the page. The only information sent outside your computer is the gene and cDNA change sent to NCBI ClinVar for the variant lookup. Local workflows saved in your browser contain rules only.":
            "Aucun renseignement sur les patients n’est conservé, et il n’y a pas de comptes. Tout ce que vous entrez est effacé à la fermeture ou à l’actualisation de la page. Les seuls renseignements envoyés hors de votre ordinateur sont le gène et le changement d’ADNc transmis à NCBI ClinVar pour la recherche du variant. Les flux de travail locaux enregistrés dans votre navigateur ne contiennent que des règles.",
        "The team": "L’équipe",
        "[Name]": "[Nom]",
        "[Affiliation]": "[Affiliation]",
        "[Introduction]": "[Présentation]",
        "Contact us": "Nous joindre",
        "Questions, feedback, or found an error? Email us at <1/>. Please do not include any patient-identifying information.":
            "Des questions, des commentaires ou une erreur à signaler? Écrivez-nous à <1/>. N’incluez aucun renseignement permettant d’identifier un patient.",
    },

    // Extra search words for the diagnosis box, used only in French
    synonyms: {
        "General Criteria (All Disease Sites)": ["tout cancer", "général", "autre cancer", "variant connu dans la famille", "porteur"],
        "Breast Adenocarcinoma": ["cancer du sein", "carcinome mammaire", "CSTN", "triple négatif", "carcinome canalaire", "CCIS"],
        "Lobular Breast Cancer": ["cancer du sein lobulaire", "carcinome lobulaire invasif", "CLI"],
        "Ovarian Serous Carcinoma": ["cancer de l’ovaire", "carcinome ovarien", "cancer ovarien"],
        "Fallopian Tube Cancer": ["cancer tubaire", "trompe utérine"],
        "Peritoneal Cancer": ["cancer péritonéal", "carcinome péritonéal primitif"],
        "Prostate Cancer": ["adénocarcinome prostatique", "cancer prostatique"],
        "Pancreatic Duct Adenocarcinoma": ["cancer du pancréas", "cancer pancréatique", "ACP"],
        "Pancreatic Adenocarcinoma": ["cancer du pancréas", "cancer pancréatique"],
        "Cholangiocarcinoma": ["cancer des voies biliaires", "cancer biliaire"],
        "Gallbladder Cancer": ["cancer de la vésicule", "cancer vésiculaire"],
        "Biliary Tract Cancer": ["cancer biliaire", "cancer du cholédoque"],
        "Diffuse Gastric Cancer": ["CGD", "linite plastique", "cancer de l’estomac", "cellules en bague à chaton"],
        "Gastric Adenocarcinoma": ["cancer de l’estomac", "cancer gastrique"],
        "Gastroesophageal Junction Adenocarcinoma": ["JGO", "cancer de l’œsophage", "cardia"],
        "Colon Adenocarcinoma": ["cancer du côlon", "cancer de l’intestin", "gros intestin"],
        "Colorectal Cancer": ["cancer de l’intestin", "cancer du côlon", "cancer du rectum", "CCR", "polypes", "polypose", "PAF", "syndrome de Lynch"],
        "Endometrial Cancer": ["cancer de l’utérus", "cancer utérin", "corps de l’utérus"],
        "Sebaceous Neoplasm": ["Muir-Torre", "adénome sébacé", "carcinome sébacé"],
        "Small Bowel Cancer": ["intestin grêle", "duodénum", "jéjunum", "iléon"],
        "Clear Cell Renal Cell Carcinoma": ["cancer du rein", "cancer rénal", "CRCC"],
        "Papillary Renal Cell Carcinoma": ["cancer du rein", "cancer rénal"],
        "Chromophobe Renal Cell Carcinoma": ["cancer du rein", "cancer rénal"],
        "Renal Cell Carcinoma": ["cancer du rein", "cancer rénal", "tumeur du rein", "carcinome rénal"],
        "Gastrointestinal Stromal Tumour": ["GIST", "tumeur stromale"],
        "Malignant Melanoma": ["cancer de la peau", "mélanome"],
        "Cutaneous Melanoma": ["cancer de la peau", "mélanome de la peau"],
        "Uveal Melanoma": ["mélanome de l’œil", "mélanome oculaire", "mélanome choroïdien", "cancer de l’œil"],
        "Pheochromocytoma": ["tumeur surrénalienne", "phéo", "surrénale"],
        "Paraganglioma": ["tumeur du glomus carotidien", "glomus", "PGL"],
        "Medullary Thyroid Cancer": ["CMT", "cancer de la thyroïde", "NEM2"],
        "Glioblastoma": ["GBM", "cancer du cerveau", "tumeur au cerveau"],
        "Glioma": ["astrocytome", "oligodendrogliome", "cancer du cerveau", "gliome de haut grade"],
        "Brain Tumour": ["cancer du cerveau", "tumeur au cerveau", "tumeur du SNC"],
        "Lung Adenocarcinoma": ["cancer du poumon", "cancer pulmonaire", "CPNPC"],
        "Soft Tissue Sarcoma": ["STM", "sarcome"],
        "Leiomyosarcoma": ["sarcome du muscle lisse", "sarcome utérin"],
        "Rhabdomyosarcoma": ["RMS", "sarcome musculaire"],
        "Liposarcoma": ["sarcome graisseux"],
        "Osteosarcoma": ["cancer des os", "sarcome osseux"],
        "Medulloblastoma": ["tumeur cérébrale de l’enfant", "tumeur cérébelleuse"],
        "Wilms Tumour": ["cancer rénal pédiatrique", "tumeur rénale pédiatrique"],
        "Nephroblastoma": ["cancer rénal pédiatrique", "tumeur de Wilms"],
        "Neuroblastoma": ["tumeur neuroblastique"],
        "Ganglioneuroblastoma": ["tumeur neuroblastique"],
        "Ganglioneuroma": ["tumeur neuroblastique"],
    }
};
