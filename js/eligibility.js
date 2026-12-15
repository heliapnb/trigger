// --- ELIGIBILITY DATA (Hereditary Cancer Testing Eligibility Criteria v4.0, June 2026) ---
// Criteria that apply to cancers in more than one section of v4.0 (see dxAlsoCheck)
const CRIT_MMR_DEFICIENT = "Mismatch repair (MMR) deficient tumour (any age): MSH2, MSH6, or isolated PMS2 IHC-deficient Lynch tumour (excluding sebaceous neoplasm); OR MLH1 ± PMS2 IHC-deficient Lynch tumour with unmethylated MLH1 promoter (for colorectal tumours, also absence of BRAF V600E)";
const CRIT_AMSTERDAM = "Amsterdam I/II family: ≥ 3 affected FDR/SDR with colorectal, endometrial, small bowel, ureter, or renal pelvis cancer over two successive generations, ≥ 1 diagnosed under 50y, and ≥ 1 an FDR of the other two";
const CRIT_DGC_AND_LBC = "Both diffuse gastric cancer (DGC) and lobular breast cancer, diagnosed ≤ 70y";
const CRIT_GASTRIC_FAMILY = "Family history: ≥ 2 FDR/SDR with gastric cancer (any age), ≥ 1 confirmed DGC; OR ≥ 1 FDR/SDR with DGC (any age) plus ≥ 1 FDR/SDR with lobular breast cancer ≤ 70y in different family members on the same side; OR ≥ 2 FDR/SDR with lobular breast cancer ≤ 50y; OR ≥ 3 FDR/SDR with gastric cancer (any type)";

