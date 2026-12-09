# Assessment design frameworks and validity evidence for workplace skill assessment

Research date: 9 December 2026. Evidence-strength tags used below: **[Standard]** professional standard or guideline; **[Meta-analysis]**; **[Seminal]** foundational paper or technical report; **[Primary]** single empirical study; **[Developer]** evidence reported by the method's own developers; **[Snippet: verify]** taken from a search-result abstract or secondary summary, not checked against full text in this session.

Method note: Web search hit a shared budget cap partway through. Several items (SIOP Principles 2018 text, ISO 10667 clause text, Kluger & DeNisi feedback meta-analysis, MCAT efficiency studies, BARS retranslation steps) could not be checked. They are listed under Gaps and not presented as findings.

---

## 1. Evidence-Centered Design (ECD): layers, models, and how to put it into practice

### Takeaway
ECD (Mislevy, Almond, Steinberg; ETS, late 1990s) is the standard method for tying "what we want to claim about a person" to "what task we give" and "how we score it". It works as a chain of explicit design objects: design patterns, then templates with student, evidence, task and assembly models, then task specifications. Each object has fields a product team can turn directly into authoring templates. Every generated question must name its focal skill, the observable it produces, the scoring rule, and the task features that make it hard or easy. This answers the "questions feel random" complaint directly.

