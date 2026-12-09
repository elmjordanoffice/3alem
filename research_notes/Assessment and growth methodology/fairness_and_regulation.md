# Fairness, accessibility and legal requirements for AI-assisted workplace assessment and development tools (status as of 9 December 2026)

Scope note for the report writer: research done 9 December 2026. The session's shared web-search budget ran out part-way through, so some items (ITC/BPS/SIOP/ISO 10667 texts, SDAIA AI Ethics Principles, UAE PDPL article text, Illinois AI Video Interview Act text, Nitaqat) could not be re-checked live and are listed under Gaps. Where a figure comes from a peer-reviewed paper whose full text was not opened this session, that is flagged. Several 2026 legal developments (EU Digital Omnibus, Colorado SB 26-189, DOJ OLC opinion) were confirmed against official or major law-firm sources. Treat everything else as "verify before relying on it".

## 1. EU AI Act: high-risk employment AI, obligations, emotion-recognition ban, and current dates (Digital Omnibus)

### Takeaway
Recruitment and worker-evaluation AI is high-risk under Annex III point 4. Because the platform profiles people, the Article 6(3) "not significant risk" exemption cannot apply. The Digital Omnibus on AI (Regulation (EU) 2026/1744, in the Official Journal since 24 July 2026, in force since 27 July 2026) moved the Annex III high-risk obligations from 2 August 2026 to **2 December 2027**. Three sets of rules already apply now:
- the Article 5 bans, including emotion recognition at work and in recruitment (since 2 February 2025)
- AI literacy (since 2 February 2025, softened by the Omnibus)
- the Article 50 transparency duties, such as telling people they are talking to an AI (since 2 August 2026).

GDPR (including Article 22 on automated decisions) applies in full today.

### Cited Findings
**Scope and classification**
- The AI Act (Regulation (EU) 2024/1689) is published on EUR-Lex. Annex III point 4 lists as high-risk:
  - (a) AI "intended to be used for the recruitment or selection of natural persons, in particular to place targeted job advertisements, to analyse and filter job applications, and to evaluate candidates"
  - (b) AI used "to make decisions affecting terms of work-related relationships, the promotion or termination of work-related contractual relationships, to allocate tasks based on individual behaviour or personal traits or characteristics or to monitor and evaluate the performance and behaviour of persons in such relationships." — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- Article 6(3) lets a provider argue that an Annex III system is not high-risk when it does not pose a significant risk. However, an Annex III system is "always considered to be high-risk where the AI system performs profiling of natural persons." — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- Annex III point 3 (education and vocational training) separately covers AI used to evaluate learning outcomes, including when those outcomes steer a person's learning, "in educational and vocational training institutions at all levels." — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- Article 2(1)(c) reaches territorially: the Act applies to providers and deployers in third countries where the AI system's output is used in the Union. A Jordan- or Saudi-based provider whose scores are used by an EU employer is therefore in scope. — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)

**Provider obligations for high-risk systems** — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- Art. 9: a risk-management system across the whole lifecycle.
- Art. 10: data governance. Datasets must be relevant, sufficiently representative and, as far as possible, free of errors and complete. Providers must examine data for possible biases and take measures to detect, prevent and mitigate them. Art. 10(5) allows special-category data to be processed, exceptionally, for bias detection.
- Art. 11 and Annex IV: technical documentation.
- Art. 12: automatic logging of events.
- Art. 13: instructions for use for deployers, including accuracy levels and known limitations.
- Art. 14: human oversight. Overseers must be able to understand the system's limits, stay aware of "automation bias", interpret the output correctly, and decide not to use, override or reverse it.
- Art. 15: accuracy, robustness and cybersecurity, including mitigating biased feedback loops.
- Art. 17: a quality-management system.
- Art. 16(l): accessibility under Directives 2016/2102 and 2019/882.
- Arts. 43 and Annex VI: conformity assessment by internal control for Annex III point 4.
- Art. 49: registration in the EU database.
- Arts. 72–73: post-market monitoring and serious-incident reporting.
- Art. 19: providers keep logs for at least six months.

**Deployer (employer) obligations** — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- Art. 26(1)–(6):
  - use the system according to its instructions
  - give human oversight to people with the competence, training, authority and support to do it
  - make sure any input data the deployer controls is relevant and sufficiently representative
  - monitor operation
  - keep logs for at least six months.
- Art. 26(7): employers must inform workers' representatives and affected workers before putting a high-risk system into service at the workplace.
- Art. 26(11): deployers of Annex III systems that make or assist decisions about people must inform those people that the system is being used.
- Art. 86: a person affected by a decision based on an Annex III system's output that has legal or similarly significant effects can obtain "clear and meaningful explanations of the role of the AI system in the decision-making procedure and the main elements of the decision taken."
- Art. 27: a fundamental-rights impact assessment is required only from public bodies, private entities providing public services, and some credit and insurance uses. Ordinary private employers are not covered.
- Art. 25: a deployer that puts its own name on a system, substantially modifies it or changes its intended purpose becomes a provider.

**Penalties**
- Art. 99: up to €35m or 7% of worldwide turnover for prohibited practices, and up to €15m or 3% for most other breaches. — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)