const dxCategories = {
    // General Criteria for All Disease Sites — apply to any hereditary cancer
    // syndrome / test, not tied to a specific tumour type (v4.0, criteria 1–8).
    "General": [
        "Empirical evidence or an established risk model estimates a ≥ 5% likelihood of a P/LP variant",
        "A blood relative has a known P/LP variant in a cancer susceptibility gene on the approved gene list",
        "Testing would aid systemic therapy planning: the patient may benefit from a targeted therapy based on germline variant status and meets all other criteria for that therapy",
        "Previously uninformative testing was done with older methods (e.g. single-gene, no del/dup analysis) and updated testing has a reasonable likelihood of clinical benefit",
        "Carrier of reproductive age, or planning a pregnancy, for a gene linked to an autosomal recessive condition: consider actionability, consanguinity, founder variants, carrier frequency, and penetrance; full testing of the gene is offered to the other genetic contributor",
        "Clinical judgement supports testing in a family suspicious for hereditary risk, even when established criteria are not met",
        "A clinically significant IHC deficiency (e.g. mismatch repair loss) suggests a hereditary cancer syndrome",
        "A clinically significant variant identified on a tumour/somatic molecular report warrants confirmatory germline testing"
    ],
    // Hereditary Breast, Ovarian, Prostate, Biliary Tract, and Pancreatic Cancers —
    // v4.0 presents these as one merged criteria list, so every cancer in the bundle
    // shows the full set of criteria below.
    "BreastOvarianProstateBiliaryPancreatic": [
        "Personal history of breast cancer ≤ 50y",
        "Breast cancer at any age that is triple negative invasive, OR ≥ 2 primary (non-recurrent) breast cancers, OR breast cancer in a person assigned male at birth",
        "Invasive epithelial ovarian cancer (any grade), fallopian tube cancer, or primary peritoneal cancer (any age)",
        "Exocrine pancreatic cancer (any age)",
        "Biliary tract cancer, e.g. cholangiocarcinoma or gallbladder cancer (any age)",
        "Prostate cancer ≤ 50y",
        "High-risk prostate cancer (any age): metastatic; OR high-risk locally advanced with ≥ 1 of T3 or higher staging, Grade Group 4 or 5 (Gleason 8–10), lymph node involvement, or PSA ≥ 20",
        "Breast or prostate cancer (any age) with ≥ 1 FDR/SDR whose cancer meets any criterion above, OR ≥ 2 FDR/SDR with prostate and/or breast cancer (any age or stage)"
    ],
    "Lynch": [
        "Personal history of colorectal cancer ≤ 50y",
        "Personal history of endometrial cancer ≤ 50y",
        CRIT_MMR_DEFICIENT,
        "MMR IHC-deficient sebaceous neoplasm plus ≥ 1 of: diagnosis ≤ 60y; ≥ 2 primary sebaceous neoplasms; or personal and/or family history (FDR/SDR) of a Lynch-associated cancer",
        CRIT_AMSTERDAM,
        "Suspicious extracolonic tumour: cribriform-morular variant of papillary thyroid cancer; hepatoblastoma; desmoid ≤ 40y; or retinal pigment epithelium (RPE) hamartomas associated with FAP",
        "Personal history of polyps with relevant additional risk factors. Polyp histology must be confirmed by pathology. <a href='#' onclick='showPolyposisTable();return false;' style='text-decoration:underline;font-weight:600;'>View the full polyposis criteria table →</a>"
    ],
    "Gastric": [
        "Diagnosis ≤ 50y of gastric adenocarcinoma, gastroesophageal junction adenocarcinoma, gastric in situ signet ring cells, or gastric pagetoid spread of signet ring cells",
        CRIT_DGC_AND_LBC,
        "DGC (any age) with Māori ancestry, OR a personal or family history of cleft lip/palate",
        CRIT_GASTRIC_FAMILY
    ],
    "Renal": [
        "Renal tumour with ≥ 1 of: bilateral or multifocal disease; diagnosis ≤ 45y; ≥ 1 FDR/SDR with a renal tumour; non-clear cell pathology (papillary, chromophobe, oncocytic, hybrid); evidence of syndromic presentation (e.g. seizures, pneumothorax); or personal/family history of associated tumours (e.g. hemangioblastoma, leiomyomas, angiomyolipomas)"
    ],
    "GIST": [
        "≥ 2 primary GISTs",
        "GIST diagnosed ≤ 18y",
        "GIST with syndromic manifestations",
        "SDH-deficient GIST, or GIST with tumour-detected variants in NF1, SDHA, SDHAF2, SDHB, SDHC, or SDHD",
        "GIST (any age) with ≥ 1 FDR/SDR with a GIST, pheochromocytoma, or paraganglioma (any age)"
    ],
    "Melanoma": [
        "≥ 3 primary malignant cutaneous melanomas",
        "Uveal melanoma (any age)",
        "Malignant cutaneous melanoma ≤ 18y",
        "Malignant cutaneous melanoma ≤ 40y with ≥ 1 FDR/SDR with malignant melanoma (any age)",
        "Malignant melanoma (any age) with ≥ 1 of: ≥ 1 FDR with uveal melanoma; ≥ 1 FDR/SDR with malignant cutaneous melanoma ≤ 40y; ≥ 1 FDR/SDR with exocrine pancreatic cancer or a neural system tumour; or ≥ 2 FDR/SDR with any combination of malignant cutaneous melanoma, exocrine pancreatic cancer, or neural system tumour"
    ],
    "Pheo_Para": [
        "Personal history of a pheochromocytoma and/or paraganglioma at any age"
    ],
    // Medullary thyroid cancer — local addition (not listed in v4.0); any MTC
    // warrants germline testing (RET / MEN2).
    "MTC": [
        "Personal history of medullary thyroid cancer at any age"
    ],
    "CNS": [
        "Brain tumour with ≥ 1 of: a personal history of ≥ 1 additional primary tumour and/or cancer (e.g. brain, soft tissue, Lynch-associated); ≥ 1 FDR/SDR with ≥ 2 primary tumours or cancers in one person; or ≥ 2 FDR/SDR with brain tumours and/or associated cancers (Lynch, Li-Fraumeni, soft tissue) on the same side of the family"
    ],
    "Lung": [
        "Lung adenocarcinoma (regardless of smoking history) diagnosed ≤ 45y with ≥ 1 of: a personal history of pre-menopausal breast cancer, glioma, adrenocortical carcinoma, acute leukemia, or choroid plexus tumour; OR ≥ 1 FDR/SDR with pre-menopausal breast cancer, glioma, sarcoma, adrenocortical carcinoma, acute leukemia, choroid plexus tumour, or lung adenocarcinoma diagnosed ≤ 55y",
        "Lung adenocarcinoma diagnosed ≤ 50y with a somatic EGFR-activating variant or deletion (e.g. p.L858R, p.G719A/C/S, exon 19 deletion)",
        "EGFR T790M variant in the associated lung tumour in a tyrosine kinase inhibitor treatment-naïve patient"
    ],
    "SoftTissue": [
        "Sarcoma ≤ 45y with ≥ 1 of: a family history of young-onset malignancy in a FDR/SDR; or congenital anomalies",
        "Osteosarcoma ≤ 18y",
        "Rhabdomyosarcoma with ≥ 1 of: diagnosis ≤ 4y; anaplastic histology; or gynecologic site"
    ],
    "Medulloblastoma": [
        "WNT-subgroup medulloblastoma with ≥ 1 of: no somatic CTNNB1 activating variant (if somatic sequencing done); beta-catenin IHC showing lack of nuclear staining (if somatic sequencing not done); or a family history suspicious of FAP",
        "SHH-subgroup medulloblastoma",
        "Group 3 or 4 medulloblastoma with a family history suspicious of hereditary breast and ovarian cancer"
    ],
    "Nephroblastoma": [
        "Personal history of a Wilms tumour (nephroblastoma). All patients should also have concurrent testing for Beckwith-Wiedemann syndrome"
    ],
    "Neuroblastoma": [
        "Neuroblastic tumour (neuroblastoma, ganglioneuroblastoma, or ganglioneuroma) with ≥ 1 of: bilateral or multifocal disease; or a FDR/SDR with a neuroblastic tumour",
        "Neuroblastic tumour with features consistent with Noonan syndrome or other RASopathies, NF1, or Weaver syndrome",
        "Neuroblastic tumour with ≥ 1 of: Hirschsprung disease or unexplained significant constipation; or congenital central hypoventilation syndrome or sleep apnea requiring ventilation aids"
    ],
    // Parts of other sections that also apply to a diagnosis — used by dxAlsoCheck only
    "LynchAssociated": [CRIT_MMR_DEFICIENT, CRIT_AMSTERDAM],
    "GastricLobular": [CRIT_DGC_AND_LBC, CRIT_GASTRIC_FAMILY],
    "AshkenaziJewish": [
        "Ashkenazi Jewish descent (≥ 1 grandparent of Ashkenazi Jewish descent on the side of the family with a cancer history) with a personal history of breast, prostate, or colorectal cancer and/or GI polyposis at any age"
    ]
};