### Cited Findings
- **Five layers** [Seminal]: Domain Analysis, then Domain Modeling (holds "Design Patterns"), then Conceptual Assessment Framework (holds "Templates and Task Specifications"), then Assessment Implementation, then Assessment Delivery (holds the "Four-Process Delivery System"). Iteration within and across layers is expected. — [Mislevy & Riconscente 2005, PADI Technical Report 9, SRI](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **Domain analysis** gathers "the content, concepts, terminology, tools, and representational forms that people working in the domain use", including the situations where people use declarative, procedural, strategic and social knowledge. It may include "task surveys of how often people encounter various situations" and cognitive analyses. It "echoes aspects of practice analysis for credentials testing" (that is, job analysis). — [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **Domain modeling** turns that content into an assessment argument in narrative form, using Toulmin's claim / data / warrant structure. "The claim refers to the target of the assessment… We provide data… to support our claims, and the warrant is the logic or reasoning that explains why certain data should be considered appropriate evidence for certain claims." — [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **Design pattern attributes and the argument component each maps to** [Seminal]: Rationale (warrant); Focal KSAs (student model); Additional KSAs (student model); Potential observations (evidence model); Potential work products (task model); Characteristic features, "aspects of assessment situations that are likely to evoke the desired evidence" (task model); Variable features, "aspects… that can be varied in order to shift difficulty or focus" (task model). — [PADI TR9, Table 2](https://padi.sri.com/downloads/TR9_ECD.pdf)
- Writing conventions inside a design pattern [Seminal]:
  - KSAs are phrased as properties of a person ("ability to…", "knowledge of…", "skill in…").
  - Work products are *nouns*: things the person says, does or makes.
  - Observations are *adjectives* or qualities of a work product ("number of…", "quality of…", "level of…", "kind of…").
  - Additional KSAs flag sources of "construct-irrelevant variance" (Messick). The designer decides, through variable features, whether to "assume, … measure jointly, or … avoid" each one.
  — [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)
- Worked design pattern, "Model Elaboration" [Seminal]: its variable features include "Is problem context familiar?", "Model provided or to be produced by student(s)?", "Single model or correspondence among models?" and "How well do the models/data correspond?" Patterns can nest (e.g., "Problem Solving" splits into "Solving Well-Defined Problems" and "Solving Ill-Defined Problems"). Well-defined problems give better evidence on procedures but miss how people conceptualise problems. — [PADI TR9, Table 3](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **CAF models** [Seminal]:
  - **Student model** ("What are we measuring?"): one or more student-model variables, with a probability distribution expressing what is known about the person.
  - **Evidence model** ("How do we measure it?"): two parts.
    - An *evaluation component* turns work products into observable variables through "answer keys, scoring rubrics with examples, and automated scoring procedures". One work product can yield several observables.
    - A *measurement model* "characterizes the weight and direction of evidence that Observable Variables convey about Student Model Variables" (IRT, latent class, or summed scores when items are independent evidence about one proficiency).
  - **Task model** ("Where do we measure it?"): the work-product form (multiple choice, essay, transaction list…), the materials, and the resources or scaffolds. For example, provide a formula sheet only if remembering formulas is *not* focal.
  - **Assembly model** ("How much do we need to measure it?"): "A single piece of evidence is rarely sufficient to sustain a claim." It "specifies the required accuracy for measuring each Student Model Variable". It can be a test-specification matrix, an adaptive algorithm, or targets for the mix of task-model-variable values.
  — [PADI TR9 §2.3](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **Templates and task specs** [Seminal]: a PADI template is "a general blueprint for a family of assessment tasks". It holds definitions of student-model variables, work products, evaluation procedures and task-model variables. Many surface-different tasks generated from one template "each embody a shared rationale and assessment argument". Task specs are final plans for individual tasks; some details (e.g., numbers in a maths item) can be filled at run time. — [PADI TR9 §2.3.5, §2.4](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **Four-process delivery architecture** [Seminal]:
  1. Activity Selection picks the next task from the library.
  2. Presentation shows it and captures the work product (anything from one choice to navigation traces, notes and time spent).
  3. Evidence Identification (response processing) produces observables and task-level feedback.
  4. Evidence Accumulation (summary scoring) updates the student model and produces summary feedback.
  This is the conceptual basis of IMS QTI. — [PADI TR9 §2.5](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **Stealth assessment = ECD applied to games / digital environments** [Developer]: action logs are "automatically scored by in-game rubrics, then aggregated in real-time by Bayesian networks". The competency model "delineates everything you want to measure"; the task model gives the features needed to elicit evidence; the evidence model is "the bridge". Evidence identification maps to log scoring, evidence accumulation to Bayesian-network updating, plus a fourth step: adaptive learning support. — [Shute & Rahimi 2022, CIRCL primer](https://myweb.fsu.edu/vshute/pdf/SA_Primer.pdf)
- Shute & Rahimi say validation must come first ("otherwise, you risk making unsupported claims"). They cite stealth assessments of systems thinking, social skills, persistence, computational thinking, creative problem-solving, causal reasoning and physics understanding (Physics Playground). They summarise that the approach "is valid, reliable, and does support learning" [Developer: self-reported summary]. They recommend building the competency model first with experts and literature (top-down ECD), then adding data-mined indicators (bottom-up). — [Shute & Rahimi 2022](https://myweb.fsu.edu/vshute/pdf/SA_Primer.pdf)
- A 10-step procedure for adapting ECD to game-based assessment, with Bayesian networks as the scaling method in Physics Playground. — [Shute et al. 2016, International Journal of Testing](https://myweb.fsu.edu/vshute/pdf/IJT.pdf) [Snippet: verify]
- **ECD for LLM prompting (new, Oct 2026)**: Xiong, Tang, Jiao & Choi map ECD's student, evidence and task models onto prompt design for LLM essay scoring. They derive five design principles, "treating prompting as assessment design rather than informal instructions", and compare against state-of-the-art prompting baselines. Agreement numbers were not visible in the abstract. Preprint, not peer reviewed. — [arXiv 2610.15231](https://arxiv.org/abs/2610.15231)

### Inferences
- **Operationalising ECD as written product artifacts.** Each maps one-to-one onto a TR9 object:
  1. *Skill design pattern* (one per skill): title; rationale (warrant: why this behaviour matters at work); focal KSA; additional KSAs to control (e.g., English/Arabic reading load, domain jargon, typing speed); potential work products; potential observables; characteristic features (must be present in every task); variable features (the levers that set difficulty).
  2. *Task template* (one per task family): bound to one design pattern. Fixes the work-product type, the observables it yields, the scoring rule per observable, and the allowed range of each variable feature. This is what the LLM is given when it writes a scenario.
  3. *Task spec / instance*: an LLM-generated scenario with all variable-feature values recorded as metadata, so deterministic code knows what each item is evidence of and how hard it should be.
  4. *Assembly rules*: per-skill precision targets and blueprint constraints for the selection engine.
- **Concrete evidence-model example** (illustrative, for "Prioritising competing work demands"):
  - Student-model variable: Prioritisation (4 levels).
  - Work product: a ranked list of 5 incoming requests, plus a 2–4 sentence rationale, plus a one-line message to the stakeholder whose request is deferred.
  - Observables:
    - O1: Identified the hidden hard constraint (e.g., a regulatory deadline) [0/1, deterministic key].
    - O2: Rank agreement with the expert key [Kendall tau bands, deterministic].
    - O3: Rationale names the trade-off and the consequence of deferral [0–3 anchored rubric, LLM-scored].
    - O4: Deferral message keeps the relationship [0–3 anchored rubric, LLM-scored; this one is evidence for a separate "stakeholder communication" variable, not prioritisation].
  - Evidence rules: O1 and O2 by code; O3 and O4 by LLM against behaviourally anchored levels with quoted evidence spans.
  - Measurement model: O1–O3 update Prioritisation, with O1 weighted highest because it is the critical-incident behaviour; O4 updates Communication.
- **Concrete task-model example** (same skill):
  - Characteristic features: more requests than can be done in the time; at least one request with a non-obvious hard constraint; stakeholders of differing seniority.
  - Variable features with difficulty direction:
    - number of requests (3 easy → 7 hard);
    - constraint stated explicitly vs buried in an attachment;
    - presence of a senior-stakeholder "loud but unimportant" request (a lure);
    - familiar vs unfamiliar industry context;
    - language (Arabic/English; controlled as an additional KSA, not a focal one);
    - time pressure on/off.
  - Work-product type: ranking plus short constructed response (not multiple choice), because the focal behaviour includes justification.
- **The "obvious right answer" complaint** has an ECD fix. Plausible lures should be built as explicit variable features (e.g., the senior-stakeholder request), and the observable should target the critical discrimination rather than recognition of a socially desirable option. This is an inference from TR9's variable-feature logic; no direct study was found in this session.
- **LLM scoring fits the evidence-identification process**, not evidence accumulation. The LLM should output observable values (rubric levels plus evidence quotes) per the template. Deterministic code should own the measurement model and activity selection. This matches the four-process separation and the product's stated architecture.

### Gaps
- Full text of Riconscente, Mislevy & Corrigan (2015) "Evidence-centered design" (Handbook of Test Development, 2nd ed.) and of Mislevy, Steinberg & Almond (2003) was not retrieved. Layer and model descriptions here rely on PADI TR9 (2005), which presents the same framework.
- Validation results (correlations with external measures) for Physics Playground stealth assessment were not retrieved. The validity claim above is the developers' own summary.
- Agreement statistics for ECD-structured LLM prompts vs baseline prompts (arXiv 2610.15231) were not visible.

---

## 2. Job analysis and competency modelling: CIT, Campion et al. (2011), behavioural indicators, BARS

### Takeaway
The skill list should come from job analysis, ideally critical incidents of effective and ineffective behaviour. It should not come from a generic library. Each competency should be fully specified: a label, a behavioural definition, and observable proficiency-level descriptions. Keep the set to about 8–14 per role. Behaviourally anchored levels are the bridge from competency model to scoring rubric, and the same anchors can drive LLM rubric scoring.

### Cited Findings
- **CIT definition** [Seminal]: "By an incident is meant any observable human activity that is sufficiently complete in itself to permit inferences and predictions to be made about the person performing the act. To be critical, an incident must occur in a situation where the purpose or intent of the act seems fairly clear to the observer and where its consequences are sufficiently definite to leave little doubt concerning its effects." — [Flanagan 1954, Psychological Bulletin (APA-hosted PDF)](https://www.apa.org/pubs/databases/psycinfo/cit-article.pdf)
- **CIT five steps** [Seminal]:
  1. Determine the general aim of the activity, as "a brief statement… to which most people would agree".
  2. Make plans and specifications, with instructions to observers "as specific as possible with respect to the standards to be used in evaluating and classifying the behavior".
  3. Collect the data, by interview or written report, which must be "objective and include all relevant details".
  4. Analyse the data, by inductively classifying behaviours into categories.
  5. Interpret and report, stating the biases of each earlier step.
  — [Flanagan 1954](https://www.apa.org/pubs/databases/psycinfo/cit-article.pdf)
- **CIT elicitation prompts** [Seminal]: four questions crossing effective/ineffective with slight/substantial deviation from the norm. Example: "Think of a time when a foreman has… shown definitely good foremanship—the type of action that points out the superior foreman." — [Flanagan 1954](https://www.apa.org/pubs/databases/psycinfo/cit-article.pdf)
- **CIT sample size** [Seminal]:
  - Simple jobs: 50–100 incidents may suffice.
  - Stopping rule: keep a running count of new behaviours per extra 100 incidents. Coverage is adequate "when the addition of 100 critical incidents to the sample adds only two or three critical behaviors".
  - Supervisory jobs: 2,000–4,000 incidents. Semiskilled and skilled jobs: 1,000–2,000.
  — [Flanagan 1954](https://www.apa.org/pubs/databases/psycinfo/cit-article.pdf)
- **Campion et al. (2011), 20 best practices**, grouped into analysing, organising/presenting, and using competency information [Seminal; authors state the practices are experience-based, not empirically tested]. They include:
  - context and links to organisational goals; starting at the top;
  - "rigorous job analysis methods"; future-oriented requirements;
  - defining the "anatomy" of a competency and defining proficiency levels; using organisational language;
  - fundamental plus technical competencies; competency libraries; the right granularity;
  - using competencies to build and align HR systems; maintaining currency; legal defensibility.
  — [Campion et al. 2011, Personnel Psychology 64:225–262](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)
- **Rigour concern** [Seminal]: a SIOP task force (Schippmann et al. 2000) found competency modelling "far less methodologically rigorous than job analysis". It came out more rigorous on only 1 of 10 rigour variables: the link to business goals and strategy. Models are often a "hodge podge" of "ill-defined concepts with no clear meaning" (Sackett & Laczo 2003). Recommended fixes:
  - multiple data-collection methods (observation, SME interviews, focus groups);
  - clear construct definitions linked to literature;
  - surveys to identify critical competencies;
  - reliability checks;
  - validation against performance criteria.
  — [Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)
- **Anatomy of a competency** [Seminal]: "(a) a descriptive label or title; (b) a definition, usually describing how the competency appears on the job in detailed behavioral terms; and (c) a detailed description of the levels of proficiency". Campion et al. hold that competencies "are best defined as KSAOs, with behaviors used to describe or illustrate the observable actions… (as in behavioral indicators)". — [Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)
- **Proficiency levels** [Seminal]:
  - Levels can describe development stages (novice → expert), performance quality (marginal → excellent) or job grades.
  - They should be "defined in terms of highly observable behaviors" and may include contextual contingencies.
  - "The number of levels should depend on the number of levels that can be perceived by the eventual user… frequently a five-point scale is used with the one, three, and five levels described."
  - This descends from anchored rating scales "since Smith & Kendall, 1963".
  - **For development use, scales "can be designed to motivate and grow skills by emphasizing how to stretch and advance… focus on performance that ranges from good to excellent rather than bad to good."**
  — [Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)
- **Granularity** [Seminal]:
  - "Better to have fewer and more detailed competencies than a large number of brief descriptors."
  - At most two hierarchy levels.
  - Boeing capped job families at 10–12 general plus 10–12 technical competencies. Microsoft uses 8–14 per role, plus "Career Stage Profiles".
  - The authors' rule of thumb is "around 12".
  — [Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download)
- **Rating aids in assessment centres**: structured rating forms list behavioural indicators per competency and "may be expressed as Likert-type rating scales or behaviourally anchored rating scales (BARS)". — [Meiring & Buckett 2016, SA AC Guidelines 5th ed., SAJIP](https://sajip.co.za/index.php/sajip/article/view/1298/1900) [Standard]

### Inferences
- **Product rule: no skill without a source.** Each skill in the library needs a provenance record: job-analysis source (CIT interviews, O*NET-type task data, SME survey), the critical incidents it came from, and the role(s) it is critical for. The LLM can help *collect and cluster* incidents with SMEs. It should not invent the competency model.
- **Write anchors from incidents.** A level-3 anchor should be a paraphrase of a real effective incident ("Before committing to the client's date, checks the dependency with the supplier and states the risk"). A level-1 anchor should come from an ineffective incident. The same anchors become (a) the LLM scoring rubric, (b) the employer report language, and (c) the development "next level" description.
- **Use Campion's development framing for the growth product.** Anchors should run good → excellent, emphasising "how to stretch". Hiring rubrics need the full low-to-high range.

### Gaps
- The classic BARS construction steps (Smith & Kendall 1963) could not be checked against a source in this session: critical incidents, then dimension clustering, then "retranslation" by a second SME group with an agreement cut-off, then effectiveness scaling with an SD cut-off, then anchor selection. They should be verified before being written into the methodology as specific thresholds.
- SHRM-SIOP competency modelling documentation (2024 upload) was seen only as a search snippet: [SHRM-SIOP](https://www.siop.org/wp-content/uploads/2024/07/SHRM-SIOP_Competency_Modeling_Documentation.pdf).

---

## 3. Predictive validity of selection methods: Sackett, Zhang, Berry & Lievens (2022) and updates to 2026

### Takeaway
After correcting the over-correction for range restriction, the top predictors of job performance are job-specific "samples" of behaviour:
- structured interviews (ρ = .42);
- job knowledge tests (.40);
- empirically keyed biodata (.38);
- work samples (.33).
Cognitive ability (.31), integrity (.31) and assessment centres (.29) follow. SJTs come in at .26. Unstructured interviews (.19) and years of experience (.07) are weak. For this product: build structured, job-specific, scored behavioural samples (work-sample-like simulations, SJTs, structured-interview-like open responses) and combine several. Do not lean on generic ability-style multiple choice or self-report.

### Cited Findings
- **Sackett, Zhang, Berry & Lievens (2022), Journal of Applied Psychology 107(11), 2040–2068** [Meta-analytic re-analysis]. Prior meta-analyses applied range-restriction corrections inappropriately (especially to concurrent studies). Revised validities fall ".10–.20 points" for most procedures, and "Structured interviews emerged as the top-ranked selection procedure." Table 3 below is transcribed from the paper. Columns: Schmidt & Hunter 1998 / revised ρ / SD of ρ / lower 80% credibility value / Black–White d. — [Sackett et al. 2022, JAP (PDF)](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf); [SMU record](https://ink.library.smu.edu.sg/lkcsb_research/6894)
  - Structured interviews: .51 → **.42** (SD .19; lower CV .18; d .23)
  - Job knowledge tests: .48 → **.40** (.13; .23; d .54; job knowledge figures from concurrent samples)
  - Empirically keyed biodata: .35 → **.38** (.09; .26; d .33)
  - Work sample tests: .54 → **.33** (.09; .21; d .67)
  - Cognitive ability tests: .51 → **.31** (.14; .13; d .79)
  - Integrity tests: .41 → **.31** (.20; .05; d .10)
  - Personality-based emotional intelligence: **.30** (.17; .08; d .22)
  - Assessment centres: .37 → **.29** (.09; .17; d .52)
  - SJT, knowledge instructions ("should do"): **.26** (.10; .13; d .39)
  - SJT, behavioural-tendency instructions ("would do"): **.26** (.12; .11; d .34)
  - Contextualised conscientiousness: **.25** (.00; .25; d −.07)
  - Interests: .10 → **.24** (.25; −.08; d .33)
  - Contextualised emotional stability: **.23**
  - Ability-based EI: **.22**
  - Rationally keyed biodata: **.22**
  - Contextualised extraversion: **.21**
  - Conscientiousness, overall (decontextualised): .31 → **.19** (.15; .02; d −.07)
  - Unstructured interviews: .38 → **.19** (.16; −.01; d .32)
  - Contextualised agreeableness: **.19**
  - Contextualised openness: **.12**
  - Extraversion and agreeableness, overall: **.10** each
  - Emotional stability, overall: **.09**
  - **Job experience (years): .18 → .07** (.11; −.07; d .49)
  - Openness, overall: **.05**
  - Excluded for insufficient information (Schmidt & Hunter 1998 values only): peer ratings .49; T&E behavioural consistency .45; job tryout .44; reference checks .26; years of education .10; T&E point method .11; graphology .02; age −.01.
- **Correlations with cognitive ability** used in the analysis: work samples .38, structured interviews .30, unstructured interviews .38, job knowledge .48, biodata .50, assessment centres .50. — [Sackett et al. 2022](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf)
- **Sackett et al. (2023), Industrial and Organizational Psychology 16(3) focal article** [Review]:
  - Recommends favouring job-specific "sample" approaches (structured interviews, work samples, job knowledge tests, biodata) over general "sign" measures.
  - Recommends comparing predictors on the *lower end of the 80% credibility interval*, not only the mean, especially for risk-averse employers.
  - Recommends checking job-type moderators and running local validity studies.
  - Cognitive ability remains useful for training performance and maximum (vs typical) performance.
  - Using a managerial reliability value, assessment centres rise to .33 (tied 4th with work samples).
  — [Sackett et al. 2023, IOP](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- **Cognitive ability in recent data** [Meta-analysis]: Griebe et al. (2022) report mean observed validity .16 and corrected .23 for 21st-century studies, dropping cognitive ability from 5th to 12th in rank. — cited in [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- **Composites** [Meta-analytic simulation]:
  - Mean validity across all 1–5-predictor combinations: .51 with prior values, .47 with revised values.
  - In a six-predictor composite (cognitive ability, conscientiousness, biodata, structured interview, integrity, SJT), giving cognitive ability zero weight drops validity from .66 to .46 under old estimates, but only from **.61 to .56** under revised estimates.
  — [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)
- **Berry, Lievens, Zhang & Sackett (2024), JAP 109(10), 1611–1634** [Meta-analytic matrix]: with an updated matrix (biodata, cognitive ability, conscientiousness, structured interviews, integrity, SJTs), "excluding GMA tests generally has little to no effect on validity, but substantially decreases adverse impact". Cognitive ability tests are "not the main driver" of the validity–diversity trade-off. Some validity loss is still needed to reach an adverse impact ratio of .80. — [UMN record](https://experts.umn.edu/en/publications/insights-from-an-updated-personnel-selection-meta-analytic-matrix/) [Snippet: verify; abstract only]
- **Contested** [Commentary]:
  - Oh and colleagues argue that Sackett et al.'s assumption about the range of r_zx "lacks sufficient evidence". Others argue that uncorrected multiple forms of range restriction mean operational validities may now be *under*-estimated. Oh, Le & Roth wrote a rejoinder in JAP.
  - Sackett et al. reply that validity comparison should not be a "horse race".
  — [Sackett et al. 2023 reply to commentaries](https://www.cambridge.org/core/journals/industrial-and-organizational-psychology/article/abs/reply-to-commentaries-on-revisiting-the-design-of-selection-systems-in-light-of-new-findings-regarding-the-validity-of-widely-used-predictors/10F2E5C741C6A5D6004D320FBA3410F1); ["Interpreting validity evidence: it is time to end the horse race" (IOP commentary)](https://cambridge.org/core/services/aop-cambridge-core/content/view/E0A71A70C4C860B324399076B774F46F/S1754942623000275a.pdf/interpreting-validity-evidence-it-is-time-to-end-the-horse-race.pdf)
- **Construct-based SJTs (2026)**: a JAP meta-analysis (accepted manuscript) reports that construct-based and domain-sampling SJTs have similar criterion-related validity for job performance. Unidimensional response options gave the strongest convergent validity and the best balance of construct measurement and prediction. — [SMU InK record](https://ink.library.smu.edu.sg/lkcsb_research/7983) [Snippet: verify; full record could not be opened]

### Inferences
- **Method choice per skill** (derived from Table 3):
  - Technical or role knowledge: job knowledge test items (scenario-embedded, not trivia).
  - "Can they do the task": work-sample simulation (inbox, document review, data task).
  - Judgement in interpersonal or ambiguous situations: SJT with constructed or ranked responses.
  - Past behaviour and experience: structured "tell me about a time" questions scored with BARS. This is the structured-interview analogue and the top predictor.
  - **Avoid** using self-rated skill, years of experience or unstructured chat as scored evidence: .07–.19 validities and lower credibility values at or below zero.
- **Combine methods.** Composite validities (.47–.61) exceed most single predictors. The product should build each hiring profile from 3–4 evidence types, not one format. This also directly addresses "mostly multiple choice".
- **Look at the lower credibility value as well as the mean.** Structured interviews have the highest mean but a wide SD (.19; lower CV .18). Work samples and biodata are more consistent (SD .09). The product's structured-interview analogue must be tightly standardised (same questions per role, anchored scoring) to land at the upper end.
- **Context caveat for the Arab Gulf market.** Black–White d values are US-specific. The equivalent fairness checks here are nationality, gender, first language (Arabic vs English), and expat vs national.

### Gaps
- No 2025–2026 *comprehensive* re-meta-analysis superseding Sackett et al. (2022) was found. Publication status and findings of Oh, Le & Roth's rejoinder were not verified.
- No meta-analytic validity estimates for *LLM-scored* open responses or LLM-generated SJTs against job performance were found. This is a major evidence gap for the product; local validation is needed.
- Validity of game-based or gamified assessments against job performance was not covered by Sackett et al. (2022).

---

## 4. Assessment centres and multi-method design: 2015 Guidelines, exercise types, behavioural checklists, the exercise-vs-dimension debate

### Takeaway
Assessment-centre ratings are driven mostly by *exercise-specific* and general performance, not by stable cross-exercise "dimensions". Dimension variance is small to very small, and how small is contested (≈1% to ≈13%). The design implication is to score behaviour *within each task* against task-specific behavioural checklists. Treat the task (situation) as a legitimate part of what is measured. Report skills as aggregates only with explicit caution, and give feedback at the level of "what you did in situation X".

### Cited Findings
- **2015 Guidelines**: *Guidelines and Ethical Considerations for Assessment Center Operations*, International Taskforce on Assessment Center Guidelines, Journal of Management 41(4), 1244–1273 (6th edition, endorsed October 2014). The title "assessment center" is restricted to methods that follow the guidelines. — [catalogue record](https://mtas.tennessee.edu/librarycatalog/guidelines-and-ethical-considerations-assessment-center-operations) [Standard]
- **10 essential elements** (South African 5th-edition guidelines, written to "align… with the sixth edition" international guidelines) [Standard]:
  1. job-related behavioural competencies;
  2. an assessment matrix linking competencies to techniques;
  3. multiple assessment techniques;
  4. simulation exercises;
  5. assessors;
  6. assessor training;
  7. observing and recording behaviour;
  8. classifying and evaluating behaviour;
  9. data integration;
  10. standardisation.
  — [Meiring & Buckett 2016, SAJIP 42(1)](https://sajip.co.za/index.php/sajip/article/view/1298/1900)
- **Design numbers** (SA guidelines) [Standard]:
  - "A minimum of two behavioural simulation exercises are required."
  - "Ideally between four and six competencies should be measured for each behavioural simulation exercise."
  - About six to eight competencies overall for selection; fewer competencies are linked to better prediction.
  - Assessors rate "independently" before integration, which can be by consensus or statistical.
  - Technology-enhanced ACs need contingency plans, identity confirmation for selection, and practice opportunities.
  — [Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900)
- **Hoffman, Melchers, Blair, Kleinmann & Ladd (2011), Personnel Psychology 64:351–395** [Primary, 4 samples]:
  - Average variance in AC ratings: **exercise-specific 41%**, broad dimensions 13%, general performance 14%. The mix was "highly variable across ACs".
  - Exercises explained ~3% (range 1–5%) of criterion variance. Broad dimensions added ~5% beyond exercises and general performance. Multiple R with criteria = .27–.33.
  - Authors' conclusion: both exercises and dimensions carry criterion validity. "Exercise-specific variance should be considered valid information in decision-making and feedback contexts", and "it seems justifiable to place more weight on exercise performance in delivering feedback".
  - Earlier estimates cited: Lance et al. (2004) found exercise factors "approximately four times as large" as cross-situational variance; Bowler & Woehr's (2006) meta-analysis found slightly larger exercise than cross-situational effects.
  — [Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx)
- **Jackson, Michaelides, Dewberry & Kim (2016), JAP**: Bayesian generalisability analysis (N = 698). "≤1.11%" of variance in AC ratings directly attributable to dimensions. A later secondary summary puts general performance ≈54% and exercises ≈25%. — [UEA record](https://ueaeprints.uea.ac.uk/id/eprint/70251/) [Snippet: verify]
- **Dewberry (2024), IOP 17(2), 154–175**: reviews four large generalisability-theory studies. Concludes ACs "do not reliably measure stable competencies"; they measure general and exercise-related performance. Argues using ACs to measure competencies "should be halted". Dissenting positions include Melchers & König ("It is not yet time to dismiss dimensions") and Arthur, Day & Woehr ("Mend it, don't end it"). — [Dewberry 2024](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/DEBCAFB1091CE69A6D4066E38E2D904F/S1754942624000051a.pdf/assessment-centers-do-not-measure-competencies-why-this-is-now-beyond-reasonable-doubt.pdf) [Review; contested]
- **Exercise content matters**: in-baskets and leaderless group discussions correlate with intelligence (Collins et al. 2003 meta-analysis, cited). In-baskets "emphasize problem solving and usually do not assess interpersonal skills". — [Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx)
- **Fixing a dimension that will not load**: "(a) redesign the exercise to more effectively elicit behavior relevant to the dimension (Lievens, Tett, & Schleicher, 2009) or (b) reevaluate whether the dimension can be effectively rated in the exercise and, if not, remove the dimension." — [Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx)
- AC validity (revised) ρ = .29 (.33 with managerial reliability); d = .52; correlation with cognitive ability .50. — [Sackett et al. 2022](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf); [Sackett et al. 2023](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader)

### Inferences
- **Exercise types map onto product task families:**
  - inbox/in-basket: prioritisation, planning, written communication, judgement;
  - role play (AI-played counterpart): influencing, conflict, customer handling, coaching;
  - case analysis: problem analysis, commercial or financial reasoning;
  - presentation or written brief: structuring and communicating;
  - group exercise: hard to simulate credibly with AI; consider leaving it out or flagging it as low-fidelity.
- **Scoring design rule (task-based, mixed model):**
  - Score each task with a *task-specific behavioural checklist* (the observables), mapped to skills through the assessment matrix.
  - Never infer a skill from one task. Require each reported skill to be observed in ≥2 different task types (consistent with the "≥2 exercises" rule and with the exercise-variance evidence).
  - Report task-level performance alongside skill aggregates.
- **Fit-to-dimension check (trait activation).** Each task should only score the 4–6 skills it naturally elicits (SA guidelines). If an observable for a skill rarely varies in a task, drop that skill from that task's matrix (Hoffman et al. option b).
- **Independent ratings before integration.** For LLM scoring this means scoring each observable in a separate call or with blinded context, so a halo from one answer does not leak into the next. This is an analogue of assessor independence; not empirically tested here.

### Gaps
- Full 2015 International Guidelines text (exercise taxonomy, assessor-ratio rules, technology section X, cross-cultural section XII) was not retrieved first-hand. Elements above come via the SA guidelines, which explicitly align with it.
- Lievens' own task-based / mixed-model AC papers (e.g., Lievens & Christiansen; trait activation theory work) and Jackson et al. (2022) reliability results were not retrieved.

---

## 5. Professional standards that become product rules

### Takeaway
The 2014 *Standards* are still the current edition as of December 2026. The revision is drafted: foundational chapters were complete in 2025, and NCME said in June 2026 that it was on track for public comment in early fall 2026; whether the draft has been released could not be confirmed. Their core demands become non-negotiable product rules:
- a stated interpretation and use for every score, with validity evidence for that use;
- precision reported for every reported score or subscore;
- documented task design, scoring protocols and automated-scoring accuracy;
- fairness and language-adaptation evidence;
- test-taker information and rights.
The ITC/ATP technology-based assessment guidelines (2022, updated 2025) add specific rules for automated or AI scoring and adaptive testing.

### Cited Findings
- **Standards 2014 status and revision** [Standard]:
  - The 2014 edition has been open access since 2021. — [NCME](https://ncme.org/publications/testing-standards)
  - APA CPTA minutes (2025): the Joint Committee has "full drafts of the three foundational chapters (Fairness, Validity, and Reliability)". Writing has shifted to the "Applications chapters". Preliminary work covers "how the Standards could address machine learning, and automated scoring". The revision will incorporate "'test use' into fairness and validity". Sponsors were finalising collaboration "thru 2027" and methods for public comment.
  — [APA CPTA minutes](https://www.apa.org/science/leadership/tests/testing-2025-minutes.pdf)
  - NCME President (June 2026): the revision "remains on track for public comment in early fall". — [NCME June 2026](https://ncme.org/presidents-message-june-2026/)
  - Ye Tong (NBME) is a co-chair of the Joint Committee. — [NBME](https://www.nbme.org/?p=6095) [Snippet: verify]
- **Key Standards text (2014)** [Standard]:
  - **1.0**: "Clear articulation of each intended test score interpretation for a specified use should be set forth, and appropriate validity evidence in support of each intended interpretation should be provided."
  - Validity evidence sources: test content, response processes, internal structure, relations to other variables (plus consequences).
  - **1.14**: when subscores or profiles are interpreted, "the distinctiveness and reliability of the separate scores should be demonstrated"; composites need a stated basis.
  - **2.0**: reliability/precision evidence for each score use. "A higher degree of reliability/precision is required for score uses that have more significant consequences… a lower degree may be acceptable where a decision… is reversible or dependent on corroboration."
  - **2.3**: report precision "for each total score, subscore, or combination of scores that is to be interpreted"; "It is not sufficient to report… only for total scores when subscores are also interpreted."
  - **3.0**: minimise construct-irrelevant variance at every step.
  - **3.12/3.13**: document the adequacy of translation/adaptation and validity evidence for each language version; administer in the language most relevant to the purpose.
  - **4.1/4.2**: specifications must state purpose, construct definition, population, intended interpretations with rationale, content, length, item formats and psychometric properties.
  - **4.12**: document how well content represents the specified domain.
  - **4.18**: scoring procedures and criteria detailed enough to maximise accuracy.
  - **6.8**: human-judgement scoring needs "rubrics, procedures, and criteria"; "When scoring of complex responses is done by computer, the accuracy of the algorithm and processes should be documented."
  - **6.9**: scoring QC, including calibrating scorers "human or machine".
  - **6.10**: interpretations "in simple language", including precision and intended use.
  - **7.0**: documentation.
  - **8.0/8.2**: test takers' right to adequate preparation information, to protection of personal score data, and to advance information about the test, its use, scoring criteria, accommodations and confidentiality.
  - **11.1**: a clear statement of intended interpretations before developing an employment test, with validation "for all relevant subgroups".
  - **11.2/11.3**: content validity "requires a thorough and explicit definition of the content domain", with "a close link between test content and the job".
  - **11.5**: local criterion studies grounded in the cumulative literature.
  - **11.7**: criteria must reflect important work behaviours.
  — [Standards 2014 (open-access PDF)](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- **ITC/ATP Guidelines for Technology-Based Assessment (Nov 2022)** [Standard; advisory, not mandatory]: Part III has 11 chapters (test development, design and assembly, delivery, scoring, reporting and data, security, privacy, fairness and accessibility, global testing). Part IV covers emerging uses including AI and automated item generation. — [SIOP TIP summary](https://www.siop.org/tip-article/new-guidelines-for-technology-based-assessment/); [ITC PDF](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf). A July 2025 update is reported. — [ATP TBA committee page](https://atpu.memberclicks.net/welcome-to-tba-guidelines-committee) [Snippet: verify]
- **TBA automated scoring of constructed responses (guidelines 4.9–4.15)** [Standard]:
  - **4.9**: articulate and document the rationale for automated scoring.
  - **4.10**: the scoring design must reflect the constructs and rubrics. Document the pipeline, "detection of unusual responses" (non-attempts, gaming, plagiarism, second-language writers) and limits ("some AI scoring systems do not understand language and so may behave in unexpected ways to bad-faith or unusual responses").
  - **4.11**: train on representative responses scored by humans at the highest quality, with "a minimum of two raters… for each response in the training sample".
  - **4.12**: validate on an independent, representative sample. Compare engine–human agreement with human–human agreement. Check relationships with construct-irrelevant features. Check performance by subgroup.
  - **4.13**: choose a human/automated mix (fully automated; automated plus some human review; routing; dual scoring) "consistent with the goals and stakes".
  - **4.14**: monitor during and after administration. The system should "provide data that show how the system arrived at a score".
  - **4.15**: AI scoring should be transparent, explainable and bias-free, with consideration of "right to understand" and "right to forget".
  — [ITC/ATP TBA 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf)
- **TBA adaptive testing** [Standard]:
  - An adaptive test needs a "large and fully calibrated item bank where all items have complete and accurate metadata", a start point, an item selection algorithm, a scoring algorithm and termination criteria. All of these should be documented.
  - "The stakes of the test are one of the primary drivers of adaptive test designs."
  - **2.9**: CAT design should be informed by simulation studies.
  - **1.41**: reports should state what the adaptive test measures.
  — [ITC/ATP TBA 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf)
- **TBA translation/adaptation** [Standard]:
  - **11.1**: plan translation as part of design from the earliest stage.
  - **11.2**: define constructs and their comparability across language versions.
  - **11.3**: centralised, item-by-item adaptation notes, bilingual glossaries and style guides.
  - **11.4**: a multistage team translation model; "back translation will only give you very limited information".
  — [ITC/ATP TBA 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf)
- **ISO 10667-2 (2020, edition 2)** [Standard]: requirements and guidance for *service providers* assessing people for work-related purposes. Covers choosing and evaluating assessment methods, interpreting and reporting results, handling participants' personal data, and competence of everyone involved. ISO 10667-1 covers the *client* side. A third edition is at the approved-work-item stage. — [ISO 10667-2](https://www.iso.org/standard/74717.html); [new edition work item](https://www.iso.org/standard/94564.html) [Snippet: verify]
- **AC guidelines (participant rights)** [Standard]: written informed consent on data use, storage and access *before* the AC; a right to feedback; written permission before reusing data for a different purpose; a stated retention period; a stated validation model. — [Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900)

### Inferences
Product rules derived from the above:
1. Every score has a written "intended interpretation and use" statement (Hire vs Grow differ).
2. No skill score is shown without a precision indicator, and no subscore without evidence it is distinct (1.14, 2.3).
3. Every task traces to a domain spec and job-analysis source (4.1, 4.12, 11.2).
4. LLM scoring is validated against ≥2 trained human raters on a held-out, representative, bilingual sample, with subgroup checks for Arabic vs English answers (TBA 4.11–4.12; Standards 3.12).
5. High-stakes hiring decisions route low-confidence or unusual LLM scores to human review (TBA 4.13).
6. Every LLM score stores an evidence trace: rubric level plus quoted span (TBA 4.14–4.15).
7. Candidates get advance information, consent, data retention terms, and plain-language results (Standards 8.0–8.2, 6.10).
8. Arabic and English versions are co-developed with adaptation notes, not translated afterwards (TBA 11.1–11.4).

### Gaps
- **SIOP Principles for the Validation and Use of Personnel Selection Procedures (5th ed., 2018)**: the text could not be retrieved in this session (APA/SIOP PDFs blocked). Its content-validity, criterion-validity and fairness provisions should be checked directly.
- ISO 10667-1/-2 clause text is paywalled. Specific participant-rights clauses are unverified.
- ITC Guidelines for Translating and Adapting Tests (2nd ed., 2017) were not retrieved. The TBA chapter 11 above covers similar ground.
- Whether the Standards public-comment draft was actually released in fall 2026 could not be confirmed.

---

## 6. Adaptive testing and measurement models for multi-skill profiles; observations per skill; blending evidence types

### Takeaway
ECD's assembly model and the ITC/ATP guidelines frame the engine as a calibrated bank plus selection, scoring and stopping rules, documented and simulation-tested. For multi-skill profiles, the evidence-accumulation layer can be a multidimensional IRT model, a diagnostic classification model, or Bayesian-network / knowledge-tracing models. All of them combine typed observables (choice, open-answer rubric levels, simulation actions) through explicit evidence weights. Hard evidence on "how many observations per skill" is thin in what could be verified. Subscores need "strict standards of reliability and correlation" to add value. The defensible rule is a per-skill precision target with a minimum number of distinct tasks, not a fixed item count.

### Cited Findings
- The ECD **measurement model** is where evidence types are blended. It "characterizes the weight and direction of evidence that Observable Variables convey about Student Model Variables" (IRT, latent class, or weighted sums). "Several features of a single Work Product may be important for inference", so one task can emit several observables. — [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf) [Seminal]
- The **assembly model** "specifies the required accuracy for measuring each Student Model Variable" and can be "an adaptive testing algorithm". — [PADI TR9](https://padi.sri.com/downloads/TR9_ECD.pdf)
- **Stealth assessment** accumulates rubric-scored log evidence in real time with Bayesian networks to show "evolving mastery levels on targeted competencies". — [Shute & Rahimi 2022](https://myweb.fsu.edu/vshute/pdf/SA_Primer.pdf) [Developer]
- **Adaptive design components** [Standard]: a calibrated bank with metadata, a start point, item selection, scoring, termination criteria, and content and exposure constraints. Adaptation "can also be based on machine learning models, cognitive diagnostic models, or other approaches". Trade-offs:
  - item-level adaptation gives higher precision;
  - multistage adaptation allows review and balanced pool use;
  - risks include non-uniform pool use and "vulnerability of the adaptive algorithm to manipulation".
  — [ITC/ATP TBA 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf)
- **Bayesian Knowledge Tracing** [Seminal, via secondary]: each skill is a binary latent mastered/not-mastered state in a hidden Markov model with four skill-specific parameters: p(L0) prior knowledge, p(T) learning per opportunity, p(S) slip, p(G) guess. The estimate updates after each right or wrong response. Original: Corbett & Anderson (1995), User Modeling and User-Adapted Interaction 4(4). — [Wikipedia: BKT](https://en.wikipedia.org/wiki/Bayesian_knowledge_tracing)
- **Subscores** [Primary/simulation]: "subscores have to satisfy strict standards of reliability and correlation to have added value". "Augmented subscores… were found to have added value more often". — [Sinharay 2010, ETS RR-10-16](https://www.ets.org/research/policy_research_reports/publications/report/2010/issf.html)
- **Standards** require demonstrating subscore distinctiveness and reliability (1.14) and reporting precision for every interpreted subscore (2.3). — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf) [Standard]
- **AC evidence on "observations per skill"**: at least two simulation exercises, 4–6 competencies per exercise, about 6–8 competencies total for selection. — [Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900). Exercise-specific variance (≈25–41%) dominates. — [Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx)

### Inferences
- **Recommended engine design for "deterministic code decides what to measure next".**
  - Keep a per-skill posterior: Bayesian, or IRT θ plus SE.
  - Next-task selection picks the skill with the widest posterior among those the profile needs, then picks a task template whose variable features target the current estimate. Task-type diversity is a constraint.
  - Stop when each required skill reaches its precision target *and* has evidence from ≥2 task types (exercise-effect evidence).
  - This is the ECD activity-selection plus assembly model. The TBA guidelines require it to be documented and simulation-tested before use.
- **Blending evidence types.** Treat each observable as a separate evidence node with its own reliability:
  - a deterministic MC key: higher guess, low information;
  - an LLM rubric level: information discounted by the measured LLM–human agreement;
  - a simulation action: e.g., "found the hidden constraint".
  Weights should be estimated from calibration data (IRT discrimination or Bayesian-network conditional probabilities), not hand-set by intuition. Until calibration data exist, a defensible start is equal weights per independent observable, down-weighted by known scorer reliability.
- **Worked illustration of item counts (hypothetical numbers; Spearman–Brown arithmetic, not an empirical finding).** If one LLM-scored open task gives skill-score reliability around .50, reaching .80 needs ≈4 comparable tasks: k = (.80/.20)/(.50/.50) = 4. Reaching .70 needs ≈2.3 tasks. Per-skill estimates from 1–2 items will rarely support high-stakes individual decisions (Standards 2.0). This argues for fewer skills per hiring assessment (6–8, as in the AC guidelines) measured more deeply.
- **BKT fits Grow** (repeated practice, learning expected between observations). IRT/MIRT-style static estimation fits Hire, where the trait is assumed stable during the session. Mixing them, for example by applying the learning parameter p(T) in hiring, would inflate estimates.

### Gaps
- No verified source was retrieved on efficiency gains of multidimensional CAT (e.g., Segall 1996) or on minimum items per attribute for diagnostic classification models (DINA, G-DINA, etc.). The search budget ran out. These should be checked before fixing numeric stopping rules.
- No verified source on the conventional BKT mastery threshold (often quoted as 0.95), or on BKT accuracy compared with newer deep knowledge-tracing models.
- No empirical study was found on combining LLM-scored constructed responses with selected-response items in one measurement model for workplace skills.

---

## 7. How the methodology should differ for high-stakes hiring vs low-stakes development

### Takeaway
Purpose drives the design, and both ECD and the Standards say so explicitly. The two uses differ on six points:
- **Hiring**: needs higher score precision, standardisation, independent scoring with human oversight, subgroup fairness evidence, identity and security controls, and no feedback during the session.
- **Development**: can accept lower precision (decisions are reversible and corroborated). It should give frequent, task-level, behaviour-specific feedback, use stretch-oriented anchors, and model learning over time.
- **Data**: results gathered for development must not be reused for selection.

### Cited Findings
- "A higher degree of reliability/precision is required for score uses that have more significant consequences for test takers. Conversely, a lower degree may be acceptable where a decision based on the test score is reversible or dependent on corroboration from other sources." — [Standards 2014, Std 2.0 comment](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf) [Standard]
- **Development centres** "are designed to assess and develop participants", with feedback at multiple points; they are usually longer. "An AC designed for selection cannot be moved into a DAC in its current form." Using DAC results for selection is listed as a compromise of professional conduct. — [Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900) [Standard]
- **Development anchors** should "motivate and grow skills by emphasizing how to stretch and advance", ranging "from good to excellent rather than bad to good". — [Campion et al. 2011](https://apps.it.purdue.edu/sites/Home/DirectoryApi/Files/0e3546ac-6f92-4520-bc41-d38da187f4e0/Download) [Seminal]
- **Formative embedded assessment**: stealth assessment is "assessment for learning"; "formative feedback… should be used as part of the learning supports", but "the type and timing of feedback is critical yet non-trivial". — [Shute & Rahimi 2022](https://myweb.fsu.edu/vshute/pdf/SA_Primer.pdf) [Developer]
- **Exercise-level feedback**: "it seems justifiable to place more weight on exercise performance in delivering feedback than is often the case", though "little if any research has investigated the effectiveness of exercise-oriented feedback". — [Hoffman et al. 2011](https://www.psychology.uga.edu/sites/default/files/CVs/Exercises%20and%20Dimensions%20are%20the%20Currency%20of%20Assessment%20Centers-2%20%281%29.docx) [Primary]
- **Stakes drive adaptive design and the human/automated scoring mix** (TBA design text; guideline 4.13). Technology-enhanced selection ACs need identity confirmation. — [ITC/ATP TBA 2022](https://www.intestcom.org/upload/media-library/guidelines-for-technology-based-assessment-v20221108-16684036687NAG8.pdf); [Meiring & Buckett 2016](https://sajip.co.za/index.php/sajip/article/view/1298/1900) [Standard]
- In the PADI example, a formative activity ("Outline of Essay") is flagged "Since informal, formative assessment, no input to SM". That is, formative tasks can be kept out of the summative student model. — [PADI TR9, Fig. 8](https://padi.sri.com/downloads/TR9_ECD.pdf) [Seminal]
- **Knowledge vs behavioural-tendency SJT instructions** have equal mean validity (.26 each). — [Sackett et al. 2022](https://www.Gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf) [Meta-analysis]

### Inferences
| Design element | Hire (high stakes) | Grow (low stakes, formative) |
|---|---|---|
| Skill set | 6–8 job-analysed skills per role | Learner-chosen or goal-linked skills; can be broader |
| Precision target | High per reported skill; ≥2 task types per skill; report confidence | Lower; trends over repeated practice; corroborated over time |
| Measurement model | Static (IRT/Bayesian, no learning term) | Learning model (BKT-like), with practice tasks kept out of the summary when formative |
| Scoring | LLM plus deterministic keys; human review for low-confidence or unusual cases; independent per-observable scoring | LLM scoring with explanations; human review optional |
| Feedback | None during session; plain-language results afterwards (Std 6.10) | Immediate, task-level, behaviour-specific, "next level" anchor |
| Anchors | Full low-to-high BARS | Good-to-excellent "stretch" anchors |
| SJT instruction | "Should do" (knowledge) is harder to fake (inference; equal validity) | "Would do" plus reflection is fine |
| Security/identity | Identity check, item exposure control, parallel task instances from templates | Not needed |
| Data use | Consented, retention-limited; no reuse of Grow data for hiring | Never shared with employers without explicit consent |

- **Faking.** Self-report and behavioural-tendency formats are more open to impression management under high stakes. This argues for work-sample and constructed-response evidence in Hire. It is an inference: faking studies were not retrieved in this session.

### Gaps
- Kluger & DeNisi (1996) feedback-intervention meta-analysis, Hattie & Timperley (2007), and Black & Wiliam on formative assessment could not be retrieved (search budget). Their effect sizes and the finding that some feedback lowers performance should be verified before citing.
- No verified meta-analytic evidence was found on applicant faking in SJTs and personality under high vs low stakes.
- No direct evidence was found on whether development-oriented assessment changes job performance, beyond the developers' learning claims for stealth assessment.
