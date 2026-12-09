# Rebuild Aalim Around Evidence, Not Keywords

Aalim should base both its hiring and its growth guidelines on **Evidence-Centred Design (ECD)**. Under ECD, every score starts from a written claim about the person. Every question comes from a fixed template that names four things: the skill, the behaviour that counts as evidence, the scoring rule, and the levers that set difficulty. The LLM only writes each question's surface and identifies evidence against anchored rubrics. Deterministic code decides what to measure next and how to combine the evidence ([PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)). Each of the product owner's five complaints is a symptom of this missing layer. The CV should become a **map of claims to test, never a source of points**. Years of experience predict job performance at only **ρ = .07**, while structured, job-specific samples of behaviour lead the validity rankings: structured interviews **.42**, job knowledge tests **.40**, work samples **.33** ([Sackett et al. 2022](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf)). Questions stop feeling random and obvious when two things are true. First, they come from a job-analysed profile of six to eight skills. Second, they are written as dilemmas between two defensible options, where the best answer turns on a specific detail. They should be delivered as a mix of formats per skill: rated options, short written answers, branching follow-ups, questions about past behaviour, and work samples. Single-best-answer multiple choice should no longer dominate. Growth plans become deep when they do three things. They replace a likely misconception with an expert principle. They explain the reasoning behind every piece of feedback instead of giving verdicts. And they move practice into weekly experiments at work, each followed by a structured debrief. In the largest meta-analysis on feedback, feedback that lacked this kind of information made performance worse in **more than a third** of studies ([Kluger & DeNisi 1996](https://albany.edu/faculty/ts460/pad634/Files/2361-KlugerDeNisiFeedbackcapHighlighted.pdf)). The evidence is strongest for the ranking of selection methods and for the learning-science mechanisms. It is weakest exactly where Aalim is new. No one has published validity evidence for LLM-generated questions personalised to a CV. LLM scoring of Arabic text trails fine-tuned models. And the first direct randomised trial of an AI coach found no effect compared with a waitlist ([de Haan et al. 2026](https://doi.org/10.1080/13678868.2026.2633990)). The methodology at the end of this report therefore grades every rule by its evidence and builds local validation into the product rather than assuming it.

## Five complaints trace back to one missing layer

The product owner's verdict, "generic", breaks into five complaints, and each has a precise name in measurement science.
- **Keyword rules** treat the CV as proof of a person's level, not as claims to check.
- **Questions that feel random** are not tied to a stated claim, an observable behaviour or a scoring rule.
- **An obvious right answer** means the items have a ceiling: the keyed option is the most socially desirable one, so everyone finds it.
- **Mostly multiple choice** means low *response fidelity*: a wide gap between what the test asks people to do and what the job asks.
- **A growth plan with no new information** delivers verdicts instead of the expert reasoning behind them.

**Table 1. The owner's complaints, their causes and the fixes**

| Complaint | Measurement name | Root cause | Evidence-based fix |
|---|---|---|---|
| CV read with keyword rules | CV treated as evidence of level | Keyword matching ignores ownership, scope, recency and outcome. Years of experience predict performance at ρ = .07 | Break every CV bullet into a typed claim. The CV decides what to test and never earns points |
| Questions feel random and don't really test | No evidence argument | The LLM decides what to ask, item by item | Build a job-analysed role profile. Generate every item from a template that names its skill, observable behaviour, rubric and difficulty |
| The right answer is obvious | Ceiling effect; socially desirable keys | Options differ on virtue, not on judgement | Dilemmas between two defensible options, where the key depends on the situation. Rate every option. Test whether items can be guessed before release |
| Mostly multiple choice | Low response fidelity | Format chosen because it is easy to score | A mix of formats per skill: structured judgement, short written answer, branching follow-up, past-behaviour probe, work sample |
| Growth gives no new information and is not deep | Feedback aimed at the self; content that only informs | The plan restates the assessment and adds tips | Principles that correct misconceptions, contrasts linked to evidence, step-by-step practice, weekly experiments at work, structured debriefs |

**What ECD is.** ECD was developed at ETS by Mislevy, Almond and Steinberg. It is the standard method for tying what an assessment claims about a person to the task it sets and to how that task is scored. It runs through five layers, from domain analysis to delivery. At its centre is an argument in three parts, following the philosopher Toulmin: a claim about the person, the data that supports it, and the warrant, which explains why that data counts as evidence ([PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)).

**ECD's working objects map directly onto product artifacts.**
- **Design pattern (one per skill).** It records:
  - the rationale for the skill;
  - the focal skill itself;
  - the "additional" skills that would contaminate the score, such as Arabic or English reading load, jargon or typing speed;
  - the work products the person produces and the observable behaviours to score;
  - the features every task must have;
  - the **variable features** that make a task harder or easier.
- **Template (one per family of tasks).** It fixes the type of work product, the observables and the scoring rule. Many tasks that look different on the surface then "each embody a shared rationale and assessment argument" ([PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)).

This is the step Aalim is missing. Today the LLM decides what to ask. Under ECD it decides only how a fixed question looks for this particular person.

**Who does what: the LLM versus deterministic code.** ECD's four-process delivery model settles this, which matters for quality and for audit. The four processes are:
1. **Activity selection** chooses the next task.
2. **Presentation** shows the task and captures the response.
3. **Evidence identification** turns the response into observable values.
4. **Evidence accumulation** updates the estimate of each skill ([PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)).

The LLM belongs in presentation and evidence identification only. A preprint from October 2026 maps ECD's models onto prompt design for LLM essay scoring and argues for "treating prompting as assessment design rather than informal instructions". Its agreement figures were not visible, and it has not been peer reviewed ([arXiv 2610.15231](https://arxiv.org/abs/2610.15231)).

**Table 2. Who owns each of the four ECD processes**

| Process | Owner | Job | Must never |
|---|---|---|---|
| Activity selection | Deterministic code | Pick the required skill whose estimate is most uncertain. Then pick a template whose difficulty levers suit the person's current estimate, while keeping a mix of formats | Let the LLM choose what to measure |
| Presentation | LLM, working inside the template | Write the surface (sector, names, tools, numbers taken from the CV and job description) in Arabic or English | Change the skill, the decision points, the rubric anchors or the difficulty |
| Evidence identification | LLM judges (one per rubric feature) plus deterministic answer keys | Return a rubric level for each feature with a quoted span of evidence. Keys score rankings, ratings and flags | Give an overall verdict on the person |
| Evidence accumulation | Deterministic code | Combine observations into an estimate per skill, with its uncertainty. Stop when the precision target and the task-type rule are both met | Let the CV add points |

The professional standards turn this architecture into obligations. The 2014 *Standards for Educational and Psychological Testing* are still the current edition. In June 2026, the National Council on Measurement in Education (NCME) said the revision was on track for public comment in early autumn; whether the draft has appeared could not be confirmed ([NCME](https://ncme.org/presidents-message-june-2026/)). Four of the 2014 Standards bear directly on Aalim ([Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)):
- **Standard 1.0** requires a stated interpretation for each intended use of a score, with validity evidence for that use.
- **Standard 2.0** requires more precision where the consequences are greater. It accepts less where a decision is reversible or confirmed by other evidence.
- **Standards 1.14 and 2.3** forbid interpreting subscores without evidence that they are distinct and reliable. They also require precision to be reported for every subscore that is interpreted.
- **Standard 6.8** requires the accuracy of computer scoring of complex responses to be documented.

The ITC/ATP guidelines for technology-based assessment add rules for automated scoring ([ITC/ATP 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf)):
- train on responses scored by at least two human raters;
- compare engine–human agreement with human–human agreement;
- check results by subgroup;
- choose a mix of human and machine scoring that suits the stakes;
- keep data showing how each score was reached.

**The same machine runs at two settings.** Assessment-centre guidelines say a centre built for selection "cannot be moved into a DAC [development centre] in its current form". They count reusing development results for selection as a breach of professional conduct ([Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900)). For development use, Campion and colleagues recommend rating scales whose levels "range from good to excellent rather than bad to good" ([Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)).

There is also a third mode: development sponsored by the employer. Once its results can feed decisions about promotion, pay or task allocation, the EU AI Act treats it as high-risk employment AI ([EUR-Lex, AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)). It must then run on the hiring settings.

**Table 3. Hire and Grow settings**

| Design element | Hire (high stakes) | Grow (formative) |
|---|---|---|
| What is measured | 6–8 job-analysed skills per role | 1–3 focus capabilities the person chooses from a diagnosis |
| Precision | High for every reported skill: evidence from at least 2 task types, with a confidence band | Lower: trends across repeated practice, confirmed over time |
| Measurement model | Static estimate, with no learning term | Learning model in the style of knowledge tracing. Practice reps can stay out of the summary score |
| Question wording | "Rate how effective each action would be" | "What would you do?", reported as a self-described tendency |
| Feedback | None during the session. Plain-language competency feedback afterwards | Immediate and step by step, with the expert's reasoning |
| Rating anchors | Full range, from low to high | "Stretch" anchors, from good to excellent |
| Integrity controls | Personalised follow-ups. Time limits only where justified. A verification step for shortlisted candidates | Light |
| Data | Consented and retention-limited. Never fed by Grow data | Never visible to employers without the person's granular, revocable opt-in |

## A CV is a set of hypotheses, and a role is six to eight tested skills

### Years on a CV predict almost nothing; sampled behaviour predicts most

The evidence against reading the CV as evidence of level is unusually consistent:
- **Van Iddekinge and colleagues** meta-analysed 81 independent samples. Pre-hire experience correlated **.06** with job performance (k = 44, n = 11,785), .11 with training performance and .00 with turnover. Even experience relevant to the role reached only .07 ([Van Iddekinge et al. 2019](https://digitalcommons.unf.edu/unf_faculty_publications/785/)).
- **Sackett and colleagues' re-analysis** puts years of job experience at ρ = .07, down from the .18 that textbooks quoted for two decades ([Sackett et al. 2022](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf)).
- **Amount predicts better than tenure.** Experience measured as amount, meaning how many times a task was done, relates to performance better than time in a job does. It relates more strongly to work-sample criteria (.39) than to supervisor ratings (.24) ([Quiñones et al. 1995](https://scilit.com/publications/96ae13b753e2d2c1de736a327f99bdf5)).
- **Every CV line is self-report.** Henle and colleagues' measure of résumé fraud separates fabrication, embellishment and omission ([Henle et al.](https://link.springer.com/10.1007/s10869-017-9527-4)). The prevalence figures often attributed to their work could not be verified.

The design consequence is blunt: **the CV contributes no points. It decides what to test.** A claim's weight rises in four steps: a mention in a skills list, then a duty, then a quantified achievement with scope, then demonstrated performance. Only the last step moves a skill score.

**Table 4. Revised validity of selection methods and how Aalim should use each**

| Method | Revised validity (ρ) | Use in Aalim |
|---|---|---|
| Structured interview | .42 (wide spread; lower 80% credibility value .18) | Past-behaviour probes on CV claims, with fixed follow-up questions and anchored scoring |
| Job knowledge test | .40 | Knowledge items set inside scenarios, for tools and standards the person claims |
| Empirically keyed biodata | .38 | Not used until local outcome data exist to build the key |
| Work sample | .33 | Short tasks that verify a claim, plus role work samples |
| Cognitive ability test | .31 | Not scored: largest subgroup gap (d = .79) |
| Assessment centre | .29 (.33 with a managerial reliability value) | Inbox, role-play and case tasks, each scored within the task |
| SJT, "should do" or "would do" wording | .26 each | Dilemmas where every option is rated, combined with written answers |
| Unstructured interview | .19 | Never scored. Free chat with the coach is not evidence |
| Years of experience | .07 | Shown to employers as information only |

Sources: [Sackett et al. 2022](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf); [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader).

**These revisions are contested.** Oh, Le and Roth argue that the assumption behind the range-restriction correction lacks evidence. Others argue that today's validities are now *under*-estimated. Sackett's team answers that comparing methods should not be a "horse race" ([Sackett et al. 2023 reply](https://www.cambridge.org/core/journals/industrial-and-organizational-psychology/article/abs/reply-to-commentaries-on-revisiting-the-design-of-selection-systems-in-light-of-new-findings-regarding-the-validity-of-widely-used-predictors/10F2E5C741C6A5D6004D320FBA3410F1)).

**The ranking holds under either view: samples beat signs.** Job-specific samples of behaviour beat general "sign" measures. Combinations of methods average a validity of about .47 under the revised values, higher than most single predictors ([Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)). That is the quantitative case for building each hiring profile from three or four types of evidence rather than one format.

### Reading the CV properly means extracting claims, not keywords

LLMs can now turn a CV into structured data at the field level, but the weak points sit exactly where Aalim operates:
- **Cross-lingual structure.** ResumeBench evaluated 24 LLMs on synthetic résumés in five languages. Top models "struggle with cross-lingual structural alignment". JSON output mode improves schema compliance but does not resolve semantic ambiguity ([ResumeBench, EMNLP 2025](https://aclanthology.org/2025.emnlp-main.1626)).
- **Skill extraction.** On span-level skill extraction, in-context LLMs still trail supervised sequence-labelling models. They do handle complex, discontinuous skill mentions better ([Nguyen et al. 2024](https://aclanthology.org/2024.nlp4hr-1.3)).
- **Pointer outputs.** A layout-aware pipeline has the model point to spans in the source text instead of rewriting them. This cuts tokens and makes every extracted fact traceable to the CV (preprint) ([arXiv 2510.09722](https://arxiv.org/abs/2510.09722)).

**There is no published accuracy for Arabic CV parsing**, and whether ResumeBench covered Arabic was not confirmed. Aalim therefore needs its own labelled test set, covering:
- right-to-left PDFs;
- Hijri dates;
- Arabic-Indic numerals;
- transliterated company names;
- CVs that mix Arabic and English.

"Reading the CV properly" then means producing a **claim object** for every bullet (template T3 in the last section). Each claim object records:
- whether the bullet describes a duty or an achievement;
- the skills, mapped to taxonomy IDs;
- the person's role in it, inferred from the verb (led, owned, contributed);
- scope (team size, budget and currency, users, sites);
- outcome (baseline, result, timeframe);
- recency and amount;
- a specificity score;
- a pointer to the source text.

Extraction outputs facts only. Evaluation happens later, against performance.

**Strip identity before the LLM touches the CV.** LLM bias when reading CVs is real, but its direction shifts by model and task:
- **Embedding models.** Used for résumé retrieval, these favoured White-associated names in **85.1%** of tests and female-associated names in only 11.1% ([Wilson & Caliskan 2024](https://arxiv.org/html/2407.20371v1)).
- **Scoring models.** Five generative models scored about 361,000 résumés. All of them scored women higher, and most penalised Black men ([An et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11937954/)).
- **Bias in the tails.** In 2026 work, bias appeared not in average scores but in the **tails of the evaluative language** in LLM-written CV summaries. This pattern can evade conventional fairness audits ([Nghiem et al. 2026](https://arxiv.org/abs/2604.19984)).
- **Gender-coded descriptors.** A November 2026 preprint found that male-coded descriptors raised salary estimates in every model-and-persona case tested ([Keita et al. 2026](https://arxiv.org/abs/2611.38336)).
- **Arab names.** In a Dutch audit, Arab-named applicants were less likely than Dutch applicants to be invited to interview ([Lippens 2023](https://arxiv.org/pdf/2309.07664)).
- **Education.** Newer models show less explicit gender and race bias, but significant implicit bias about educational background remains ([Iso et al. 2025](https://arxiv.org/abs/2503.19182)).
- **Contested evidence.** The best-known press audit is disputed: a re-analysis found GPT-4 showed no racial bias in Bloomberg's own data ([interviewing.io](https://interviewing.io/blog/refuting-bloombergs-analysis-chatgpt-isnt-racist)).

No study has audited Gulf or Levantine names, nationality cues common on GCC CVs, or Arabic-language CVs. Nor has anyone tested how well redaction works for LLMs; proxies such as university and address will leak.

The defensible response is architectural:
- Redact name, photo, gender, age, nationality, marital status, religion and address before any LLM step that writes questions or evaluates.
- Extract facts with no evaluative adjectives.
- Never let the LLM rank or score people from the CV.
- On every model or prompt change, run counterfactual "twin" CVs: identical CVs that differ only in name, nationality, gender or language. Compare the claims extracted and the questions generated, and examine the tails of the distributions, not only the means.

### Claims become probes through fixed question ladders and short work samples

**Use the strongest method, past-behaviour questions, but keep them standardised.** Structured interviews are the strongest common predictor, and "tell me about a time" questions tied to the person's own claims are the natural bridge from CV to assessment ([Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)). Whether past-behaviour questions beat hypothetical "situational" ones is contested:
- One meta-analysis found **.63 versus .47** in favour of past-behaviour questions when anchored rating scales were used; this comes from a secondary abstract ([Taylor & Small 2002](https://dohwan.tistory.com/798)).
- A meta-analysis of questions matched to the same attributes found the reverse, .23 for situational versus .18 ([Culbertson et al. 2017](https://business.oregonstate.edu/faculty-and-research/research/publications-list/tale-two-formats-direct-comparison-matching)).
- The US Office of Personnel Management notes that behavioural description interviews show higher validity where work is highly complex ([OPM](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/)).

The practical rule follows: probe claimed experience with past-behaviour questions, and use situational questions only for required skills the person has no history in. Research on follow-up probing within structured interviews is "almost nonexistent" ([Levashina et al. 2014](https://digitalcommons.usu.edu/manage_facpub/423/)). So Aalim should standardise the follow-up ladder rather than let the LLM improvise. The LLM fills in details of the claim; it does not invent new lines of questioning. A standard ladder runs:
1. your role versus the team's;
2. the decision you made and the alternatives you rejected;
3. the trade-off;
4. the numbers (baseline, result, timeframe);
5. what went wrong and what you would change.

**Pair each probe with a short work sample that tests the claim.** A claim to "run budgets" becomes a budget-variance task. "Built dashboards" becomes critiquing a flawed dashboard. "Code reviews" becomes reviewing a diff. "Recruited 40 engineers" becomes designing a structured interview and scoring two sample answers. No study has tested this claim-by-claim verification design directly; it is an inference from the evidence that samples of behaviour beat signs.

**Probe claimed tools with "overclaiming" foils, but only as a soft flag.** When someone lists a tool or standard, show real terms mixed with plausible non-existent ones (foils) and ask how familiar each is. Claiming familiarity with foils signals self-enhancement ([Paulhus lab](https://paulhuslab.psych.ubc.ca/research/overclaiming/)). This technique has improved the validity of personality tests ([Bing et al. 2011](https://ideas.repec.org/a/eee/jobhdp/v116y2011i1p148-162.html)). Later studies are mixed on whether it detects faking. And non-native readers can mistake unfamiliar real terms for fakes. So a high overclaiming score should mean "probe harder here", never a penalty.

### The role profile comes from job analysis, confirmed by the employer

**Skills must come from job analysis, not a generic library.** The classic method is Flanagan's critical-incident technique. It collects concrete episodes of effective and ineffective behaviour and keeps collecting until a further 100 incidents add only two or three new behaviours ([Flanagan 1954](https://www.apa.org/pubs/databases/psycinfo/cit-article.pdf)). Each competency then needs three parts: a label, a behavioural definition, and observable proficiency levels ([Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)).

**Aalim cannot run a full job analysis for every vacancy, so it should layer existing sources:**
- classify the job to ISCO-08 and its national derivatives: the Saudi Standard Classification of Occupations ([GASTAT](https://stats.gov.sa/en/saudi-standard-classification-of-occupations)) and the Jordanian Standard Classification of Occupations 2021 ([Jordan open data](https://opendata.gov.jo/en/dataset/jordanian-standard-classification-of-occupations-2021-group-eight-2783-2023));
- take importance ratings (5-point) and level ratings (7-point) for each skill and work activity from O*NET ([O*NET](https://www.onetcenter.org:443/dl_files/omb2024/AppendixB.pdf));
- take Arabic skill labels from ESCO, fully integrated since 2018 ([ESCO](https://esco.ec.europa.eu/en/about-esco/escopedia/escopedia/esco-v1));
- use the seven SFIA 9 responsibility levels, which are offered in Arabic, for digital roles ([SFIA](https://sfia-online.org/en/about-sfia/how-sfia-works)).

**Merge, record provenance and confirm.** The explicit requirements in the job description take precedence over the occupation's default profile. Every requirement is tagged with where it came from: the job description, the occupation profile, or the LLM's inference. The employer then confirms three to five must-haves. That confirmation is not a formality: in McClelland's competency research, experts' judgements of needed competencies agreed only moderately with what the interview data showed mattered ([McClelland 1998](https://www.psychologicalscience.org/journals/psychological-science/1467-9280.00065/)). The closest commercial precedent is SHL, which reports that equations turning O*NET job descriptions into competency profiles correlated .86 with profiles produced by job holders. This is vendor-reported, from conference papers ([SHL UCF](https://www.shl.com/assets/premium-content/universal-competency-framework-whitepaper-en-v3.pdf)).

**Fewer skills, measured deeply.** Campion and colleagues recommend "fewer and more detailed competencies", around 12 per role ([Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)). Assessment-centre guidelines set about six to eight for selection, four to six per exercise, and at least two simulation exercises ([Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900)). A hiring assessment should therefore measure six to eight skills deeply rather than twenty shallowly.

**The gap matrix.** The matrix joins each requirement to the CV claims and records three levels:
- **Required**, with an importance rating and a must-have flag;
- **Claimed**, with the strength of its evidence;
- **Demonstrated**, with a confidence band.

The matrix sorts each skill into one of four categories: verify (claimed and required), test from scratch (required, not claimed), skip in Hire (claimed, not required), or light check (claimed above the required level). A transparent starting rule for priority is:

**priority = importance × 2 if must-have (otherwise × 1) × uncertainty**

Uncertainty is 1.0 for a missing claim or a skills-list mention, 0.6 for a duty with scope, and 0.3 for a recent, quantified achievement. Add a bonus where the required level is 4 or higher.

A starting time budget for a 45–60 minute assessment:
- 50–60% on two or three work samples;
- 20–30% on past-behaviour probes;
- 10–15% on knowledge checks;
- the remainder on situational items.

The formula, the weights and the time split are design proposals that have not been validated, and they should be calibrated on local outcome data.

**Worked example (illustrative): a Jordanian senior accountant applying to be FP&A Manager in Riyadh.** Each CV line maps to a test:
- **Duty → work sample.** The duty "responsible for budget-vs-actual reports for 4 business units" becomes a 15-minute variance analysis for 12 Riyadh stores. It contains three planted features: Ramadan falling about 11 days earlier than in the prior-year calendar (a timing shift), a one-off accrual reversal, and a price/volume/mix split to compute.
- **Skills list → mini-model.** "Financial modelling", which appears only in the skills list, becomes a driver-based forecast built in an in-browser spreadsheet grid.
- **Unclaimed must-have → note plus voice explanation.** Business partnering is required but not claimed. It is tested with a five-line note to the head of retail operations and a two-minute voice explanation, in Arabic or English at the candidate's choice. Comparing the explanation with the workings also serves as an integrity check.
- **Ownership claim → probe.** "Led the annual budgeting process for a JOD 12M operating-expense budget" gets a fixed past-behaviour ladder.

The report then shows each skill as Required / Claimed / Demonstrated. For example, variance analysis appears as Required 4, Claimed 3 (from a duty), Demonstrated 4 (±0.5). Every row links to the CV span it came from and to the answers that support it.

## Soft skills, leadership and decisions are behaviours, so measure behaviours

### The defensible models score facets, not global traits

**Soft skills: use the Great Eight, score each facet separately.** The best criterion-validated framework for adult work competencies is **Bartram's Great Eight**. A meta-analysis of 29 studies (N = 4,861) found operational validities of .20–.44 per competency against line-manager ratings ([Bartram 2005](https://pubmed.ncbi.nlm.nih.gov/16316273)). Its design lesson is to link each measure to its matching facet of performance rather than report one global "soft skills" score.

**Emotional intelligence: defensible only as an ability.** Self-report "mixed" EI correlates ρ = .29 with performance. That relationship falls to β = −.02 once cognitive ability, the Big Five personality traits, self-efficacy and self-rated performance are controlled ([Joseph et al. 2015](https://experts.illinois.edu/en/publications/why-does-self-reported-emotional-intelligence-predict-job-perform/)). Ability EI works in a cascade from perception to understanding to regulation. It predicts performance positively in emotionally demanding jobs and negatively in jobs that are not ([Joseph & Newman 2010](https://experts.illinois.edu/en/publications/emotional-intelligence-an-integrative-meta-analysis-and-cascading/)). The STEU and STEM tests are situational tests of emotion understanding and emotion management. They are the best models for Aalim's emotion items, though their reliabilities vary widely across studies ([Frontiers 2019](https://www.frontiersin.org/articles/10.3389/fpsyg.2019.01156/full)).

**Learning agility: replace it with measurable parts.** The concept "remains ill defined and poorly measured" ([DeRue, Ashford & Myers 2012](https://deepblue.lib.umich.edu/items/46af7be4-2206-4ede-b994-93771442704c/full)). Aalim should measure two things instead:
- *learning from feedback*: the gain from a first attempt to a second, parallel attempt after feedback;
- *adaptability*: recovery after the rules change mid-task, drawing on Pulakos's taxonomy of adaptive performance, built from over 1,000 critical incidents ([Pulakos et al. 2000](https://pubmed.ncbi.nlm.nih.gov/10948805/)).

**Collaboration: use scripted agents.** It can be scored in a standard way with scripted computer agents, as PISA 2015 did ([OECD PISA 2015 CPS](https://www.oecd.org/en/topics/sub-issues/student-problem-solving-skills/pisa-2015-collaborative-problem-solving.html)).

**Leadership: behaviours carry most of the evidence, traits much less.** Across meta-analytic data, behaviours explained **47%** of the variance in leader effectiveness and **70%** of satisfaction with the leader. Traits explained 22% and 6% ([DeRue et al. 2011](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/5/2458/files/2023/06/DeRue-Nahrgang-Wellman-Humphrey-2011.pdf)). In the same data, laissez-faire leadership alone accounted for **22.1%** of the explained variance in leader effectiveness, negatively. So avoidance must be scored explicitly as a wrong answer, not just as a missing good one. Three more findings shape the model:
- **Overlapping labels.** Ethical and authentic leadership are largely redundant with transformational leadership. Servant leadership adds incremental validity ([Hoch et al. 2018](https://www.econbiz.de/Record/do-ethical-authentic-and-servant-leadership-explain-variance-above-and-beyond-transformational-leadership-a-meta-analysis/10011963525)).
- **Situational Leadership.** It has only limited empirical support ([Thompson & Vecchio 2009](https://nla.no/en/research%20and%20development/find-publications/situational-leadership-theory-a-test-of-three-versions)). Its quadrants must not become an answer key.
- **Project Oxygen.** Google's internal list of manager behaviours maps almost one-to-one onto these behaviour families. It is useful plain-language confirmation, not scientific proof ([Google re:Work](https://rework.withgoogle.com/intl/en/guides/following-the-data-the-research-behind-great-managers)).

**Decision making: three layers.**
1. **Process quality.** Scored on Spetzler's six elements: frame, alternatives, information, values, reasoning, commitment. This is a practitioner framework with no published psychometric validation ([IIT Decision Quality Center](https://www.iit.edu/decision-quality-center/decision-quality-framework)).
2. **Decision competence.** Items in the style of the Adult Decision-Making Competence battery (A-DMC), rewritten in work contexts. The A-DMC predicts self-reported life outcomes beyond intelligence and is stable over 11 years. No evidence was found linking it to *job* performance ([Bruine de Bruin et al. 2020](https://eprints.whiterose.ac.uk/153522/1/Current%20Directions_DMC_29oct2019_inpress.pdf)).
3. **Calibration.** How well confidence matches accuracy. It must separate overestimation, overplacement and overprecision ([Moore & Healy 2008](https://pubmed.ncbi.nlm.nih.gov/18426301/)).

The original Cognitive Reflection Test items are widely known, so Aalim should write new items with intuitive lures and rotate them ([Toplak et al. 2011](https://paperity.org/p/17559008/the-cognitive-reflection-test-as-a-predictor-of-performance-on-heuristics-and-biases)). Experienced decision makers recognise patterns rather than compare options ([Klein](https://apps.dtic.mil/sti/pdfs/ADA199492.pdf)). Generic items will therefore under-measure experts, who need timed, evolving scenarios in their own domain.

**What simulations cannot measure.** Simulations measure what someone knows about effective behaviour and what they can do on demand. They cannot measure typical behaviour over months: reliability, composure, real influence. That needs manager or 360 ratings, and these belong only in development modes. Between-source agreement in 360s is weak: uncorrected correlations range from **.14 (self with subordinate) to .34 (peer with supervisor)**. Improvement after multisource feedback is "generally small" ([Smither et al. 2005](https://leeds-faculty.colorado.edu/dahe7472/Smither%20performance.pdf)). Self-ratings run more positive in high power-distance countries ([JAP 2009](https://leeds-faculty.colorado.edu/dahe7472/2009%20JAP%20Are%20cultural%20characteristics%20associated%20with%20self%20other%20reatings%20of%20leadership.pdf)).

**Table 5. Facets to score and the best digital evidence for each**

| Area | Facet | One observable signature | Best digital format |
|---|---|---|---|
| Soft skills | Emotion understanding | Identifies the likely emotion and its cause; predicts how it shifts | STEU-style items keyed by theory, not by consensus |
| Soft skills | Emotion and stress management | Picks strategies that address the cause; holds quality under time pressure | STEM-style best/worst SJT; accuracy under a timed block |
| Soft skills | Clear communication | Main point first; adapts register (formal Arabic or English business style) to the audience | Written email or 60-second voice note, scored with an anchored rubric |
| Soft skills | Listening and perspective taking | Paraphrases accurately before responding; names the other side's interest | Role-play with an AI character; coded listening moves |
| Soft skills | Collaboration | Shares information unasked; checks that everyone has the same picture | Task with scripted agents and a key of correct moves |
| Soft skills | Influence | Frames the case around the other party's goals; secures an explicit commitment | AI stakeholder role-play; best/worst SJT |
| Soft skills | Conflict handling | Raises the issue early and privately; finds an option that saves face | Branching SJT plus role-play, scored on both resolution and relationship |
| Soft skills | Adaptability | Re-plans quickly when rules change | Rule change mid-task (recovery slope) |
| Soft skills | Learning from feedback | Second attempt improves in line with the feedback | Attempt → feedback → parallel attempt (score the gain) |
| Leadership | Direction and structure | Sets 2–3 priorities with measures and owners | Inbox simulation; written "team kickoff" message |
| Leadership | Coaching and developing | Asks before telling; gives specific, behaviour-based feedback | Role-play with a direct report |
| Leadership | Empowering and delegating | Hands over authority with the task; agrees check-ins | Delegation simulation with profiled team members |
| Leadership | Supporting and fairness | Acts on signs of strain; shares workload transparently | Team-meeting simulation; SJT |
| Leadership | Recognition and accountability | Addresses underperformance early; follows through | Role-play on underperformance; options showing avoidance are keyed wrong |
| Leadership | Leading change | Links the change to a shared purpose; answers concerns openly | Change announcement plus a Q&A with sceptical AI employees |
| Leadership | Team decisions | Consults when input matters, then decides on time and owns it | Meeting simulation that ends in a decision |
| Leadership | Integrity under pressure | Applies rules to well-connected people too | Dilemma SJT including favouritism (wasta) requests |
| Decisions | Framing | States the real decision, not the symptom | Open "what decision is needed?" answer, scored by rubric |
| Decisions | Alternatives | At least three genuinely different options | Written answer scored for distinctness and feasibility |
| Decisions | Information judgement | Asks for the fact that would change the decision; stops gathering at a sensible point | Task where facts are revealed at a cost |
| Decisions | Trade-offs and rules | Applies stated criteria consistently | Choice tables with several attributes (A-DMC format) |
| Decisions | Bias resistance | Same choice under gain and loss framing; drops sunk costs | Framing pairs placed far apart; new reflection items |
| Decisions | Risk reasoning | Coherent probabilities; uses base rates | A-DMC-style consistency items, watching numeracy load in Arabic |
| Decisions | Calibration | Confidence matches accuracy | Confidence rating on each item; 90% range estimates |
| Decisions | Consequences and commitment | Anticipates second-order effects; commits with an owner | Branching rounds; a "premortem" prompt |

### Technical skills need work samples that run in a browser and survive AI

**Technical skills carry some of the highest validity, with real costs.** Job knowledge tests (.40) and work samples (.33) are among the most valid predictors. But they carry real subgroup differences (d = .54 and .67), and they suit experienced hires more than entry-level roles ([Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)).

**Sample real work, in the browser.** The best technical items involve reading, debugging, reviewing and interpreting rather than puzzles, and none needs a full development environment. Examples:
- predict the output of a code snippet;
- fix a seeded bug from a failing test and its log;
- write review comments on a pull-request diff;
- write SQL against a shown schema in a sandbox;
- interpret an A/B test with a planted flaw;
- reconcile two ledgers that contain seeded errors;
- check a calculation sheet that hides a unit error.

**Let people work privately first.** In a small experiment (48 students), those solving problems while watched performed about half as well as those solving them alone ([Behroozi et al. 2020](https://2020.esec-fse.org/details/fse-2020-papers/140/Does-Stress-Impact-Technical-Interview-Performance-)). This argues for private work followed by an explanation recorded afterwards, which also helps second-language candidates.

**Generative AI has broken unproctored testing for many item types.** A 2025 study found a reasoning model rendered commercial unproctored assessments for entry-level professional roles essentially "worthless". The authors recommend time limits, asking candidates to say their reasoning aloud, digital trace data, and designs that build LLMs in ([Hickman 2025](https://news.vt.edu/articles/2025/05/science-unproctored-testing-hickman.html)).

**The market's answer: allow AI and score how it is used.** Canva and CodeSignal do this ([Canva](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews); [CodeSignal](https://codesignal.com/newsroom/press-releases/codesignal-launches-ai-assisted-coding-assessments-and-interviews-redefining-technical-hiring-in-the-ai-era/)). Karat's rubric is reusable for any knowledge work ([Karat](https://karat.com/resource/human-ai-technical-interview-rubrics/)). It:
- scores observable behaviour only;
- scores task completion separately from the quality of the process;
- names red flags such as "uncritically accepting AI output".

None of these AI-permitted formats has published validity data. They are vendor practice, not evidence.

### Five observable levels, adapted to the scenario rather than the standard

Good level descriptors change along observable axes: complexity, scope, time horizon, independence and influence. They should not change only by adverb ("sometimes", "often", "always"). Behaviour carries more of the explained variance than traits do ([DeRue et al. 2011](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/5/2458/files/2023/06/DeRue-Nahrgang-Wellman-Humphrey-2011.pdf)). That supports writing every level as behaviour.

**Table 6. Five-level template, applied to every facet**

| Level | Complexity handled | Scope | Time horizon | Independence | Observable signature |
|---|---|---|---|---|---|
| 1 Emerging | Clear, familiar situations | Own tasks | Days to weeks | Needs rules and prompts | Applies a taught approach when reminded; misses cues that aren't obvious |
| 2 Developing | Some ambiguity, with guidance | Own work plus peers | Weeks to 3 months | Starts to adapt rules | Uses the approach unprompted in standard cases; inconsistent under pressure |
| 3 Proficient | Ambiguous, competing demands | A team or project | 3–12 months | Plans deliberately; owns the outcome | Handles most cases reliably; explains trade-offs |
| 4 Advanced | Novel, high stakes, conflicting stakeholders | Several teams or a function | 1–2+ years | Reads situations as a whole | Anticipates second-order effects; builds the skill in others |
| 5 Expert | Unprecedented, systemic | Organisation | 2–5+ years | Intuitive and able to explain it; sets standards | Shapes norms and systems; consulted by others |

**How to read the table.** The time-horizon bands are loosely adapted from Jaques' "time span of discretion", a contested theory, and should be treated as heuristics ([Jaques](https://en.wikipedia.org/wiki/Elliott_Jaques)). The independence column follows the Dreyfus model of skill acquisition. One 15-minute task cannot certify levels 4 or 5 in the scope sense. Platform tasks can show levels 1–4 in simulated complexity. Level 4 or 5 for scope needs evidence of real experience from probes or references.

**Adapt the scenario, not the standard.** Culture changes the right surface, not the right outcome:
- **GLOBE Middle East cluster.** It has the lowest endorsement of participative leadership of all ten clusters ([GLOBE](https://globeproject.com/results/clusters/middle-east%3Fmenu=list.html)). But it covers Qatar, Egypt, Morocco, Turkey and Kuwait, not Saudi Arabia, the UAE or Jordan.
- **UAE managers.** A survey of 432 UAE managers found mostly autocratic and "pseudo-consultative" decision styles ([Emerald 2019](https://emerald.com/insight/content/doi/10.1108/MRR-02-2018-0047/full/html)).
- **Wasta.** Favouritism through family and personal connections is curbed by HR's "relational gatekeeping" and by recruitment committees that share power ([Alsarhan et al. 2024](https://eprints.glos.ac.uk/14108/8/14108%20Alsarhan%20et%20al.%20%282024%29%20Relational%20Gatekeeper%20Behaviour%20of%20HR%20Managers%20in%20the%20Middle%20East%20%20The%20Role%20of%20Informal%20Networks.pdf)).

Aalim should therefore key "consults appropriately, then decides and owns it" rather than either "always consult" or "decide alone". It should accept polite, private, relationship-first phrasing in a feedback conversation. But it should still require that the performance gap is named clearly, an expectation is set, and the issue is not avoided.

**Answer keys sometimes survive a move between cultures.** A US integrity SJT moved to Spain kept its key and its validity ([Lievens et al. 2015](https://zendy.io/title/10.1111/ijsa.12120)). A German SJT moved to Cuba did not ([Hogrefe](https://econtent.hogrefe.com/doi/full/10.1027/2698-1866/a000066)). Keys must therefore come from local bilingual expert panels and be checked for differential item functioning (DIF) by language and country.

**Publish the mapping to national frameworks.** Saudi public-sector buyers already map imported tools onto the Saudi Competencies Framework ([IPA](https://ipa.edu.sa/en/leaderships/evaluation)). A published crosswalk is likely a credibility requirement in that market.

## Questions test only when the obvious answer stops working

**Why the answers feel obvious.** The deepest explanation comes from Lievens and Motowidlo. They argue that situational judgement tests (SJTs) largely measure *general knowledge* of which behaviours tend to work, such as acting prosocially, rather than judgement about the specific situation. Part of their evidence is that many SJT items can be solved without reading the situation at all ([Lievens & Motowidlo 2016](https://www.cambridge.org/core/journals/industrial-and-organizational-psychology/article/situational-judgment-tests-from-measures-of-situational-judgment-to-measures-of-general-domain-knowledge/718BE0B998FE9FE2E91EF670879A4B82)). When the key is simply the most collaborative, transparent option, the item tests common sense and hits a ceiling. A published textbook example shows exactly this. A client moves a deadline earlier, and the keyed answer, "discuss with the team and plan together", is the only option that is collaborative, open and not defeatist ([Whetzel & McDaniel 2016](https://mcdaniel97.github.io/Publications/Whetzel%20&%20McDaniel%20(2016)%20%20SJT%20personality%20high%20stakes.pdf)).

**Transparent items are also fakeable and coachable.** Faking effects on SJTs range from d = .08 to .89, and more transparent items are more fakeable ([Whetzel & McDaniel 2016](https://mcdaniel97.github.io/Publications/Whetzel%20&%20McDaniel%20(2016)%20%20SJT%20personality%20high%20stakes.pdf)). In one high-stakes study, coaching raised scores by about **0.5 SD** ([Lievens et al. 2012](https://ink.library.smu.edu.sg/lkcsb_research/5515)). Still, the core problem is not faking. It is items too easy to tell strong candidates from weak ones.

**The fix is to make the generally good behaviour insufficient**, so that the best answer depends on the specifics. Each scenario should:
- set two legitimate interests in conflict, such as client versus team, speed versus quality, or candour versus kindness;
- add at least two constraints, from time, authority, information, resources or policy;
- hide one decisive fact behind a question the candidate should think to ask.

The options should be actions a competent professional might choose. They should differ in sequence, priority, scope, timing or who is involved, not in virtue. Each item also needs a recorded "decisive detail": a detail that, if changed, flips the best answer. If no such detail exists, the item measures generic niceness and must be rewritten. Options should be within about ±20% of each other in length, and the keyed *style* (direct, collaborative, escalating, delegating) should rotate across the bank. These techniques are consistent with the evidence above. However, no published study has experimentally manipulated option desirability or dilemma structure and measured the effect. They are design inferences, and Aalim's own pilot data must confirm them.

**How to word the question.** In the largest meta-analysis, "what should you do" (knowledge) wording and "what would you do" (behavioural tendency) wording predicted job performance equally, at **ρ = .26** ([McDaniel et al. 2007](https://mcdaniel97.github.io/Publications/McDaniel,%20Hartman,%20Whetzel%20&%20Grubb%20(2007)%20pp%20SJT.pdf)). Knowledge wording is "relatively immune from faking", while instructed faking raised scores under tendency wording by d = .15–.34 ([Whetzel & McDaniel 2016](https://mcdaniel97.github.io/Publications/Whetzel%20&%20McDaniel%20(2016)%20%20SJT%20personality%20high%20stakes.pdf)). Hire should therefore use knowledge wording. Grow can use "would do" wording and report the answers as self-described habits. Two more findings come from the same meta-analysis:
- **Vendor manuals report inflated validity.** Validities reported in test-vendor manuals (.36) ran well above those in technical reports (.20), a pattern worth remembering when reading any vendor's claims.
- **Rating every option is the best structured format.** In a sample of 31,194 applicants, asking candidates to rate the effectiveness of every option gave higher reliability and better reactions than ranking or picking best and worst ([Arthur et al. 2014](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_1560813040)). Only the abstract of this study was read. Rating also forces the candidate to weigh every option instead of spotting one good-sounding answer.

**SJT reliability "tends to be low"** ([Whetzel, Sullivan & McCloy 2020](https://scholarworks.bgsu.edu/pad/vol6/iss1/1)). So a credible score needs many items per construct. SJTs organised around a clear construct also outperform mixed ones ([Christian et al. 2010](https://www.econbiz.de/Record/situational-judgment-tests-constructs-assessed-and-a-meta-analysis-of-their-criterion-related-validities/10003963552)).

**Don't publish the scoring criteria in Hire.** Telling candidates the criteria can cost validity. Performance in a transparent assessment centre predicted later performance at r = .34, against r = .62 when the first centre was not transparent ([Kleinmann et al. 2011](https://www.uni-saarland.de/fileadmin/upload/lehrstuhl/koenig/PDFs-Publikationen/KleinmannEtAl11.pdf)). Hire should name the competencies but not the criteria for each item. Grow should reveal the criteria *after* each answer, as feedback.

**Moving beyond multiple choice has evidence behind it, with a cost.** Producing a response tends to predict better than picking one:
- In a small experiment (n = 75), oral free responses were significantly more valid than multiple-choice or written formats ([Oostrom et al. 2010, summarising Funke & Schuler](https://repub.eur.nl/pub/22760/Oostrom%20et%20al.%20(2010)%20EJWOP%20.pdf)).
- A webcam test in which candidates answered video scenarios correlated **r = .26** with objective job-placement success.
- Candidates' sense of an "opportunity to perform" correlated **.76** with their belief that a test predicts performance. Work samples are the second most favourably rated selection method, after interviews ([Hausknecht et al. 2004](https://web.pdx.edu/~mccunee/quant_621/Outlines/Hausknecht%202004%20Applicant%20Reactions.doc)).
- Plain-text multiple choice is the format AI solves best. In a vendor test, ChatGPT outperformed 98.8% of humans on question-based verbal reasoning ([Arctic Shores](https://arcticshores.com/insights/navigating-candidate-use-of-genai-should-you-deter-detect-or-design-selection-differently)).

The cost is scoring reliability. On the Casper open-response test, human raters themselves agree exactly only about a quarter of the time on a 9-point scale ([Walsh et al. 2026](https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1756673/full)).

**The resolution is a bundle of formats for each skill.** Structured parts carry reliability; produced parts carry fidelity and resist faking. Each skill gets:
- several quick "rate every option" judgements;
- a "choose, then justify" or "write the first message you'd send" item;
- a branching follow-up, a work product or a past-behaviour probe.

Video and richer stimuli made tests more engaging without changing scores ([Bardach et al. 2020](https://eprints.whiterose.ac.uk/157901/3/Using_video_and_text_based_situational_judgement_tests_for_teacher_selection_a_quasi_experiment_exploring_the_relations_between_test_format_subgroup.pdf)). Game framing improves reactions, but the only systematic review found the advantages of game-related assessment "fewer than imagined" ([Ramos-Villagrasa et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9554090/)). So Aalim should use story, recurring characters and consequences, and keep points and timers off judgement items in Hire.

**Worked example (illustrative, not yet piloted): "Leading under competing demands".**

*The scenario.* At 4 pm on Sunday, a team lead learns that the largest client wants the reporting module next Thursday instead of the following Thursday, "for the board". The constraints:
- Huda, the only engineer who knows the code, starts approved leave on Tuesday for her sister's wedding;
- the lead's own manager is travelling;
- the team is at about 90% capacity;
- nobody knows what the board actually needs to see.

*Step 1: rate each first action.* The candidate rates five defensible actions:
- (A) ask the client what the board needs while checking feasibility;
- (B) ask Huda to move a day of leave;
- (C) push back and request a contractor;
- (D) accept and re-plan with extra hours;
- (E) propose a reduced scope for Thursday.

A typical expert key puts A highest, then E. The decisive detail: if the client had already said "a demo of the core dashboard", E would rise to the top. Asking Huda sounds caring but puts her leave at risk before any information has been gathered.

*Step 2: write the first message.* A constructed response of at most 80 words, scored on four features with anchors from 0 to 3: names the competing interests; seeks the missing information; proposes a reversible step; sets an owner and a time.

*Step 3: the branch.* The client replies that only one dashboard matters. Huda offers to come in anyway. What do you do now?

*The Arabic version.* It is written natively, not translated, and keyed separately. Norms about asking someone to shorten wedding leave differ by culture.

**Personalisation versus comparability, the tension behind it all.** Personalising scenarios to the CV means candidates answer different questions. That breaks the core property of structured interviews, which ask everyone the same job-related questions ([Levashina et al. 2014](https://digitalcommons.usu.edu/manage_facpub/423/)). One AI-native vendor advertises that "no two candidates receive the same questions" ([micro1](https://micro1.ai/zara)). For hiring, that is the pattern to avoid. The resolution is a **fixed item model with a generated surface**:
- The skill, decision points, rubric anchors and difficulty stay fixed.
- The LLM fills in sector, tools, names and numbers.
- In Hire, every candidate for a role answers a **common scored core**. CV-based probes add evidence on the same anchored dimensions, or are shown to the reviewer as unscored context.

Assessment-centre vendors get realism the same way, with a fictitious organisation and a "day in the life" storyline scored against fixed anchors ([DDI](https://www.ddiworld.com/guide/leadership-assessment-ultimate-guide/assessment-centers)).

No vendor publishes evidence that generated variants are equivalent. So Aalim must track mean scores by variant and retire variants that drift.

**Pilot gates before release.** A cheap gate follows from the Lievens–Motowidlo finding. Show pilot raters, or an LLM "solver", the options *without* the scenario. If they find the key well above chance, the item is driven by cues in the options and must be rewritten.

## An LLM can identify evidence, but it cannot be trusted with precision

### What the agreement data actually show

LLM agreement with human scorers is highly variable and fails in predictable ways:
- **Agreement varies enormously.** A synthesis of 65 studies (2022–2025) found quadratic weighted kappa (QWK, a standard agreement statistic) ranging from **0.00 to 0.97**. Spread *within* a single study can match the spread across studies. The authors call agreement "highly context-dependent" ([Li et al. 2025](https://www.arxiv.org/pdf/2512.14561)).
- **Right band, wrong point.** Four LLMs scoring medical-student interview transcripts matched the experts' exact rating only **27–44%** of the time, but came within one point **67–87%** of the time ([Geathers et al. 2025](https://arxiv.org/abs/2501.13957v2)). They place answers in the right band but are not precise on fine scales.
- **Scores compress toward the middle.** LLMs "tend to assign mid to high scores to all responses" ([Lu et al. 2024](https://aclanthology.org/2024.findings-emnlp.101.pdf)). The Casper scoring pipeline never predicted above 7 on its 9-point scale ([Walsh et al. 2026](https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1756673/full)).
- **Mid-level answers are weakest; checklists beat holistic scoring.** Agreement drops for mid-level, partly correct answers, and fine-grained checklist rubrics outperform holistic scoring ([Tang et al. 2026](https://arxiv.org/pdf/2604.12227)).
- **Judges have biases.** LLM judges show position, verbosity and self-enhancement biases ([Zheng et al. 2023](https://arxiv.org/abs/2306.05685)) and prefer LLM-written text ([Laurito et al. 2025](https://doi.org/10.1073/pnas.2415697122)).
- **Generative scoring needs more evidence, not less.** ETS-affiliated authors argue it requires *more* validity evidence than older automated scoring because it is less transparent and less consistent ([Casabianca et al. 2025](https://arxiv.org/abs/2501.02334)).

### Engineering the scorer

The engineering response is to make the LLM an evidence identifier with narrow jobs:
- **Narrow rubrics.** Each open response is scored on three to five features, each with three or four behaviourally anchored levels and real exemplars in both languages.
- **One judge per feature.** Each feature gets its own call at temperature 0, which gave GPT-4o an intra-rater reliability of α = .98 ([Geathers et al. 2025](https://arxiv.org/abs/2501.13957v2)).
- **A second model or prompt as a check.** Disagreement beyond one level goes to a human.
- **No quote, no score.** Every level must quote the span of the answer that supports it. When evidence is thin, the scorer abstains. A 2026 preprint that combined quotation traceability, stability checks and abstention reached 85% actionable coverage with 3.8% disagreement, but only on synthetic responses ([Alsayed 2026](https://arxiv.org/abs/2611.28426)).
- **Robustness testing before release.** An LLM judge of open SJT answers was robust to meaningless padding, spelling errors and writing sophistication, but penalised duplicated and off-topic text ([Walsh & Ivan 2026](https://arxiv.org/abs/2603.25674)). Aalim should run the same battery in both languages before release.

### Arabic and non-native writers need their own validation

Arabic evidence is thin, and what exists is sobering:
- **Arabic essay scoring.** The best generative LLM reached **QWK .67**, against **.88** for a smaller fine-tuned AraBERT. Mixing English instructions with Arabic content improved results. Arabic text also splits into many more tokens, which raises cost and latency ([Ghazawi & Simpson 2025](https://arxiv.org/pdf/2501.16516)).
- **A shared task.** In the 2025 TAQEEM shared task, translating rubrics and prompts into English raised QWK from .539 to .579 ([TAQEEM 2025](https://aclanthology.org/2025.arabicnlp-sharedtasks.135.pdf)).
- **First-language bias.** GPT-4o could partly infer a writer's first language, and its scoring bias grew when it inferred correctly ([Yang et al. 2025](https://arxiv.org/pdf/2504.21330)). Within every proficiency band, a fine-tuned open model scored essays from European first languages higher than those from East Asian first languages ([Gayed 2026](https://arxiv.org/html/2607.14605)).
- **Dialect bias.** LLMs carry covert prejudice against dialect speakers ([Hofmann et al. 2024](https://doi.org/10.1038/s41586-024-07856-5)). Arabic dialects remain "significantly underrepresented" in LLMs ([AraDiCE](https://arxiv.org/abs/2409.11404)).
- **AI detectors.** They consistently misclassify non-native English writing as AI-generated ([Liang et al. 2023](https://doi.org/10.1016/j.patter.2023.100779)), so Aalim must never use them.

**No published study has scored Arabic SJT or interview answers, or Gulf or Levantine dialect answers.** Aalim must therefore measure agreement separately for each slice of answers: Modern Standard Arabic, Gulf dialect, Levantine dialect, English, and code-switched Arabic–English. It should route any slice that falls short to human scoring. Length, grammar and polish must earn nothing unless writing is a documented job requirement.

### Precision comes from aggregation, not from the model

**Score inside each task, and require at least two task types per reported skill.** In assessment centres, exercise-specific variance (**41%**) dwarfs variance from broad dimensions (13%) ([Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx)). One review argues that assessment centres "do not measure competencies" at all; that conclusion is contested ([Dewberry 2024](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/DEBCAFB1091CE69A6D4066E38E2D904F/S1754942624000051a.pdf/assessment-centers-do-not-measure-competencies-why-this-is-now-beyond-reasonable-doubt.pdf)). The design implication holds under either reading: score behaviour within each task, report task-level performance, and report a skill only when it has been observed in at least two different task types.

**The arithmetic of reliability (hypothetical numbers).** Suppose one LLM-scored task gives a skill-score reliability of .50. Then the Spearman–Brown formula says about **four** comparable tasks are needed to reach .80. Subscores "have to satisfy strict standards of reliability and correlation to have added value" ([Sinharay 2010](https://www.ets.org/research/policy_research_reports/publications/report/2010/issf.html)). That is why Hire should measure six to eight skills deeply, show confidence bands, and never display a single-run score at a precision the model cannot support.

### Fairness and law already constrain the design

Several obligations bind now; others arrive on fixed dates:
- **EU AI Act: high-risk status.** Hiring AI that evaluates candidates is high-risk under Annex III. Because it profiles people, the exemption for systems that pose no significant risk cannot apply. The Act also reaches providers outside the EU whose outputs are used inside it ([EUR-Lex, AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)). The Digital Omnibus moved the high-risk obligations to **2 December 2027** ([EUR-Lex 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)).
- **EU AI Act: the emotion-recognition ban.** It has applied since February 2025 and explicitly covers candidates during recruitment. It catches emotion inferred from facial expression, voice, posture or typing rhythm. Inference from written text falls outside it ([Commission guidelines](https://ec.europa.eu/newsroom/dae/redirection/document/112367)). Aalim must therefore never infer emotion, stress, confidence or honesty from voice, video or keystrokes in any mode an employer can see.
- **Saudi Arabia: data protection.** The PDPL requires explicit consent for "decisions based entirely on automated processing", and a data-protection impact assessment for automated decisions and new technologies ([Clyde & Co](https://www.clydeco.com/en/insights/2023/09/saudi-arabia-issues-implementing-regulations)). Draft amendments published in October 2026 would add data localisation; their adoption was unconfirmed as of 9 December 2026 ([Reed Smith](https://www.reedsmith.com/our-insights/blogs/viewpoints/102o5at/sdaia-consults-on-extensive-amendments-to-the-saudi-pdpl-implementing-regulation/)).
- **Saudi Arabia: labour law.** The 2025 amendments extend non-discrimination duties to job **applicants** ([Pinsent Masons](https://www.pinsentmasons.com/out-law/analysis/saudi-arabia-labor-law-amendments-fair-treatment-employment)).
- **Jordan.** The PDPL requires consent that is explicit and specific about both purpose and duration. It grants a right to object to profiling, treats financial position as sensitive data, and restricts transfers abroad ([MODEE](https://modee.gov.jo/EBV4.0/Root_Storage/EN/PDPD-En-v1.pdf)).
- **Adverse impact.** The US four-fifths rule is the reference ratio for adverse impact ([eCFR 1607.4](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XIV/part-1607/section-1607.4)). Small per-vacancy samples make it unstable, so it should trigger a review backed by significance tests, not act as a pass/fail line.

Two design consequences follow. First, a real human decision in Hire satisfies the Saudi, EU and US human-review duties together. Second, a hard wall must separate self-directed growth data from employers. The Commission's own line for training tools is that results must not be shared with HR or affect the person's assessment or promotion.

## Growth plans go deep when they correct a mental model and carry it into work

### Why the current growth part teaches nothing

**The owner's complaint has a precise scientific explanation:**
- **Feedback can backfire.** On average feedback improves performance (d = .41), but in **more than a third** of cases it makes performance worse. Effectiveness falls as feedback draws attention away from the task and toward the self ([Kluger & DeNisi 1996](https://albany.edu/faculty/ts460/pad634/Files/2361-KlugerDeNisiFeedbackcapHighlighted.pdf)).
- **Information content drives the effect.** A later synthesis of 994 effect sizes found the effect rises with the information content of the feedback ([Wisniewski et al. 2020](https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full)).
- **Elaborated feedback beats right-or-wrong.** Elaborated feedback outperforms simple right-or-wrong feedback in computer-based learning ([Van der Kleij et al. 2015](https://scholarlypublications.universiteitleiden.nl/access/item%3A2983255/view)).
- **Feed-forward is rare.** Effective feedback answers three questions: where am I going (feed-up), how am I going (feed-back), and where to next (feed-forward). Classroom studies find feed-forward the least common of the three ([Hattie & Timperley 2007](https://www.uky.edu/~gmswan3/575/Hattie_Timperly_2007.pdf)).
- **Tips are low-utility.** Rereading, highlighting and summaries, the substance of most tip content, are rated low-utility learning techniques ([Dunlosky et al. 2013](https://www.aft.org/ae/fall2013/dunlosky)).
- **Users notice.** In a study of over 18,000 Reddit entries about AI interviewers, generic praise was read as "hollow", and candidates asked above all for personalised, non-generic feedback ([arXiv 2601.02775](https://arxiv.org/html/2601.02775v2)).

**A plan that restates a level and adds tips sits at the weakest end of every one of these findings.**

### Where genuinely new information comes from

New information comes from two sources.

**The first source is contrasts tied to evidence the person produced.** Three kinds work well:
- *Self-view versus observed behaviour.* Saudi Arabia's Institute of Public Administration (IPA) uses 360 feedback to surface such "unknown points" ([IPA](https://www.ipa.edu.sa/en/leaderships/psychometric-evaluation)).
- *A strength overused under pressure.* Hogan's derailer model makes this its core message ([Hogan](https://www.hoganassessments.com/blog/the-dark-side-of-leadership-derailment/)). The independent evidence supports only one derailer factor, "moving against people", as a predictor of managerial derailment ([BPS](https://www.bps.org.uk/research-digest/tendency-move-against-others-predicts-managerial-derailment)).
- *Current profile versus the target role.*

**The second source is principles that correct a misconception, taught in an order that makes them stick:**
- **Compare cases before stating the principle.** Comparing cases had a medium effect (d ≈ .50, secondary figure). It was stronger when learners looked for similarities and when the principle was given *after* the comparison ([Alfieri et al. 2013](https://www.lrdc.pitt.edu/Schunn/papers/ContrastingCasesMeta-AlfieriEtAl2013.pdf)).
- **Attempt the problem before instruction.** Solving the problem first beat instruction first (g = .36) ([Sinha & Kapur 2021](https://www.x-mol.com/paper/1406031499744456704)).
- **Treat errors as information.** Training that encourages errors and frames them as informative had its largest effect, **d = .80**, on transfer to structurally different tasks ([Keith & Frese 2008](https://www.humanw.tu-darmstadt.de/media/orgpsy/preversioneffectivenessoferrormanagement.pdf)).

Each "big idea" should therefore run:
1. a common belief, for example that "delegation means handing off tasks";
2. a pair of contrasting cases from the person's own sector;
3. an attempted decision;
4. the expert principle, for example "delegate decisions with defined limits";
5. what it looks like in their setting.

Each idea is labelled as either a research finding or a practitioner framework.

### Practice that changes behaviour

**Structure matters more than hours.** Deliberate practice explained about 12% of performance variance overall but under 1% in professions. The size and definition of that figure are contested ([Macnamara et al. 2014](https://pubmed.ncbi.nlm.nih.gov/24986855/); [Ericsson & Harwell 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6824411)). What transfers is the structure of good practice: a narrow sub-skill, a task just beyond current ability, informative feedback and repetition. Logged minutes do not.

**Adapting at the step level is the biggest lever.** Step-based intelligent tutoring reached **d = .76**, close to human tutoring at .79. Systems that give feedback only on final answers reached .31 ([VanLehn 2011](https://eric.ed.gov/?id=EJ946764)). So a conversation or decision should be broken into moves, with feedback on each move.

**Spacing, testing and interleaving.** Practice testing and spacing are the most reliable techniques ([Dunlosky et al. 2013](https://www.aft.org/ae/fall2013/dunlosky); [Cepeda et al. 2006](https://pubmed.ncbi.nlm.nih.gov/16719566/)). Mixing confusable categories (interleaving) yields g = .42, and pays off most when the categories are similar ([Brunmair & Richter 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/)). Coaching versus directing, or escalating versus absorbing, are exactly such categories.

**Reduce guidance as expertise grows.** Full worked examples help novices but lose value, or backfire, as expertise grows ([Kalyuga 2007](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf)). Fading worked steps to suit each learner beats a fixed schedule ([Salden et al. 2010](https://link.springer.com/doi/10.1007/s11251-009-9107-8)).

**Personalise the scenario's context.** Doing so raises retention (g = .48) and interest (g = .55) ([Lin et al. 2024](https://ouci.dntb.gov.ua/works/4OoNwAN4)).

**Short formats are a delivery vehicle, not a mechanism.** The evidence for microlearning is "scattered and mixed" ([Monib et al. 2024](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11774797/)). A five-minute rep works only if it contains retrieval, a decision, elaborated feedback and an intention to use the skill.

**Harder methods feel worse.** These techniques feel less fluent, so learners rate them lower even while learning more ([Bjork & Bjork 2011](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf)). Aalim must not optimise growth content on thumbs-up ratings.

### Transfer to the job is where change happens

**What the leadership-training evidence shows.** Leadership training works better than once believed. Across 335 samples, the effect on transfer to the job was **δ = .82**. Effects were stronger with a needs analysis, practice, feedback, sessions spread over time, and face-to-face rather than self-administered delivery ([Lacerenza et al. 2017](https://stars.library.ucf.edu/scopus2015/5360)). A self-paced app starts at a disadvantage on that last point, so it must compensate with human touchpoints.

**The levers Aalim controls:**
- **Goals for behaviour at work.** Behaviour-modelling training had large effects on skills but modest effects on job behaviour. Transfer improved when trainees set specific goals for behaviour at work ([Taylor et al. 2005](https://qic-wd.org/node/682)).
- **If-then plans.** Plans in the form "if X happens, I will do Y" add **d = .65** to goal attainment ([Gollwitzer & Sheeran 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)).
- **Naming the inner obstacle (WOOP: wish, outcome, obstacle, plan).** This adds about g = .34, probably less once publication bias is accounted for ([Wang et al. 2021](https://www.frontiersin.org/articles/10.3389/fpsyg.2021.565202/full)).
- **Learning goals for complex skills.** Specific learning goals beat performance goals when the task is complex and new ([Seijts et al. 2004](https://leeds-faculty.colorado.edu/dahe7472/Sejits%202004.pdf)).
- **The manager.** Supervisor support was the strongest workplace factor in a meta-analytic dissertation ([Hughes 2016](https://stars.library.ucf.edu/etd/4972)).
- **Challenge paired with feedback.** Developmental challenge shows diminishing returns unless feedback is available ([DeRue & Wellman 2009](https://unidades.tc.df.gov.br/trilhas/wp-content/uploads/sites/5/2017/09/feedback-lideran%C3%A7a-DeRue.pdf)).

**Drop 70-20-10 from product copy.** The popular ratio has a weak evidence base ([Clardy 2018](https://journals.sagepub.com/doi/abs/10.1177/1534484318759399)).

**Debriefs are the best-evidenced reflection tool.** Structured debriefs improve performance by about **20–25% (d = .67)**, especially when they are structured, facilitated and aligned to specific goals ([Tannenbaum & Cerasoli 2013](https://cebma.org/assets/Uploads/Tannenbaum-Cerasoli.pdf)). Two further findings shape how to run them:
- **Reflection must follow feedback.** Reflection plus feedback beat feedback alone, but reflection *without* feedback gave no gain ([Anseel et al. 2009](https://ideas.repec.org/a/eee/jobhdp/v110y2009i1p23-35.html)).
- **Short daily reflection helps.** Fifteen minutes of end-of-day reflection raised trainee test scores by about 20% in one field experiment ([Bocconi](https://unibocconi.it/en/news/thinking-about-it-beats-repeating-it)). The co-authors' names could not be confirmed.

### Position the AI coach honestly

**Human coaching works; AI coaching is unproven.** Workplace coaching by trained humans works: an RCT-only meta-analysis estimates **g = .59**, with signs of publication bias ([de Haan & Nilsson 2023](https://research.vu.nl/en/publications/what-can-we-know-about-the-effectiveness-of-coaching-a-meta-analy/)). The first direct three-arm RCT randomised 114 senior leaders to human coaching, an AI chatbot coach, or a waitlist control ([de Haan et al. 2026](https://doi.org/10.1080/13678868.2026.2633990)):
- Human coaching beat the control on goal success (d = .63 and .75).
- The AI coach did not differ from the control on most outcomes.
- AI users averaged 4.79 sessions of about 18 minutes, against a requested hour each week.

An earlier indirect comparison found a chatbot matched human coaches on goal attainment ([Terblanche et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9212136)).

**What the AI coach should be.** It should therefore be a structured partner for practice and reflection. Its jobs are to:
- tailor scenarios;
- give elaborated feedback anchored to the rubric;
- facilitate debriefs;
- remember the person's named colleagues and earlier experiments;
- refer relational and emotional issues to a human.

It must not claim coaching-level outcomes.

**"Depth" modules.** Exercises such as competing-commitment prompts adapted from Immunity to Change belong in the plan as reflection tools only. That framework's outcome evidence is small and mostly self-report ([IJEBCM study](https://radar.brookes.ac.uk/radar/file/f5ae7935-4f36-44bf-9d13-c012becb1afe/1/vol13issue2-paper-02.pdf)), so the coach should never assign a developmental "stage" or type.

**Self-determination theory gives sounder design rules** ([Van den Broeck et al. 2016](https://pure.psu.edu/en/publications/a-review-of-self-determination-theorys-basic-psychological-needs-/)):
- autonomy: the person chooses the focus;
- competence: honest progress in the stretch zone;
- relatedness: real colleagues and a coach that remembers.

### Measure growth without illusions

**Self-ratings are not evidence of learning.** Self-assessments of knowledge track how much people enjoyed the experience more than what they learned. Nearly a third of evaluation studies wrongly used them as evidence of learning ([Sitzmann et al. 2010](https://iro.uiowa.edu/esploro/outputs/journalArticle/Self-Assessment-of-Knowledge-A-Cognitive-Learning/9984371090802771)).

**Progress needs four separate layers, never merged into one "growth score":**
1. **Skill:** practice-based estimates with confidence bands, plus re-assessment on *parallel* (not repeated) forms at weeks 6 and 12, and a delayed retention probe.
2. **Behaviour at work:** completed experiments, plus an optional three-item manager or peer pulse.
3. **Confidence:** self-rated, shown as its own line.
4. **Outcomes:** measures the person chooses from their own work.

Scores must be allowed to go down. Activity such as streaks or minutes must never be shown as skill.

**Cycle length and rhythm.** Habits take a median of about 66 days to become automatic (range 18–254 days), and missing a single day does not reset them ([Lally et al. 2010](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit)). This supports 12-week cycles and a kind weekly rhythm, such as 4 days out of 7. Gamification's behavioural effect is small (g = .25), and story and social interaction are its strongest moderators ([Sailer & Homner 2020](https://link.springer.com/article/10.1007/s10648-019-09498-w)).

**Worked example (illustrative): Layla, an operations manager.** Layla was promoted eight months ago and now leads four shift supervisors.
- **Diagnosis.** Her assessment shows strong process improvement but low-to-moderate delegation. She repeatedly chose "take over and fix it" in escalation scenarios.
- **Starting contrast and big idea.** Her plan opens with that contrast, quoting her own answers. Its first big idea is "delegate decisions, not tasks", framed as a practitioner principle.
- **Daily reps.** Each rep has her pick a reply to "forklift down, what do I do?" one move at a time. The step feedback explains why her habitual reply keeps the escalation loop going.
- **The week's experiment.** "If a supervisor brings me a problem at the 7 am huddle, I'll ask 'What do you propose?' and count to five." Her obstacle plan covers shifts running more than 30 minutes behind.
- **Thursday debrief.** It shows that two of three supervisors proposed workable fixes and the third went quiet. Next week's experiment changes for that supervisor.
- **Week 6.** A parallel-form re-assessment and the director's pulse are shown side by side. The gap between them is explained ("your practice gains haven't reached your director's view yet"), not hidden.

## The methodology, written as guidelines

**How to use this section.** It turns the evidence into four instruments the product team can adopt as written guidelines:
- design steps (Table 7);
- rules with their evidence and its strength (Table 8);
- templates (T1–T6);
- a register of what must be validated locally or is still unverified (Table 9).

**Evidence grades.**
- **Strong**: a meta-analysis, several consistent meta-analyses, or a professional standard.
- **Moderate**: one strong study, several consistent primary studies, or an official legal text whose application to Aalim is interpretive.
- **Limited**: a small study, a preprint, an abstract-only source, or vendor evidence.
- **Inference**: a design rule that follows from the evidence but has not been tested directly.

**Table 7. Design steps**

| Step | What happens | Output | Basis (grade) |
|---|---|---|---|
| 1. State intended uses | For each mode (hiring, employer-sponsored development, self-directed growth), write the claims each score supports and the uses it does not | Use statement per mode; mode fixed at session creation | Standards 1.0 ([Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)) (Strong) |
| 2. Build the skill library | Collect critical incidents with subject-matter experts (SMEs). The LLM helps cluster them, never invents skills. Write one design pattern per skill with five-level anchors in Arabic and English | Skill design patterns (T1) | [Flanagan 1954](https://www.apa.org/pubs/databases/psycinfo/cit-article.pdf); [Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download) (Strong as method; BARS construction thresholds unverified) |
| 3. Write item models | For each skill family, write task templates with difficulty levers; bilingual SME panels set keys; run pilot gates | Item models (T2) with release status | [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf) (Strong); gates are Inference |
| 4. Read the CV | Layout-aware parse; redact identity; break into claim objects with pointers to the source text | Claims (T3) | [ResumeBench](https://aclanthology.org/2025.emnlp-main.1626); [Nghiem et al. 2026](https://arxiv.org/abs/2604.19984) (Moderate) |
| 5. Build the role or target profile | Combine the occupation's default profile with the job description, recording where each requirement came from. The employer confirms must-haves (Hire); the person confirms the target (Grow) | 6–8 requirements with level and importance | [O*NET](https://www.onetcenter.org:443/dl_files/omb2024/AppendixB.pdf); [McClelland 1998](https://www.psychologicalscience.org/journals/psychological-science/1467-9280.00065/) (Moderate) |
| 6. Plan the session | Gap matrix; priority; common scored core plus claim probes, within the time budget | Test plan | Inference (formula not validated) |
| 7. Generate surfaces | The LLM fills template slots; a rules layer checks length, reading level, banned identity content and cue hygiene | Item instances with template ID and lever values | [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf) (Strong) |
| 8. Deliver | Integrity controls in proportion to the stakes; accommodations; AI disclosure | Responses with trace data | [Hickman 2025](https://news.vt.edu/articles/2025/05/science-unproctored-testing-hickman.html); [WCAG 2.2](https://www.w3.org/TR/WCAG22/#timing-adjustable) (Moderate) |
| 9. Identify evidence | One LLM judge per feature plus deterministic keys; quotes; abstain when evidence is thin; second opinion | Observations (T4) | [Tang et al. 2026](https://arxiv.org/pdf/2604.12227); [Walsh et al. 2026](https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1756673/full) (Limited) |
| 10. Accumulate evidence | Estimate per skill with uncertainty: static in Hire, learning model in Grow. Stop when the precision target is met and at least 2 task types are covered | Skill estimates with bands | [Sinharay 2010](https://www.ets.org/research/policy_research_reports/publications/report/2010/issf.html); [Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx) (Moderate) |
| 11. Report and decide | Required / Claimed / Demonstrated, with links to evidence. A human decides in Hire. Grow flows into the plan | Employer report; candidate feedback; growth diagnosis | [ITC/ATP 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf) (Strong) |
| 12. Run the growth cycle | 12-week plan (T5) with daily reps (T6), weekly experiments, debriefs, re-assessment at weeks 6 and 12 | Plan and progress view | [Lacerenza et al. 2017](https://stars.library.ucf.edu/scopus2015/5360) (Strong) |
| 13. Monitor and validate | Human double scoring; calibration sets per language; counterfactual twins; impact ratios; outcome data at 3–6 months | Validity and fairness file | [ITC/ATP 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf); [eCFR 1607.4](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XIV/part-1607/section-1607.4) (Strong) |

**Table 8. Rules, with the evidence behind each**

| ID | Rule | Evidence | Grade |
|---|---|---|---|
| C1 | The CV contributes no points. It decides what to test. Years of experience are shown as information only | [Van Iddekinge et al. 2019](https://digitalcommons.unf.edu/unf_faculty_publications/785/); [Sackett et al. 2022](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf) | Strong |
| C2 | Extract every bullet into a claim object containing facts only, with a pointer to the source text | [Quiñones et al. 1995](https://scilit.com/publications/96ae13b753e2d2c1de736a327f99bdf5); [arXiv 2510.09722](https://arxiv.org/abs/2510.09722) | Moderate (schema is Inference) |
| C3 | Redact identity and proxies before any LLM step that writes questions or evaluates. Run counterfactual twin CVs on every model change and examine the tails | [Wilson & Caliskan 2024](https://arxiv.org/html/2407.20371v1); [An et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11937954/); [Nghiem et al. 2026](https://arxiv.org/abs/2604.19984) | Moderate (redaction efficacy untested) |
| C4 | Measure extraction accuracy field by field, per language, on Aalim's own Arabic, English and mixed CV set before trusting it | [ResumeBench](https://aclanthology.org/2025.emnlp-main.1626) | Moderate |
| C5 | Probe claimed experience with fixed past-behaviour ladders. Verify key claims with a matching short work sample. Use situational items only for requirements the person has not claimed | [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader); [Levashina et al. 2014](https://digitalcommons.usu.edu/manage_facpub/423/) | Strong for structure; format choice contested; claim verification is Inference |
| C6 | Overclaiming foils only ever raise a "probe harder" flag | [Paulhus lab](https://paulhuslab.psych.ubc.ca/research/overclaiming/); [Bing et al. 2011](https://ideas.repec.org/a/eee/jobhdp/v116y2011i1p148-162.html) | Limited (contested) |
| C7 | Role profile = occupation default merged with the job description, with provenance recorded and must-haves confirmed by the employer. Hire measures 6–8 skills | [Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download); [Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900) | Strong |
| Q1 | Every item comes from a template bound to one design pattern. The LLM writes the surface only. Store the template ID, variant and lever values | [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf) | Strong |
| Q2 | Hire uses a common scored core per role. Personalisation never changes the skill, decision points, anchors or difficulty. Track drift by variant | [Levashina et al. 2014](https://digitalcommons.usu.edu/manage_facpub/423/) | Inference (no equivalence evidence exists) |
| Q3 | Write tensions with at least 2 constraints and a hidden decisive fact. All options are competent and differ in sequence, priority, scope, timing or who is involved. Record the detail that flips the key | [Lievens & Motowidlo 2016](https://www.cambridge.org/core/journals/industrial-and-organizational-psychology/article/situational-judgment-tests-from-measures-of-situational-judgment-to-measures-of-general-domain-knowledge/718BE0B998FE9FE2E91EF670879A4B82); [Whetzel & McDaniel 2016](https://mcdaniel97.github.io/Publications/Whetzel%20&%20McDaniel%20(2016)%20%20SJT%20personality%20high%20stakes.pdf) | Inference consistent with Moderate evidence |
| Q4 | Cue hygiene: options within about ±20% of each other in length, parallel grammar, keyed style rotated across the bank; include culturally attractive but ineffective options | Practitioner heuristic | Inference |
| Q5 | Hire uses "rate how effective each action is". Grow may use "what would you do", reported as a tendency | [McDaniel et al. 2007](https://mcdaniel97.github.io/Publications/McDaniel,%20Hartman,%20Whetzel%20&%20Grubb%20(2007)%20pp%20SJT.pdf) | Strong |
| Q6 | Rating every option is the default structured format | [Arthur et al. 2014](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_1560813040) | Moderate (abstract only) |
| Q7 | Each Hire skill gets a bundle: structured judgement plus a produced response plus a branch, work product or probe, across at least 2 task types | [Oostrom et al. 2010](https://repub.eur.nl/pub/22760/Oostrom%20et%20al.%20(2010)%20EJWOP%20.pdf); [Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx) | Moderate |
| Q8 | Pilot gates: test options without the scenario; keyed option chosen by about 30–80% of candidates; agreement on the key among 6–10 SMEs; positive item–total correlation; no language gap beyond the bank average | [Lievens & Motowidlo 2016](https://www.cambridge.org/core/journals/industrial-and-organizational-psychology/article/situational-judgment-tests-from-measures-of-situational-judgment-to-measures-of-general-domain-knowledge/718BE0B998FE9FE2E91EF670879A4B82) | Inference (thresholds are heuristics) |
| Q9 | Hire names the competencies but not the criteria for each item. Grow reveals criteria after each answer | [Kleinmann et al. 2011](https://www.uni-saarland.de/fileadmin/upload/lehrstuhl/koenig/PDFs-Publikationen/KleinmannEtAl11.pdf) | Moderate |
| Q10 | Arabic and English are written natively as parallel forms and keyed separately by bilingual SME panels; check DIF and measurement equivalence | [ITC/ATP 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf); [Lievens et al. 2015](https://zendy.io/title/10.1111/ijsa.12120) | Strong |
| Q11 | Leadership keys score avoidance as wrong in every culture, accept culturally fluent phrasing, never use Situational Leadership quadrants, and reward "consult appropriately, then decide" | [DeRue et al. 2011](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/5/2458/files/2023/06/DeRue-Nahrgang-Wellman-Humphrey-2011.pdf); [Thompson & Vecchio 2009](https://nla.no/en/research%20and%20development/find-publications/situational-leadership-theory-a-test-of-three-versions) | Strong / Moderate |
| Q12 | EI is measured only as an ability (understanding, management) with keys based on theory. Learning agility is replaced by the gain after feedback and recovery after a rule change | [Joseph et al. 2015](https://experts.illinois.edu/en/publications/why-does-self-reported-emotional-intelligence-predict-job-perform/); [DeRue, Ashford & Myers 2012](https://deepblue.lib.umich.edu/items/46af7be4-2206-4ede-b994-93771442704c/full) | Strong |
| Q13 | Narrative framing with consequences; no points or timers on Hire judgement items | [Ramos-Villagrasa et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9554090/) | Moderate (points risk is Inference) |
| S1 | The LLM outputs observations only (feature levels with quotes). Code owns selection and accumulation | [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf); [ITC/ATP 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf) | Strong |
| S2 | Analytic rubrics: 3–5 features with 3–4 anchored levels each, and real exemplars in both languages | [Tang et al. 2026](https://arxiv.org/pdf/2604.12227); [Li et al. 2025](https://www.arxiv.org/pdf/2512.14561) | Limited |
| S3 | One judge per feature at temperature 0; a second model or prompt; disagreement beyond one level goes to a human | [Geathers et al. 2025](https://arxiv.org/abs/2501.13957v2); [Casabianca et al. 2025](https://arxiv.org/abs/2501.02334) | Limited |
| S4 | No quote, no score. Abstain when evidence is thin | [Alsayed 2026](https://arxiv.org/abs/2611.28426) | Limited (synthetic data) |
| S5 | Show bands with confidence, never fine single-run scores. Report a skill only with at least 2 task types and evidence that the subscore is distinct | [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf); [Sinharay 2010](https://www.ets.org/research/policy_research_reports/publications/report/2010/issf.html) | Strong |
| S6 | Validate against at least 2 trained humans per language slice (Modern Standard Arabic, Gulf, Levantine, English, code-switched). Route failing slices to humans | [ITC/ATP 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf); [Ghazawi & Simpson 2025](https://arxiv.org/pdf/2501.16516) | Strong |
| S7 | Robustness battery before every release: padding, spelling, dialect, translation, duplication, off-topic text, repeated scoring | [Walsh & Ivan 2026](https://arxiv.org/abs/2603.25674) | Limited |
| S8 | Length, grammar and polish earn nothing unless writing is a documented requirement. Monitor score–length and score–first-language gaps | [Yang et al. 2025](https://arxiv.org/pdf/2504.21330); [Gayed 2026](https://arxiv.org/html/2607.14605) | Moderate |
| S9 | No AI-text detectors. No inference of emotion, stress or confidence from voice, face or typing | [Liang et al. 2023](https://doi.org/10.1016/j.patter.2023.100779); [Commission guidelines](https://ec.europa.eu/newsroom/dae/redirection/document/112367) | Strong |
| S10 | A human makes every Hire decision. Overrides are logged with a reason; unusual or low-confidence responses are routed to review | [ITC/ATP 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf); [Clyde & Co](https://www.clydeco.com/en/insights/2023/09/saudi-arabia-issues-implementing-regulations) | Strong |
| S11 | Keep frozen calibration sets in each language and re-run them on every model or prompt change. Alert when scores compress toward the middle | [Lu et al. 2024](https://aclanthology.org/2024.findings-emnlp.101.pdf) | Limited |
| F1 | Pre-start notice in Arabic and English; explicit consent where Saudi or Jordanian law requires it; disclosure that the user is talking to an AI | [MODEE](https://modee.gov.jo/EBV4.0/Root_Storage/EN/PDPD-En-v1.pdf); [EUR-Lex, AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) | Moderate (legal) |
| F2 | Mode is fixed per session. Growth data sits behind a wall, shared only through a per-item, revocable opt-in | [Commission guidelines](https://ec.europa.eu/newsroom/dae/redirection/document/112367) | Moderate (legal) |
| F3 | Monitor impact ratios with significance tests, pooled across clients. Nationality is never a scoring input | [eCFR 1607.4](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XIV/part-1607/section-1607.4); [Pinsent Masons](https://www.pinsentmasons.com/out-law/analysis/saudi-arabia-labor-law-amendments-fair-treatment-employment) | Moderate (legal) |
| F4 | Meet WCAG 2.2 AA: open answers untimed by default, extensions on request, keyboard alternatives to dragging, right-to-left screen-reader testing | [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) | Strong |
| F5 | Offer a Saudi data-residency option; record a transfer basis for each LLM sub-processor; never extract financial position | [Reed Smith](https://www.reedsmith.com/our-insights/blogs/viewpoints/102o5at/sdaia-consults-on-extensive-amendments-to-the-saudi-pdpl-implementing-regulation/); [MODEE](https://modee.gov.jo/EBV4.0/Root_Storage/EN/PDPD-En-v1.pdf) | Moderate (draft law) |
| G1 | Build the plan from the diagnosis. The person chooses 1–3 focus capabilities | [Lacerenza et al. 2017](https://stars.library.ucf.edu/scopus2015/5360); [Van den Broeck et al. 2016](https://pure.psu.edu/en/publications/a-review-of-self-determination-theorys-basic-psychological-needs-/) | Strong |
| G2 | Open with 2–3 contrasts, each quoting a specific answer | [IPA](https://www.ipa.edu.sa/en/leaderships/psychometric-evaluation); [arXiv 2601.02775](https://arxiv.org/html/2601.02775v2) | Limited |
| G3 | Each big idea runs: common belief, then contrasting cases, then an attempted decision, then the principle, then the person's own setting. Label it as a research finding or a practitioner framework | [Alfieri et al. 2013](https://www.lrdc.pitt.edu/Schunn/papers/ContrastingCasesMeta-AlfieriEtAl2013.pdf); [Sinha & Kapur 2021](https://www.x-mol.com/paper/1406031499744456704) | Moderate |
| G4 | Every feedback message has feed-up, feed-back (task and process, with the expert's reasoning) and feed-forward. No level or score inside a rep | [Kluger & DeNisi 1996](https://albany.edu/faculty/ts460/pad634/Files/2361-KlugerDeNisiFeedbackcapHighlighted.pdf); [Hattie & Timperley 2007](https://www.uky.edu/~gmswan3/575/Hattie_Timperly_2007.pdf) | Strong |
| G5 | Reflection prompts appear only after feedback | [Anseel et al. 2009](https://ideas.repec.org/a/eee/jobhdp/v110y2009i1p23-35.html) | Moderate |
| G6 | Reps give feedback on each move, are spaced and interleaved, reduce guidance as skill grows, and sit at stretch difficulty. No generic tips | [VanLehn 2011](https://eric.ed.gov/?id=EJ946764); [Brunmair & Richter 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/); [Salden et al. 2010](https://link.springer.com/doi/10.1007/s11251-009-9107-8) | Strong / Moderate (target success rate untested) |
| G7 | One work experiment per week, written as an if-then plan with an obstacle plan; optional manager or peer loop | [Gollwitzer & Sheeran 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes); [Taylor et al. 2005](https://qic-wd.org/node/682) | Strong |
| G8 | Structured four-question debrief, facilitated by the coach | [Tannenbaum & Cerasoli 2013](https://cebma.org/assets/Uploads/Tannenbaum-Cerasoli.pdf) | Strong |
| G9 | The AI coach is a practice and reflection partner with memory, with escalation to a human. It never claims coaching outcomes | [de Haan et al. 2026](https://doi.org/10.1080/13678868.2026.2633990) | Moderate |
| G10 | Depth exercises are reflection prompts, never stage or type labels | [IJEBCM study](https://radar.brookes.ac.uk/radar/file/f5ae7935-4f36-44bf-9d13-c012becb1afe/1/vol13issue2-paper-02.pdf) | Limited evidence, hence the restriction |
| G11 | Four separate progress layers; parallel forms at weeks 6 and 12; a delayed retention probe; scores can fall; activity is never shown as skill | [Sitzmann et al. 2010](https://iro.uiowa.edu/esploro/outputs/journalArticle/Self-Assessment-of-Knowledge-A-Cognitive-Learning/9984371090802771); [Smither et al. 2005](https://leeds-faculty.colorado.edu/dahe7472/Smither%20performance.pdf) | Strong |
| G12 | 12-week cycles; a weekly rhythm of 4 days out of 7 with no streak penalties; 70-20-10 never cited | [Lally et al. 2010](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit); [Clardy 2018](https://journals.sagepub.com/doi/abs/10.1177/1534484318759399) | Limited / Moderate |

**Template T1. Skill design pattern (one per skill)**

| Field | Content |
|---|---|
| ID and labels | Stable ID; English and Arabic labels, each written natively |
| Behavioural definition | How the skill shows up on the job, in observable terms |
| Rationale | Why the behaviour matters; the critical incidents it came from; the roles where it is critical |
| Level anchors | Five levels following Table 6. Each anchor paraphrases a real effective or ineffective incident. Grow uses a good-to-excellent version |
| Controlled side skills | Reading load, language, jargon, typing: how each is avoided or held constant |
| Work products and observables | Work products as nouns (what the person produces); observables as qualities (what is scored) |
| Required task features | What every task must contain, for example more requests than time allows and one constraint that isn't obvious |
| Difficulty levers | Each lever with its direction: number of items (3 is easy, 7 is hard); a constraint stated openly or buried in an attachment; a senior "loud but unimportant" request as a lure; a familiar or unfamiliar sector |
| Tempting wrong moves | Culturally attractive but ineffective behaviours, such as avoiding the issue to keep harmony, or consulting without ever deciding |
| Development content | Next-level description, big ideas, practice moves, common misconceptions |

**Template T2. Item model (task template)**

| Field | Rule |
|---|---|
| Skill binding | One focal skill; a multi-skill task scores at most 4–6 skills it naturally draws on |
| Tension and constraints | Two legitimate interests in conflict; at least two constraints from time, authority, information, resources and policy |
| Hidden decisive fact | Credited if the person asks for it or checks it |
| Options | 4–6 competent actions differing in sequence, priority, scope, timing or who is involved; similar length; parallel grammar |
| Decisive detail | The detail that flips the key, stored with its paired variant |
| Response parts | Structured rating; justification or first message of at most 80 words; optional branch |
| Scoring | Deterministic: distance from the expert key, plus flags. LLM: 3–5 features with anchors from 0 to 3 (T4) |
| Personalisation slots | Sector, titles, tools, numbers, names, currency only |
| Versions | Arabic and English written natively and keyed separately |
| Release record | Pilot statistics, result of the options-only test, drift by variant, DIF by language |

**Template T3. CV claim object**

| Field | Content |
|---|---|
| claim_type | Duty, achievement, skill-list item, credential or project |
| skills | Taxonomy IDs (ESCO, O*NET, Lightcast) with Arabic and English labels |
| role_in_claim | Led, owned, contributed or supported, inferred from the verb |
| scope and outcome | Team size, budget and currency, users, sites; metric, baseline, result, timeframe |
| recency, duration, amount | Months since the role ended, months in it, number of times or projects |
| specificity and evidence_strength | Specificity 0–3. Evidence strength: 0 skills list, 1 unquantified duty, 2 scope or ownership, 3 quantified achievement |
| claimed_level | 1–5, from cues of autonomy, influence and complexity |
| source_span | Character offsets into the original CV |
| prohibited | Evaluative adjectives, identity data, financial position |

**Template T4. Scoring contract for each open response**

| Element | Rule |
|---|---|
| Features and anchors | 3–5 features, each with levels 0–3 described as behaviour, plus at least one real exemplar per level in each language |
| Judge | One call per feature, temperature 0, order randomised, no other answers in context |
| Evidence | A verbatim quote for each level; if there is no quote, the level is void. Returns "insufficient evidence" instead of guessing |
| Exclusions | Length, vocabulary, grammar, dialect and polish earn nothing unless writing is a documented requirement |
| Second opinion | A second model or prompt; disagreement beyond one level goes to a human |
| Output | Level per feature with quote and confidence; never a holistic verdict about the person |
| Audit | A random 5–10% of responses double-scored by humans, plus every mid-band and disagreement case |

**Template T5. Growth plan skeleton (12-week cycle)**

| Section | What fills it |
|---|---|
| 0 Starting point | Levels with confidence bands and the evidence behind each. 2–3 candidate focus capabilities, ranked by gap × importance for the goal × how often the situation occurs at work. The person chooses |
| 1 Why this matters | A link to the goal in the person's own words, plus WOOP (wish, outcome, inner obstacle, if-then plan) |
| 2 Goals | One 12-week outcome goal; 2–3 learning goals; target behaviours as if-then plans; an optional stretch assignment with planned check-ins |
| 3 Big ideas | 3–5 per capability, built as in G3 |
| 4 Practice ladder | Worked example, then a problem to complete, then an open scenario. Spaced and interleaved, with a mastery estimate updated after each rep |
| 5 This week at work | One experiment, an obstacle plan, the four-question debrief, an optional manager or peer script |
| 6 Coach | Tailors scenarios, gives elaborated feedback, facilitates debriefs, spots patterns, offers reflective exercises, refers to a human when needed |
| 7 Case | One branching case of 4–6 stages every 3–4 weeks. It opens with a decision before any teaching and ends as a real experiment |
| 8 Progress | The four layers in G11 |
| 9 Next cycle | Re-diagnose; keep, graduate or switch capabilities; record what changed and the evidence |

**Template T6. Daily rep and feedback message (5–8 minutes)**

| Element | Rule |
|---|---|
| Retrieve | Recall a big idea in your own words before seeing it again |
| Decide | One decision or dialogue turn from your own context, at stretch difficulty |
| Feed-up | The standard for this move |
| Feed-back | What you did, with the expert's reasoning and the cost of the tempting option |
| Feed-forward | One adjustment, ideally as an if-then |
| Reflect | One sentence, only after feedback, a few times a week |
| Transfer | "Where will I use this this week?" |
| Banned | Generic tips, praise, level badges inside a rep, streaks presented as skill |

**Table 9. What Aalim must validate itself, and what remains unverified**

| Item | Status | Required action |
|---|---|---|
| Equivalence of LLM-generated variants | No published evidence from any vendor | Equivalence study and drift monitoring by variant before use in Hire |
| LLM scoring of Arabic SJT, interview and dialect answers | No published study; essay QWK of .67–.75 against .88 for fine-tuned models | Agreement study per language slice against two trained raters |
| AI-scored role-plays against human assessors and job performance | No study found | Validation study before role-play scores carry weight in Hire |
| Criterion validity of the whole methodology | Untested as a combination | Collect manager ratings at 3–6 months after hire; growth measured on parallel forms |
| Effect of the AI coach | The only direct RCT found no effect | Controlled or matched comparison before any outcome claim |
| Thresholds (30–80% choice rate, ±20% length, 0.3 SD drift, kappa targets, counterfactual tolerance), priority formula, time split, items per skill | Practitioner heuristics or illustrative arithmetic | Set with an I-O psychologist; tune on pilot data |
| Range-restriction corrections (Sackett 2022), assessment-centre dimensions, past-behaviour versus situational questions, deliberate practice | Contested in the literature | Present as contested; the design does not depend on who wins |
| Reliability by format (Arthur 2014), SJT reliability (Whetzel 2020), validity by construct (Christian 2010), SJT key adjustments | Abstract-level or recalled only | Check the full texts before quoting coefficients |
| BARS retranslation cut-offs, SIOP Principles (2018), ISO 10667, ITC adaptation guidelines | Not retrieved | Review the source texts before finalising Step 2 and Q10 |
| Release of the Standards revision; adoption of the Saudi PDPL amendments; Jordan consent regulations; UAE PDPL executive regulations | Unconfirmed as of 9 December 2026 | Legal review per jurisdiction before launch |
| Occupation codes in the worked example; Lightcast commercial terms; ESCO Arabic synonym coverage | Unverified | Verify in the live taxonomies and licences |
| Co-authors of the end-of-day reflection study; CCL "lessons of experience" shares; Klein's 80% figure; Jaques time bands; direction of Lacerenza's attendance finding | Secondary or from memory | Do not quote in product copy until checked |

## Conclusion

The tension the owner sensed between "personal" and "rigorous" is false once the template carries the standard and the LLM carries the surface. A single behaviourally anchored description of a skill can then do three jobs:
- the scoring rubric for an employer's decision;
- the plain-language explanation a candidate is owed;
- the "next level" a growth plan teaches toward.

That shared anchor is what makes the Hire and Grow sides one product rather than two. It also turns every piece of feedback into information about the work, not a verdict about the person.

The larger risk to Aalim is evidential, not regulatory. The parts that make Aalim distinctive have the least published support: LLM-written questions personalised to a CV, LLM scoring of Arabic answers, and an AI coach. Regional competitors offer channels such as WhatsApp and Arabic CV translation, not published methodology. Saudi public buyers already expect tools to be mapped onto national frameworks. A bilingual methodology that publishes its own agreement statistics, variant equivalence and Arabic fairness results would therefore be both the honest path and a commercial differentiator. Human double scoring, frozen calibration sets, parallel forms and outcome collection should ship as product features, not be left as a research backlog.