// Heading shown above each group of criteria (the v4.0 section names)
const dxCategoryTitles = {
    "General": "General criteria for all disease sites",
    "BreastOvarianProstateBiliaryPancreatic": "Hereditary breast, ovarian, prostate, biliary tract, and pancreatic cancers",
    "Lynch": "Hereditary colorectal cancer / polyposis and associated cancers (including Lynch syndrome)",
    "Gastric": "Hereditary gastric cancer",
    "Renal": "Hereditary renal tumour syndromes",
    "GIST": "Hereditary gastrointestinal stromal tumours",
    "Melanoma": "Hereditary melanoma",
    "Pheo_Para": "Hereditary pheochromocytoma and paraganglioma",
    "MTC": "Medullary thyroid cancer (local addition, not in the CCO v4.0 document)",
    "CNS": "Hereditary central nervous system tumour syndromes",
    "Lung": "Hereditary lung cancer",
    "SoftTissue": "Hereditary sarcomas",
    "Medulloblastoma": "Hereditary medulloblastoma",
    "Nephroblastoma": "Hereditary nephroblastoma (Wilms tumour)",
    "Neuroblastoma": "Hereditary neuroblastoma",
    "LynchAssociated": "Lynch syndrome: criteria that also apply to this tumour type",
    "GastricLobular": "Hereditary gastric cancer: criteria that also apply to lobular breast cancer",
    "AshkenaziJewish": "Ashkenazi Jewish panel: for patients who do not meet any of the criteria above"
};

// CCO notes shown under a group's criteria (guidance, not criteria). notFor lists
// diagnoses in the section that the note's own wording does not cover.
const dxCategoryNotes = {
    "SoftTissue": [
        {
            label: "Referral to clinical genetics",
            text: "A separate referral to clinical genetics may be required for broader assessment and genetic testing for children with a sarcoma. Patients with syndromic presentations may require a physical exam by a clinical geneticist or physician with specialized training in genetics. Alternative testing may be prioritized based on genetics assessment (e.g., single gene testing, genome-wide sequencing)."
        },
        {
            label: "If the patient is under 18 (pediatric)",
            text: "In the pediatric context, consider ordering a combination of panels and/or single genes (e.g., GIST, Schwannomatosis, Rhabdoid Panels) or the Comprehensive Panel for specific non-rhabdomyosarcoma soft tissue sarcomas.",
            notFor: ["Rhabdomyosarcoma", "Osteosarcoma"]
        }
    ]
};