**Emotion-recognition ban (Art. 5(1)(f))**
- The Commission published its guidelines on prohibited AI practices on 4 February 2025. — [European Commission](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act)
- What the guidelines say — [Commission guidelines PDF, paras 247–260](https://ec.europa.eu/newsroom/dae/redirection/document/112367):
  - "workplace" "should also be understood to apply to candidates during the selection and hiring process"
  - "Using emotion recognition AI systems during the recruitment process is prohibited," and the same applies during the probationary period
  - only systems that infer emotions from **biometric data** are covered: "An AI system inferring emotions from written text (content/sentiment analyses)… is not based on biometric data and therefore does not fall within the scope", whereas "An AI system inferring emotions from key stroke (way of typing), facial expressions, body postures or movements is based on biometric data and falls within the scope"
  - physical states such as pain or fatigue are not "emotions", but inferring "an angry attitude" is covered
  - the medical/safety exception is narrow; "an AI system intended to detect burnout or depression at the workplace… would remain prohibited."
- The guidelines also carve out personal training — [Commission guidelines PDF, para 254](https://ec.europa.eu/newsroom/dae/redirection/document/112367). If emotion recognition is "only deployed for personal training purposes," it is allowed "if the results are not shared with HR responsible persons and cannot impact the assessment, promotion etc. of the person trained," provided the ban is not circumvented.

**Digital Omnibus on AI: what was adopted and what applies now**
- Regulation (EU) 2026/1744 amends Regulation 2024/1689. It is dated 8 July 2026 and was published in the OJ on 24 July 2026. — [EUR-Lex, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj); [Cuatrecasas](https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published)
- It entered into force on 27 July 2026, three days after publication. — [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) (page returned 403 when fetched; date taken from the search snippet and consistent with other sources); [NatLawReview](https://natlawreview.com/article/eu-digital-omnibus-ai-enters-force)
- Path to adoption: provisional political agreement on 6 May 2026, confirmed by Council representatives on 13 May 2026. — [Gibson Dunn, 27 May 2026](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- New dates and changes (Gibson Dunn describes the deal before formal adoption; the high-risk dates were confirmed by post-publication sources):
  - stand-alone Annex III systems must comply by **2 December 2027**
  - Annex I (product-embedded) systems by **2 August 2028**
  - the conditional "standards-availability" trigger in the Commission's November 2025 proposal was replaced by these fixed dates
  - Article 50 transparency proceeds "as scheduled from 2 August 2026", with a grace period to 2 December 2026 for Art. 50(2) machine-readable marking by systems already on the market
  - AI literacy (Art. 4) is softened to "support the development" of literacy rather than guarantee a level
  - the legal basis for processing special-category data for bias detection is extended from high-risk providers to all AI systems and GPAI models, under strict necessity
  - new Art. 5 bans cover "nudifier" and CSAM-generating systems, with a transition to 2 December 2026.
  — [Gibson Dunn, 27 May 2026](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/); confirmed by [Cuatrecasas](https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published) and [NatLawReview](https://natlawreview.com/article/eu-digital-omnibus-ai-enters-force)
- The Council has issued a corrigendum to the regulation, correcting the German-language version. — [Council of the EU, ST-13206-2026](https://data.consilium.europa.eu/doc/document/ST-13206-2026-INIT/en/pdf)

**GDPR (applies now, alongside the AI Act)**
- Article 22 gives a right not to be subject to a decision "based solely on automated processing… which produces legal effects… or similarly significantly affects" the person. Where exceptions apply, it includes the right to human intervention, to express a view and to contest the decision. Arts. 13–15 require meaningful information about the logic involved. Art. 5(1)(b) sets purpose limitation. — [EUR-Lex, GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj)

### Inferences
- The platform's hiring mode (CV reading, scenario generation, scoring open answers, ranking) fits squarely within Annex III 4(a). Because it profiles candidates, Article 6(3) cannot be used to escape high-risk status. For EU employers the platform is the **provider** and the employer is the **deployer**.
- No high-risk obligations bite before 2 December 2027. Building the Art. 9–15 machinery into the methodology now (risk file, bias examination, logs, oversight design, instructions for use) avoids re-engineering later and also serves GDPR, NYC, California and Colorado duties.
- Already live (2026):
  - the Article 5(1)(f) ban means no inference of emotion, stress, enthusiasm, honesty or "confidence" from voice, video, facial expression or typing rhythm (keystroke dynamics) in hiring or employee evaluation
  - text-only sentiment analysis of written answers is outside the ban, but it remains risky under the fairness and GDPR rules, so the methodology should score job-relevant content, not affect
  - Art. 50(1) requires that the AI interviewer or coach tells users they are interacting with an AI.
- Annex III point 3 could catch the growth mode if the platform is sold to vocational training institutions or corporate academies that use it to evaluate learning outcomes.

### Gaps
- The full consolidated text of Regulation 2026/1744 was not read line by line. Exact changes to registration (Art. 49 / Art. 6(3) self-assessment), SME/small mid-cap relief and penalties need checking against [EUR-Lex 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj).
- Harmonised standards (CEN-CENELEC JTC 21) status as of December 2026 was not checked.
- Commission guidelines on high-risk classification (Art. 6) were not checked, nor whether they have been issued.

## 2. United States: NYC LL144, Colorado, Illinois, California, EEOC/federal position, four-fifths rule

### Takeaway
US law has split.

**Federal level:** the government is retreating from disparate-impact enforcement:
- Executive Order 14281 (April 2025)
- removal of the EEOC's AI guidance
- a 9 June 2026 DOJ Office of Legal Counsel (OLC) opinion calling the EEOC's disparate-impact framework and the Uniform Guidelines unconstitutional.

Title VII's statutory disparate-impact provision still stands, and private suits continue (for example Mobley v. Workday).

**State and city level:** obligations are growing:
- **NYC LL144:** annual independent bias audits, public summaries and 10-business-day notice. A December 2025 State Comptroller audit found enforcement weak.
- **Colorado:** the 2024 AI Act never took effect and was replaced by SB 26-189, effective 1 January 2027. It requires notice, post-adverse-decision explanation, correction and human review.
- **Illinois:** HB 3773 has been in force since 1 January 2026 (AI discrimination ban, notice, ban on zip codes as a proxy).
- **California (FEHA rules):** regulations in force since 1 October 2025 make anti-bias testing relevant to liability and require 4-year record retention.
- **California (CCPA ADMT rules):** pre-use notice, opt-out or human appeal, and access rights from 1 January 2027.

### Cited Findings
**NYC Local Law 144**
- DCWP has enforced LL144 since 5 July 2023. An employer may not use an automated employment decision tool (AEDT) unless:
  - it has had a bias audit within one year of use
  - the audit information is public
  - notices have been given.
  — [NYC DCWP AEDT page](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)
- From the DCWP FAQ — [DCWP AEDT FAQ (June 2023)](https://www.nyc.gov/assets/dca/downloads/pdf/about/DCWP-AEDT-FAQ.pdf):
  - an AEDT is a tool that "substantially assists or replaces discretionary decision-making"
  - an independent auditor must calculate "selection or scoring rates and the impact ratio across sex categories, race/ethnicity categories, and intersectional categories"
  - historical data must be used; test data is allowed only if historical data is insufficient, and the summary must explain why
  - categories under 2% of the data may be excluded
  - notice goes to NYC-resident candidates and employees, "10 business days before using an AEDT", and must include "instructions to request a reasonable accommodation"
  - vendors may commission the audit; auditors need no DCWP approval.
- NY State Comptroller audit (2 December 2025, covering July 2023–June 2025) — [NY OSC audit page](https://www.osc.ny.gov/state-agencies/audits/2025/12/02/enforcement-local-law-144-automated-employment-decision-tools); [OSC press release](https://www.osc.ny.gov/press/releases/2025/12/dinapoli-new-yorkers-deserve-transparent-hiring-process-when-artificial-intelligence-used-vet-their):
  - DCWP received only **two** AEDT complaints
  - DCWP reviewed 32 companies and found **one** issue of non-compliance; the auditors found "at least 17 instances" of potential non-compliance in the same companies
  - DCWP did not use the city's technology office (OTI) expertise
  - penalties are $500–$1,500 per day
  - six recommendations, including proactive identification of non-compliance.
- DCWP "disagreed with some of the audit findings but agreed to adopt the majority of the recommendations in part or in full" (DLA Piper, 30 January 2026). Commentators read the audit as signalling increased risk for employers. — [DLA Piper, 30 Jan 2026](https://www.dlapiper.com/en/insights/publications/2026/01/critical-audit-of-nyc-ai-hiring-law-signals-increased-risk-for-employers)

**Colorado**
- SB 24-205's effective date was first moved from 1 February 2026 to 30 June 2026 by SB 25B-004, signed 28 August 2025. — [Greenberg Traurig via NatLawReview](https://natlawreview.com/article/colorado-delays-comprehensive-ai-law-further-changes-anticipated)
- SB 26-189 ("Automated Decision-Making Technology") was signed on 14 May 2026, replaced the Colorado AI Act, and takes effect on **1 January 2027**. — [Colorado General Assembly, SB26-189](https://leg.colorado.gov/bills/sb26-189); [Mayer Brown, 20 May 2026](https://www.mayerbrown.com/en/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act)
- SB 26-189 in detail — [Mayer Brown, 20 May 2026](https://www.mayerbrown.com/en/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act):
  - **Scope:** ADMT that "materially influence[s]" a consequential decision, including "employment or employment opportunities"
  - **Deployers:** a pre-use notice; a post-adverse-outcome notice within 30 days describing the decision, the ADMT's role and how to request more information; access to and correction of inaccurate personal data; "meaningful human review and reconsideration, to the extent commercially reasonable"; records kept for at least 3 years
  - **Developers:** give deployers information on intended and harmful uses, training data and limitations
  - **Dropped:** impact assessments, the risk-management policy and AG reporting of discrimination risks
  - **Enforcement:** by the AG only, under the Consumer Protection Act, with AG rulemaking on disclosures and on "materially influence".
- One secondary source reports that xAI sued to block the Colorado law in April 2026, with DOJ intervening. **Unverified.** — [CASRAI guide](https://casrai.org/guides/colorado-ai-act-explained)

**Illinois**
- HB 3773 amends the Illinois Human Rights Act, effective 1 January 2026. It is unlawful to use AI that has the effect of discriminating on protected bases or to use "zip codes as a proxy for protected classes", and employers must give notice of AI use. — [Ogletree](https://ogletree.com/insights-resources/blog-posts/illinois-steps-up-ai-regulation-in-employment-key-takeaways-for-employers/); [Seyfarth](https://seyfarth.com/news-insights/legal-update-new-illinois-ai-law-requires-employee-notice-affirms-existing-employer-nondiscrimination-duties.html)
- IDHR published draft notice rules and then "temporarily withdr[ew]" them. The statutory duties still apply and the form of compliant notice is unclear. — [Seyfarth](https://www.seyfarth.com/news-insights/illinois-department-of-human-rights-temporarily-withdraws-proposed-rules-on-use-of-artificial-intelligence-in-employment.html)

**California: Civil Rights Council (FEHA) ADS regulations** — [Covington Inside Jobs, 1 Oct 2025](https://www.insidejobsblog.com/2025/10/01/navigating-californias-new-and-emerging-ai-employment-regulations/)
- Effective 1 October 2025, for employers with 5 or more employees.
- An ADS is "a computational process that makes a decision or facilitates human decision making regarding an employment benefit." Examples include computer-based tests, questions, puzzles or games measuring skill, dexterity or reaction time.
- Proactive anti-bias testing can support a defence, and its absence can count against the employer.
- ADS records (criteria, outputs, audit findings) must be kept for **four years**.

**California: CPPA ADMT regulations**
- Effective 1 January 2026. Businesses using ADMT for "significant decisions" (hiring, allocation of work, compensation, promotion, demotion, termination) must comply by **1 January 2027**:
  - a pre-use notice
  - an opt-out, subject to exceptions including offering a human appeal
  - an access right covering the ADMT's purpose and logic
  - a risk assessment before use (for processing that predates 2026, by 31 December 2027, with summary information filed with the CPPA by 1 April 2028).
  — [Covington, 1 Oct 2025](https://www.insidejobsblog.com/2025/10/01/navigating-californias-new-and-emerging-ai-employment-regulations/); [White & Case](https://www.whitecase.com/insight-alert/cppa-finalizes-rules-admt-risk-assessments-and-cybersecurity-audits-requirements)

**Federal position (EEOC, DOJ)**
- Executive Order 14281 (April 2025) directed agencies to de-prioritise disparate-impact enforcement, and the EEOC pulled its AI technical-assistance documents in 2025. — [JURIST, June 2026](https://www.jurist.org/news/2026/06/doj-legal-opinion-challenges-eeoc-disparate-impact-policies/); [NatLawReview](https://natlawreview.com/article/disparate-impact-dead-dojs-olc-opinion-signals-massive-shift-employer-liability)
- The DOJ OLC opinion of **9 June 2026** concludes that disparate-impact liability, as framed in the EEOC's Uniform Guidelines (including their validation-study requirements), is unconstitutional.
  - It does not itself amend or rescind the Guidelines or Title VII, which codifies disparate impact (Civil Rights Act of 1991).
  - Private plaintiffs can still sue.
  - Commentators expect the EEOC to rescind or revise its materials.
  — [DOJ OLC slip opinion](https://justice.gov/olc/media/1444871/dl?inline=); [NatLawReview](https://natlawreview.com/article/disparate-impact-dead-dojs-olc-opinion-signals-massive-shift-employer-liability); [Felhaber Larson](https://www.felhaber.com/u-s-department-of-justice-declares-eeocs-disparate-impact-framework-unconstitutional/)
- Secondary sources report that the EEOC's 4 June 2026 enforcement plan omits AI and disclaims disparate-impact litigation. **Not confirmed against the primary document.** — [The Leveraged Years](https://www.theleveragedyears.com/ai-regulation-news/eeoc-ai-hiring-enforcement-plan-doj-opinion)
- A December 2025 executive order, "Ensuring a National Policy Framework for Artificial Intelligence", raised questions about pre-emption of state AI laws. Its effect on Illinois-type laws is unclear. — [Seyfarth](https://www.seyfarth.com/news-insights/illinois-department-of-human-rights-temporarily-withdraws-proposed-rules-on-use-of-artificial-intelligence-in-employment.html)

**Mobley v. Workday (N.D. Cal. No. 3:23-cv-00770)**
- May 2025: conditional certification of an ADEA collective of applicants aged 40+ denied recommendations via Workday since September 2020. — [Holland & Knight, 27 May 2025](https://www.hklaw.com/en/insights/publications/2025/05/federal-court-allows-collective-action-lawsuit-over-alleged)
- 2026 rulings, reported by Bloomberg Law (verify on the docket):
  - March 2026: applicants may bring ADEA disparate-impact claims
  - June 2026: most claims proceed, including an ADA claim, while the race claim is dismissed.
  — [Bloomberg Law](https://news.bloomberglaw.com/daily-labor-report/workday-loses-bid-to-toss-ai-discrimination-suit-in-california)

**Four-fifths rule (UGESP)**
- 29 CFR 1607.4(D): a selection rate for any group "less than four-fifths (4/5) (or eighty percent) of the rate for the group with the highest rate will generally be regarded… as evidence of adverse impact."
  - Smaller differences can still be adverse impact if they are statistically and practically significant.
  - Larger differences may not be adverse impact if they rest on small numbers and are not statistically significant.
  — [eCFR 29 CFR 1607.4](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XIV/part-1607/section-1607.4)

### Inferences
- The OLC opinion reduces the risk of federal agency enforcement, not litigation risk. State laws (NYC, Illinois, California FEHA, Colorado) and private Title VII/ADEA suits still turn on disparate-impact evidence. The methodology should still compute impact ratios and keep validation evidence.
- The four-fifths ratio is unstable with small samples. Expect small per-requisition samples, which are typical for GCC SMEs. The methodology should therefore pair impact ratios with significance tests and pooled monitoring across clients, and treat 0.8 as a trigger for review, not a pass/fail line.
- LL144 requires impact ratios to be calculated and published; the FAQ text reviewed does not set a passing threshold.
- Scoring tools need a "scoring rate" calculation: the rate at which each group scores above the median. The platform should be able to produce this per role and per client.
- Colorado and CPPA both require a human-review or appeal path and post-decision explanation. One design (human review on request plus a stored explanation for every score) satisfies NYC, Colorado, California and EU Art. 86 together.

### Gaps
- **Illinois AI Video Interview Act (820 ILCS 42):** the statute page returned 403. The commonly reported duties (notice, explanation of how the AI works, consent, sharing limits, deletion within 30 days on request, demographic reporting where AI alone decides who gets an in-person interview) were **not re-verified** this session. It matters only if video or voice interviews are added.
- The DCWP response to the audit, and any 2026 LL144 rule changes or Intro bills, were not confirmed.
- Whether the EEOC has formally rescinded or revised UGESP after the OLC opinion (as of December 2026) was not confirmed.
- The final status of the IDHR rules was not confirmed.

## 3. Saudi Arabia, Jordan, UAE: data protection, AI ethics, labour law and localisation

### Takeaway
**Saudi Arabia**
- The PDPL and its Implementing Regulations require **explicit consent for decisions based solely on automated processing**.
- A DPIA is required for automated decision-making and new technologies; breaches must be notified within 72 hours; and cross-border transfers must use adequacy or approved safeguards.
- SDAIA consulted (6 October–5 November 2026) on amendments that would add data localisation and narrow the automated-decision consent trigger to decisions "affecting rights or interests". Adoption is **unconfirmed**.
- The February 2025 Labour Law amendments extend non-discrimination and equal-opportunity duties to **job applicants**.

**Jordan**
- PDPL No. 24/2023 has required full compliance since 17 March 2025. Consent is the main basis and must be explicit, specific in duration and purpose, and documented.
- Data subjects have a right to object to profiling.
- Cross-border transfers are restricted unless protection is equivalent, with a consent exception.
- A Jordanian-national DPO is required where core activities include sensitive data or transferring databases abroad.

**UAE**
- The federal PDPL has been in force since 2 January 2022, but its executive regulations were still unpublished as of mid-2026.
- A new Federal Authority for AI and Data was created in June 2026.

### Cited Findings
**Saudi PDPL and Implementing Regulations** — [Clyde & Co, 8 Sept 2023](https://www.clydeco.com/en/insights/2023/09/saudi-arabia-issues-implementing-regulations)
- **Consent:** explicit consent is required where processing involves sensitive data, credit data, or "decisions based entirely on automated processing". Consent must be freely given, specific to each purpose and documented.
- **Legitimate interest:** permitted with a legitimate-interest assessment.
- **Data subject requests:** answered within 30 days, extendable by 30.
- **Breaches:** notified to SDAIA within 72 hours.
- **DPIA triggers** include sensitive data, linking datasets, continuous monitoring, new technologies and automated decision-making.
- **Transfers:** via adequacy (no list issued at the time), BCRs, SCCs or certification, with a risk assessment where safeguards or exemptions are relied on.
- **DPO:** required where core activities involve systematic monitoring or sensitive data.
- **Records:** the record of processing activities is kept for the duration of processing plus 5 years.

**SDAIA draft amendments (published 6 October 2026)** — [Reed Smith, 16 Oct 2026](https://www.reedsmith.com/our-insights/blogs/viewpoints/102o5at/sdaia-consults-on-extensive-amendments-to-the-saudi-pdpl-implementing-regulation/); [Al Tamimi, 9 Oct 2026](https://www.tamimi.com/news/sdaia-opens-public-consultation-on-proposed-amendments-to-the-pdpl-implementing-regulation/); [Akin Gump](https://www.akingump.com/en/insights/alerts/saudi-data-and-ai-authority-proposes-amendments-to-implementing-regulations-of-the-pdpl-10-key-proposed-changes)
- Consultation ran to 5 November 2026. If adopted, the amendments take effect 60 days after Gazette publication. **Adoption is not confirmed as of 9 December 2026.**
- Draft Art. 23(2) would require the controller to "store Personal Data within the Kingdom" while still allowing transfers. Reed Smith flags the interaction between storage and transfer as ambiguous.
- Draft Art. 25 would make "solely automated decisions affecting data subjects' rights or interests" a DPIA trigger.
- The explicit-consent rule for automated decisions (Art. 11) would apply only to decisions that "affect the rights or interests" of individuals.
- Registration would be required for controllers handling sensitive data or transferring data abroad.
- Unanswered requests would be deemed rejected.

**Saudi PDPL enforceability**
- The PDPL framework has been enforceable since September 2024, at the end of the one-year grace period. — [CMS](https://cms.law/en/are/legal-updates/new-sdaia-rules-and-guidelines-published-as-ksa-s-personal-data-protection-framework-is-now-enforceable)

**Saudi Labour Law**
- Amendments in force from 19 February 2025 (MHRSD announcement). — [MHRSD](https://www.hrsd.gov.sa/en/media-center/news/وزارة-الموارد-البشرية-والتنمية-الاجتماعية-تعلن-عن-بدء-سريان-تعديلات-نظام-العمل)
- Employers must "ensure equal opportunities and ensure that there is no discrimination on grounds of race, colour, sex, age, disability, marital status or any other form of discrimination". This protection "will apply to both employees and applicants". — [Pinsent Masons Out-Law](https://www.pinsentmasons.com/out-law/analysis/saudi-arabia-labor-law-amendments-fair-treatment-employment)
- A new Article 61 duty bars employers from weakening equal opportunity or treatment, including by exclusion or differentiation. — [Pinsent Masons Out-Law](https://www.pinsentmasons.com/out-law/analysis/saudi-arabia-labor-law-amendments-fair-treatment-employment)
- One firm cites penalties of SAR 200,000–500,000 for non-compliant recruitment practices. **Unverified against the official text.** — [Rödl & Partner](https://www.roedl.com/insights/saudi-arabia-labor-law-amendments-impact)

**Jordan PDPL No. 24 of 2023** — [Jordan MODEE, official PDPL presentation (Q2 2025 status)](https://modee.gov.jo/EBV4.0/Root_Storage/EN/PDPD-En-v1.pdf)
- **Dates:** issued 17 September 2023; enforced 17 March 2024; full compliance 17 March 2025. The law applies to data collected before it came into force.
- **Sensitive data** includes:
  - origin or ethnicity
  - political opinions
  - health, physical, mental or genetic status, and biometric data
  - religious beliefs
  - criminal record
  - **financial position**
- **Data subject rights** include access, correction, restriction, erasure or anonymisation, and "Objection to Processing and Profiling".
- **Prior consent** must be "Explicit and Specific as regards duration and purpose", documented in writing or electronically, and given in "clear, simple, and non-misleading language".
- **Processing conditions:** the purpose must be "legitimate, specific, and clear"; processing must be "consistent with the purposes for which the data was collected"; data must be accurate.
- **Erasure on request** applies, among other cases, where consent is withdrawn or processing exceeds the original purpose.
- **Domestic transfers** require consent, a legitimate interest and full knowledge of the recipient, plus records of transfers.
- **Transfers abroad** are banned where protection is lower, except in listed cases including "Consent of the Data Subject on transfer after being made aware that no sufficient level of protection exists". The Council issues a list of accredited countries.
- **DPO:** required where core activities include sensitive data or "Transferring Database outside" Jordan. The DPO must be a Jordanian national.
- **Status at Q2 2025:**
  - published: the Data Disclosure Regulation, the DPO accreditation criteria, the Registry instructions, and the Security and Technical Measures instructions
  - "in progress": the Regulation on Data Subject Rights, Prior Consent Procedures, and Exceptions to Prior Consent.
- Secondary sources conflict on whether the Council and Unit are fully operational, and on whether contractual safeguards can support transfers. — [Clyde & Co, Oct 2023](https://www.clydeco.com/en/insights/2023/10/jordan-issues-first-personal-data-protection-law); [DLA Piper Data Protection (Jordan)](https://www.dlapiperdataprotection.com/index.html?c=JO&t=law)

**UAE**
- The federal PDPL (Federal Decree-Law 45/2021) has been in force since 2 January 2022. Executive regulations have "not been published" as of May 2026. — [NHIMG UAE PDPL guide](https://nhimg.org/uae-pdpl-guide) (secondary); context from [Chambers Data Protection & Privacy 2026 UAE](https://chambers.com/practice-guides/guides/data-protection-privacy-2026/uae/trends-and-developments)
- In June 2026 the UAE established a Federal Authority for Artificial Intelligence and Data. — [Morgan Lewis, June 2026](https://www.morganlewis.com/pubs/2026/06/uae-establishes-federal-authority-for-artificial-intelligence-and-data)
- DIFC Regulation 10 on autonomous and semi-autonomous systems dates from 1 September 2023. Its content was not verified. — [Stephenson Harwood](https://www.stephensonharwood.com/insights/one-region-multiple-regimes-regulatory-divergence-in-gcc/)

### Inferences
- **Saudi Arabia:** AI scoring that feeds a hiring decision with no meaningful human decision-maker is processing "for decisions based solely on automated processing". It needs **explicit, purpose-specific consent and a DPIA** today. Keeping a real human decision (not a rubber stamp) also reduces the consent burden, but the DPIA is still advisable because "new technologies" is itself a trigger.
- If the October 2026 localisation draft is adopted, CVs and answers of Saudi data subjects may need primary storage in-Kingdom. Design data residency per tenant (KSA region) now.
- **Jordan:** consent must name the duration. The consent text should state the retention period, and processing for a new purpose (for example, reusing a growth profile for hiring) needs fresh consent.
- **Jordan:** "financial position" is sensitive, so do not ask for, or let the LLM infer, salary history, debts or financial hardship from CVs unless necessary and consented.
- **Jordan:** cross-border hosting (for example, LLM API calls to US or EU servers) is a transfer abroad. Without an accredited-country list, the practical route is informed consent stating that equivalent protection may not exist.
- **Nitaqat (Saudisation) and nationality:** nationality data may be lawfully processed for quota reporting. The scoring engine should never receive nationality (or proxies such as name script, passport and visa status) as a scoring input. Nationality-based reporting should sit outside the scoring pipeline. This inference rests on the labour law's equal-opportunity duty for applicants; no source specific to Nitaqat and assessment was found.

### Gaps
- **SDAIA AI Ethics Principles** (v2.0, September 2023; risk-based categories): the PDF at sdaia.gov.sa was blocked. Whether SDAIA issued any binding AI regulation, or hiring-specific guidance, in 2025–2026 could not be verified because the search budget was exhausted.
- **Nitaqat:** no primary or secondary source fetched on how localisation interacts with assessment design.
- **UAE PDPL article text** (consent, right to object to automated processing, which is reportedly Article 18; transfers) was not verified this session.
- **UAE Labour Law (Federal Decree-Law 33/2021)** non-discrimination provisions were not verified.
- **DIFC and ADGM:** obligations for AI systems were not verified.
- **Jordan:** the 2025–2026 regulations on consent procedures and the accredited-country list may now exist. Check modee.gov.jo and the Official Gazette (Arabic).
- **Retention periods:** none of the three GCC laws reviewed sets a fixed retention period for candidate data. Each uses purpose and consent-duration logic. Industry practice was not sourced.

## 4. Fairness evidence for this design: adverse impact by method, personalisation vs standardisation, LLM bias, language and dialect bias

### Takeaway
Method choice drives adverse impact:
- cognitive-ability tests show the largest Black–White gaps (about 1 SD)
- situational judgement tests (SJTs) and structured interviews show smaller gaps
- reading and writing load inflates gaps.

LLMs reading CVs and scoring text show measurable, inconsistent demographic biases:
- they disfavour Black-male-associated names
- they sometimes favour women or White-associated names
- they are covertly biased against dialect speakers
- they prefer LLM-written text
- they have position and verbosity biases as judges.

In Arabic, LLMs carry Western cultural bias and perform worse on dialects than on Modern Standard Arabic (MSA). CV-personalised questions threaten comparability. No peer-reviewed evidence was found that personalised items can be scored comparably without a common core and anchored rubric.

### Cited Findings
**Adverse impact by assessment method**
- **Cognitive ability (Roth et al., 2001, Personnel Psychology):** Black–White differences of about 1 SD summarise "college application tests… and overall analyses of tests of g for job applicants in corporate settings". The gap is moderated by job complexity, design, and applicant versus incumbent samples, and is "in many instances" less than 1 SD. Hispanic–White differences are "somewhat less". — [Roth et al. 2001](https://doi.org/10.1111/j.1744-6570.2001.tb00094.x) (abstract verified via Crossref)
- **SJTs (Whetzel, McDaniel & Nguyen, 2008, Human Performance):** a meta-analysis of SJT subgroup differences. Commonly cited estimates are Black–White d ≈ 0.38, larger for knowledge-instruction and cognitively loaded SJTs, with women scoring slightly higher. **Values not re-verified this session; the title was verified.** — [Whetzel et al. 2008](https://doi.org/10.1080/08959280802137820)
- **Bobko & Roth (2013, Personnel Psychology):** reviewed Black–White differences across predictors and argued that some predictors thought to be low-impact (for example work samples, and some interviews and SJTs) show larger d than earlier believed. **Exact values not re-verified this session.** — [Bobko & Roth 2013](https://doi.org/10.1111/peps.12007)
- **Diversity–validity dilemma (Ployhart & Holtz, 2008, Personnel Psychology):** "Strategies for reducing racioethnic and sex subgroup differences and adverse impact in selection." Its widely cited conclusions, **not re-verified in full text this session**:
  - no single strategy removes adverse impact without some validity cost
  - the more effective strategies combine low-impact predictors (structured interviews, personality, SJTs) with cognitive measures, reduce unnecessary reading and verbal load, and use alternative (for example video) formats.
  — [Ployhart & Holtz 2008](https://doi.org/10.1111/j.1744-6570.2008.00109.x)
- **Reading load (Chan & Schmitt, 1997, J. Applied Psychology):** compared video-based and paper-and-pencil versions of the same SJT and found a much smaller Black–White gap and better face validity for video. The paper attributes this to reading-comprehension demands. Commonly cited d values are roughly 0.95 for paper and 0.21 for video. **Numbers not re-verified this session.** — [Chan & Schmitt 1997](https://doi.org/10.1037/0021-9010.82.1.143)
- **Validity (Sackett, Zhang, Berry & Lievens, 2022, J. Applied Psychology):** earlier meta-analyses over-corrected for range restriction. Revised estimates put structured interviews at the top of common predictors. The commonly quoted figure is about .42 for structured interviews, with cognitive ability lower than previously thought. **Exact values not re-verified this session.** — [Sackett et al. 2022](https://doi.org/10.1037/apl0000994)
- **Structured interviews (Levashina, Hartwell, Morgeson & Campion, 2014, Personnel Psychology):** a review of the research. Structure, including asking every candidate the same job-related questions and using anchored rating scales, is the core of reliability, validity and fairness. — [Levashina et al. 2014](https://doi.org/10.1111/peps.12052)

**LLM bias when reading CVs and scoring**
- **Wilson & Caliskan (AIES 2024):** in resume screening by massive text embedding models, across 9 occupations with more than 500 resumes and 500 job descriptions:
  - White-associated names were favoured in **85.1%** of cases
  - female-associated names were favoured in only **11.1%**
  - Black males were disadvantaged in "up to 100%" of comparisons.
  — [arXiv 2407.20371](https://arxiv.org/abs/2407.20371)
- **An et al. (PNAS Nexus, Feb 2025):** GPT-3.5 Turbo, GPT-4o, Gemini 1.5 Flash, Claude 3.5 Sonnet and Llama 3-70b scored about 361,000 resumes with randomised identities. The models "award higher assessment scores for female candidates… but lower scores for black male candidates with comparable qualifications". This is about a "1–3 percentage-point" difference in hiring probability at a threshold. — [An et al. 2025](https://doi.org/10.1093/pnasnexus/pgaf089) (abstract verified via Crossref)
- **Gaebler, Goel, Huq & Tambe (2024):** a correspondence audit of LLM assessments of K-12 teacher applications found "moderate race and gender disparities", largely consistent across types of application material and task framings. — [arXiv 2404.03086](https://arxiv.org/abs/2404.03086)
- **Hofmann et al. (Nature, Aug 2024):** LLMs show covert "dialect prejudice" against speakers of African American English that is "more negative than any human stereotypes… ever experimentally recorded". Models were "more likely to suggest that speakers of AAE be assigned less-prestigious jobs". Human-preference alignment hid overt bias but not covert bias. — [Hofmann et al. 2024](https://doi.org/10.1038/s41586-024-07856-5)
- **Laurito et al. (PNAS, July 2025):** LLMs show "a consistent tendency… to prefer LLM-presented options" over human-written ones, raising the possibility of discrimination against humans as a class. — [Laurito et al. 2025](https://doi.org/10.1073/pnas.2415697122)
- **Zheng et al. (NeurIPS 2023, MT-Bench):** LLM judges show position bias, verbosity bias, self-enhancement bias and limited reasoning. GPT-4 reaches over 80% agreement with human preferences, similar to agreement between humans. — [arXiv 2306.05685](https://arxiv.org/abs/2306.05685)

**Non-native writing and Arabic**
- **Liang et al. (Patterns, 2023):** GPT detectors "consistently misclassify non-native English writing samples as AI-generated" while classifying native samples accurately. — [Liang et al. 2023](https://doi.org/10.1016/j.patter.2023.100779); [arXiv 2304.02819](https://arxiv.org/abs/2304.02819)
- **Naous et al. (2024, "Having Beer after Prayer?"):** multilingual and Arabic monolingual LMs "exhibit bias towards entities associated with Western culture". Across 16 models (CAMeL benchmark: 628 prompts, 20,368 entities) the authors find stereotyping and "cultural unfairness" in story generation, NER and sentiment analysis. — [arXiv 2305.14456](https://arxiv.org/abs/2305.14456)
- **AraDiCE (Mousi et al., 2024):** Arabic is "significantly underrepresented" in LLMs, especially dialects. Across seven dialects and MSA, Arabic-specific models (Jais, AceGPT) beat multilingual models on dialect tasks, but "major challenges remain" in dialect identification, generation and translation. — [arXiv 2409.11404](https://arxiv.org/abs/2409.11404)

**Regulator findings on AI recruitment tools**
- **UK ICO audit of AI recruitment providers (6 Nov 2024):**
  - **Findings:** some tools inferred gender and ethnicity from names; some let recruiters filter out protected characteristics; some kept candidate data indefinitely and collected excessive data.
  - **Outcome:** almost 300 recommendations, all accepted in full or in part.
  — [ICO](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/11/ico-intervention-into-ai-recruitment-tools-leads-to-better-data-protection-for-job-seekers/)

### Inferences
- **Personalisation vs standardisation**
  - CV-personalised scenarios mean candidates answer different questions. That breaks the core structured-interview property (the same job-related questions for all) and makes score differences partly item differences.
  - Remedy: a **common scored core**. Every candidate for a role answers the same competency-targeted dilemmas, using the same rubric and anchors. CV personalisation changes only surface context (industry, tools, names of systems), never the competency demanded or the difficulty.
  - Personalised follow-ups should be scored on the same anchored dimensions, or kept unscored as "context" evidence for the human reviewer.
  - Monitor variant difficulty (mean score by variant) and flag variants that drift.
- **Reading and writing load**
  - Long text scenarios and long written answers raise reading and writing demands, which Chan & Schmitt and Ployhart & Holtz link to larger subgroup gaps. For non-native or bilingual candidates this works like a language test.
  - Keep scenario text short and plain. Allow answers in Arabic or English (and dialect). Score content, not prose quality, unless writing is a validated job requirement.
  - Never use "AI-detector" tools: Liang et al. found they misflag non-native writing.
- **CV reading**
  - Name and identity cues shift LLM outputs (Wilson & Caliskan; An et al.; Gaebler et al.). Redact names, photos, gender, age or date of birth, nationality, marital status, religion and address before the LLM reads a CV for scenario generation or any evaluation.
  - Do not let the CV feed into answer scores at all, so that CV-derived bias cannot leak into scores.
- **LLM-as-scorer**
  - Known judge biases (position, verbosity, self-preference, LLM-text preference) imply several controls:
    - score each answer independently against an anchored rubric
    - cap the credit length can earn
    - randomise order
    - use a different model family for generation and scoring where feasible
    - run regular human double-scoring to measure agreement (for example a weighted kappa target set in advance)
    - run counterfactual tests: the same answer with swapped names, dialect, MSA vs dialect, English vs Arabic, native vs non-native phrasing.
- **Arabic and dialect fairness**
  - Expect weaker LLM understanding of Gulf, Levantine and other dialects than of MSA.
  - Validate scoring agreement separately for MSA, dialect and English answers, and for code-switched (Arabizi or mixed) answers.
  - Fix any gaps before using scores for decisions, or route those answers to human scoring.

### Gaps
- No peer-reviewed study was found (search budget exhausted) that tests the comparability or measurement invariance of LLM-generated, CV-personalised assessment items in selection. Automatic item generation and isomorph literature (for example Gierl & Lai) was not reviewed.
- No study was found that measures LLM scoring bias against Arabic-speaking candidates specifically (as opposed to cultural or dialect benchmarks), or GCC nationality and name bias in LLM CV screening.
- Full-text effect sizes for Whetzel 2008, Bobko & Roth 2013, Chan & Schmitt 1997 and Sackett 2022 were not re-checked. Verify before quoting numbers.
- 2025–2026 studies on LLM essay or open-answer scoring bias against non-native writers (as distinct from detectors) were not located.

## 5. Accessibility and accommodations

### Takeaway
WCAG 2.2 AA is the practical baseline. Its rules on timing, dragging alternatives, target size, focus visibility and accessible authentication bear directly on timed, simulation-style assessments.

Several laws make accommodations a legal duty:
- US: the ADA requires tests to measure the skill, not the disability.
- NYC: notices must explain how to request an accommodation.
- California: the FEHA ADS rules name reaction-time and game-based tools.
- EU: the AI Act requires high-risk providers to meet EU accessibility directives.

### Cited Findings
**WCAG 2.2**
- WCAG 2.2 became a W3C Recommendation on 5 October 2023. — [W3C, What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- New criteria: 2.4.11 Focus Not Obscured (Minimum) AA; 2.4.12 (Enhanced) AAA; 2.4.13 Focus Appearance AAA; **2.5.7 Dragging Movements AA**; **2.5.8 Target Size (Minimum) AA**; 3.2.6 Consistent Help A; 3.3.7 Redundant Entry A; **3.3.8 Accessible Authentication (Minimum) AA**; 3.3.9 (Enhanced) AAA. Criterion 4.1.1 Parsing was removed. — [W3C, What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- What three of these mean for the platform — [W3C, What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/):
  - 2.5.7 requires a single-pointer alternative to dragging unless dragging is essential, which matters for drag-to-rank simulations
  - 3.3.8 limits cognitive-function tests (such as puzzles) in login
  - 3.3.7 requires previously entered information to be auto-filled or selectable.
- 2.2.1 Timing Adjustable (Level A): users must be able to turn off, adjust or extend time limits (to at least ten times the default, or extend with a warning). Exceptions cover real-time events, limits that are "essential", and limits over 20 hours. — [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/#timing-adjustable)

**Legal accommodation duties**
- **US ADA, 42 U.S.C. §12112(b)(7):** failing to select and administer tests so that, for an applicant with a disability impairing sensory, manual or speaking skills, results "accurately reflect the skills, aptitude, or whatever other factor… that such test purports to measure, rather than reflecting the impaired sensory, manual, or speaking skills" counts as discrimination. — [Cornell LII, 42 U.S.C. §12112](https://www.law.cornell.edu/uscode/text/42/12112)
- **NYC LL144:** the notice must include instructions for requesting a reasonable accommodation. — [DCWP AEDT FAQ](https://www.nyc.gov/assets/dca/downloads/pdf/about/DCWP-AEDT-FAQ.pdf)
- **California FEHA ADS rules:** these name computer-based questions, puzzles or games measuring skill, dexterity or reaction time as covered ADS. Disability is a protected class, so disparate impact on disabled candidates is actionable. — [Covington, 1 Oct 2025](https://www.insidejobsblog.com/2025/10/01/navigating-californias-new-and-emerging-ai-employment-regulations/)
- **EU AI Act Art. 16(l):** high-risk AI providers must ensure compliance with the accessibility requirements of Directives (EU) 2016/2102 and 2019/882. — [EUR-Lex, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- **Saudi Labour Law (2025 amendments):** disability is a listed non-discrimination ground that covers applicants. — [Pinsent Masons Out-Law](https://www.pinsentmasons.com/out-law/analysis/saudi-arabia-labor-law-amendments-fair-treatment-employment)

### Inferences
- **Timing**
  - Default to untimed or generous limits for open-answer scenarios, since speed is rarely the construct.
  - Where a limit is truly essential (for example a timed prioritisation task), document why. Offer extended time (commonly 25–50% or more as an accommodation) on request without penalty, and flag accommodated sessions in the data only for monitoring, never to employers as a score modifier.
- **Simulations**
  - Every interaction (drag-to-rank, hotspots, chat) needs a keyboard and screen-reader equivalent, ARIA live regions for chat updates, and no meaning carried only by colour or position.
  - Bilingual RTL/LTR layout must keep a logical reading order for screen readers. Mixed Arabic/English text needs correct `lang` and `dir` attributes so speech engines switch voices.
- **Neurodiversity**
  - Open-ended, ambiguous CV-personalised scenarios and time pressure can disadvantage some autistic or ADHD candidates.
  - Mitigations: clear instructions and examples, a practice item, the option to pause and resume, predictable structure, no penalties for unusual style.
  - Do not score "tone", "enthusiasm" or social fluency unless validated as job-relevant. Scoring affect is also an emotion-recognition risk if it is ever done from voice or typing.
- **Voice or video modes (if added)**
  - These need captioning and text alternatives.
  - They raise the EU emotion-recognition ban (see section 1) and Illinois AI Video Interview Act issues.

### Gaps
- **ITC guidance on accommodations:** the ITC guidelines page (intestcom.org) could not be read. The ITC/ATP Guidelines for Technology-Based Assessment (2022), the ITC Guidelines on Test Use, and the ITC Guidelines for linguistically and culturally diverse populations (2018) were **not verified** this session.
- No source was fetched on evidence-based extended-time percentages or on neurodiversity-specific assessment research.
- The European Accessibility Act (Directive 2019/882, applying from 28 June 2025): its scope for B2B HR software was not verified.
- Whether ISO/IEC 40500 has been updated to WCAG 2.2 was not verified.

## 6. Candidate rights and transparency (AI disclosure, human review, explanation, feedback; ITC/BPS/SIOP/ISO 10667)

### Takeaway
Across regimes the common duties converge on six points:
- tell candidates AI is used, and how, before use
- tell them what is measured
- give a route to an accommodation or alternative process
- provide human review or appeal of AI-influenced outcomes
- explain adverse decisions (the AI's role and the main factors)
- give access to and correction of their data, with clear retention.

### Cited Findings
- **EU:**
  - Art. 26(11): candidates must be informed they are subject to a high-risk system
  - Art. 86: explanation of the AI's role and the main elements of the decision
  - Art. 50(1): disclosure that the user is interacting with an AI, applying since 2 August 2026
  - GDPR Arts. 13–15 and 22: meaningful information about the logic, plus human intervention and contest rights for solely automated significant decisions.
  — [EUR-Lex AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj); [EUR-Lex GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj); [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- **NYC:** notice 10 business days before use, accommodation instructions, and a public bias-audit summary. — [DCWP AEDT FAQ](https://www.nyc.gov/assets/dca/downloads/pdf/about/DCWP-AEDT-FAQ.pdf)
- **Colorado (from 1 January 2027):**
  - a pre-use notice
  - an adverse-outcome notice within 30 days covering the decision, the ADMT's role and how to get more information
  - data correction
  - meaningful human review and reconsideration.
  — [Mayer Brown](https://www.mayerbrown.com/en/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act)
- **California CPPA (from 1 January 2027):** pre-use notice, opt-out (or a human appeal alternative), and access to the purpose and logic. — [Covington](https://www.insidejobsblog.com/2025/10/01/navigating-californias-new-and-emerging-ai-employment-regulations/)
- **Illinois:** notice of AI use in employment decisions. — [Seyfarth](https://seyfarth.com/news-insights/legal-update-new-illinois-ai-law-requires-employee-notice-affirms-existing-employer-nondiscrimination-duties.html)
- **Saudi Arabia:** explicit consent for solely automated decisions, and a privacy policy in clear, simple language (proposed draft Art. 18). — [Clyde & Co](https://www.clydeco.com/en/insights/2023/09/saudi-arabia-issues-implementing-regulations); [Reed Smith](https://www.reedsmith.com/our-insights/blogs/viewpoints/102o5at/sdaia-consults-on-extensive-amendments-to-the-saudi-pdpl-implementing-regulation/)
- **Jordan:** a right to object to processing and profiling; consent in clear, simple language stating purpose and duration. — [MODEE](https://modee.gov.jo/EBV4.0/Root_Storage/EN/PDPD-En-v1.pdf)
- **UK ICO:** give candidates transparent privacy information, including a clear retention period; collect data directly rather than inferring it. — [ICO, Nov 2024](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/11/ico-intervention-into-ai-recruitment-tools-leads-to-better-data-protection-for-job-seekers/)

### Inferences
- **One candidate notice in Arabic and English**, shown before starting and linked from the invitation, can satisfy most regimes at once. It should say:
  - that AI is used to generate scenarios from the CV and to suggest scores
  - which competencies are measured
  - that a human makes the decision
  - how to request an accommodation or alternative process
  - how to request human review or more information
  - what data is kept, for how long and where (country)
  - who the controller is.
  For NYC-resident candidates it must be given at least 10 business days ahead, for example through employer-posted notices.
- **Explanation of results:** store, for every scored answer, the rubric anchor matched, the quoted evidence from the answer, and the reviewer's override. That gives both "main elements" explanations (EU Art. 86, Colorado) and auditable feedback.
- **Feedback to candidates:** competency-level feedback with examples, not raw percentile ranks against other candidates. This aligns with test-taker-rights norms (unverified, see Gaps) and avoids disclosing other people's data.

### Gaps
- The texts of the ITC Guidelines on Test Use, the BPS test-user guidance and code, the SIOP Principles (2018) and SIOP's 2023 recommendations on AI-based assessments, and **ISO 10667-1/-2:2020** (assessment service delivery, including participant rights to informed consent, feedback and confidentiality) could **not be fetched**. The ISO page returned 403 and the SIOP PDF URL returned 404. Their content is widely understood to cover informed consent, confidentiality, feedback, test security and qualified users, but this was not confirmed this session.
- The UK Data (Use and Access) Act 2025 reforms to automated decision-making rules (commencement status as of December 2026) were not verified.

## 7. Development (non-hiring) use: fewer obligations? Keeping growth data out of employment decisions

### Takeaway
How a tool is regulated depends on its intended purpose and on who uses its outputs:
- **Lightly regulated:** an individual using the tool for their own development, with results going nowhere else, is largely outside the employment-specific AI rules (EU Annex III 4, NYC LL144, Colorado and CPPA employment provisions). Data-protection law still applies in full.
- **High-risk:** the same data becomes high-risk employment processing as soon as an employer can use it to evaluate, promote, allocate tasks to or terminate someone (EU Annex III 4(b); CPPA "significant decisions" include allocation of work and promotion).

The Commission's own guidance treats "results not shared with HR" as the dividing line for training tools. A hard technical and contractual wall is therefore the key safeguard.

### Cited Findings
- **EU Annex III 4(b)** covers AI used to "monitor and evaluate the performance and behaviour of persons" in work relationships and to make decisions on promotion, termination or task allocation. — [EUR-Lex AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- **Commission guidelines on training tools:** an emotion-recognition system used "only… for personal training purposes" is permitted "if the results are not shared with HR responsible persons and cannot impact the assessment, promotion etc. of the person trained", provided the ban is not circumvented. Data collected for a medical or safety purpose "may not be used for any other purpose". — [Commission guidelines, paras 254, 260](https://ec.europa.eu/newsroom/dae/redirection/document/112367)
- **CPPA:** "significant decisions" include allocation or assignment of work, compensation, promotion, demotion, suspension and termination. Employer-run development tools that feed these decisions are covered from 1 January 2027. — [Covington](https://www.insidejobsblog.com/2025/10/01/navigating-californias-new-and-emerging-ai-employment-regulations/)
- **Colorado SB 26-189:** covers ADMT that materially influences decisions about "employment or employment opportunities". — [Mayer Brown](https://www.mayerbrown.com/en/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act)
- **Purpose limitation:**
  - Jordan: processing must be consistent with the purposes for which data was collected, consent is specific as to purpose and duration, and erasure is available when processing exceeds the original purpose — [MODEE](https://modee.gov.jo/EBV4.0/Root_Storage/EN/PDPD-En-v1.pdf)
  - Saudi Arabia: consent must be specific to each purpose — [Clyde & Co](https://www.clydeco.com/en/insights/2023/09/saudi-arabia-issues-implementing-regulations)
  - GDPR Art. 5(1)(b) — [EUR-Lex GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- **EU Annex III point 3** (education and vocational training): may apply if a vocational training institution uses the tool to evaluate learning outcomes. — [EUR-Lex AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- **Emotion recognition in the workplace** stays banned for employer-run wellbeing or burnout detection, even under a development label. — [Commission guidelines, para 257](https://ec.europa.eu/newsroom/dae/redirection/document/112367)

### Inferences
- There are three distinct modes with different obligations:
  - (i) **self-directed individual growth:** the individual is the only recipient; lowest regulatory load; data protection only
  - (ii) **employer-sponsored development:** the employer sees aggregated or individual results; likely Annex III 4(b) and CPPA/Colorado if results can influence work decisions
  - (iii) **hiring.**
  The methodology should label every session with its mode at creation and make the mode immutable.
- Safeguards that keep growth data out of employment decisions:
  - separate data stores or tenancy for personal-growth data
  - no employer access by default
  - any sharing is an explicit, granular, revocable opt-in by the individual, per item, with a preview of exactly what will be shared
  - contract terms barring customers from using growth outputs for selection, promotion, discipline or termination
  - no reuse of growth answers as training or norming data for hiring models without fresh, purpose-specific consent
  - an audit log of every cross-mode access
  - no "hire-mode" scores computed from growth sessions.
- If an employer wants to use development results for decisions, the session should be redone as a full hiring or evaluation mode, with all of its notices, oversight and audit duties. Silent relabelling is not acceptable.

### Gaps
- No regulator guidance was found specifically on dual-use assessment platforms (development plus selection) beyond the Commission's emotion-recognition example.
- Whether CPPA treats employee-initiated development tools on an employer platform as the employer's ADMT was not verified.

## 8. Design rules the methodology should adopt

### Takeaway
Build to the strictest applicable standard by default. That means EU high-risk (December 2027), GDPR, Saudi explicit consent for automated decisions, and NYC/California/Colorado notice, audit and appeal duties. Then switch requirements on by jurisdiction. The rules below turn sections 1–7 into concrete methodology rules.

### Cited Findings
- Sections 1–7 above give the legal and empirical basis: Annex III and Arts. 9–15, 26 and 86 ([EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)); the emotion-recognition guidance ([Commission guidelines](https://ec.europa.eu/newsroom/dae/redirection/document/112367)); LL144 audits ([DCWP FAQ](https://www.nyc.gov/assets/dca/downloads/pdf/about/DCWP-AEDT-FAQ.pdf)); the Colorado and California rules ([Mayer Brown](https://www.mayerbrown.com/en/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act); [Covington](https://www.insidejobsblog.com/2025/10/01/navigating-californias-new-and-emerging-ai-employment-regulations/)); the Saudi and Jordanian rules ([Clyde & Co](https://www.clydeco.com/en/insights/2023/09/saudi-arabia-issues-implementing-regulations); [MODEE](https://modee.gov.jo/EBV4.0/Root_Storage/EN/PDPD-En-v1.pdf)); and the LLM bias evidence ([An et al. 2025](https://doi.org/10.1093/pnasnexus/pgaf089); [Wilson & Caliskan 2024](https://arxiv.org/abs/2407.20371); [Zheng et al. 2023](https://arxiv.org/abs/2306.05685); [Hofmann et al. 2024](https://doi.org/10.1038/s41586-024-07856-5); [AraDiCE](https://arxiv.org/abs/2409.11404)).

### Inferences (recommended design rules)

**Assessment structure and comparability**
1. **Common scored core:** every candidate for the same role template answers the same core set of competency scenarios, using the same anchored rubric. CV personalisation may change surface context only (sector, tools, project type, terminology) and must not change the competency targeted, the difficulty, or the scoring anchors. Store the core-item ID and the variant text for every item.
2. **Personalised items are tagged** as "personalised: unscored" (shown to the reviewer as context) or "personalised: scored on core dimension X". Track mean scores by variant and flag variants that drift (for example more than 0.3 SD from the core mean) for review or retirement.
3. **Competency first, job analysis documented:** each role template links every scored dimension to a documented job requirement. This is the basis for job-relatedness and business-necessity defences (Title VII/ADEA/FEHA) and for the EU Art. 9/11 file.
4. **Low reading and writing load:** short plain-language scenarios, Arabic and English parity, and answers accepted in MSA, dialect, English or mixed. Do not score grammar, spelling, eloquence or length unless writing is a documented job requirement. Cap the credit length can earn.
5. **Prefer validated low-impact formats:** structured scenario and SJT-style judgement and work-sample-like tasks. Avoid general cognitive-ability scoring unless clearly justified, because of its large subgroup gaps.

**LLM use and scoring**
6. **CV handling:** redact name, photo, gender, age or date of birth, nationality, marital status, religion, address and similar before the LLM reads the CV. Use the CV only to generate context, **never as a scoring input**. Never let the LLM infer protected characteristics (an ICO finding). Do not extract financial-position data, which is sensitive in Jordan.
7. **Rubric-anchored, evidence-quoting scoring:** the AI scores each answer independently against behavioural anchors and must quote the answer text supporting each rating. Ratings without evidence are invalid. Randomise answer order and use separate calls per answer to limit position and halo effects. Where feasible, use a different model family for generating and for scoring.
8. **Score no affect, ever:** no inference of emotion, stress, honesty, enthusiasm or personality from voice, video, face or keystroke and typing rhythm in any mode visible to an employer. This is banned in EU recruitment and work. Text sentiment is legally outside the ban but should still not be scored.
9. **No AI-text detectors** and no penalty for suspected AI-assisted writing (non-native writers are misflagged). Handle integrity through task design: specific, personal, situational follow-ups, plus human review.
10. **Human decides:** AI scores are recommendations. A trained reviewer sees the evidence, can override with a reason, and makes the hiring decision. No auto-reject on AI score alone. This addresses Saudi explicit-consent risk, GDPR Art. 22, EU Art. 14 and Colorado/CPPA human-review duties. Train reviewers on automation bias (EU Art. 14 and Art. 4 literacy).
11. **Calibration and reliability:** before launch and then periodically, double-score a sample with qualified humans. Report AI–human agreement (for example quadratic-weighted kappa) overall **and separately** for Arabic MSA, Arabic dialects, English, code-switched answers, and native vs non-native English. Below a pre-set threshold, route that slice to human scoring.
12. **Counterfactual bias tests per model or prompt version:** run identical answers with swapped names and gender markers, nationality cues, dialect vs MSA, and native vs non-native phrasing. Block release if score shifts exceed a pre-set tolerance.

**Fairness monitoring and audit**
13. **Adverse-impact monitoring:**
   - Compute selection rates and **scoring rates** (the share above the median) with impact ratios by sex, race/ethnicity (for US use), intersectional categories, age band (40+), disability (where lawfully collected) and nationality (GCC).
   - Use statistical-significance tests alongside the four-fifths ratio. Pool across clients for small samples.
   - Collect demographics voluntarily and separately from the assessment, never passing them to the scorer.
   - Produce an LL144-format summary on demand. Keep test-data and historical-data provenance.
14. **Independent annual bias audit** of the hiring tool, commissioned by the vendor (allowed under LL144) so customers can rely on it, with a public summary.

**Logging, documentation and retention**
15. **Log, per session:**
   - mode (hire, employer-development, self-growth)
   - jurisdiction
   - consent and notice versions shown and timestamps
   - model and version, prompt and rubric versions
   - the generated items (core ID plus variant)
   - raw answers
   - AI scores with quoted evidence
   - reviewer overrides and reasons
   - the final human decision
   - accommodations granted
   - data-access events.

   Keep logs for at least 6 months (EU Arts. 19/26). Keep employment-decision records for 4 years where California FEHA applies, and 3 years for Colorado. Otherwise use the shortest period consistent with purpose and consent, stated to the candidate (Jordan requires the duration in consent). Delete or anonymise afterwards.
16. **Maintain an EU-style technical file now:** intended purpose, risk register, data governance and bias examination, accuracy metrics, human-oversight design, instructions for use for employers, and post-market monitoring plan. It doubles as the Saudi DPIA (automated decisions and new tech) and the CPPA risk assessment.

**Candidate rights and transparency**
17. **Pre-start notice (Arabic/English, plain language):**
   - AI use and its role
   - the competencies assessed
   - that a human decides
   - data categories, retention, storage country and cross-border transfers (including LLM API processing)
   - controller identity
   - how to request an accommodation, an alternative process, human review, an explanation, access and correction.
   Collect explicit, purpose-specific consent where Saudi or Jordanian law requires it. The AI interviewer or coach must say it is an AI (EU Art. 50).
18. **Explanation and review on request:** for any adverse outcome, provide the main factors (competency ratings with evidence) and the AI's role. Offer human reconsideration within a set timeframe (Colorado 30-day notice; EU Art. 86; CPPA appeal). Give candidates competency-level feedback, not rankings against others.

**Accessibility**
19. **WCAG 2.2 AA throughout**, including RTL/LTR and screen-reader testing in Arabic and English, keyboard alternatives to drag interactions (2.5.7), target size (2.5.8), and no cognitive-test CAPTCHAs in login (3.3.8). Timing is off by default for open answers. Where a time limit is essential, document why and offer extensions on request. Allow pause and resume. Accommodated sessions are not flagged to employers.

**Data separation and residency**
20. **Hard wall between growth and hiring:** separate storage or tenancy and access controls. No employer visibility of self-growth data unless the individual makes a granular, revocable opt-in with a preview. Contract bans on using growth outputs for employment decisions. No reuse of growth data to train or norm hiring models without new consent. Audit every cross-mode access.
21. **Data residency by tenant:** a KSA region option (in anticipation of the draft PDPL localisation rule) and a documented transfer basis for each LLM sub-processor. A Jordanian DPO is needed if Jordan operations transfer databases abroad or process sensitive data as a core activity.
22. **Jurisdiction switches:** at invitation time, record candidate and employer locations and switch on the right duties: NYC 10-day notice, Illinois notice, Colorado (from 1 January 2027) adverse-action notice, CPPA (from 1 January 2027) opt-out or appeal, EU Art. 26(7) worker-representative information for employee assessments, and Saudi explicit consent.

### Gaps
- The numeric thresholds above (0.3 SD variant drift, kappa targets, counterfactual tolerance) are suggested defaults, not sourced standards. They should be set and validated by the methodology team, ideally with an I-O psychologist.
- Retention periods for the GCC are not fixed by statute in the sources reviewed. Legal counsel should set them per jurisdiction.
