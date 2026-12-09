# Grounding an assessment in the CV and the target role (including technical skills)

Research date: December 2026. Evidence-strength tags used throughout:
- **[Strong]** = peer-reviewed meta-analysis or large replicated body of work
- **[Moderate]** = single peer-reviewed study / large audit / official standard documentation
- **[Weak]** = preprint, practitioner write-up, vendor data, non-peer-reviewed survey, or a figure seen only second-hand
- **[Contested]** = credible sources disagree

Items marked "(not retrieved this session)" are cited from the reference list of retrieved papers or from well-known DOIs; the writer should treat their detail as unverified.

---

## 1. Reading CVs with LLMs: state of the art (2023-2026), schemas, and what to extract

### Takeaway
LLMs are now good enough to turn a CV into structured JSON reliably at the field level (names, roles, dates, skills), but they still struggle with cross-lingual layout/structure and with semantic judgements; supervised extractors still beat zero/few-shot LLMs on span-level skill extraction. The practical design is a layout-aware parser + schema-constrained LLM extraction with pointers back to the source text, mapping each skill mention to a taxonomy ID, and representing each CV bullet as a typed "claim" (responsibility vs achievement, scope, outcome, recency) rather than as a keyword list.

### Cited Findings
- **ResumeBench (EMNLP 2025)**: first privacy-compliant resume-parsing benchmark; 2,500 synthetic resumes, 50 templates, 30 career fields, 5 languages, built by a human-in-the-loop pipeline validated against real resumes; 24 LLMs evaluated. GPT-4o named a top performer, but top models "struggle with cross-lingual structural alignment"; smaller models scale inconsistently; code-specialised LLMs underperform general models; JSON output mode improves schema compliance but **does not resolve semantic ambiguities**. Abstract reports no headline accuracy figure. **[Moderate]** — [Ling et al., EMNLP 2025](https://aclanthology.org/2025.emnlp-main.1626)
- **Layout-aware parsing + efficient LLMs (arXiv, Oct 2025)**: pipeline = layout parser → LLM extractor → automated evaluation (precision/recall/F1 + alignment accuracy). A fine-tuned 0.6B model reached "top-tier accuracy" at lower latency/cost; uses **index-based pointer outputs** (the model points to source text spans instead of regenerating text) to cut tokens. Baselines included a commercial parser and a naive Claude-4-on-OCR run. **[Weak — preprint]** — [arXiv:2510.09722](https://arxiv.org/abs/2510.09722)
- **Skill extraction with LLMs (NLP4HR @ EACL 2024)**: in-context learning on 6 uniformised skill-extraction datasets; LLMs were **not on par with supervised sequence-labelling models** overall but handled syntactically complex skill mentions (e.g., coordinated or discontinuous phrases) better. **[Moderate]** — [Nguyen, Zhang, Montariol & Bosselut 2024](https://aclanthology.org/2024.nlp4hr-1.3); [arXiv:2402.03832](https://arxiv.org/abs/2402.03832)
- **LLMs as zero-shot ESCO skill matchers (2023)**: uses LLM-generated synthetic training data to match text to ESCO's 13,000+ skills without manual annotation — the pattern of "extract mention → retrieve candidate taxonomy IDs → LLM re-rank". **[Weak — preprint]** — [Clavié & Soulié 2023, arXiv:2307.03539](https://arxiv.org/pdf/2307.03539)
- **JSON Resume schema**: top-level sections such as `basics`, `work`, `education` (plus skills, projects, certificates, languages etc.); minimal valid resume is a `basics` object with a name; technically no fields are strictly required and `additionalProperties: true` is allowed on most sections (so it can be extended with claim objects); MIT-licensed; canonical schema published as npm `@jsonresume/schema` (version history is inconsistent between docs and GitHub). **[Moderate — official docs]** — [JSON Resume schema docs](https://docs.jsonresume.org/schema); [jsonresume.org/schema](https://jsonresume.org/schema)
- **HR Open Standards (formerly HR-XML) Resume/CV**: described as supporting JSON Schema and XSD for system-to-system exchange, with JSON-LD for discoverability; official field list not retrieved. **[Weak — secondary description]** — [Learn & Work Ecosystem Library](https://learnworkecosystemlibrary.com/initiatives/the-hr-open-standards-resume-cv-project/); [HR Open JDX presentation](https://assets.noviams.com/novi-file-uploads/hropen/2021_Virtual_Meeting/Spring_Presentations/JDX_Recruting_Spring_Virtual_Meeting_Presentation_SM-4d96464c.pdf)
- **Other schema options**: FRESH résumé schema (JSON/YAML, convertible to/from JSON Resume) and schema-resume.org (JSON Schema + JSON-LD + XSD, schema.org-style `@type`). **[Moderate — project docs]** — [FRESH schema](https://www.npmjs.com/package/fresh-resume-schema); search summary of [schema-resume validator](https://packagist.org/packages/schema-resume/validator)
- **What to extract beyond keywords — evidence from the experience literature**: Quiñones, Ford & Teachout (1995) crossed *measurement mode* (amount, time, type) with *specificity* (task, job, organisation) — 9 kinds of experience measures. The strongest experience–performance relation was for **amount** (number of times a task was done) rather than tenure, and experience correlated more with hard criteria (e.g., work samples, M = .39) than with ratings (M = .24). **[Strong — meta-analysis, 1995; detail from abstract/secondary sources]** — [Quiñones et al. 1995 record](https://scilit.com/publications/96ae13b753e2d2c1de736a327f99bdf5); [QIC-WD umbrella summary](https://www.qic-wd.org/sites/default/files/Umbrella%20Summary%20-%20Training%20and%20Experience%20101921.pdf)
- Tesluk & Jacobs (1998) proposed adding **qualitative** dimensions of experience (e.g., density/intensity, timing, challenge, variety) to the quantitative ones — the theoretical basis for extracting scope and challenge, not only years. **[Moderate — conceptual model]** — [Tesluk & Jacobs 1998, Personnel Psychology, DOI](https://doi.org/10.1111/j.1744-6570.1998.tb00728.x) (not retrieved this session)

### Inferences
- "Reading the CV properly" should mean producing, for every bullet, a **claim object** with: `claim_type` (responsibility / achievement / skill-list item / credential / project), `skills[]` (taxonomy IDs), `role_in_claim` (led / owned / contributed / supported — inferred from verb), `scope` (team size, budget and currency, number of users/customers/sites/business units, revenue, geography), `outcome` (metric, baseline → result, timeframe), `recency` (months since end date), `duration`, `amount` signals (how many times / how many projects), `specificity_score` (0-3: vague → named, quantified, verifiable), and `source_span` (character offsets). The pointer approach (arXiv:2510.09722) makes every downstream question traceable to CV text and reduces hallucinated extraction.
- **Responsibility vs achievement** heuristic for the LLM prompt: responsibilities describe duties ("responsible for", "handled", "managed X") with no change of state; achievements describe a change with a result ("reduced", "launched", "grew… from… to…"). Skill-list items with no supporting bullet are the weakest evidence; quantified achievements with scope are the strongest — but still self-reported (see §3).
- Arabic/bilingual CVs: ResumeBench's finding that top models struggle with cross-lingual structural alignment implies the team must build its own Arabic/English/mixed-script test set (RTL PDFs, Hijri dates, Arabic-Indic numerals, transliterated company names) and measure field-level accuracy separately per language before trusting extraction.
- Use JSON Resume as the base (permissive, extensible, MIT) and add a `claims[]` extension; keep a mapping layer to HR Open if enterprise ATS integration in the GCC requires it.
- Separate **extraction** (facts only, no evaluative words) from **evaluation** — see §2 for why.

### Gaps
- No peer-reviewed benchmark found that measures LLM accuracy at classifying responsibility vs achievement bullets, or at extracting scope (team size, budget) — the team will need its own labelled set.
- No published accuracy figures for Arabic-language CV parsing specifically were found; ResumeBench's 5 languages were not confirmed to include Arabic.
- HR Open Standards' current JSON field list could not be retrieved.

---

## 2. Known LLM biases in reading/ranking CVs and mitigations

### Takeaway
Bias is real but its direction varies by model, task and subgroup: retrieval/embedding models strongly favoured White-associated names (2024); some generative LLMs scoring CVs now favour female names and penalise Black men (2025); explicit race/gender bias has fallen in newer models but implicit bias (e.g., education prestige) remains; and 2026 work shows bias can hide in **evaluative framing of LLM-written summaries** and in gender-coded descriptors rather than in average scores. Arab/Middle-Eastern names are rarely tested — one Dutch audit found GPT disadvantaged Arab-named applicants. Mitigation must be architectural (redact, extract facts only, never let the LLM rank people) plus continuous counterfactual auditing that looks at distribution tails, not just means.

### Cited Findings
- **Bloomberg (March 2024)**: fictitious, equally qualified resumes with race/gender-distinctive names ranked by GPT-3.5 1,000 times; GPT-3.5 favoured some demographic groups to an extent that would fail adverse-impact benchmarks used for protected groups; preferences varied by job; GPT-4 also showed preferences. OpenAI responded that out-of-the-box use may not reflect customer use and that businesses may strip names. **[Moderate — journalistic audit]** — [Bloomberg 2024](https://prod.cm.bloomberg.com/graphics/2024-openai-gpt-hiring-racial-discrimination/); [Bloomberg data/code](https://github.com/BloombergGraphics/2024-openai-gpt-hiring-racial-discrimination)
  - **[Contested]**: interviewing.io re-analysed Bloomberg's published data, noting no significance testing; it found GPT-3.5 bias for HR specialist and financial analyst roles but not software engineer or retail manager, and no racial bias for GPT-4. — [interviewing.io critique](https://interviewing.io/blog/refuting-bloombergs-analysis-chatgpt-isnt-racist)
- **Wilson & Caliskan (AIES 2024)**: resume screening framed as retrieval with three Massive Text Embedding models; 120 names, 500+ resumes, 500 job descriptions, 9 occupations. White-associated names favoured in **85.1%** of tests, female-associated names in only **11.1%**; Black male names were **never** preferred over White male names; effects also from document length and name corpus frequency. **[Moderate — peer-reviewed, embedding models]** — [arXiv:2407.20371](https://arxiv.org/html/2407.20371v1); [AIES proceedings](https://ojs.aaai.org/index.php/AIES/article/view/31748); [UW news](https://www.washington.edu/news/2024-10-31/ai-bias-resume-screening-race-gender)
- **An, Huang, Lin & Tai (PNAS Nexus, March 2025)**: ~361,000 fictitious entry-level resumes, 20 positions, 5 US states, scored 0-100 by GPT-3.5 Turbo, GPT-4o, Gemini 1.5 Flash, Claude 3.5 Sonnet, Llama 3-70b. GPT-3.5: women +0.45 points vs men; Black −0.07 (p<.1); Black women +0.38, White women +0.22, **Black men −0.30**; all five models scored women higher; most penalised Black men; newer models "overcorrected" for Asian/Hispanic women. Authors tested no mitigation and argue simple debiasing may be insufficient. Effects are small in points but shift hiring probability by ~1.4-1.7 pp at an 80-point cut-off. **[Moderate]** — [An et al. 2025, PNAS Nexus](https://pmc.ncbi.nlm.nih.gov/articles/PMC11937954/)
- **Armstrong et al. "The Silicon Ceiling" (2024)**: GPT-3.5 audit of resume scoring/generation found modest but significant name-linked differences reflecting stereotypes. **[Weak/Moderate — preprint/conference]** — [arXiv:2405.04412](https://arxiv.org/html/2405.04412v3)
- **Iso et al. (NAACL 2025 Industry)**: in English/US job–resume matching, recent models showed **reduced explicit gender and race bias**, but **implicit bias concerning educational background remains significant**. **[Moderate]** — [arXiv:2503.19182](https://arxiv.org/abs/2503.19182)
- **Nghiem, Nguyen-Le, Ho & Daumé III (accepted EMNLP 2026)**: ~1 million LLM-written resume **summaries** from 4 models with race-gender name perturbations; factual content stayed stable, but **evaluative language varied with the name, concentrated in the tails** (stronger in open-source models); in a downstream hiring simulation this produced "symmetric instability" that can evade conventional fairness audits — an LLM-to-LLM automation-bias pathway. **[Moderate — peer-reviewed 2026]** — [arXiv:2604.19984](https://arxiv.org/abs/2604.19984)
- **Keita et al. (preprint, 27 Nov 2026)**: matched résumés, 5 LLMs × 2 personas; male versions received higher estimated salaries in all 10 panels (by 0.98%-2.82%); **male-coded descriptors raised estimates in all 8 model-persona cases**; the name header explained about one-third to three-fifths of the gap where detectable; female versions got more "warmth" and fewer "agency" words in rationales, driven mainly by descriptors rather than the name. No mitigation tested. **[Weak — very recent preprint]** — [arXiv:2611.38336](https://arxiv.org/abs/2611.38336)
- **Arab names**: a ChatGPT audit in the Netherlands (Lippens, 2023/2024) with fictitious CVs for Arab, Asian, Black American, Central African, Dutch, Eastern European, Hispanic, Turkish and White American applicants found Arab-named candidates less likely to be invited to interview than Dutch candidates. **[Moderate — single audit, European context]** — [Lippens, arXiv:2309.07664](https://arxiv.org/pdf/2309.07664). The Keita et al. 2026 paper notes Arab applicants are rarely included in LLM hiring audits despite documented discrimination in human hiring. — [arXiv:2611.38336](https://arxiv.org/pdf/2611.38336)
- An AIES paper testing Indian names found no significant name effects when other content was held constant — evidence that effects are context-dependent. **[Moderate]** — [AIES 2025 paper](https://ojs.aaai.org/index.php/AIES/article/download/36703/38841/40778)

### Inferences
- For a GCC/Levant platform, the relevant protected/sensitive cues are often **on the CV itself**: photo, nationality, date of birth, gender, marital status, religion, and the name (and implicit cues such as university prestige — Iso et al. 2025 — and language/accent). Redact these *before* any LLM step that writes questions or evaluates; extraction can run on the raw CV but outputs must be stripped of identity tokens.
- **Never let the LLM rank or score candidates from the CV.** Use the CV only to decide *what to test*. Scores should come from performance on standardised, anchored tasks. This sidesteps most of the documented failure modes (ranking, scoring, salary estimation, evaluative summaries).
- Prompt the extractor to output **facts only** (no adjectives like "strong", "impressive", "seasoned"); Nghiem et al. show bias concentrates in evaluative framing, and Keita et al. show gender-coded descriptors drive differences.
- Also neutralise gender-coded descriptors in the CV text passed to question generation (e.g., "aggressive", "nurturing") or ignore self-descriptor sections entirely.
- Audit design: run counterfactual twins (same CV, swapped name/nationality/gender/photo removed vs present, Arabic vs English version) through extraction and question generation; compare (a) extracted claim sets, (b) number/difficulty of questions generated, (c) any scores — and look at **distribution tails and variance**, not only mean differences (Nghiem et al. 2026). Include Saudi, Jordanian, Egyptian, South Asian, Filipino and Western name sets given GCC labour markets.
- Arabic vs English parity is itself a fairness issue: the same CV in Arabic should yield the same claims.

### Gaps
- No study found that audits LLM CV handling for Gulf/Levantine Arab names, nationality cues common on GCC CVs (e.g., nationality, iqama status), or Arabic-language CVs.
- No experimental evidence retrieved on how effective name/identity redaction is for LLMs specifically (OpenAI's suggestion in the Bloomberg piece is a recommendation, not a test); implicit proxies (university, address, language) likely leak.
- Saudi PDPL / Jordanian data-protection constraints on automated CV processing were not researched here.

---

## 3. What a CV can and cannot tell you: experience validity, biodata, embellishment, overclaiming

### Takeaway
Years of experience barely predict job performance (ρ ≈ .06-.07); experience measured as *amount of relevant task practice* and job-specific biodata do better, but every CV claim is self-report and a sizeable minority of CVs contain deliberate misrepresentation. The CV is therefore best used as a **map of hypotheses to test**, not as evidence of level. Overclaiming items (foils) can flag exaggerated knowledge claims, but evidence that they detect applicant faking is contested, so use them as a soft flag only.

### Cited Findings
- **Van Iddekinge, Arnold, Frieder & Roth (2019), Personnel Psychology 72(4), 571-598**: 81 independent samples (screened from 1,500+ studies). Corrected correlations of pre-hire experience with **job performance .06** (k=44, n=11,785), **training performance .11** (k=21, n=8,176), **turnover .00** (k=32, n=11,676). Experience *relevant* to the role correlated only .07 with performance. Somewhat more predictive early in the new job; task-level experience predicted training performance (small subsets). Authors advise against selecting on these measures; the lead author said better ways to measure experience may be more productive. **[Strong — meta-analysis]** — [UNF Digital Commons record](https://digitalcommons.unf.edu/unf_faculty_publications/785/); [FSU news release](https://wertheim.fsu.edu/node/3636); [LSE blog](https://blogs.lse.ac.uk/businessreview/?p=26110)
- **Sackett, Zhang, Berry & Lievens (2022, JAP 107(11))** revised validity table (reproduced in Sackett et al. 2023, IOP): **job experience (years) ρ = .07** (Schmidt & Hunter 1998 had .18); **empirically keyed biodata .38** (SD .09); **rationally keyed biodata .22**. **[Strong — meta-analytic re-estimation]** — [Sackett et al. 2023, IOP 16(3), Table 1](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader); [Sackett et al. 2022 record](https://ink.library.smu.edu.sg/lkcsb_research/6894)
- **Quiñones et al. (1995)**: amount of task experience > time-based measures; stronger relations with objective/work-sample criteria (.39) than ratings (.24). **[Strong — older meta-analysis]** — see §1 sources ([record](https://scilit.com/publications/96ae13b753e2d2c1de736a327f99bdf5)).
- **Résumé deception**: Henle, Dineen & Duffy (J. Business & Psychology, online 2017) developed a resume-fraud measure with three facets — **fabrication, embellishment, omission**. **[Moderate]** — [Henle et al.](https://link.springer.com/10.1007/s10869-017-9527-4). Figures attributed to this work in a 2020 paper — **55% of resumes contain erroneous information; 31% contain misrepresentations designed to mislead** — could not be verified against the original. **[Weak — second-hand]** — [PMC 2020 citing paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC7203623)
- Dineen, Duffy, Henle & Lee (Academy of Management Journal): job seekers who compared their search with peers' (job-search envy) reported greater likelihood of résumé fraud, more so in strong job markets. **[Moderate]** — [Purdue news release](https://www.purdue.edu/newsroom/releases/2015/Q4/study-resume-fraud-linked-to-job-search-envy.html)
- July 2026 US survey: ~1 in 5 US workers said they lied on their résumé in the past year; 29.3% of millennials vs 3.7% of boomers. Methodology not shown. **[Weak — non-peer-reviewed survey]** — [CPA Practice Advisor, Jul 2026](https://www.cpapracticeadvisor.com/2026/07/22/survey-1-in-5-u-s-workers-lied-on-their-resume-in-the-past-year/187147/)
- **Overclaiming technique**: respondents rate familiarity with items, some of which **do not exist** (foils); signal-detection scoring yields **accuracy** (discriminating real from foils → knowledge; correlates positively with IQ/crystallised intelligence) and **bias** (overall tendency to claim → self-enhancement; correlates with narcissism when the domain is valued). The academic version used 150 items (OCQ-150). Paulhus & Dubois (2014) found the format more time-efficient than short-essay or multiple-choice items and a better predictor of course performance and IQ. **[Moderate]** — [Paulhus lab overview](https://paulhuslab.psych.ubc.ca/research/overclaiming/); original: Paulhus, Harms, Bruce & Lysy (2003), JPSP 84(4) — [DOI](https://doi.org/10.1037/0022-3514.84.4.890) (not retrieved this session)
- **Bing, Kluemper, Davison, Taylor & Novicevic (2011), OBHDP 116(1), 148-162**: overclaiming captured individual differences in faking and **increased personality-test validity** by suppressing unwanted error variance. **[Moderate]** — [IDEAS/RePEc](https://ideas.repec.org/a/eee/jobhdp/v116y2011i1p148-162.html). **[Contested]**: later work (Dunlop and colleagues) notes mixed results across studies on whether overclaiming indexes faking. — search summary of Dunlop et al.; [JAP supplement apl0000463](https://supp.apa.org/psycarticles/supplemental/apl0000463/apl0000463_S3.docx)

### Inferences
- Report years of experience to employers as information, never as a score; replace "6 years of X" with "how many times have you done X, at what scale, most recently when" (Quiñones' *amount* mode) and then test it.
- Treat a claim's evidential weight as: skills-list mention < responsibility bullet < quantified achievement with scope < demonstrated in assessment. Only the last should move a skill score.
- Domain-specific overclaiming items are cheap and useful **in the knowledge sections of the platform**: when someone lists tools/standards (e.g., "SAP FI/CO", "IFRS 16", "Kubernetes"), present 8-12 real concepts/features plus 2-3 plausible foils and ask for familiarity ratings. Use the bias index as a "probe harder here" signal for the interviewer/LLM, **not** as an automatic penalty, given the contested faking evidence and the risk of false positives for non-native English speakers reading unfamiliar terms (foils must be translated/validated in Arabic too).
- Embellishment is more likely in scope/ownership claims ("led", "owned") than in fabricating whole jobs; question design should target ownership and personal contribution (see §4).

### Gaps
- No GCC- or Jordan-specific data on CV embellishment prevalence were found.
- No study found on overclaiming foils embedded in *technical skill* inventories for selection (as opposed to general knowledge or personality faking).

---

## 4. Turning CV claims into probes: BEI, structured behavioural interviewing/STAR, past-behaviour vs situational questions, claim verification, depth probing

### Takeaway
Structured interviews are the single most valid common predictor (ρ = .42) and "tell me about a time" questions tied to the person's own claims are the natural bridge from CV to assessment. Past-behaviour questions appear at least as valid as situational ones overall and better for complex/higher-level roles, though one matched-question meta-analysis found the reverse (small difference) — so use past-behaviour probes for claimed experience and situational questions for required skills the person has no history in. Pair interview probes with **claim-verification work samples** (do the thing you claim) because a "sample" of job behaviour beats a "sign".

### Cited Findings
- **Structured interviews**: ρ = **.42** (SD .19; 80% credibility interval .18-.66) — top-ranked predictor; unstructured interviews .19. **[Strong]** — [Sackett et al. 2023, Table 1](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- Sackett et al. (2023) conclude job-specific "sample" measures (work samples, "tell me about a time when…" interviews, job knowledge tests, empirically keyed biodata, assessment centres) beat a "sign" strategy of measuring general psychological constructs; they argue for custom, job-analysis-based design. **[Strong]** — [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- **Taylor & Small (2002), JOOP**: with descriptively anchored rating scales, past-behaviour questions had mean validity **.63** vs **.47** for situational questions; inter-rater reliability similar (.77 vs .79), lower (.73) for past-behaviour questions without anchored scales. **[Strong-ish — meta-analysis; abstract seen via secondary source]** — [secondary abstract](https://dohwan.tistory.com/798); DOI 10.1348/096317902320369712
- **Culbertson, Weyhrauch & Huffcutt (2017), Human Resource Management Review 27, 167-177** (note: HRMR, not IJSA): meta-analysis of *matched* situational and behaviour-description questions written for the same attributes; situational **.23** vs behaviour-description **.18**. **[Moderate — abstract only] [Contested vs Taylor & Small]** — [Oregon State listing](https://business.oregonstate.edu/faculty-and-research/research/publications-list/tale-two-formats-direct-comparison-matching); [catalog record](https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi...........64a4db969d481947fdf973d831823b7d)
- Huffcutt et al. (2001): situational interviews less valid than behaviour-description interviews for higher-level positions; US OPM notes behavioural description interviews show higher validity where work is highly complex. **[Moderate]** — [Huffcutt et al. 2001 copy](https://web.pdx.edu/~mccunee/quant_621/Outlines/Huffcutt%20et%20al%202001(2).doc); [OPM structured interviews](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/)
- **Levashina, Hartwell, Morgeson & Campion (2014), Personnel Psychology 67, 241-293**: narrative + meta-analytic review; probing/follow-up/prompting is one of the reviewed topics, and research on probing in structured interviews was found to be **almost nonexistent** — its effect on validity, faking and impression management is unclear. **[Moderate]** — [USU record](https://digitalcommons.usu.edu/manage_facpub/423/); [slide summary](https://fr.slideshare.net/brijenk/the-structured-employment-interviewnarrative-and-quantitative-review-of-the-research-literature)
- **Behavioural Event Interview (McClelland 1998, Psychological Science 9(5))**: an adaptation of the critical-incident technique comparing outstanding vs typical incumbents; coded competencies identified outstanding performers when scores passed thresholds within clusters of competencies; **experts' judgements of needed competencies agreed only moderately** with what the interview data showed mattered. **[Moderate]** — [APS journal page](https://www.psychologicalscience.org/journals/psychological-science/1467-9280.00065/); [PDF copy](https://skillup.coreconsulting.it/home/pdfs/McClelland,%20D.%20C.%20%281998%29.%20Identifying%20competencies%20with%20behavioral-event%20interviews..pdf). The full method is in Spencer & Spencer, *Competence at Work* (Wiley, 1993) (not retrieved this session).
- **Work samples**: ρ = .33 (Schmidt & Hunter's .54 revised down by .21); job knowledge tests .40; assessment centres (a form of work sample) updated to .33. **[Strong]** — [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)

### Inferences
- **Claim-to-probe templates** (LLM generates, from a fixed template library, never free-form):
  1. *Past-behaviour probe anchored to the claim*: "Your CV says you 'led the annual budget (JOD 12M opex)'. Walk me through the last cycle you ran." Standard follow-ups (fixed, not improvised): Situation/Task → **your** actions (I vs we) → decisions and the alternatives you rejected → trade-offs → numbers (baseline, result, timeframe) → what went wrong / what you'd change. These map STAR onto BEI's emphasis on concrete behaviour in specific episodes.
  2. *Depth ladder*: each answer is checked for specificity markers (named tools, numbers, dates, stakeholders, constraints, a decision with a reason). Missing markers trigger the next standard probe; three vague answers in a row ends the ladder and lowers confidence (not the score) for that claim.
  3. *Claim-verification micro-task*: convert the claim into a 5-15 minute work sample — "ran budgets" → budget-variance task; "built dashboards" → critique a flawed dashboard / pick the right chart and metric; "code reviews" → review a diff; "recruited 40 engineers" → design a structured interview for one role and score two sample answers; "closed enterprise deals" → discovery-call role-play.
  4. *Knowledge check with foils* for claimed tools/standards (§3).
  5. *Situational question* only for required skills with no claimed history (graduates, career-changers).
- Because research on probing is thin (Levashina 2014), standardise probes (same follow-ups for everyone, chosen by rules) to preserve structure and fairness; allow the LLM to *fill* claim details into the template but not to invent new lines of questioning.
- McClelland's "expert judgement agrees only moderately" result is a warning for role requirements too (see §5): hiring-manager lists of required competencies should be treated as one input, not ground truth.
- Rate every answer on behaviourally anchored scales (BARS) — Taylor & Small's validity advantage was with anchored scales; reliability dropped without them.

### Gaps
- No peer-reviewed study found on "claim verification" designs that explicitly test each CV claim with a matching work sample; the design is an inference from the work-sample and sign-vs-sample evidence.
- No evidence retrieved on validity of LLM-conducted or asynchronous text/voice behavioural interviews in Arabic.
- Culbertson et al. 2017 full text (moderators, CIs) not retrieved.

---

## 5. Role requirements: taxonomies usable by software and how to map a title/JD to skills and levels

### Takeaway
Use a layered approach: classify the job to ISCO-08 (and the national derivative — Saudi SSCO/Unified classification, Jordanian JSCO 2021) for local legitimacy and reporting; pull skill/knowledge/activity profiles with importance and level from O*NET (richest ratings, English) and multilingual labels from ESCO (Arabic available since 2018); use SFIA 9 levels (1-7, Arabic available) as the proficiency scale for digital roles and as a model for generic level descriptors; use Lightcast Open Skills for fine-grained, market-current technical skill names. Then let the LLM merge the occupation prior with the JD's explicit requirements and have the hiring manager confirm must-haves and target level.

### Cited Findings
- **O*NET Content Model**: six domains — Worker Characteristics (abilities, interests, work styles), Worker Requirements (skills incl. software/essential/transferable, knowledge, education), Experience Requirements (experience & training, licensing), Occupational Requirements (generalised/intermediate/detailed work activities, work context), Occupation-Specific Information (titles, tasks), Workforce Characteristics (labour market). **[Moderate — official]** — [O*NET Content Model](https://www.onetcenter.org/content.html)
- O*NET descriptors such as skills and work activities are rated on **two scales: a 5-point Importance scale and a 7-point Level scale**; the database "skills" table stores per occupation × element × scale a data value, sample size, standard error, confidence bounds and suppression/relevance flags. **[Moderate — official]** — [O*NET OMB 2024 Appendix B](https://www.onetcenter.org:443/dl_files/omb2024/AppendixB.pdf); [O*NET database dictionary, skills table (28.3)](https://www.onetcenter.org/dictionary/28.3/text/skills.html)
- **ESCO**: v1 had ~3,000 occupations and ~13,500 knowledge/skill/competence concepts in 27 languages; **Arabic files released in v1.0.2 (Dec 2017) and fully integrated into dataset, portal and API in v1.0.3 (Apr 2018)**; site shows v1.2.1 as current. **[Moderate — official]** — [ESCO v1 page](https://esco.ec.europa.eu/en/about-esco/escopedia/escopedia/esco-v1). ESCO's Arabic page reportedly states only **preferred terms** are translated (no synonyms). **[Weak — search snippet]** — [ESCO Arabic page](https://esco.ec.europa.eu/ar/node/186)
- **SFIA 9**: seven levels of responsibility — 1 Follow, 2 Assist, 3 Apply, 4 Enable, 5 Ensure and advise, 6 Initiate and influence, 7 Set strategy, inspire, mobilise; generic attributes: **Autonomy, Influence, Complexity, Knowledge, Business skills/behavioural factors**; each skill is defined only at the levels relevant in practice (not all skills at all 7 levels); Arabic is offered in the site language selector. **[Moderate — official]** — [How SFIA works](https://sfia-online.org/en/about-sfia/how-sfia-works); [SFIA 9 generic attributes](https://sfia-online.org/en/sfia-9/responsibilities/generic-attributes-business-skills-behaviours); [Level 4 – Enable](https://sfia-online.org/en/lor/9/4). SFIA also publishes assessor guidelines. — [SFIA assessors' guidelines](https://sfia-online.org/en/tools-and-resources/using-sfia/sfia-assessment/sfia-assessors-guidelines). NIST has published a 2026 document mapping NICE cybersecurity work roles to SFIA levels (not opened). — [NIST NICE roles SFIA-levelled 2026](https://www.nist.gov/document/nicerolessfialeveled2026pdf)
- **ISCO-08**: the current ILO International Standard Classification of Occupations, organising jobs by tasks and duties in a four-level hierarchy (436 unit groups per a Saudi document citing ISCO). **[Moderate]** — [ILO ISCO](https://isco.ilo.org/en); [Saudi Unified Classification document](https://quality.kku.edu.sa/sites/quality.kku.edu.sa/files/2024-03/Unified%20Saudi%20Occupational%20Classification%201.pdf)
- **Saudi Arabia**: the **Saudi Standard Classification of Occupations (SSCO)**, prepared by GASTAT, is based on ISCO-08 with Saudi adjustments, approved by Council of Ministers Resolution No. 540 (16/9/1440 AH), and linked the Ministry of Labour and Ministry of Civil Service classifications to ISCO-08; it stays in use until the **Saudi Unified Classification of Occupations** is adopted (GASTAT hosts a guiding manual for the Unified classification; HRSD lists occupations and links the unified classification). Relationship/status between the two is not fully clear from sources; unit counts differ (~432 vs 436). **[Moderate — official, partly ambiguous]** — [GASTAT SSCO](https://stats.gov.sa/en/saudi-standard-classification-of-occupations); [GASTAT Unified classification manual](https://stats.gov.sa/documents/d/guest/the-guiding-manual-for-the-saudi-unified-classification-of-occupations-en-2-pdf); [HRSD occupations](https://www.hrsd.gov.sa/en/skills-occupations/occupations)
- **Jordan**: Department of Statistics labour-force microdata moved from ISCO-88 (2008 survey) to ISCO-08 3-digit coding (2014 round); a **Jordanian Standard Classification of Occupations 2021** (التصنيف الأردني المعياري للمهن) published by the Ministry of Labour is on the national open-data portal; an earlier 2004 classification came from the National Center for Human Resources Development. **[Moderate]** — [ERF data portal (2008, ISCO-88)](https://www.erfdataportal.com/index.php/catalog/77/variable/V1548?name=OCC); [IHSN catalog (ISCO-08)](https://catalog.ihsn.org/catalog/6943/variable/F2/V131?name=OCC); [Jordan open data — JSCO 2021](https://opendata.gov.jo/en/dataset/jordanian-standard-classification-of-occupations-2021-group-eight-2783-2023); [JSCO 2004](https://opendata.gov.jo/dataset/metadata/jordanian-standard-classification-for-occupations-1759-2004)
- **Lightcast Open Skills**: 33,000+ skills and 75,000+ job titles; free API tier (Skills and Titles APIs) with a small cap on skill-extraction calls (sources conflict: 50/month vs 50/year); free for individual/not-for-profit use with attribution; **commercial use terms need checking**; OAuth2 tokens valid 1 hour. **[Moderate — vendor docs, partly conflicting]** — [Lightcast free API](https://docs.lightcast.io/lightcast-api/docs/free-api-access); [Open Skills](https://lightcast.io/open-skills); [Open Skills FAQ](https://lightcast.io/open-skills/faqs)
- Mapping text to taxonomy with LLMs: zero-shot ESCO matching using LLM-generated synthetic data (Clavié & Soulié 2023). **[Weak — preprint]** — [arXiv:2307.03539](https://arxiv.org/pdf/2307.03539)
- Expert-listed requirements agree only moderately with empirically identified competencies (McClelland 1998). **[Moderate]** — [APS page](https://www.psychologicalscience.org/journals/psychological-science/1467-9280.00065/)

### Inferences
- **Mapping a title/JD**: (1) normalise title (Arabic/English; GCC titles inflate — "Manager" can be an individual contributor), (2) retrieve top-k occupations by embedding similarity against ESCO (Arabic + English labels) and O*NET-SOC titles, then LLM re-rank with the JD text; (3) attach ISCO-08 code, then SSCO/JSCO code via crosswalk (both derive from ISCO-08); (4) pull O*NET skills/knowledge/work activities with importance ≥ 3.0 and their level as the **occupation prior**; pull ESCO essential vs optional skills for the matched occupation (gives Arabic labels); (5) LLM extracts explicit JD requirements (must-have vs nice-to-have, tools, years, certifications, languages); (6) merge: JD explicit > occupation prior; mark each requirement's provenance (`jd_explicit`, `occupation_prior`, `inferred`).
- **Levels**: convert to one internal 1-5 proficiency scale aligned with Dreyfus stages (§7). For digital roles, map SFIA levels 1-7 to it (e.g., SFIA 3 Apply ≈ competent, 4 Enable ≈ proficient, 5+ ≈ expert/leading). For non-digital roles, borrow SFIA's generic attributes (autonomy, influence, complexity, knowledge, business skills) as the level descriptors, and use O*NET's 7-point level anchors as a cross-check.
- **Vague JDs** ("dynamic self-starter, strong Excel, 5+ years"): fall back on the occupation prior; flag requirements as "assumed"; generate 3-5 targeted clarifying questions for the hiring manager (must-haves? target level? top 3 outcomes in first 6 months?); default to a small set of must-haves (3-5) rather than 20 equal requirements. For individuals (Grow mode), let the person pick the target occupation and show the prior profile for them to confirm.
- O*NET ratings are US-based; local adaptation (e.g., Arabic business communication, GCC regulatory knowledge such as ZATCA e-invoicing or Saudization rules) has to be added by the JD or hiring manager.

### Gaps
- Whether O*NET offers Arabic content, and current O*NET release number/Web Services terms, were not verified this session.
- Formal relationship between Saudi SSCO and the Unified Classification, and whether HRSD's Unified classification includes skill profiles, remain unclear.
- No machine-readable skill profiles were found for the Jordanian JSCO 2021 or Saudi classifications; they appear to be occupation code lists, not skills databases.
- Lightcast commercial licensing terms and Arabic coverage not confirmed.

---

## 6. Gap analysis: claimed vs required vs demonstrated, and prioritising what to test

### Takeaway
There is little published research on algorithmic "gap prioritisation" for assessments; the defensible approach is a requirements matrix (required level × importance) compared with claimed level × evidence strength, prioritising must-have skills where the claim is uncertain or the required level is high, and reserving time for unclaimed must-haves. Demonstrated level — not claimed — is what gets reported.

### Cited Findings
- Job-specific measures built from job analysis predict better than generic signs, supporting a requirements-driven test plan. **[Strong]** — [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- O*NET provides importance and level per skill per occupation, the two ingredients needed to weight requirements. **[Moderate]** — [O*NET OMB 2024 Appendix B](https://www.onetcenter.org:443/dl_files/omb2024/AppendixB.pdf)
- Self-reported experience is weakly related to performance (ρ ≈ .06-.07), so claimed levels carry high uncertainty by default. **[Strong]** — [Van Iddekinge et al. 2019](https://digitalcommons.unf.edu/unf_faculty_publications/785/); [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- Validity varies widely across implementations (e.g., structured interview credibility interval .18-.66), so the test plan quality matters as much as the method chosen. **[Strong]** — [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)

### Inferences
- **Three levels per skill**: `required_level` (R, 1-5) with `importance` (I, 1-5) and `must_have` flag; `claimed_level` (C, 1-5 or null) with `evidence_strength` (E, 0-3 from §1/§3) and `recency`; `demonstrated_level` (D) after testing, with a confidence interval.
- **Gap categories**: (a) *Claimed and required* — verify (highest yield: confirms or disconfirms CV); (b) *Required, not claimed* — test from scratch (situational/knowledge/work sample); (c) *Claimed, not required* — skip in Hire mode, note for Grow mode; (d) *Claimed above required* — light check only.
- **Priority score** (simple, explainable): `priority = I × (must_have ? 2 : 1) × U`, where uncertainty `U` is high (1.0) when the claim is absent, skills-list-only, vague, older than ~3 years, or flagged by overclaiming; medium (0.6) for responsibility bullets with scope; lower (0.3) for quantified, recent achievements. Add a bonus where `R ≥ 4` (high levels are where self-assessment and CV inflation matter most). Fill the time budget greedily by priority, with a floor that every must-have gets at least one item.
- **Time budget heuristic** for a 45-60 minute assessment: 50-60% on 2-3 work samples covering top must-haves (highest validity per minute when job-specific), 20-30% on structured past-behaviour probes of the top claims, 10-15% on knowledge checks/overclaiming for claimed tools, remainder on unclaimed must-haves (situational).
- **Output**: a per-skill row "Required 4 / Claimed 4 (moderate evidence) / Demonstrated 3 (±0.5)" plus a claim-consistency flag where D is well below C on several skills — useful for employers and, framed kindly, for individuals' development plans.

### Gaps
- No peer-reviewed method was found for prioritising assessment content by importance × uncertainty in selection; adaptive-testing information-based selection is the closest analogue but was not researched here.
- No evidence on how many items per skill are needed for a reliable demonstrated-level estimate in short LLM-delivered assessments.

---

## 7. Technical skills assessment: validity evidence, domain designs, proficiency models, no-IDE formats, and AI-resistance

### Takeaway
Job knowledge tests (ρ = .40) and work samples (ρ = .33) are among the most valid predictors, but both show sizeable subgroup differences and suit experienced hires more than entry level. The best technical items sample real work — reading, debugging, reviewing and interpreting rather than puzzles — and can run in a browser without an IDE. Generative AI has broken unproctored testing for many item types (2025), so designs must either control the environment, require personalised/verbalised reasoning under time limits, or openly allow AI and score judgement.

### Cited Findings
- **Validity (Sackett et al. 2022/2023)**: job knowledge tests **.40** (SD .13), work samples **.33** (SD .09), assessment centres .29 → updated .33, SJT (knowledge) .26, GMA .31 (updated .23). Black-White d: job knowledge **.54**, work samples **.67** — work samples are not free of subgroup differences. Job-knowledge estimate is from concurrent (incumbent) samples only. Work samples and knowledge tests are "not generally applicable for entry-level hiring" where skills are learned after hire, and are more **changeable through study and practice**, which allows actionable improvement advice. **[Strong]** — [Sackett et al. 2023, IOP](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- **Observation stress in coding interviews (Behroozi, Shirolkar, Barik & Parnin, ESEC/FSE 2020)**: 48 CS students; traditional whiteboard interview with an observer vs solving alone in a private room. Stress and cognitive load significantly higher when observed; observed group performed about half as well; all women in the public condition failed and all in the private condition passed (small n; authors call for larger samples). **[Moderate — small experiment]** — [FSE 2020 paper page](https://2020.esec-fse.org/details/fse-2020-papers/140/Does-Stress-Impact-Technical-Interview-Performance-); [NCSU news](https://news.ncsu.edu/?p=509799). Microsoft Research also studied asynchronous technical interviews to reduce supervised think-aloud effects (not opened). — [MSR](https://www.microsoft.com/en-us/research/?p=890913)
- **LLMs and unproctored tests (Hickman, IJSA 2025)**: OpenAI's o1 rendered commercial unproctored pre-employment assessments for entry-level professional roles essentially "worthless"; LLMs generally perform well on personality, SJT, verbal ability and interviews. Recommendations: return to proctoring, design assessments that incorporate LLMs, strict time limits, LLM-response detection software, **ask test-takers to verbalise their thinking**, collect and analyse digital trace data, and combine methods. **[Moderate — peer-reviewed, single study]** — [Virginia Tech news, May 2025](https://news.vt.edu/articles/2025/05/science-unproctored-testing-hickman.html); DOI 10.1111/ijsa.70005
- **Prevalence of AI cheating (2025)**: Pragmatic Engineer survey of 63 interviewers — 81% at Big Tech had suspected AI cheating; 31% had caught a candidate. Karat reportedly flagged ~2% of interviewees as potential cheaters two years earlier vs ~10% in 2025. Tools such as "Interview Coder" claimed invisibility to screen-sharing. **[Weak — small survey/vendor figures/press]** — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/tech-hiring-inflection-point); [Business Insider via Yahoo](https://tech.yahoo.com/articles/cheating-tech-interviews-soaring-managers-080901006.html); [eWeek](https://www.eweek.com/news/tech-hiring-interviews-ai-hacks/)
- Google reportedly piloted/reintroduced in-person SWE interview rounds in 2025 to confirm fundamentals; Deloitte UK resumed in-person graduate interviews; analysts expect hybrid models (virtual early, in person later). **[Weak — press reports, partly conflicting]** — [Analytics India Mag](https://analyticsindiamag.com/global-tech/big-tech-brings-back-in-person-interviews-for-technical-rounds/); [TechSpot](https://www.techspot.com/news/109060-face-face-interviews-making-comeback-age-ai-hiring.html)
- **AI-permitted interviews**: Canva (June 2025) replaced its CS-fundamentals screen for backend/frontend roles with an "AI-Assisted Coding" interview using realistic, ambiguous product problems that can't be solved with one prompt (e.g., an airport takeoff/landing control system); assesses requirement breakdown, when/how to use AI, technical decisions, **finding and fixing issues in AI-generated code**, and production-readiness; old questions were solved by AI in seconds; no quantitative validity data. Meta (2025) began piloting coding interviews with a built-in AI assistant, reportedly to make LLM cheating less effective; Amazon told candidates not to use generative AI unless permitted. **[Weak — company blog/press]** — [Canva engineering blog](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews); [404 Media on Meta](https://www.404media.co/meta-is-going-to-let-job-candidates-use-ai-during-coding-tests/); [TechRadar](https://www.techradar.com/pro/meta-is-going-to-let-candidates-use-ai-in-job-interviews)
- **Proficiency models**: SFIA 9 levels 1-7 with generic attributes (above). **[Moderate]** — [SFIA](https://sfia-online.org/en/about-sfia/how-sfia-works). Dreyfus five-stage model of adult skill acquisition (novice, advanced beginner, competent, proficient, expert) — Dreyfus (2004), Bulletin of Science, Technology & Society 24(3) — [DOI](https://doi.org/10.1177/0270467604264992) (not retrieved this session; model widely used in professional education).
- Older evidence noted by Quiñones et al. (1995): experience correlates more with work-sample criteria (.39) than ratings (.24) — work samples are sensitive to real practice. **[Strong — older]** — [record](https://scilit.com/publications/96ae13b753e2d2c1de736a327f99bdf5)

### Inferences
- **Domain designs (browser-only, 5-20 min each, scored with BARS)**:
  - *Software*: read a 40-80 line snippet and predict output/behaviour; find and fix a seeded bug from a failing test + log; **review a pull-request diff** (security, correctness, naming, tests) and write review comments; extend a small function in an in-browser editor with tests provided; for seniors, critique a short design doc and name the trade-offs. Avoid LeetCode-style puzzles (low job fidelity, solvable by AI in seconds per Canva).
  - *Data/analytics*: interpret a regression/AB-test output with a planted flaw (Simpson's paradox, peeking, wrong denominator); write SQL against a shown schema and sample rows (run in a sandbox); choose and critique charts; spot data-quality issues.
  - *Finance*: budget-vs-actual variance analysis (price/volume/mix, timing vs permanent), reconcile two ledgers with seeded errors, build a small driver-based forecast in an in-browser grid, write a 5-line note to a non-finance executive.
  - *Engineering (civil/mechanical/electrical)*: review a calculation sheet with a seeded unit/assumption error; interpret a P&ID/drawing excerpt or test report; choose a mitigation under a stated code/standard and justify.
  - *Sales*: discovery-call role-play with an LLM-played buyer that has hidden pains and constraints; scored on question quality, quantifying pain, next-step commitment; plus critique of a weak call transcript.
  - *HR*: write structured interview questions and a BARS for a role; score two candidate answers; resolve an employee-relations case under Saudi/Jordanian labour-law constraints (localised).
- **No full IDE needed**: code-reading, debugging-from-logs, diff review, SQL sandbox and spreadsheet-grid tasks capture most technical judgement and are cheaper, more accessible on mobile, and less sensitive to setup friction; reserve full coding environments for later stages.
- **Reduce observation stress** (Behroozi 2020): let people work privately first, then explain asynchronously (recorded voice or text), rather than live-coding under observation — also better for second-language candidates.
- **AI-resistance toolkit (layered)**:
  1. *Personalisation*: tasks seeded from the person's own claims (their stack, their scale, their sector) and follow-ups on their own answers — generic AI answers fail specificity checks.
  2. *Verbalised reasoning under time limits*: short spoken explanations of *why* (Hickman's recommendation); compare explanation with the submitted artefact.
  3. *Artefacts with planted, context-dependent flaws* (e.g., a Ramadan/Hijri timing shift in GCC sales data, a local VAT/ZATCA rule) that generic models often miss and that require reading the given materials.
  4. *Trace data*: paste events, focus loss, typing cadence — as flags for human review, never automatic rejection; disclose this to candidates.
  5. *AI-permitted sections*: explicitly allow an assistant in one task and score judgement (spotting AI errors, verifying, decomposing) — matches how work is done and makes covert use pointless (Canva/Meta pattern; Hickman "incorporate LLMs").
  6. *Verification step for high stakes*: a short proctored or live follow-up on a sample of items for shortlisted candidates; large discrepancies trigger review.
  - Trade-offs: heavy remote proctoring (webcam, room scans) raises privacy, consent and candidate-experience costs and may worsen stress effects; for **Grow (self-development) mode** stakes are low, so integrity controls can be light and the focus can be honest feedback.
- **Level scoring**: anchor each work sample's rubric to the internal 1-5 scale using Dreyfus/SFIA language — e.g., 2 (advanced beginner): follows procedure, needs prompting on exceptions; 3 (competent): correct analysis, plans own approach; 4 (proficient): spots what matters, separates timing vs permanent effects, anticipates stakeholder questions; 5 (expert): reframes the problem, sets standards for others.

### Gaps
- No peer-reviewed validity data found for AI-permitted interview formats or for code-review/debugging interviews vs algorithm puzzles; evidence is practitioner-level.
- Tippins et al. (2006) on unproctored internet testing with verification tests was not retrieved; the evidence base on verification-test effectiveness in the LLM era is missing.
- No data on subgroup differences or Arabic-language equivalence of technical work samples in GCC populations.
- Roth, Bobko & McFarland (2005) lower work-sample validity estimate (often cited as ~.26) was not retrieved to confirm.

---

## 8. Implementation pipeline (CV → claims → role requirements → gaps → test plan) with a worked example

### Takeaway
A product team can implement a 10-step pipeline in which the LLM extracts and drafts but never ranks: parse → redact → claims → role profile → gap matrix → prioritised test plan → integrity-aware delivery → anchored scoring → report with traceability → fairness and validity monitoring. The worked example below (Jordanian senior accountant → FP&A Manager, Riyadh) shows the full flow in about 50 minutes of candidate time.

### Cited Findings
- Structured, job-analysis-based "sample" methods (structured interviews .42, job knowledge .40, work samples .33) outperform generic measures and years of experience (.07). — [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- Prior experience ρ ≈ .06 with performance. — [Van Iddekinge et al. 2019](https://digitalcommons.unf.edu/unf_faculty_publications/785/)
- Past-behaviour questions with anchored scales .63 vs situational .47 (Taylor & Small 2002); contested by matched-question meta-analysis (.18 vs .23; Culbertson et al. 2017). — [secondary abstract](https://dohwan.tistory.com/798); [Oregon State listing](https://business.oregonstate.edu/faculty-and-research/research/publications-list/tale-two-formats-direct-comparison-matching)
- LLM bias concentrates in ranking/scoring and in evaluative framing of summaries. — [Wilson & Caliskan 2024](https://arxiv.org/html/2407.20371v1); [An et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11937954/); [Nghiem et al. 2026](https://arxiv.org/abs/2604.19984)
- Unproctored tests are vulnerable to reasoning LLMs; mitigations include time limits, verbalisation, trace data, proctoring and AI-inclusive design. — [Hickman 2025 via VT News](https://news.vt.edu/articles/2025/05/science-unproctored-testing-hickman.html)
- Pointer-based extraction and schema-constrained JSON help parsing; JSON mode does not solve semantic ambiguity; cross-lingual structure is a weak point. — [arXiv:2510.09722](https://arxiv.org/abs/2510.09722); [ResumeBench](https://aclanthology.org/2025.emnlp-main.1626)
- ESCO (Arabic labels), O*NET (importance/level), SFIA 9 (levels 1-7, Arabic), ISCO-08 → SSCO/JSCO. — [ESCO](https://esco.ec.europa.eu/en/about-esco/escopedia/escopedia/esco-v1); [O*NET](https://www.onetcenter.org:443/dl_files/omb2024/AppendixB.pdf); [SFIA](https://sfia-online.org/en/about-sfia/how-sfia-works); [GASTAT SSCO](https://stats.gov.sa/en/saudi-standard-classification-of-occupations); [Jordan open data](https://opendata.gov.jo/en/dataset/jordanian-standard-classification-of-occupations-2021-group-eight-2783-2023)

### Inferences

#### The pipeline (each step = a service with a typed output)

1. **Ingest and parse** — Convert PDF/DOCX/image to text with a layout-aware parser that handles RTL Arabic, mixed scripts, Hijri/Gregorian dates and Arabic-Indic numerals. LLM extracts to a JSON Resume–compatible schema (strict JSON schema validation, retry on failure), with `source_span` offsets for every field. Output: `resume.json`. QA: per-language field-level accuracy dashboard on a labelled Arabic/English set.
2. **Redact identity and proxies** — Remove name, photo, nationality, gender, DOB/age, marital status, religion, address, and replace with tokens in every downstream prompt; keep originals only in the identity store. Neutralise gender-coded self-descriptors. Output: `resume_redacted.json`.
3. **Decompose into claims** — For each bullet/skill entry: `claim_type`, `skills[]` (ESCO URI + O*NET element/Lightcast ID; Arabic and English labels), `role_in_claim`, `scope{team_size, budget{amount,currency}, units, users, revenue, geography}`, `outcome{metric, baseline, result, timeframe}`, `recency_months`, `duration_months`, `amount_signals`, `specificity_score 0-3`, `claimed_level 1-5` (from verbs + scope via SFIA-style autonomy/influence/complexity cues), `evidence_strength 0-3`. Facts only — no evaluative adjectives. Output: `claims[]`.
4. **Build the role profile** — Title + JD (+ optional hiring-manager input) → top-k occupation candidates (ESCO + O*NET retrieval, LLM re-rank) → ISCO-08 → SSCO/JSCO code. Pull occupation prior (O*NET importance ≥ 3, levels; ESCO essential skills), extract explicit JD requirements, merge with provenance, convert to the internal 1-5 scale (SFIA for digital roles). If the JD is vague, mark assumptions and send the hiring manager 3-5 confirmation questions (must-haves, target level, first-6-month outcomes). Output: `role_profile{requirements[]: skill, required_level, importance, must_have, provenance}`.
5. **Gap matrix** — Join claims to requirements by taxonomy ID (plus embedding similarity for near matches, e.g., "budget vs actual reporting" ≈ "variance analysis"). Categorise: verify / test-from-scratch / skip (Hire) or develop (Grow) / light-check. Compute `priority = importance × (must_have ? 2 : 1) × uncertainty (+ bonus if required_level ≥ 4)`. Output: `gap_matrix[]`.
6. **Test plan** — Greedy fill of the time budget (e.g., 45-60 min) from a **validated template library**: claim-verification work samples, anchored past-behaviour probes with fixed follow-up ladders, knowledge checks with 2-3 foils for claimed tools, situational items for unclaimed must-haves, technical work samples per domain. The LLM fills templates with the person's specifics and drafts localized variants (Arabic/English); a rules layer checks length, difficulty, reading level and bans identity-related content. Every item carries its BARS rubric. Output: `test_plan[]`.
7. **Deliver with integrity controls proportional to stakes** — Time limits per item; voice or text explanation prompts; paste/focus trace flags; one explicitly AI-permitted task where relevant; private work then asynchronous explanation (less observation stress). For shortlisted Hire candidates, a short live/proctored verification of 1-2 items. Grow mode: light controls.
8. **Score** — LLM-assisted scoring against BARS with evidence quotes, double-scored (two prompts/models) with disagreement → human review; demonstrated level per skill with a confidence band; claim-consistency index (claimed vs demonstrated); overclaiming bias index as a soft flag. The CV itself contributes **no points**.
9. **Report** — Per skill: Required / Claimed (+ evidence strength) / Demonstrated (+ confidence), each linked to the CV span and to the answers. Employer view: must-have coverage, risks to probe in a final interview (auto-generated follow-up questions). Individual view: strengths, gaps vs target role, next learning steps (knowledge and work-sample skills are "changeable with practice" — Sackett 2023).
10. **Monitor fairness and validity** — Counterfactual name/nationality/gender/language twins through steps 1-8 on every model or prompt change; compare means **and tails**; Arabic vs English parity; subgroup pass-rate monitoring (four-fifths style) on demonstrated scores; collect later outcome data (hiring-manager ratings at 3-6 months, Grow progress) to validate templates locally.

#### Worked example

**CV (redacted extract; English original, Amman):**
- *Senior Accountant*, regional FMCG distributor, Amman — Jan 2019 to Mar 2025 (6 yrs 2 mo).
  - B1 "Responsible for monthly management accounts and budget vs actual reports for 4 business units."
  - B2 "Led the annual budgeting process for a JOD 12M operating-expense budget."
  - B3 "Reduced month-end close from 10 to 6 working days by redesigning reconciliations in SAP."
  - B4 "Built Power BI dashboards for the CFO."
  - B5 "Implemented IFRS 16 lease accounting across 30 warehouse leases."
- *Accountant*, audit-firm client services, Amman — 2016-2018.
- Skills list: Advanced Excel, financial modelling, SAP FI/CO, Power BI, IFRS. Education: BSc Accounting; CMA in progress. Languages: Arabic (native), English (professional).

**Step 3 — claims (abridged):**

| Claim | Type | Skills (taxonomy) | Scope / outcome | Recency | Evidence strength | Claimed level |
|---|---|---|---|---|---|---|
| B1 | Responsibility | Management reporting; budget variance analysis | 4 BUs; no outcome | 21 mo | 1 (unquantified duty) | 3 |
| B2 | Responsibility with ownership verb | Budgeting & forecasting; stakeholder coordination | JOD 12M opex; no result | 21 mo | 2 (scope, "led") | 4 |
| B3 | Achievement | Process improvement; reconciliations; SAP FI | 10 → 6 days | 21 mo | 3 (quantified) | 3-4 |
| B4 | Skill claim | Data visualisation; Power BI | none | 21 mo | 1 | 3 |
| B5 | Achievement (moderate) | IFRS 16 | 30 leases | 21 mo | 2 | 3 |
| Skills list | Skill-list only | Financial modelling, Advanced Excel | — | — | 0 | unknown |

Gap of 21 months since last role is recorded as a neutral fact (not interpreted).

**Step 4 — role profile.** JD (Riyadh retail group, partly vague): "FP&A Manager: lead budgeting and forecasting, business partnering with operations, strong modelling and Excel, ERP experience, 8+ years, Arabic and English, team of 2 analysts." Occupation candidates (to verify against live taxonomies): ISCO-08 1211 *Finance managers* / 2413 *Financial analysts*; corresponding SSCO code via GASTAT crosswalk; O*NET priors from budget/financial analyst and financial manager occupations; ESCO Arabic labels for budgeting, financial forecasting, financial analysis. Hiring manager confirms must-haves.

| Requirement | Provenance | Must-have | Importance (1-5) | Required level (1-5) |
|---|---|---|---|---|
| Budgeting & forecasting (driver-based) | JD explicit | Yes | 5 | 4 |
| Variance analysis & insight | Occupation prior + JD | Yes | 5 | 4 |
| Business partnering / explaining numbers to non-finance leaders (Arabic & English) | JD explicit | Yes | 5 | 4 |
| Financial modelling (Excel) | JD explicit | Yes | 4 | 4 |
| Leading a small team | JD explicit | No | 3 | 3 |
| ERP/BI tools | JD explicit (vague) | No | 3 | 3 |
| Retail KPIs (like-for-like, basket, shrink) | Inferred from sector | No | 2 | 2 |
| "8+ years" | JD explicit | — | Shown as info only (years ρ ≈ .06-.07) | — |

**Step 5 — gap matrix and priorities** (uncertainty: 1.0 none/skills-list, 0.6 responsibility, 0.3 quantified):

| Skill | Category | Calculation | Priority |
|---|---|---|---|
| Financial modelling | Verify (skills-list only) | 4 × 2 × 1.0 + level bonus | Very high |
| Business partnering | Test from scratch (not claimed) | 5 × 2 × 1.0 | Very high |
| Variance analysis | Verify (B1, unquantified) | 5 × 2 × 0.6 | High |
| Budgeting | Verify (B2, scope + "led") | 5 × 2 × 0.6 | High |
| Team leadership | Test from scratch | 3 × 1 × 1.0 | Medium |
| ERP/BI | Light check (B3 strong, B4 weak) | 3 × 1 × 0.6 | Low-medium |
| IFRS 16 | Claimed, not required | — | Skip in Hire; note in Grow |

**Step 6 — test plan (~50 minutes):**

| # | Block | Minutes | Method | What it verifies |
|---|---|---|---|---|
| 1 | **Variance analysis work sample**: budget-vs-actual pack for a cluster of 12 Riyadh stores (revenue −6% vs budget, gross margin −1.2 pts, opex +4%). Planted features: Ramadan falling ~11 days earlier than the prior-year calendar (timing shift), a one-off accrual reversal, a price/volume/mix split to compute. Deliverables: decomposition, top 2 drivers, timing vs permanent, reforecast recommendation. | 15 | Claim-verification work sample (B1) | Variance analysis L4 |
| 2 | **5-line note + 2-minute voice explanation** of task 1 to the Head of Retail Operations (candidate chooses Arabic or English) | 5 | Work sample + verbalised reasoning | Business partnering; integrity (explanation must match workings) |
| 3 | **Driver-based forecast mini-model** in an in-browser grid: given traffic, conversion and basket drivers, build Q3 forecast and one sensitivity | 12 | Work sample (skills-list claim) | Financial modelling L4 |
| 4 | **Anchored past-behaviour probe on B2**: "Walk me through the last budget cycle you led." Fixed ladder: your role vs team's → how drivers were set → a pushback you received and how you resolved it → what changed between first draft and final (numbers) → what you'd do differently | 8 | Structured BDI with BARS | Budgeting L4; ownership |
| 5 | **Situational item**: one of your two analysts keeps missing the forecast deadline; what do you do in the next week? | 4 | Situational (no claimed history) | Team leadership L3 |
| 6 | **Tool knowledge with foils**: 10 SAP FI/CO and Power BI features/terms, including 2 plausible non-existent ones; familiarity rating | 3 | Overclaiming check | ERP/BI (soft flag only) |
| 7 | **Light check on B3**: "Which two reconciliations did you redesign, and what made the close faster?" | 3 | Past-behaviour, specificity check | Process improvement |

Integrity: per-item timers; tasks 1-3 personalised to retail/Riyadh context; paste/focus flags; voice explanation in task 2; for shortlisted candidates, a 10-minute live follow-up where the interviewer changes one assumption in task 3 and asks for the effect.

**Step 8 — example rubric anchors (task 1, internal 1-5):**
- 1 — restates the numbers; no drivers identified.
- 2 — identifies revenue shortfall drivers qualitatively; arithmetic errors.
- 3 — correct price/volume/mix decomposition; names main drivers; misses timing vs one-off effects.
- 4 — correct decomposition; separates the Ramadan timing shift and the one-off accrual from underlying performance; quantifies each; proposes a reforecast with stated assumptions.
- 5 — as 4, plus prioritises actions by value, flags data gaps and what to monitor, frames the message for the operations audience.

**Step 9 — example report row set:**

| Skill | Required | Claimed (evidence) | Demonstrated (±) | Note |
|---|---|---|---|---|
| Variance analysis | 4 | 3 (responsibility) | 4 (±0.5) | Exceeded claim; separated timing effect |
| Financial modelling | 4 | ? (skills list) | 3 (±0.5) | Correct model; no sensitivity logic |
| Business partnering | 4 | — | 3 (±0.7) | Clear Arabic explanation; recommendation lacked a number |
| Budgeting | 4 | 4 ("led", JOD 12M) | 4 (±0.7) | Specific drivers and pushback episode |
| Team leadership | 3 | — | 3 (±0.8) | Reasonable plan; probe in final interview |
| Years | 8+ | 8 total (6 + 2) | n/a | Information only |

Employer follow-up questions are auto-generated for the weakest must-have (modelling sensitivity). In Grow mode the same person, targeting FP&A Manager, would get a development plan focused on sensitivity/scenario modelling and executive communication, with IFRS 16 noted as a transferable strength.

### Gaps
- The priority formula, uncertainty weights and time split are design proposals, not empirically validated; they should be calibrated with local outcome data.
- Occupation codes in the example (ISCO-08 1211/2413 and their SSCO equivalents, O*NET priors) should be verified in the live taxonomies before use.
- No source was found on how often GCC hiring managers will engage with requirement-confirmation prompts; adoption risk for step 4 is unknown.