// Each diagnosis's main section. Sections that also apply are in dxAlsoCheck.
const dxMapping = {
    // General criteria that apply across all disease sites
    "General Criteria (All Disease Sites)": "General",
    // Hereditary Breast, Ovarian, Prostate, Biliary Tract, and Pancreatic Cancers
    // (all share the one merged v4.0 criteria list)
    "Breast Adenocarcinoma": "BreastOvarianProstateBiliaryPancreatic",
    "Lobular Breast Cancer": "BreastOvarianProstateBiliaryPancreatic",
    "Ovarian Serous Carcinoma": "BreastOvarianProstateBiliaryPancreatic",
    "Fallopian Tube Cancer": "BreastOvarianProstateBiliaryPancreatic",
    "Peritoneal Cancer": "BreastOvarianProstateBiliaryPancreatic",
    "Prostate Cancer": "BreastOvarianProstateBiliaryPancreatic",
    "Pancreatic Duct Adenocarcinoma": "BreastOvarianProstateBiliaryPancreatic",
    "Pancreatic Adenocarcinoma": "BreastOvarianProstateBiliaryPancreatic",
    "Cholangiocarcinoma": "BreastOvarianProstateBiliaryPancreatic",
    "Gallbladder Cancer": "BreastOvarianProstateBiliaryPancreatic",
    "Biliary Tract Cancer": "BreastOvarianProstateBiliaryPancreatic",
    // Gastric
    "Diffuse Gastric Cancer": "Gastric",
    "Gastric Adenocarcinoma": "Gastric",
    "Gastroesophageal Junction Adenocarcinoma": "Gastric",
    // Lynch / colorectal / polyposis
    "Colon Adenocarcinoma": "Lynch",
    "Colorectal Cancer": "Lynch",
    "Endometrial Cancer": "Lynch",
    "Sebaceous Neoplasm": "Lynch",
    "Small Bowel Cancer": "Lynch",
    // Renal
    "Clear Cell Renal Cell Carcinoma": "Renal",
    "Papillary Renal Cell Carcinoma": "Renal",
    "Chromophobe Renal Cell Carcinoma": "Renal",
    "Renal Cell Carcinoma": "Renal",
    // GIST
    "Gastrointestinal Stromal Tumour": "GIST",
    // Melanoma
    "Malignant Melanoma": "Melanoma",
    "Cutaneous Melanoma": "Melanoma",
    "Uveal Melanoma": "Melanoma",
    // Pheochromocytoma / Paraganglioma
    "Pheochromocytoma": "Pheo_Para",
    "Paraganglioma": "Pheo_Para",
    // Medullary thyroid cancer
    "Medullary Thyroid Cancer": "MTC",
    // CNS
    "Glioblastoma": "CNS",
    "Glioma": "CNS",
    "Brain Tumour": "CNS",
    // Lung
    "Lung Adenocarcinoma": "Lung",
    // Soft tissue / bone sarcoma
    "Soft Tissue Sarcoma": "SoftTissue",
    "Leiomyosarcoma": "SoftTissue",
    "Rhabdomyosarcoma": "SoftTissue",
    "Liposarcoma": "SoftTissue",
    "Osteosarcoma": "SoftTissue",
    // Pediatric cancer syndromes
    "Medulloblastoma": "Medulloblastoma",
    "Wilms Tumour": "Nephroblastoma",
    "Nephroblastoma": "Nephroblastoma",
    "Neuroblastoma": "Neuroblastoma",
    "Ganglioneuroblastoma": "Neuroblastoma",
    "Ganglioneuroma": "Neuroblastoma"
};

// Other v4.0 sections whose criteria the same cancer can meet. Shown as extra groups
// under the main section, so no route to eligibility is missed.
//  - LynchAssociated: tumour types v4.0 Appendix C lists as Lynch syndrome cancers
//    (gastric, GEJ, pancreas, hepatobiliary, ovarian, high-grade glioma, sarcoma…)
//  - GastricLobular: lobular breast cancer is named in the gastric criteria. Also shown
//    for Breast Adenocarcinoma, whose synonyms include invasive lobular carcinoma.
//  - AshkenaziJewish: v4.0 names breast, prostate and colorectal cancer / GI polyposis
//  - CNS: a medulloblastoma is also a brain tumour
const dxAlsoCheck = {
    "Breast Adenocarcinoma": ["GastricLobular", "AshkenaziJewish"],
    "Lobular Breast Cancer": ["GastricLobular", "AshkenaziJewish"],
    "Prostate Cancer": ["AshkenaziJewish"],
    "Colon Adenocarcinoma": ["AshkenaziJewish"],
    "Colorectal Cancer": ["AshkenaziJewish"],
    "Ovarian Serous Carcinoma": ["LynchAssociated"],
    "Pancreatic Duct Adenocarcinoma": ["LynchAssociated"],
    "Pancreatic Adenocarcinoma": ["LynchAssociated"],
    "Cholangiocarcinoma": ["LynchAssociated"],
    "Gallbladder Cancer": ["LynchAssociated"],
    "Biliary Tract Cancer": ["LynchAssociated"],
    "Diffuse Gastric Cancer": ["LynchAssociated"],
    "Gastric Adenocarcinoma": ["LynchAssociated"],
    "Gastroesophageal Junction Adenocarcinoma": ["LynchAssociated"],
    "Glioblastoma": ["LynchAssociated"],
    "Glioma": ["LynchAssociated"],
    "Brain Tumour": ["LynchAssociated"],
    "Soft Tissue Sarcoma": ["LynchAssociated"],
    "Leiomyosarcoma": ["LynchAssociated"],
    "Rhabdomyosarcoma": ["LynchAssociated"],
    "Liposarcoma": ["LynchAssociated"],
    "Osteosarcoma": ["LynchAssociated"],
    "Medulloblastoma": ["CNS"]
};

// Headings that need different wording for a particular diagnosis
const dxAlsoCheckTitles = {
    "Breast Adenocarcinoma": { "GastricLobular": "Hereditary gastric cancer: criteria that also apply if the breast cancer is lobular" },
    "Glioma": { "LynchAssociated": "Lynch syndrome: criteria that also apply if this is a high-grade glioma" },
    "Brain Tumour": { "LynchAssociated": "Lynch syndrome: criteria that also apply if this is a high-grade glioma" }
};

// --- SEARCH SYNONYMS ---
// Everyday terms, abbreviations, and clinical shorthand that should surface a
// diagnosis even when they do not appear in its name. Reviewed clinically —
// add freely as colleagues report search misses.
const dxSynonyms = {
    "General Criteria (All Disease Sites)": ["general criteria", "all disease sites", "any cancer", "any tumour", "known familial variant", "relative with variant", "cascade testing", "risk model", "systemic therapy", "clinical judgement", "tumour detected variant"],

    "Breast Adenocarcinoma": ["breast cancer", "idc", "invasive ductal carcinoma", "ductal carcinoma", "dcis", "ductal carcinoma in situ", "ilc", "invasive lobular carcinoma", "invasive carcinoma of no special type", "triple negative breast cancer", "triple negative", "tnbc", "male breast cancer", "breast", "ashkenazi jewish"],
    "Ovarian Serous Carcinoma": ["ovarian cancer", "epithelial ovarian cancer", "high grade serous carcinoma", "hgsoc", "ovary"],
    "Fallopian Tube Cancer": ["fallopian tube carcinoma", "serous tubal intraepithelial carcinoma", "stic"],
    "Peritoneal Cancer": ["primary peritoneal cancer", "peritoneum"],
    "Prostate Cancer": ["prostate adenocarcinoma", "metastatic prostate cancer", "high risk prostate cancer", "ashkenazi jewish"],
    "Pancreatic Duct Adenocarcinoma": ["pdac", "pancreatic cancer", "exocrine pancreatic cancer", "pancreas"],
    "Pancreatic Adenocarcinoma": ["pancreatic cancer", "exocrine pancreatic cancer", "pancreas"],
    "Cholangiocarcinoma": ["bile duct cancer", "biliary tract cancer", "intrahepatic cholangiocarcinoma"],
    "Gallbladder Cancer": ["biliary tract cancer", "gall bladder"],
    "Biliary Tract Cancer": ["bile duct cancer", "cholangiocarcinoma", "gallbladder cancer"],

    "Lobular Breast Cancer": ["invasive lobular carcinoma", "ilc", "lobular carcinoma", "ashkenazi jewish"],
    "Diffuse Gastric Cancer": ["dgc", "hereditary diffuse gastric cancer", "hdgc", "signet ring cell carcinoma", "stomach cancer"],
    "Gastric Adenocarcinoma": ["stomach cancer", "gastric cancer"],
    "Gastroesophageal Junction Adenocarcinoma": ["gej adenocarcinoma", "oesophagogastric junction", "esophagogastric junction", "cardia"],

    "Colon Adenocarcinoma": ["bowel cancer", "colon cancer", "large bowel cancer", "crc", "ashkenazi jewish"],
    "Colorectal Cancer": ["bowel cancer", "colon cancer", "rectal cancer", "large bowel cancer", "crc", "lynch syndrome", "mismatch repair deficient", "mmr deficient", "msi high", "polyposis", "familial adenomatous polyposis", "fap", "adenomas", "juvenile polyposis", "peutz jeghers", "serrated polyps", "sessile serrated", "fundic gland polyps", "hamartoma", "amsterdam criteria", "ashkenazi jewish"],
    "Endometrial Cancer": ["uterine cancer", "womb cancer", "endometrial carcinoma", "endometrium"],
    "Sebaceous Neoplasm": ["sebaceous adenoma", "sebaceous carcinoma", "muir torre syndrome"],
    "Small Bowel Cancer": ["small intestine cancer", "duodenal cancer"],

    "Clear Cell Renal Cell Carcinoma": ["kidney cancer", "ccrcc", "renal cancer"],
    "Papillary Renal Cell Carcinoma": ["kidney cancer", "renal cancer", "non clear cell"],
    "Chromophobe Renal Cell Carcinoma": ["kidney cancer", "renal cancer", "non clear cell"],
    "Renal Cell Carcinoma": ["kidney cancer", "rcc", "renal tumour", "renal cancer"],

    "Gastrointestinal Stromal Tumour": ["gist", "sdh deficient gist"],

    "Malignant Melanoma": ["skin cancer", "melanoma", "cutaneous melanoma"],
    "Cutaneous Melanoma": ["skin cancer", "malignant melanoma", "mole"],
    "Uveal Melanoma": ["eye melanoma", "ocular melanoma", "choroidal melanoma"],

    "Pheochromocytoma": ["ppgl", "adrenal tumour", "phaeochromocytoma"],
    "Paraganglioma": ["ppgl", "glomus tumour", "head and neck paraganglioma"],

    "Medullary Thyroid Cancer": ["mtc", "medullary thyroid carcinoma", "thyroid cancer", "men2", "multiple endocrine neoplasia type 2", "ret"],

    "Glioblastoma": ["gbm", "glioblastoma multiforme", "brain cancer", "high grade glioma"],
    "Glioma": ["brain cancer", "astrocytoma", "oligodendroglioma", "high grade glioma"],
    "Brain Tumour": ["brain cancer", "cns tumour", "central nervous system tumour"],

    "Lung Adenocarcinoma": ["lung cancer", "nsclc", "non small cell lung cancer", "egfr"],

    "Soft Tissue Sarcoma": ["sarcoma", "sts"],
    "Leiomyosarcoma": ["sarcoma", "lms"],
    "Rhabdomyosarcoma": ["sarcoma", "rms"],
    "Liposarcoma": ["sarcoma"],
    "Osteosarcoma": ["bone cancer", "bone sarcoma", "sarcoma"],

    "Medulloblastoma": ["brain cancer", "paediatric brain tumour", "pediatric brain tumour", "wnt", "shh"],
    "Wilms Tumour": ["nephroblastoma", "kidney cancer", "paediatric kidney tumour", "pediatric kidney tumour"],
    "Nephroblastoma": ["wilms tumour", "kidney cancer"],
    "Neuroblastoma": ["neuroblastic tumour", "paediatric", "pediatric"],
    "Ganglioneuroblastoma": ["neuroblastic tumour"],
    "Ganglioneuroma": ["neuroblastic tumour"]
};

// --- ELIGIBILITY HELPERS (pure, no DOM) ---

// Fold British/American spellings and punctuation so "brain tumor" matches
// "Brain Tumour", "phaeochromocytoma" matches "Pheochromocytoma", etc.
function normalizeSearchText(s) {
    return (s || '')
        .normalize('NFD').replace(/[̀-ͯ]/g, '') // strip accents: Māori → Maori
        .toLowerCase()
        .replace(/œ/g, 'oe').replace(/æ/g, 'ae')
        .replace(/tumou?rs?\b/g, 'tumour')
        .replace(/\bphaeo/g, 'pheo')
        .replace(/\boesophag/g, 'esophag')
        .replace(/\bpaediatric\b/g, 'pediatric')
        .replace(/[^a-z0-9]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

// Matches on the diagnosis name first, then synonyms, then the criteria text
// itself — so terms like "triple negative" or "signet ring" find their section.
function searchDiagnoses(query) {
    if (!query) return [];
    const q = normalizeSearchText(query);
    if (!q) return [];

    const scored = [];
    const french = I18N.lang === 'fr';  // in French, French and English words both work

    Object.keys(dxMapping).forEach(dx => {
        const names = [dx, ...(french ? [I18N.frText(dx).text] : [])].map(normalizeSearchText);

        // 0-3: the diagnosis name itself
        if (names.includes(q))                  { scored.push({ dx, score: 0, len: 0 }); return; }
        if (names.some(n => n.startsWith(q)))   { scored.push({ dx, score: 1, len: 0 }); return; }
        if (names.some(n => n.includes(q)))     { scored.push({ dx, score: 2, len: 0 }); return; }
        // a wordy query that spells out the full diagnosis name
        if (names.some(n => (' ' + q + ' ').includes(' ' + n + ' '))) { scored.push({ dx, score: 3, len: 0 }); return; }

        // 4-6: synonyms — a longer matching synonym is a more specific match,
        // so "eye melanoma" ranks Uveal Melanoma above generic "melanoma".
        let best = null;
        [...(dxSynonyms[dx] || []), ...(french ? FR.synonyms[dx] || [] : [])].forEach(s => {
            const n = normalizeSearchText(s);
            let score = null;
            if (n === q)                 score = 4;
            else if (n.includes(q))      score = 5;
            // whole-word only, so a short abbreviation like "lms" cannot match
            // inside an unrelated word such as "wilms"
            else if ((' ' + q + ' ').includes(' ' + n + ' ')) score = 6;
            if (score !== null && (!best || score < best.score || (score === best.score && n.length > best.len))) {
                best = { score, len: n.length };
            }
        });
        if (best) { scored.push({ dx, score: best.score, len: -best.len }); return; }

        // 7: the criteria text of the main section (not the also-check groups, which
        // would list unrelated cancers for searches like "colorectal")
        const criteria = getCriteriaForDx(dx);
        if (normalizeSearchText([...criteria, ...(french ? criteria.map(c => I18N.frText(c).text) : [])].join(' ')).includes(q)) {
            scored.push({ dx, score: 7, len: 0 });
        }
    });

    scored.sort((a, b) => a.score - b.score || a.len - b.len);
    return scored.map(r => r.dx);
}

// The criteria of a diagnosis's main section
function getCriteriaForDx(dx) {
    return dxCategories[dxMapping[dx]] || [];
}

// Every group of criteria a diagnosis can meet: its main section, then any other
// section it appears in, then the general criteria, which apply to every cancer. The
// Ashkenazi Jewish panel comes last: it is only for patients who meet none of the others.
function getCriteriaGroups(dx) {
    const main = dxMapping[dx];
    if (!main) return [];
    const also = dxAlsoCheck[dx] || [];
    const keys = [main, ...also.filter(k => k !== "AshkenaziJewish")];
    if (main !== "General") keys.push("General");
    if (also.includes("AshkenaziJewish")) keys.push("AshkenaziJewish");
    return keys.map(key => ({
        key,
        title: dxAlsoCheckTitles[dx]?.[key] || dxCategoryTitles[key],
        criteria: dxCategories[key],
        notes: (dxCategoryNotes[key] || []).filter(n => !n.notFor?.includes(dx))
    }));
}
