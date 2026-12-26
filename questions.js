const QUESTIONS = [
  {
    "id": 1,
    "chapter": 1,
    "question": "A 72-year-old inpatient is less interactive than yesterday. Urine output has fallen, heart rate and respiratory rate have risen, and creatinine has increased. Temperature is 37.4 C. What is the most appropriate first response?",
    "options": {
      "A": "Perform immediate ABCDE reassessment and check bedside glucose.",
      "B": "Request a repeat creatinine before assessing new respiratory and mental changes.",
      "C": "Treat the near-normal temperature as reassuring despite the change in function.",
      "D": "Start a renal workup without reviewing immediate oxygenation and perfusion."
    },
    "answer": "A",
    "explanation": "The change from baseline, reduced urine output, altered interaction, tachycardia, tachypnea, and rising creatinine require prompt bedside reassessment. The chapter's case uses a repeated ABCDE assessment and bedside glucose, followed by focused investigation and response monitoring. One reassuring-looking measurement cannot override the whole trend.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 2,
    "chapter": 1,
    "question": "A patient reports that a prescribed beta-blocker was stopped because of fatigue, but the admission medication list still shows it as active. Which step best addresses the discrepancy?",
    "options": {
      "A": "Use the electronic active-medication list as the sole record of home doses.",
      "B": "Reconcile actual home use with prescriptions and the current plan.",
      "C": "Restart the beta-blocker from the chart without clarifying why it was stopped.",
      "D": "Check the discharge prescription but defer asking what the patient actually takes."
    },
    "answer": "B",
    "explanation": "The chapter distinguishes the recorded list from actual use and describes unintended withdrawal as a possible contributor to deterioration. Medication reconciliation checks what the patient takes and resolves discrepancies before the plan is finalized.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 3,
    "chapter": 1,
    "question": "A clinician is writing a one-sentence problem representation for a patient with new shortness of breath. Which content makes it most useful for diagnostic reasoning?",
    "options": {
      "A": "List all historical diagnoses before defining the current respiratory syndrome.",
      "B": "State the newest laboratory values without time course or key examination findings.",
      "C": "Context, time course, syndrome, defining findings, and main risk.",
      "D": "Commit to a final diagnosis before comparing plausible alternatives."
    },
    "answer": "C",
    "explanation": "The chapter defines a focused problem representation as a short summary that turns the history into a clinical question. Context, time course, syndrome, defining findings, and principal risk help the team test a differential.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 4,
    "chapter": 1,
    "question": "An older adult has chest pain and a seemingly plausible musculoskeletal explanation. How should the initial differential be organized?",
    "options": {
      "A": "Prioritize dangerous fitting diagnoses, then refine by probability.",
      "B": "Choose the most likely benign cause before assessing immediate threats.",
      "C": "Order broad testing without identifying which result could change care.",
      "D": "Rank causes by frequency while leaving out uncommon time-critical diagnoses."
    },
    "answer": "A",
    "explanation": "The chapter recommends ranking the differential by urgency and then probability. The goal is to identify dangerous possibilities consistent with the presentation and state what evidence would increase or decrease concern, rather than testing indiscriminately.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 5,
    "chapter": 1,
    "question": "A patient becomes acutely confused after missing meals during admission. Which immediate bedside test can identify a reversible metabolic cause?",
    "options": {
      "A": "Serum sodium from the next routine laboratory draw.",
      "B": "A urine toxicology screen obtained after the immediate examination.",
      "C": "A blood count to assess anemia as the first bedside measurement.",
      "D": "A bedside glucose measurement."
    },
    "answer": "D",
    "explanation": "The chapter calls for bedside glucose in confusion or unexplained deterioration because hypoglycemia can be identified and treated promptly. It is part of a wider safety assessment, not a substitute for examining the patient.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 6,
    "chapter": 1,
    "question": "A screening test is positive in a patient with a low pretest probability of disease. What is the safest interpretation?",
    "options": {
      "A": "Treat the positive screening result as a definitive diagnosis before confirmation.",
      "B": "Interpret and confirm it in context because false positives are more likely.",
      "C": "Dismiss the result because low pretest probability makes disease impossible.",
      "D": "Estimate risk only from the test’s sensitivity without considering specificity."
    },
    "answer": "B",
    "explanation": "The chapter explains that a positive screening result is less trustworthy when disease is less likely before testing, because false positives form a larger proportion of positive results. Interpretation must consider the patient, setting, and test use.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 7,
    "chapter": 1,
    "question": "A handoff says only 'monitor closely' for a patient whose oxygen requirement has been rising. What change would make the instruction safer?",
    "options": {
      "A": "List the current oxygen flow without specifying what change requires action.",
      "B": "Describe earlier treatment without naming the active concern or next review.",
      "C": "Name the active problem, treatment, change to watch, and escalation trigger.",
      "D": "Ask the next shift to use its own threshold for escalating respiratory decline."
    },
    "answer": "C",
    "explanation": "The chapter recommends a structured handoff with the current syndrome, relevant background, active treatment, and a specific contingency. Explicit escalation triggers are more actionable than a vague request to monitor.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 8,
    "chapter": 1,
    "question": "A patient's creatinine is 1.8 mg/dL. Which additional information is most useful before deciding whether the value signals a new problem?",
    "options": {
      "A": "Prior creatinine trend, clinical condition, urine output, and medicines.",
      "B": "The laboratory reference interval without a prior result or clinical trend.",
      "C": "An isolated estimated filtration rate without the patient’s baseline value.",
      "D": "A repeat creatinine without assessing urine output, perfusion, or drug exposure."
    },
    "answer": "A",
    "explanation": "The chapter contrasts a creatinine rising from 0.9 with a long-standing value of 1.8. Trends and the bedside picture, including urine output, perfusion, and medicines, determine the significance of an isolated result.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 9,
    "chapter": 1,
    "question": "A team begins treatment for suspected infection but has not defined success. Which plan best measures response?",
    "options": {
      "A": "Use fever resolution as the only sign of response despite organ dysfunction.",
      "B": "Use a repeat white-cell count without reassessing the bedside condition.",
      "C": "Continue treatment until discharge before defining a target or review point.",
      "D": "Set measurable perfusion, oxygen, source-control, and functional targets."
    },
    "answer": "D",
    "explanation": "The chapter connects each treatment to a measurable target. For infection, it names perfusion, oxygen need, source control, and eating as examples. Reassessment is needed to determine whether the plan is helping.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 10,
    "chapter": 1,
    "question": "A patient and family have heard a new ward plan, but the team is unsure they understood the uncertainty and warning signs. Which communication step is most useful?",
    "options": {
      "A": "Provide printed instructions without checking how the patient interprets them.",
      "B": "Use teach-back for the plan, uncertainty, and warning signs.",
      "C": "Ask the family to agree to the plan without inviting the patient’s explanation.",
      "D": "Record the working diagnosis without explaining when to report a change."
    },
    "answer": "B",
    "explanation": "The chapter recommends explaining what is known, what remains uncertain, what comes next, and what should be reported. Teach-back checks whether the patient understood the plan. The documented contingency supports the next clinician as well.",
    "domain": "clinical_reasoning"
  },
  {
    "id": 11,
    "chapter": 2,
    "question": "A clinician asks, 'Is this drug good for heart failure?' Which revision makes the question most useful for finding applicable evidence?",
    "options": {
      "A": "Search for any article naming the drug without defining the patient group.",
      "B": "Specify population, treatment, comparison, and patient-important outcome.",
      "C": "Ask only whether a guideline mentions the drug, regardless of outcome.",
      "D": "Compare laboratory changes without naming the treatment or comparator."
    },
    "answer": "B",
    "explanation": "A focused evidence question states who is being treated, what is compared, and which meaningful outcome is sought. The chapter contrasts this structure with an overly broad drug question.",
    "domain": "evidence_communication"
  },
  {
    "id": 12,
    "chapter": 2,
    "question": "A large trial reports a statistically significant change in a laboratory surrogate, but no improvement in symptoms or hospitalization. What is the most appropriate appraisal?",
    "options": {
      "A": "Treat the surrogate change as sufficient proof of patient benefit.",
      "B": "Discard the study solely because clinical outcomes did not improve.",
      "C": "Check applicability and patient-important outcomes before using the result.",
      "D": "Apply the result to every patient without checking eligibility or follow-up."
    },
    "answer": "C",
    "explanation": "The chapter's appraisal sequence asks whether a study fits the patient and whether it improves outcomes that matter to patients. Statistical significance in a surrogate does not establish clinical benefit by itself.",
    "domain": "evidence_communication"
  },
  {
    "id": 13,
    "chapter": 2,
    "question": "For the same stated follow-up period, a treatment lowers event risk from 2% to 1%. What is the absolute risk reduction?",
    "options": {
      "A": "1 percentage point.",
      "B": "2 percentage points.",
      "C": "50 percentage points.",
      "D": "0.5 percentage point."
    },
    "answer": "A",
    "explanation": "The absolute reduction is 2% minus 1%, or one percentage point. The 50% figure is the relative reduction. The time horizon and event definition must remain the same when effects are compared.",
    "domain": "evidence_communication"
  },
  {
    "id": 14,
    "chapter": 2,
    "question": "A benefit is reported over five years and a harm over one year. What should be done before presenting the two numbers as a direct trade-off?",
    "options": {
      "A": "Compare the figures directly because both express treatment effects.",
      "B": "Convert only the benefit into a relative effect and leave harm unchanged.",
      "C": "Present the benefit but omit the harm because its follow-up is shorter.",
      "D": "Align outcome definitions, time horizons, and baseline risk."
    },
    "answer": "D",
    "explanation": "The chapter warns that numbers needed to treat and harm should be presented with compatible endpoints and time periods. Baseline risk also changes how the absolute benefit and harm apply to an individual.",
    "domain": "evidence_communication"
  },
  {
    "id": 15,
    "chapter": 2,
    "question": "Two reasonable treatment options differ in burden and risk, and the patient's priorities could change which is preferable. What approach best supports a decision?",
    "options": {
      "A": "Recommend the easier option without discussing the patient’s competing priorities.",
      "B": "Explain trade-offs, elicit priorities, check understanding, and document.",
      "C": "Transfer the choice to the patient without explaining likely benefits and harms.",
      "D": "Delay any plan until one option is proven preferable for every patient."
    },
    "answer": "B",
    "explanation": "Shared decision making combines clinical evidence with the patient's values when more than one reasonable option exists. The clinician still makes a recommendation when one option is clearly preferable or urgent action is needed.",
    "domain": "evidence_communication"
  },
  {
    "id": 16,
    "chapter": 2,
    "question": "A patient can choose a meal but cannot explain the purpose, risks, or alternatives of a complex procedure. How should capacity for that procedure be assessed?",
    "options": {
      "A": "Assess understanding, appreciation, reasoning, and choice for this decision.",
      "B": "Infer capacity for the procedure from the ability to choose a meal.",
      "C": "Treat capacity as a permanent global trait rather than a decision-specific ability.",
      "D": "Use the expressed choice alone without checking understanding and reasoning."
    },
    "answer": "A",
    "explanation": "The chapter describes decision-specific capacity and notes that delirium, medicines, pain, sleep loss, and metabolic illness may affect it. If capacity is lacking, the team follows the applicable legal decision process and known patient values.",
    "domain": "evidence_communication"
  },
  {
    "id": 17,
    "chapter": 2,
    "question": "A proposed screening test detects a disease early, but the team has no path for confirming a positive result or offering useful treatment. What is the key concern?",
    "options": {
      "A": "Assume earlier detection improves outcomes even if no treatment can follow.",
      "B": "Use the positive-test count as the primary measure of screening benefit.",
      "C": "Early detection may cause harm without an effective follow-up pathway.",
      "D": "Focus on test sensitivity without accounting for downstream procedures."
    },
    "answer": "C",
    "explanation": "The chapter requires an important detectable disease, a beneficial early intervention, acceptable test performance, and a clear follow-up pathway. Screening can also cause false positives, overdiagnosis, anxiety, and procedure harms.",
    "domain": "evidence_communication"
  },
  {
    "id": 18,
    "chapter": 2,
    "question": "A test result is unlikely to change treatment whether it is positive or negative. What is the strongest reason to reconsider ordering the test?",
    "options": {
      "A": "Order the test to increase data collection even if management is unchanged.",
      "B": "Treat a technically accurate result as necessary despite no decision impact.",
      "C": "Assume a positive result will justify more testing without specifying benefit.",
      "D": "It may add burden without improving the clinical decision."
    },
    "answer": "D",
    "explanation": "The chapter recommends testing when a plausible result changes management. A test that cannot change the plan may add burden or false reassurance without helping the patient.",
    "domain": "evidence_communication"
  },
  {
    "id": 19,
    "chapter": 2,
    "question": "A guideline recommendation is based mainly on healthier trial participants than the frail patient being treated. What is the best response?",
    "options": {
      "A": "Check the date, population, evidence, and patient-specific benefit and harm.",
      "B": "Apply the recommendation unchanged despite major differences in frailty.",
      "C": "Reject the entire guideline because one patient differs from the trial group.",
      "D": "Use recommendation strength as a substitute for reviewing evidence certainty."
    },
    "answer": "A",
    "explanation": "Guidelines support consistent care but need patient-level application. The chapter distinguishes recommendation strength from evidence certainty and highlights populations often excluded from trials.",
    "domain": "evidence_communication"
  },
  {
    "id": 20,
    "chapter": 2,
    "question": "Early tests do not show a heart attack, but observation is still needed because other causes have not been excluded. How should this be explained to the patient?",
    "options": {
      "A": "Describe the negative early tests as proof that all serious causes are excluded.",
      "B": "Explain current findings, remaining risks, next checks, and warning signs.",
      "C": "Mention observation but withhold the reason or planned reassessment.",
      "D": "Give a final benign label while the differential remains open."
    },
    "answer": "B",
    "explanation": "The chapter recommends honest, actionable communication about uncertainty. It also calls for documenting the options discussed, the patient's understanding, and the contingency plan.",
    "domain": "evidence_communication"
  },
  {
    "id": 21,
    "chapter": 3,
    "question": "A 61-year-old smoker requests a 'full body check' and reports new breathlessness on stairs. Which plan best combines the current symptom with prevention?",
    "options": {
      "A": "Order broad screening before evaluating new exertional breathlessness.",
      "B": "Assess dyspnea and risk, offer cessation support, and plan indicated screening.",
      "C": "Focus on smoking prevention and defer the active symptom to a later visit.",
      "D": "Investigate dyspnea but omit tobacco treatment and indicated prevention follow-up."
    },
    "answer": "B",
    "explanation": "The chapter's case treats new breathlessness as a clinical problem and prioritizes tobacco, cardiovascular risk, blood-pressure follow-up, and appropriate screening. A focused plan avoids incidental findings from indiscriminate testing.",
    "domain": "prevention"
  },
  {
    "id": 22,
    "chapter": 3,
    "question": "An adult who smokes is ready to make a quit attempt next month. What offer is more useful than advice alone?",
    "options": {
      "A": "Offer cessation advice once without arranging a plan or return contact.",
      "B": "Use a screening scan as the main cessation intervention.",
      "C": "Offer counseling, cessation medicine, a quit plan, and follow-up.",
      "D": "Set a quit date without discussing support or a safe medication option."
    },
    "answer": "C",
    "explanation": "The chapter recommends asking about use and prior attempts, then offering counseling and medication when appropriate, with a concrete quit date and follow-up. This is consistent with the USPSTF recommendation for nonpregnant adults who use tobacco.",
    "domain": "prevention"
  },
  {
    "id": 23,
    "chapter": 3,
    "question": "A patient drinks heavily every day and plans to stop suddenly after discharge. What additional assessment is important before finalizing the plan?",
    "options": {
      "A": "Assess drinking pattern and withdrawal risk, then make a safe plan.",
      "B": "Check liver enzymes but omit quantity, prior withdrawal, and current symptoms.",
      "C": "Recommend immediate abrupt cessation without assessing withdrawal danger.",
      "D": "Discuss alcohol harms but leave the postdischarge safety plan unspecified."
    },
    "answer": "A",
    "explanation": "The chapter calls for a nonjudgmental assessment of quantity, pattern, harms, and withdrawal risk. Abrupt cessation after heavy daily use can cause dangerous withdrawal, so a safe plan needs more than brief advice.",
    "domain": "prevention"
  },
  {
    "id": 24,
    "chapter": 3,
    "question": "An adult with chronic kidney and lung disease has an uncertain vaccine history. What is the best way to plan immunization?",
    "options": {
      "A": "Use remembered childhood doses as the complete adult immunization record.",
      "B": "Choose vaccines from age alone without reviewing kidney or lung disease.",
      "C": "Defer every vaccine because chronic illness may alter the schedule.",
      "D": "Check records and current risk-based vaccine guidance."
    },
    "answer": "D",
    "explanation": "The chapter emphasizes record review and individual factors rather than assumptions. Adult vaccine schedules change, so the exact schedule must be checked against current recommendations at clinical review and publication.",
    "domain": "prevention"
  },
  {
    "id": 25,
    "chapter": 3,
    "question": "An older patient is offered a cancer screening test but would be unable or unwilling to complete follow-up testing or treatment. Which issue should be discussed first?",
    "options": {
      "A": "Whether the patient would pursue useful follow-up after a positive test.",
      "B": "Choose the test with the highest detection rate regardless of the next step.",
      "C": "Apply age-based screening rules without discussing treatment preferences.",
      "D": "Repeat the test at shorter intervals despite inability to follow up positives."
    },
    "answer": "A",
    "explanation": "The chapter links screening benefit to age, risk, life expectancy, prior results, and willingness to act on an abnormal result. A test without a feasible or desired follow-up pathway can impose harm without meaningful benefit.",
    "domain": "prevention"
  },
  {
    "id": 26,
    "chapter": 3,
    "question": "A stool-based colorectal screening test is positive. What makes the screening process complete rather than merely documented?",
    "options": {
      "A": "Repeat the stool test and treat a later negative result as closure.",
      "B": "Tell the patient to arrange follow-up without a named responsible clinician.",
      "C": "Arrange and track the indicated diagnostic follow-up.",
      "D": "Record the positive result but defer a diagnostic pathway while asymptomatic."
    },
    "answer": "C",
    "explanation": "The chapter stresses closing the loop after an abnormal screening result. The next diagnostic step needs a planned pathway, named responsibility, and documentation of completion or an informed refusal.",
    "domain": "prevention"
  },
  {
    "id": 27,
    "chapter": 3,
    "question": "An adult has moderately elevated blood pressure, dyslipidemia, diabetes, and tobacco exposure. What is the best way to frame cardiovascular prevention?",
    "options": {
      "A": "Base the plan on a single office pressure without considering other risks.",
      "B": "Use combined risk and patient goals to choose achievable prevention steps.",
      "C": "Use a risk score as a guarantee of an individual outcome.",
      "D": "Focus on LDL reduction while leaving tobacco and diabetes unaddressed."
    },
    "answer": "B",
    "explanation": "The chapter emphasizes interacting risk factors, an appropriate risk tool, realistic lifestyle changes, and a benefit-harm discussion rather than a decision from one isolated number.",
    "domain": "prevention"
  },
  {
    "id": 28,
    "chapter": 3,
    "question": "An older patient falls without a fracture. Which response best reduces the chance of another fall?",
    "options": {
      "A": "Evaluate fracture risk but omit the circumstances and causes of the fall.",
      "B": "Review footwear alone despite dizziness or sedating medicines.",
      "C": "Address home hazards while deferring mobility, orthostasis, and vision review.",
      "D": "Assess orthostasis, mobility, vision, cognition, medicines, and home risks."
    },
    "answer": "D",
    "explanation": "The chapter treats a fall as a signal for a multifactorial assessment even when no fracture occurred. Reviewing sedating medicines, orthostasis, function, and home risks can reveal modifiable causes.",
    "domain": "prevention"
  },
  {
    "id": 29,
    "chapter": 4,
    "question": "A 62-year-old woman has an office blood pressure of 154/90 mm Hg during a painful visit. Previous readings were normal. What most appropriately establishes whether she has sustained hypertension?",
    "options": {
      "A": "Start one first-line agent now and judge the diagnosis from treatment response",
      "B": "Repeat standardized measurement and obtain home readings",
      "C": "Repeat the pressure once during today's painful visit and use that value alone",
      "D": "Order an aldosterone-renin ratio before confirming a persistent elevation"
    },
    "answer": "B",
    "explanation": "Pain and measurement conditions can transiently raise pressure; standardized repeat and home or ambulatory readings clarify persistence.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 30,
    "chapter": 4,
    "question": "A 39-year-old man has hypertension despite three appropriately chosen drugs, including a diuretic, and repeatedly low potassium. Which cause should be investigated first?",
    "options": {
      "A": "Renovascular hypertension with worsening kidney function after renin-angiotensin blockade",
      "B": "Catecholamine excess associated with episodic headaches, sweating, and palpitations",
      "C": "Obstructive sleep apnea associated with loud snoring and daytime sleepiness",
      "D": "Primary aldosteronism"
    },
    "answer": "D",
    "explanation": "Resistant hypertension with hypokalemia is a targeted clue to primary aldosteronism rather than a reason for an untargeted secondary workup.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 31,
    "chapter": 4,
    "question": "A patient taking an angiotensin receptor blocker becomes pregnant. What is the most appropriate medication response?",
    "options": {
      "A": "Stop the drug and choose a pregnancy-compatible regimen promptly",
      "B": "Stop antihypertensive treatment until after delivery even if pressure remains high",
      "C": "Continue the current blocker while arranging routine review next month",
      "D": "Reduce the blocker dose but continue it through pregnancy"
    },
    "answer": "A",
    "explanation": "Renin-angiotensin system blockade can harm the fetus, so treatment must be changed while blood pressure remains monitored.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 32,
    "chapter": 4,
    "question": "A 74-year-old patient develops lightheadedness on standing after a diuretic increase, with new hyponatremia. What should the clinician assess before adding another antihypertensive?",
    "options": {
      "A": "Request echocardiography to exclude new systolic heart failure before reviewing medicines",
      "B": "Repeat an office blood pressure without measuring the standing pressure",
      "C": "Orthostatic vitals, volume status, and the diuretic regimen",
      "D": "Increase the diuretic because dizziness suggests persistent congestion"
    },
    "answer": "C",
    "explanation": "The symptoms and sodium change may reflect diuretic-related volume depletion; reassessment is safer than treating the resulting measurement in isolation.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 33,
    "chapter": 4,
    "question": "A 55-year-old with blood pressure 216/112 mm Hg has confusion and acute kidney injury. Which feature changes this from severe asymptomatic hypertension to hypertensive emergency?",
    "options": {
      "A": "Systolic pressure above 200 mm Hg in a patient without acute symptoms",
      "B": "The presence of acute target-organ injury",
      "C": "Persistent high home readings documented over the preceding month",
      "D": "Coexisting dyslipidemia and diabetes without acute organ findings"
    },
    "answer": "B",
    "explanation": "New encephalopathy and kidney injury signify acute organ threat and require monitored syndrome-specific treatment.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 34,
    "chapter": 4,
    "question": "A man with a prior myocardial infarction has elevated LDL despite improved diet. What is the strongest reason to prioritize intensive LDL lowering?",
    "options": {
      "A": "A low HDL concentration that should be corrected before LDL is addressed",
      "B": "The latest isolated LDL reading rather than his vascular history",
      "C": "The assumption that dietary change has no benefit after infarction",
      "D": "He has established atherosclerotic cardiovascular disease"
    },
    "answer": "D",
    "explanation": "Prior infarction places him in a secondary-prevention group at high recurrence risk; lifestyle work continues alongside indicated medication.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 35,
    "chapter": 4,
    "question": "A patient started a statin one week ago and now reports severe weakness and cola-colored urine. What is the safest immediate evaluation?",
    "options": {
      "A": "Increase the statin dose because weakness may reflect undertreatment",
      "B": "Pause the statin and recheck only the lipid concentration in six months",
      "C": "Attribute the dark urine to dehydration without assessing muscle or kidney injury",
      "D": "Check creatine kinase, kidney function, and interacting medicines"
    },
    "answer": "D",
    "explanation": "Marked weakness and dark urine raise concern for serious muscle injury, unlike nonspecific mild myalgia.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 36,
    "chapter": 4,
    "question": "A patient with uncontrolled diabetes has very high triglycerides and epigastric pain. Which complication must be considered urgently?",
    "options": {
      "A": "Diabetic ketoacidosis caused directly by circulating triglycerides",
      "B": "Acute pancreatitis",
      "C": "Acute coronary syndrome caused directly by triglyceride elevation",
      "D": "Aortic stenosis accelerated by the current lipid concentration"
    },
    "answer": "B",
    "explanation": "Severe hypertriglyceridemia, particularly with poor glycemic control, can precipitate pancreatitis.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 37,
    "chapter": 4,
    "question": "A patient with diabetes and a 20-minute episode of unilateral arm weakness now has a normal examination and blood pressure 178/96 mm Hg. What is the next priority?",
    "options": {
      "A": "Arrange a routine primary-care review of cardiovascular risk next month",
      "B": "Urgent stroke assessment with brain and vascular evaluation",
      "C": "Rapidly lower the pressure before assessing the transient neurologic deficit",
      "D": "Request outpatient physical therapy because the weakness has resolved"
    },
    "answer": "B",
    "explanation": "A resolved focal deficit may be a transient ischemic attack and warrants urgent neurovascular evaluation before long-term risk counseling.",
    "domain": "cardiovascular_risk"
  },
  {
    "id": 38,
    "chapter": 5,
    "question": "A 69-year-old woman with diabetes has nausea, dyspnea, and vague chest pressure. Which initial test should be obtained promptly despite the atypical presentation?",
    "options": {
      "A": "Exercise stress testing before obtaining a resting cardiac tracing",
      "B": "Coronary calcium scoring to classify the immediate emergency",
      "C": "A fasting lipid profile as the first test for the current symptoms",
      "D": "Twelve-lead ECG"
    },
    "answer": "D",
    "explanation": "Acute coronary syndrome may present without classic pain in patients with diabetes; prompt ECG is part of initial stability assessment.",
    "domain": "acute_cardiology"
  },
  {
    "id": 39,
    "chapter": 5,
    "question": "A patient has abrupt tearing chest pain radiating to the back, unequal arm pressures, and a new focal deficit. What competing emergency should guide immediate imaging and treatment decisions?",
    "options": {
      "A": "Pulmonary embolism suggested primarily by pleuritic pain and leg swelling",
      "B": "Acute pericarditis suggested by positional pain and a friction rub",
      "C": "Aortic dissection",
      "D": "Acute coronary syndrome without another explanation for pulse asymmetry"
    },
    "answer": "C",
    "explanation": "Pain pattern, pulse or pressure asymmetry, and neurologic findings strongly suggest acute aortic pathology.",
    "domain": "acute_cardiology"
  },
  {
    "id": 40,
    "chapter": 5,
    "question": "A man with suspected ACS is alert, oxygen saturation 98% on room air, and no aspirin allergy. Which initial treatment is appropriate?",
    "options": {
      "A": "Discharge after a single negative troponin because saturation is normal",
      "B": "Give supplemental oxygen at high flow despite normal saturation",
      "C": "Aspirin while monitoring and obtaining serial evaluation",
      "D": "Start fibrinolysis before confirming an ST-elevation syndrome"
    },
    "answer": "C",
    "explanation": "Aspirin is indicated when ACS is suspected and no contraindication exists; normal saturation does not call for routine oxygen.",
    "domain": "acute_cardiology"
  },
  {
    "id": 41,
    "chapter": 5,
    "question": "A patient presents 30 minutes after chest pain onset with a normal initial ECG and high-sensitivity troponin. What is the best interpretation?",
    "options": {
      "A": "One normal early troponin excludes evolving myocardial injury",
      "B": "Serial ECG and troponin assessment remain necessary",
      "C": "A normal initial ECG establishes a noncardiac source of pain",
      "D": "Outpatient stress testing is sufficient despite ongoing symptoms"
    },
    "answer": "B",
    "explanation": "Early tests may precede detectable myocardial injury or dynamic ECG changes, so timing and serial findings matter.",
    "domain": "acute_cardiology"
  },
  {
    "id": 42,
    "chapter": 5,
    "question": "A patient with ongoing ischemic chest pain has ST elevation in contiguous leads. What is the immediate priority?",
    "options": {
      "A": "Urgent reperfusion pathway activation",
      "B": "Wait for a later troponin rise before calling the reperfusion team",
      "C": "Treat symptom relief as proof that the ST elevation has resolved",
      "D": "Schedule elective stress imaging after the current episode"
    },
    "answer": "A",
    "explanation": "Compatible symptoms and ST elevation require urgent reperfusion, generally primary percutaneous coronary intervention when available.",
    "domain": "acute_cardiology"
  },
  {
    "id": 43,
    "chapter": 5,
    "question": "A patient with chest pain has rising troponin and new T-wave inversions but no ST elevation. Which factor most strongly supports early invasive evaluation?",
    "options": {
      "A": "Improvement after an antacid despite persistent dynamic ECG changes",
      "B": "A previously low LDL value despite a rising troponin",
      "C": "Dynamic ischemic findings",
      "D": "The initial normal ECG despite later T-wave inversion"
    },
    "answer": "C",
    "explanation": "Dynamic ECG changes and biomarker rise identify a higher-risk non-ST-elevation syndrome.",
    "domain": "acute_cardiology"
  },
  {
    "id": 44,
    "chapter": 5,
    "question": "A patient with pleuritic pain, tachycardia, hypoxemia, and unilateral leg swelling arrives as ACS is considered. Which diagnosis should be assessed in parallel?",
    "options": {
      "A": "Acute pericarditis associated with positional pain and diffuse ECG changes",
      "B": "Pulmonary embolism",
      "C": "Pneumothorax associated with unilateral absent breath sounds",
      "D": "Aortic dissection associated with pulse asymmetry and tearing back pain"
    },
    "answer": "B",
    "explanation": "The combination of pleuritic symptoms, hypoxemia, and leg swelling raises concern for venous thromboembolism.",
    "domain": "acute_cardiology"
  },
  {
    "id": 45,
    "chapter": 5,
    "question": "A patient with possible ACS has significant chronic kidney disease. Which consideration should shape antithrombotic and invasive planning?",
    "options": {
      "A": "Bleeding risk and renal function",
      "B": "Lipid concentration as the primary determinant of anticoagulant dosing",
      "C": "Pain reproducibility without accounting for serial ECG and troponin",
      "D": "Chronologic age as the only factor in the invasive decision"
    },
    "answer": "A",
    "explanation": "Renal function and bleeding risk affect anticoagulant selection, dosing, and procedural planning.",
    "domain": "acute_cardiology"
  },
  {
    "id": 46,
    "chapter": 5,
    "question": "A woman with diabetes has exertional tightness that recurs on walking in hospital; her second troponin rises after a normal first result. What is the best conclusion?",
    "options": {
      "A": "The dynamic findings warrant urgent cardiology assessment",
      "B": "Treat the nausea as evidence for a gastrointestinal cause despite troponin rise",
      "C": "Interpret the troponin rise as incidental without reviewing its time course",
      "D": "Use the normal first ECG and troponin to exclude current ACS"
    },
    "answer": "A",
    "explanation": "Recurrent ischemic symptoms and a rising troponin change risk assessment despite reassuring initial results.",
    "domain": "acute_cardiology"
  },
  {
    "id": 47,
    "chapter": 6,
    "question": "A patient has orthopnea, elevated jugular venous pressure, edema, and warm extremities. Which bedside description is most accurate?",
    "options": {
      "A": "Congested with clear evidence of systemic low perfusion",
      "B": "Euvolemic because pulmonary crackles have not been described",
      "C": "Congested with preserved peripheral perfusion",
      "D": "Low-output and volume-depleted despite elevated jugular pressure"
    },
    "answer": "C",
    "explanation": "Congestion and perfusion are separate bedside axes; the findings support congestion without evidence of low output.",
    "domain": "heart_failure"
  },
  {
    "id": 48,
    "chapter": 6,
    "question": "A patient with chronic heart failure worsens after missing diuretics and developing fever. What should the assessment include beyond restoring diuresis?",
    "options": {
      "A": "Attribute all deterioration to missed doses without checking for another trigger",
      "B": "Search for infection and other precipitants",
      "C": "Restart medicines without reviewing recent fever or possible infection",
      "D": "Treat fever as an unrelated symptom until after discharge"
    },
    "answer": "B",
    "explanation": "Decompensation often has multiple contributors, including infection, arrhythmia, ischemia, and medication access problems.",
    "domain": "heart_failure"
  },
  {
    "id": 49,
    "chapter": 6,
    "question": "A patient with pulmonary edema is hypoxemic and working hard to breathe but is alert and protecting the airway. Which support may reduce work of breathing while treatment begins?",
    "options": {
      "A": "Selected noninvasive ventilation",
      "B": "Sedation to ease distress before assessing airway protection",
      "C": "Immediate intubation without a monitored trial of appropriate support",
      "D": "Diuretic treatment alone while deferring support for severe hypoxemia"
    },
    "answer": "A",
    "explanation": "Noninvasive ventilation can support selected patients with acute pulmonary edema while the cause and congestion are treated.",
    "domain": "heart_failure"
  },
  {
    "id": 50,
    "chapter": 6,
    "question": "A hospitalized patient receives intravenous loop diuretic for congestion. Which set of observations best judges response and safety?",
    "options": {
      "A": "Repeat lung auscultation but omit urine output and kidney assessment",
      "B": "Use the administered diuretic dose as the sole measure of response",
      "C": "Rely on weight alone without reviewing pressure or oxygen need",
      "D": "Track urine output, congestion, perfusion, and kidney function"
    },
    "answer": "D",
    "explanation": "Decongestion must be balanced against hypotension and kidney injury using serial clinical and laboratory measures.",
    "domain": "heart_failure"
  },
  {
    "id": 51,
    "chapter": 6,
    "question": "A patient with heart failure is hypotensive, cool, confused, and oliguric despite edema. What is the most appropriate next step?",
    "options": {
      "A": "Increase outpatient loop diuretic dosing and delay reassessment",
      "B": "Judge perfusion from oxygen saturation without considering urine output",
      "C": "Urgent monitored assessment for low-output state",
      "D": "Attribute confusion to age and treat congestion on a routine ward plan"
    },
    "answer": "C",
    "explanation": "Cool extremities, altered mentation, and low urine output signal poor perfusion requiring urgent senior evaluation.",
    "domain": "heart_failure"
  },
  {
    "id": 52,
    "chapter": 6,
    "question": "An otherwise stable patient with HFrEF is prescribed only a loop diuretic. Which medication plan addresses disease-modifying therapy when tolerated?",
    "options": {
      "A": "Use a loop diuretic alone because it relieves symptoms",
      "B": "Assess suitability for four foundational drug classes",
      "C": "Replace medication treatment with long-term oxygen if saturation is normal",
      "D": "Defer all beta-blocker discussion despite stable hemodynamics"
    },
    "answer": "B",
    "explanation": "Renin-angiotensin pathway therapy, evidence-based beta-blocker, mineralocorticoid receptor antagonist, and SGLT2 inhibitor are foundational in eligible HFrEF patients.",
    "domain": "heart_failure"
  },
  {
    "id": 53,
    "chapter": 6,
    "question": "A patient with HFrEF develops potassium elevation and worsening kidney function during therapy adjustment. What is the best response?",
    "options": {
      "A": "Review renal function, potassium, volume, and drug regimen before titration",
      "B": "Increase the renin-angiotensin pathway drug despite rising potassium",
      "C": "Escalate all four classes simultaneously before evaluating the laboratory change",
      "D": "Stop every disease-modifying drug permanently after one abnormal test"
    },
    "answer": "A",
    "explanation": "Guideline therapy should be individualized and adjusted using pressure, kidney function, potassium, and tolerability.",
    "domain": "heart_failure"
  },
  {
    "id": 54,
    "chapter": 6,
    "question": "A woman with preserved EF, atrial fibrillation, obesity, and edema reports worsening dyspnea. Which plan best matches the syndrome?",
    "options": {
      "A": "Use an HFrEF protocol without addressing the patient's atrial fibrillation",
      "B": "Treat the arrhythmia while disregarding congestion and blood pressure",
      "C": "Treat edema as isolated venous disease without evaluating heart failure",
      "D": "Control congestion and address pressure, rhythm, and comorbidities"
    },
    "answer": "D",
    "explanation": "HFpEF management includes congestion control and treatment of rhythm and contributing conditions.",
    "domain": "heart_failure"
  },
  {
    "id": 55,
    "chapter": 6,
    "question": "A man with HFrEF has low pressure, cool toes, elevated JVP, and crackles after stopping diuretics. Which clinical tension requires close monitoring?",
    "options": {
      "A": "Remove volume rapidly without monitoring renal function or blood pressure",
      "B": "Treat low pressure as reassuring because pulmonary crackles are present",
      "C": "Need to relieve congestion while preserving perfusion",
      "D": "Delay assessment of perfusion until after edema has completely resolved"
    },
    "answer": "C",
    "explanation": "Congestion with low perfusion makes aggressive unmonitored diuresis hazardous; pressure and kidney response must guide therapy.",
    "domain": "heart_failure"
  },
  {
    "id": 56,
    "chapter": 7,
    "question": "A patient with palpitations is hypotensive and confused. What is the first principle of management?",
    "options": {
      "A": "Arrange ambulatory rhythm monitoring before addressing current hypotension",
      "B": "Immediate rhythm assessment and stabilization",
      "C": "Treat palpitations as anxiety while postponing a 12-lead ECG",
      "D": "Complete a full family history before assessing perfusion and consciousness"
    },
    "answer": "B",
    "explanation": "Hemodynamic instability makes prompt ECG-guided evaluation and treatment the priority.",
    "domain": "rhythm_valve"
  },
  {
    "id": 57,
    "chapter": 7,
    "question": "A patient with new atrial fibrillation asks why stroke risk is discussed even though palpitations are mild. What is the best explanation?",
    "options": {
      "A": "AF can cause embolic stroke despite mild symptoms",
      "B": "Stroke risk is determined only by how often palpitations are noticed",
      "C": "Bleeding risk makes embolic-risk assessment unnecessary",
      "D": "A normal resting rate eliminates atrial thromboembolic risk"
    },
    "answer": "A",
    "explanation": "Stroke prevention is based on embolic risk and balanced with bleeding risk, not just symptom burden.",
    "domain": "rhythm_valve"
  },
  {
    "id": 58,
    "chapter": 7,
    "question": "A patient with atrial fibrillation developed fever and recent heavy alcohol use. Which parallel assessment is appropriate?",
    "options": {
      "A": "Treat fever first and defer stroke prevention until another visit",
      "B": "Choose a rhythm drug before checking QT interval and electrolyte status",
      "C": "Assume recent alcohol use fully explains the arrhythmia without further evaluation",
      "D": "Search for reversible triggers while planning rate or rhythm and stroke prevention"
    },
    "answer": "D",
    "explanation": "Treating infection, alcohol exposure, thyroid disease, and electrolyte disturbances can reduce triggers while core AF decisions continue.",
    "domain": "rhythm_valve"
  },
  {
    "id": 59,
    "chapter": 7,
    "question": "A patient faints without warning while exercising and has a family history of sudden death. Which disposition is safest?",
    "options": {
      "A": "Classify the episode as vasovagal solely because recovery was rapid",
      "B": "Discharge with a routine monitor despite exertional onset and family history",
      "C": "Urgent cardiac evaluation and monitoring",
      "D": "Attribute the faint to dehydration without reviewing an ECG"
    },
    "answer": "C",
    "explanation": "Exertional syncope and family history of sudden death are high-risk features for structural or arrhythmic disease.",
    "domain": "rhythm_valve"
  },
  {
    "id": 60,
    "chapter": 7,
    "question": "A witness describes prolonged confusion and tongue biting after a collapse. Which interpretation is most appropriate?",
    "options": {
      "A": "Diagnose arrhythmia from the witness account without an ECG",
      "B": "Consider seizure or another non-syncopal cause",
      "C": "Classify the event as orthostatic despite the prolonged confusion",
      "D": "Treat the tongue bite as proof of benign reflex syncope"
    },
    "answer": "B",
    "explanation": "A prolonged postictal state and tongue biting are clues against simple syncope and require alternate evaluation.",
    "domain": "rhythm_valve"
  },
  {
    "id": 61,
    "chapter": 7,
    "question": "A 78-year-old taking a new diuretic reports dizziness immediately after standing. What basic examination helps test the suspected mechanism?",
    "options": {
      "A": "Orthostatic vital signs",
      "B": "Order prolonged ambulatory ECG before checking a standing blood pressure",
      "C": "Obtain exercise oximetry instead of assessing the postural symptom",
      "D": "Use a resting cuff value alone to rule out medication-related orthostasis"
    },
    "answer": "A",
    "explanation": "Medication review and orthostatic measurements are core elements when positional cerebral hypoperfusion is suspected.",
    "domain": "rhythm_valve"
  },
  {
    "id": 62,
    "chapter": 7,
    "question": "A 76-year-old has exertional syncope and angina with a harsh right-upper-sternal systolic murmur radiating to the carotids. Which structural lesion should be evaluated promptly?",
    "options": {
      "A": "Hypertrophic cardiomyopathy, particularly if the murmur changes with loading",
      "B": "Mitral regurgitation presenting with a holosystolic apical murmur",
      "C": "Pulmonary hypertension presenting with prominent right-sided findings",
      "D": "Aortic stenosis"
    },
    "answer": "D",
    "explanation": "The age, exertional symptoms, and murmur location and radiation point toward clinically significant aortic stenosis.",
    "domain": "rhythm_valve"
  },
  {
    "id": 63,
    "chapter": 7,
    "question": "A patient develops fever and a new murmur with embolic skin findings. What is the appropriate priority?",
    "options": {
      "A": "Attribute the murmur to chronic valve disease without evaluating the fever",
      "B": "Start antibiotics before obtaining feasible blood cultures in a stable patient",
      "C": "Urgent evaluation for infective endocarditis",
      "D": "Investigate only the skin lesions while delaying the cardiac assessment"
    },
    "answer": "C",
    "explanation": "Fever, new murmur, and embolic findings raise concern for endocarditis and require urgent diagnostic and treatment planning.",
    "domain": "rhythm_valve"
  },
  {
    "id": 64,
    "chapter": 7,
    "question": "A woman faints on stairs after vomiting illness; ECG shows prolonged QT, potassium is low, and she takes a QT-prolonging antiemetic. What is the safest action?",
    "options": {
      "A": "Continue the antiemetic and observe until another episode occurs",
      "B": "Monitor, stop the QT-active drug, and correct electrolytes",
      "C": "Discharge after a single normal rhythm strip without correcting potassium",
      "D": "Treat the prolonged QT solely by increasing the diuretic dose"
    },
    "answer": "B",
    "explanation": "Acquired QT prolongation plus hypokalemia and syncope creates a preventable ventricular arrhythmia risk.",
    "domain": "rhythm_valve"
  },
  {
    "id": 65,
    "chapter": 8,
    "question": "A 61-year-old with atrial fibrillation has sudden painful, pale, cool foot with absent pulses and new numbness. What is the immediate priority?",
    "options": {
      "A": "Urgent vascular pathway activation and anticoagulation assessment",
      "B": "Schedule an outpatient arterial study after symptoms have stabilized",
      "C": "Begin a walking program before assessing threatened limb viability",
      "D": "Treat the foot as venous disease without documenting arterial signals"
    },
    "answer": "A",
    "explanation": "Sudden ischemic signs threaten limb viability and require prompt vascular evaluation and restoration of flow.",
    "domain": "vascular_vte"
  },
  {
    "id": 66,
    "chapter": 8,
    "question": "A patient with diabetes has nocturnal foot pain and a new nonhealing toe ulcer. What does this pattern suggest?",
    "options": {
      "A": "Intermittent claudication without limb-threatening features",
      "B": "Peripheral neuropathy alone despite ischemic rest pain and tissue loss",
      "C": "Acute venous thrombosis as the sole cause of the chronic ulcer",
      "D": "Advanced limb ischemia requiring urgent vascular assessment"
    },
    "answer": "D",
    "explanation": "Rest pain and tissue loss are features of chronic limb-threatening ischemia rather than uncomplicated claudication.",
    "domain": "vascular_vte"
  },
  {
    "id": 67,
    "chapter": 8,
    "question": "A smoker with exertional calf pain relieved by rest has diminished pedal pulses. Which long-term intervention reduces cardiovascular and limb risk?",
    "options": {
      "A": "Antibiotic treatment despite no wound or signs of infection",
      "B": "Pain relief alone without addressing tobacco and atherosclerotic risk",
      "C": "Smoking cessation and atherosclerotic risk treatment",
      "D": "Prolonged inactivity in place of walking therapy and risk reduction"
    },
    "answer": "C",
    "explanation": "Peripheral artery disease signals systemic atherosclerotic risk; tobacco cessation, statin, pressure, and diabetes care matter.",
    "domain": "vascular_vte"
  },
  {
    "id": 68,
    "chapter": 8,
    "question": "A patient has sudden back pain, hypotension, and a pulsatile abdominal mass. Which emergency should be prioritized?",
    "options": {
      "A": "Acute mesenteric ischemia without an abdominal vascular finding",
      "B": "Ruptured abdominal aortic aneurysm",
      "C": "Renal colic as the sole explanation for shock and a pulsatile mass",
      "D": "Aortic dissection without considering aneurysm rupture"
    },
    "answer": "B",
    "explanation": "The combination strongly suggests aneurysmal rupture and demands immediate resuscitation, imaging or surgical action as appropriate.",
    "domain": "vascular_vte"
  },
  {
    "id": 69,
    "chapter": 8,
    "question": "A stable 42-year-old with low clinical pretest probability for PE is negative on all eight PERC criteria, including normal heart rate and oxygen saturation, no unilateral leg swelling, and no estrogen use. What is the best next step?",
    "options": {
      "A": "No further PE testing is needed under the validated rule-out pathway",
      "B": "Order CT pulmonary angiography despite a low-risk, PERC-negative assessment",
      "C": "Order a D-dimer even though a validated very-low-risk pathway is negative",
      "D": "Use a negative chest radiograph to complete the PE rule-out"
    },
    "answer": "A",
    "explanation": "PERC is used only after low clinical pretest probability; when all eight criteria are negative, additional PE testing is generally unnecessary.",
    "domain": "vascular_vte"
  },
  {
    "id": 70,
    "chapter": 8,
    "question": "A patient has high clinical probability of PE with hypoxemia and tachycardia. Which testing strategy is most appropriate?",
    "options": {
      "A": "Use a negative D-dimer as the sole exclusion test despite high probability",
      "B": "Observe for spontaneous improvement before definitive testing",
      "C": "Use a normal ECG to rule out a clinically important embolus",
      "D": "Obtain definitive imaging while stabilizing the patient"
    },
    "answer": "D",
    "explanation": "D-dimer is not a safe rule-out test in a high-probability presentation.",
    "domain": "vascular_vte"
  },
  {
    "id": 71,
    "chapter": 8,
    "question": "A patient with unilateral swollen leg has a negative initial ultrasound but clinical suspicion remains high. What should the team consider?",
    "options": {
      "A": "Exclude thrombosis from one limited negative study despite persistent high suspicion",
      "B": "Substitute a D-dimer for follow-up imaging after high suspicion persists",
      "C": "Repeat or extended venous imaging according to the diagnostic pathway",
      "D": "Treat the swelling as cellulitis without examining venous causes"
    },
    "answer": "C",
    "explanation": "Early or limited ultrasound may miss thrombosis; persistent high suspicion warrants a structured repeat assessment.",
    "domain": "vascular_vte"
  },
  {
    "id": 72,
    "chapter": 8,
    "question": "A patient with confirmed DVT has active gastrointestinal bleeding and severe thrombocytopenia. What must change before routine anticoagulation?",
    "options": {
      "A": "Start standard full-dose anticoagulation before evaluating the active bleed",
      "B": "Individualized bleeding and thrombosis management with specialist input",
      "C": "Use compression alone as definitive treatment for a likely proximal clot",
      "D": "Ignore the platelet result because DVT has already been diagnosed"
    },
    "answer": "B",
    "explanation": "Active bleeding and severe thrombocytopenia complicate anticoagulation and require an individualized plan.",
    "domain": "vascular_vte"
  },
  {
    "id": 73,
    "chapter": 8,
    "question": "A patient with confirmed VTE asks why follow-up includes review of prior surgery, immobility, cancer, estrogen use, and earlier clots. What decision does this inform?",
    "options": {
      "A": "Cause and duration or intensity of anticoagulation",
      "B": "Select treatment duration from the D-dimer level alone",
      "C": "Use the first three days of symptoms as the sole determinant of duration",
      "D": "Assume all unprovoked clots need the same indefinite regimen regardless of bleeding risk"
    },
    "answer": "A",
    "explanation": "Provoking factors and recurrence or bleeding risk shape the long-term treatment plan.",
    "domain": "vascular_vte"
  },
  {
    "id": 74,
    "chapter": 9,
    "question": "A 24-year-old has episodic wheeze with exercise and nighttime cough; spirometry demonstrates variable airflow obstruction. Which finding best supports asthma over fixed obstruction?",
    "options": {
      "A": "Persistent obstruction without a bronchodilator response on repeated testing",
      "B": "Symptoms restricted to a single upper-respiratory infection",
      "C": "Isolated exercise dyspnea without variable airflow measurements",
      "D": "Significant variability and bronchodilator responsiveness"
    },
    "answer": "D",
    "explanation": "Variable symptoms and reversible airflow limitation support asthma, though the full clinical context matters.",
    "domain": "airway_disease"
  },
  {
    "id": 75,
    "chapter": 9,
    "question": "A patient with acute asthma is increasingly quiet, exhausted, and confused despite less audible wheeze. How should this change be interpreted?",
    "options": {
      "A": "Reduced wheeze suggests improving airflow even as alertness falls",
      "B": "The oxygen reading can establish recovery without assessing ventilation",
      "C": "Possible impending ventilatory failure",
      "D": "Exhaustion is expected after bronchodilators and needs no immediate reassessment"
    },
    "answer": "C",
    "explanation": "A silent chest and altered mental status may signal critically reduced airflow and exhaustion, requiring immediate escalation.",
    "domain": "airway_disease"
  },
  {
    "id": 76,
    "chapter": 9,
    "question": "A 33-year-old with asthma can speak only in short phrases and has saturation 92% on room air. What treatment is appropriate while monitoring response?",
    "options": {
      "A": "Increase reliever frequency at home and defer systemic treatment",
      "B": "Give oxygen, repeated bronchodilators, and systemic corticosteroid",
      "C": "Give oxygen alone because the saturation is the central problem",
      "D": "Start an inhaled maintenance controller as the sole acute treatment"
    },
    "answer": "B",
    "explanation": "Speech limitation, work of breathing, and low saturation warrant acute bronchodilation, corticosteroid, oxygen titration, and serial assessment.",
    "domain": "airway_disease"
  },
  {
    "id": 77,
    "chapter": 9,
    "question": "A patient needs a reliever several times daily after repeated asthma visits. What should discharge planning prioritize?",
    "options": {
      "A": "Controller therapy, inhaler technique, and a written action plan",
      "B": "Increase reliever supply and defer controller review until another attack",
      "C": "Advise trigger avoidance without reassessing the anti-inflammatory regimen",
      "D": "Rely on verbal instructions without checking inhaler technique or follow-up"
    },
    "answer": "A",
    "explanation": "Frequent reliever use indicates inadequate long-term control; technique, adherence, anti-inflammatory treatment, and follow-up reduce recurrence.",
    "domain": "airway_disease"
  },
  {
    "id": 78,
    "chapter": 9,
    "question": "A patient with COPD has increased sputum and dyspnea but also pleuritic pain and fever. What should assessment include?",
    "options": {
      "A": "Escalate inhaled maintenance therapy without evaluating the new fever",
      "B": "Attribute the pleuritic pain to baseline obstruction without examination",
      "C": "Start home oxygen without confirming chronic qualifying hypoxemia",
      "D": "Pneumonia and other exacerbation triggers"
    },
    "answer": "D",
    "explanation": "Exacerbation symptoms require severity assessment and evaluation for pneumonia or other causes.",
    "domain": "airway_disease"
  },
  {
    "id": 79,
    "chapter": 9,
    "question": "A patient with COPD has three exacerbations in one year and continues to smoke. Which prevention plan addresses risks beyond today's bronchodilator treatment?",
    "options": {
      "A": "Prescribe home oxygen based on dyspnea rather than measured hypoxemia",
      "B": "Treat recurrent exacerbations with a standing antibiotic course",
      "C": "Smoking cessation, vaccination, rehabilitation, and inhaler review",
      "D": "Focus on acute inhaler dosing while postponing tobacco treatment and rehabilitation"
    },
    "answer": "C",
    "explanation": "Exacerbation prevention includes tobacco treatment, vaccination, rehabilitation, and optimized inhaled therapy.",
    "domain": "airway_disease"
  },
  {
    "id": 80,
    "chapter": 9,
    "question": "A smoker with COPD asks whether long-term oxygen treats breathlessness even if resting oxygenation is normal. What is the best answer?",
    "options": {
      "A": "Provide home oxygen when walking is uncomfortable despite normal gas exchange",
      "B": "Reserve home oxygen for documented chronic severe hypoxemia",
      "C": "Use daytime breathlessness alone to establish long-term oxygen eligibility",
      "D": "Treat home oxygen as a substitute for cessation and inhaler optimization"
    },
    "answer": "B",
    "explanation": "Home oxygen benefit is tied to documented chronic severe hypoxemia, not breathlessness alone.",
    "domain": "airway_disease"
  },
  {
    "id": 81,
    "chapter": 9,
    "question": "A patient repeatedly uses the wrong inhaler technique and cannot afford the prescribed device. What should be addressed before discharge?",
    "options": {
      "A": "Demonstrate technique and make an accessible medication plan",
      "B": "Increase the prescribed inhaler dose without watching the patient use it",
      "C": "Document nonadherence without asking about access or device technique",
      "D": "Substitute an expensive device without checking whether it can be obtained"
    },
    "answer": "A",
    "explanation": "Technique and access affect control and are clinical discharge issues.",
    "domain": "airway_disease"
  },
  {
    "id": 82,
    "chapter": 9,
    "question": "A patient recovering from an asthma exacerbation asks when to seek urgent help next time. What is the best response?",
    "options": {
      "A": "Use verbal reassurance but omit specific worsening and emergency signs",
      "B": "Rely on peak-flow readings without discussing symptoms or medicine changes",
      "C": "Advise waiting for the next scheduled visit even if speech becomes limited",
      "D": "Provide a written action plan with symptom thresholds and emergency signs"
    },
    "answer": "D",
    "explanation": "A tailored written plan connects early worsening, medicine changes, and emergency symptoms.",
    "domain": "airway_disease"
  },
  {
    "id": 83,
    "chapter": 10,
    "question": "A patient with pneumonia has new confusion, low blood pressure, hypoxemia, and cannot swallow medicines. What most strongly guides site-of-care decision?",
    "options": {
      "A": "The extent of opacity on one chest image without considering physiology",
      "B": "Age and chronic conditions without checking current blood pressure or oxygenation",
      "C": "Physiologic instability and ability to receive treatment",
      "D": "The duration of cough rather than treatment tolerance and home support"
    },
    "answer": "C",
    "explanation": "Vital signs, oxygen needs, organ function, and home support determine care setting more than radiograph appearance.",
    "domain": "respiratory_infection"
  },
  {
    "id": 84,
    "chapter": 10,
    "question": "A stable patient with suspected bacterial pneumonia and no resistant-organism risk asks why routine broad cultures are not ordered. Which rationale is best?",
    "options": {
      "A": "Routine cultures are required before any outpatient pneumonia treatment",
      "B": "Cultures are most useful when results could change therapy",
      "C": "A sputum culture can replace assessment of clinical severity",
      "D": "Cultures should be deferred in severe disease until antibiotics have failed"
    },
    "answer": "B",
    "explanation": "Microbiologic testing should be targeted to severe disease, resistant risk, immune compromise, or nonresponse.",
    "domain": "respiratory_infection"
  },
  {
    "id": 85,
    "chapter": 10,
    "question": "A patient with pneumonia remains febrile and hypoxemic after three days of appropriate initial therapy. What is the best next step?",
    "options": {
      "A": "Reassess for resistance, complications, alternative diagnosis, or obstruction",
      "B": "Extend the same empirical course without checking for pleural complication",
      "C": "Treat the initial negative culture as proof that bacterial pneumonia was absent",
      "D": "Switch antibiotics by habit without reviewing oxygen need or imaging"
    },
    "answer": "A",
    "explanation": "Failure to improve at 48–72 hours calls for diagnostic and treatment reassessment.",
    "domain": "respiratory_infection"
  },
  {
    "id": 86,
    "chapter": 10,
    "question": "A patient coughs immediately after a witnessed aspiration but has no fever or persistent infiltrate. Which approach is most appropriate?",
    "options": {
      "A": "Treat every observed aspiration as bacterial pneumonia immediately",
      "B": "Start prolonged anaerobic coverage before reassessing for infection",
      "C": "Use an isolated cough to justify antibiotics despite rapid improvement",
      "D": "Observe for chemical pneumonitis before diagnosing bacterial pneumonia"
    },
    "answer": "D",
    "explanation": "An aspiration event may cause chemical injury without established bacterial pneumonia.",
    "domain": "respiratory_infection"
  },
  {
    "id": 87,
    "chapter": 10,
    "question": "A patient has weeks of cough, weight loss, night sweats, and upper-lobe infiltrates after close TB exposure. What infection-control step should occur now?",
    "options": {
      "A": "Use standard droplet precautions while waiting for sputum results",
      "B": "Delay isolation until a first smear becomes positive",
      "C": "Airborne precautions while diagnostic testing proceeds",
      "D": "Use a negative single chest radiograph to dismiss the exposure history"
    },
    "answer": "C",
    "explanation": "Meaningful suspicion for pulmonary TB calls for airborne isolation before confirmation.",
    "domain": "respiratory_infection"
  },
  {
    "id": 88,
    "chapter": 10,
    "question": "A symptomatic patient has one negative sputum smear for TB. What is the safest interpretation?",
    "options": {
      "A": "Treat the negative smear as proof of latent rather than active disease",
      "B": "Active TB is not excluded by one negative smear",
      "C": "Stop airborne precautions based solely on the first smear",
      "D": "Use the smear alone to choose a latent-TB regimen"
    },
    "answer": "B",
    "explanation": "Single-smear sensitivity is limited; ongoing suspicion requires appropriate additional testing and infection-control decisions.",
    "domain": "respiratory_infection"
  },
  {
    "id": 89,
    "chapter": 10,
    "question": "A patient with fever and pneumonia has a new moderate pleural effusion. What test can identify whether the fluid is infected and needs drainage?",
    "options": {
      "A": "Diagnostic thoracentesis with pleural fluid analysis",
      "B": "Repeat chest radiography alone to classify the pleural fluid",
      "C": "Use serum inflammatory markers to decide whether the effusion is an empyema",
      "D": "Start empiric diuresis without sampling a new unexplained moderate effusion"
    },
    "answer": "A",
    "explanation": "Pleural sampling can distinguish causes and identify complicated parapneumonic infection.",
    "domain": "respiratory_infection"
  },
  {
    "id": 90,
    "chapter": 10,
    "question": "A patient has frank pus in a pleural collection adjacent to pneumonia. Which treatment is required in addition to antibiotics?",
    "options": {
      "A": "Continue antibiotics alone and reassess the purulent collection after weeks",
      "B": "Use diuresis to reduce the infected pleural collection",
      "C": "Repeat diagnostic sampling without arranging source control",
      "D": "Pleural drainage"
    },
    "answer": "D",
    "explanation": "Empyema requires source control with drainage as well as antimicrobial treatment.",
    "domain": "respiratory_infection"
  },
  {
    "id": 91,
    "chapter": 10,
    "question": "A patient becomes more breathless after thoracentesis and has reduced breath sounds on that side. Which complication should be assessed promptly?",
    "options": {
      "A": "Worsening pneumonia on the treated side without evaluating the procedure",
      "B": "Reaccumulation of the original effusion without checking for an air leak",
      "C": "Procedure-related pneumothorax",
      "D": "Pulmonary embolism as the only explanation for abrupt postprocedure symptoms"
    },
    "answer": "C",
    "explanation": "Pneumothorax is a recognized pleural-procedure complication and should be evaluated with new postprocedure symptoms.",
    "domain": "respiratory_infection"
  },
  {
    "id": 92,
    "chapter": 11,
    "question": "A patient has progressive exertional dyspnea, dry cough, and basal crackles. They keep birds and recently began a new medication. What history is most useful for classifying possible interstitial lung disease?",
    "options": {
      "A": "A smoking history without reviewing new medication or bird exposure",
      "B": "Exposure and drug history plus connective-tissue symptoms",
      "C": "An infection history alone despite progressive dry cough and crackles",
      "D": "Cardiac risk factors without exposure and connective-tissue review"
    },
    "answer": "B",
    "explanation": "Occupational, animal, mold, medication, autoimmune, radiation, and family clues help distinguish ILD causes.",
    "domain": "respiratory_special"
  },
  {
    "id": 93,
    "chapter": 11,
    "question": "A patient with suspected ILD desaturates while walking despite normal resting saturation. Which assessment captures this clinically important deficit?",
    "options": {
      "A": "Exertional oxygen assessment",
      "B": "Resting saturation measured once after the patient has recovered",
      "C": "A lung-function result without exertional symptoms or gas-exchange assessment",
      "D": "A single chest radiograph without evaluating exercise-related desaturation"
    },
    "answer": "A",
    "explanation": "Activity can reveal gas-exchange impairment that is absent at rest.",
    "domain": "respiratory_special"
  },
  {
    "id": 94,
    "chapter": 11,
    "question": "A patient with known ILD develops sudden worsening and new opacities. Which approach is safest?",
    "options": {
      "A": "Begin antibiotics for every new opacity without reviewing embolic risk",
      "B": "Start high-dose immunosuppression before excluding infection or drug injury",
      "C": "Interpret acute dyspnea as inevitable ILD progression without checking heart failure",
      "D": "Evaluate infection, heart failure, embolism, drug injury, and exacerbation"
    },
    "answer": "D",
    "explanation": "Acute worsening has several competing causes with different treatments.",
    "domain": "respiratory_special"
  },
  {
    "id": 95,
    "chapter": 11,
    "question": "A patient with suspected PE is hypotensive and has right-heart strain. Which aspect makes this a high-risk presentation?",
    "options": {
      "A": "Mild hypoxemia without evidence of impaired circulation",
      "B": "An elevated D-dimer without shock or right-heart assessment",
      "C": "Hemodynamic instability",
      "D": "The presence of cough without a change in perfusion"
    },
    "answer": "C",
    "explanation": "Shock or persistent hypotension signals high-risk PE requiring stabilization and urgent reperfusion consideration.",
    "domain": "respiratory_special"
  },
  {
    "id": 96,
    "chapter": 11,
    "question": "A patient with confirmed PE remains hypotensive despite initial stabilization, but a recent intracranial hemorrhage makes thrombolytic drugs hazardous. What should happen next?",
    "options": {
      "A": "Give systemic fibrinolysis before discussing the intracranial hemorrhage",
      "B": "Urgent assessment for mechanical or surgical reperfusion",
      "C": "Choose catheter-directed fibrinolysis on the assumption that local delivery removes brain bleeding risk",
      "D": "Continue supportive care alone despite persistent shock and a confirmed embolus"
    },
    "answer": "B",
    "explanation": "Shock from PE can require reperfusion. Major intracranial bleeding risk makes both systemic and catheter-delivered lytic drugs hazardous, so a specialist team should assess nonlytic mechanical or surgical removal while providing supportive and anticoagulant care as safe.",
    "domain": "respiratory_special"
  },
  {
    "id": 97,
    "chapter": 11,
    "question": "A stable patient with confirmed PE asks why kidney function and active bleeding are reviewed before treatment. What is the reason?",
    "options": {
      "A": "They affect anticoagulant choice and safety",
      "B": "They determine the embolus location better than pulmonary imaging",
      "C": "They eliminate the need to review the provoking factor",
      "D": "They are relevant only after anticoagulation has ended"
    },
    "answer": "A",
    "explanation": "Anticoagulation is central to most PE care, but drug choice and bleeding safety depend on comorbid conditions.",
    "domain": "respiratory_special"
  },
  {
    "id": 98,
    "chapter": 11,
    "question": "A patient with systemic sclerosis has exertional desaturation, loud pulmonic S2, and an echo suggesting high right-heart pressure. What confirms and classifies pulmonary hypertension before targeted vasodilators?",
    "options": {
      "A": "Accept the echocardiographic pressure estimate as the final hemodynamic classification",
      "B": "Use the negative CT angiogram to exclude chronic pulmonary vascular disease",
      "C": "Select targeted vasodilator therapy from the exercise saturation alone",
      "D": "Right-heart catheterization at a pulmonary hypertension center"
    },
    "answer": "D",
    "explanation": "Echo raises suspicion but pulmonary hypertension subtype and hemodynamics require structured specialist assessment.",
    "domain": "respiratory_special"
  },
  {
    "id": 99,
    "chapter": 11,
    "question": "A patient with suspected pulmonary hypertension has edema, ascites, and low blood pressure. Which supportive treatment requires careful monitoring?",
    "options": {
      "A": "Give pulmonary vasodilators before classifying the hemodynamic cause",
      "B": "Increase diuresis without checking perfusion or kidney response",
      "C": "Diuretics for right-heart congestion",
      "D": "Treat the edema as left-sided failure without evaluating right-heart disease"
    },
    "answer": "C",
    "explanation": "Diuresis may relieve right-sided congestion, but pressure and renal function must be monitored closely.",
    "domain": "respiratory_special"
  },
  {
    "id": 100,
    "chapter": 12,
    "question": "A drowsy patient with COPD has oxygen saturation 93% on supplemental oxygen but rising CO2 and acidosis. Which failure is occurring?",
    "options": {
      "A": "Isolated oxygenation failure despite the rising carbon dioxide and acidosis",
      "B": "Ventilatory or hypercapnic respiratory failure",
      "C": "A stable chronic CO2 elevation without an acute ventilatory change",
      "D": "A normal ventilation state because supplemental oxygen maintains saturation"
    },
    "answer": "B",
    "explanation": "Satisfactory oxygen saturation does not establish adequate alveolar ventilation; rising CO2 with acidosis signifies ventilatory failure.",
    "domain": "respiratory_support"
  },
  {
    "id": 101,
    "chapter": 12,
    "question": "A patient with pneumonia has severe hypoxemia but normal CO2 clearance. Which respiratory failure component predominates?",
    "options": {
      "A": "Oxygenation failure",
      "B": "Primary ventilatory failure defined by rising carbon dioxide",
      "C": "Combined oxygenation and ventilatory failure despite normal CO2 clearance",
      "D": "Metabolic acidosis as the primary explanation for low arterial oxygen"
    },
    "answer": "A",
    "explanation": "Low oxygen with preserved carbon dioxide removal is predominantly hypoxemic failure.",
    "domain": "respiratory_support"
  },
  {
    "id": 102,
    "chapter": 12,
    "question": "A patient treated for a COPD exacerbation becomes less tachypneic but more somnolent. What should the clinician do?",
    "options": {
      "A": "Interpret the lower respiratory rate as recovery despite increasing drowsiness",
      "B": "Increase sedating medicine to reduce the visible breathing effort",
      "C": "Follow saturation alone rather than reassessing carbon dioxide retention",
      "D": "Reassess work of breathing and blood gas urgently"
    },
    "answer": "D",
    "explanation": "A quieter, tired patient may be losing ventilatory effort and accumulating CO2.",
    "domain": "respiratory_support"
  },
  {
    "id": 103,
    "chapter": 12,
    "question": "A breathless patient has normal oxygen saturation and no evidence of hypoxemia. What is the best rationale for avoiding routine oxygen?",
    "options": {
      "A": "Use oxygen as the primary treatment for dyspnea despite normal gas exchange",
      "B": "Assume normal saturation excludes pulmonary embolism or metabolic disease",
      "C": "Oxygen treats hypoxemia, while the cause of dyspnea still needs diagnosis",
      "D": "Replace diagnostic assessment with a trial of high-flow oxygen"
    },
    "answer": "C",
    "explanation": "Supplemental oxygen should be titrated to a documented oxygenation need while underlying causes are assessed.",
    "domain": "respiratory_support"
  },
  {
    "id": 104,
    "chapter": 12,
    "question": "A patient with chronic CO2 retention is also acutely hypoxemic. Which response is safest?",
    "options": {
      "A": "Withhold oxygen until carbon dioxide has returned to baseline",
      "B": "Titrate oxygen and monitor ventilation",
      "C": "Give a fixed high oxygen flow and assess ventilation only at discharge",
      "D": "Use the improved saturation as proof that ventilation is adequate"
    },
    "answer": "B",
    "explanation": "Hypoxemia requires treatment, with close monitoring for worsening hypercapnia and mental status changes.",
    "domain": "respiratory_support"
  },
  {
    "id": 105,
    "chapter": 12,
    "question": "A patient with COPD exacerbation and respiratory acidosis is alert, cooperative, and clearing secretions. Which support may avoid intubation when closely monitored?",
    "options": {
      "A": "Noninvasive ventilation",
      "B": "Use high-flow oxygen as a substitute for ventilatory support despite acidosis",
      "C": "Give a sedative to improve mask tolerance before assessing airway risk",
      "D": "Defer ventilatory support until mental status deteriorates"
    },
    "answer": "A",
    "explanation": "Noninvasive ventilation is effective in selected acute hypercapnic COPD presentations when airway protection and monitoring are adequate.",
    "domain": "respiratory_support"
  },
  {
    "id": 106,
    "chapter": 12,
    "question": "A patient with respiratory failure is vomiting repeatedly and cannot protect the airway. Which factor makes mask noninvasive ventilation unsafe?",
    "options": {
      "A": "A previous COPD diagnosis without current airway compromise",
      "B": "A need for repeat blood gas testing during treatment",
      "C": "Mild fever when the patient remains alert and cooperative",
      "D": "High aspiration risk and impaired airway protection"
    },
    "answer": "D",
    "explanation": "Vomiting and inability to protect the airway are major contraindications to noninvasive ventilation and prompt escalation planning.",
    "domain": "respiratory_support"
  },
  {
    "id": 107,
    "chapter": 12,
    "question": "A patient improves on noninvasive ventilation and asks why treatment for pneumonia must continue. What is the best answer?",
    "options": {
      "A": "Stop pneumonia therapy after the saturation normalizes on support",
      "B": "Assume positive pressure eliminates the underlying infection",
      "C": "Ventilatory support does not treat the underlying disease",
      "D": "Use the lower work of breathing as proof that antimicrobial treatment is complete"
    },
    "answer": "C",
    "explanation": "Ventilation is supportive; the cause of failure must be treated and response reassessed.",
    "domain": "respiratory_support"
  },
  {
    "id": 108,
    "chapter": 13,
    "question": "A hospitalized adult with suspected pneumonia becomes confused and oliguric even though temperature is normal. Which finding most strongly raises concern for sepsis?",
    "options": {
      "A": "Fever alone without a change in organ function or perfusion",
      "B": "Leukocytosis after steroids without a change in clinical state",
      "C": "A positive respiratory swab without a change in organ function",
      "D": "New confusion and oliguria accompanying the suspected infection"
    },
    "answer": "D",
    "explanation": "Sepsis can present as suspected infection with new organ dysfunction; normal temperature or white count does not exclude it.",
    "domain": "critical_care"
  },
  {
    "id": 109,
    "chapter": 13,
    "question": "A patient with suspected septic shock needs antimicrobials and cultures. How should cultures be timed?",
    "options": {
      "A": "Collect blood cultures promptly before antibiotics when this will not delay treatment",
      "B": "Start antibiotics first, then obtain cultures if hypotension persists after resuscitation",
      "C": "Delay antibiotics until preliminary culture growth helps choose the empiric regimen",
      "D": "Collect cultures only after the lactate result confirms a hypoperfusion syndrome"
    },
    "answer": "A",
    "explanation": "The chapter advises obtaining cultures first when this does not delay treatment; microbiology helps narrow therapy later.",
    "domain": "critical_care"
  },
  {
    "id": 110,
    "chapter": 13,
    "question": "A patient with septic shock and chronic heart failure remains hypotensive during initial crystalloid resuscitation. Which plan best balances perfusion and congestion?",
    "options": {
      "A": "Wait for lactate normalization with fluid alone before considering norepinephrine",
      "B": "Reassess dynamic fluid response and perfusion; add norepinephrine if shock persists",
      "C": "Give a fixed fluid volume without repeat lung or perfusion assessment before adding a pressor",
      "D": "Start a diuretic because heart failure precludes any initial crystalloid assessment"
    },
    "answer": "B",
    "explanation": "The 2026 Surviving Sepsis Campaign suggests initial crystalloid for septic shock with individualized volume and frequent reassessment; dynamic response and perfusion targets guide further fluid, while persistent hypotension or unstable shock warrants vasopressor support. Check MAP, mentation, capillary refill, urine output, oxygenation and lung findings; do not chase lactate normalization with fluid alone.",
    "domain": "critical_care"
  },
  {
    "id": 111,
    "chapter": 13,
    "question": "A patient remains hypotensive after volume assessment and has signs of poor perfusion. Which support does the chapter identify as the usual first vasopressor for septic shock?",
    "options": {
      "A": "Vasopressin alone before assessing the response to norepinephrine",
      "B": "Dobutamine alone to replace vasopressor support for hypotension",
      "C": "Norepinephrine infusion through monitored intravenous access",
      "D": "Dopamine infusion as the preferred initial pressor in all septic shock"
    },
    "answer": "C",
    "explanation": "The chapter names noradrenaline as the usual initial vasopressor after volume assessment and calls for monitored administration and timely escalation.",
    "domain": "critical_care"
  },
  {
    "id": 112,
    "chapter": 13,
    "question": "A patient has septic shock from a blocked urinary catheter and a distended bladder. What must accompany prompt antimicrobial therapy?",
    "options": {
      "A": "Broaden antimicrobial coverage and reassess the catheter after cultures are reported",
      "B": "Give an additional crystalloid bolus and leave catheter drainage unchanged",
      "C": "Order repeat urine cultures before checking the distended bladder and catheter",
      "D": "Relieve obstruction by checking and replacing the blocked catheter when indicated"
    },
    "answer": "D",
    "explanation": "The case shows that an obstructed urinary source requires both antimicrobials and source control; pressure and urine output improved after the blockage was relieved.",
    "domain": "critical_care"
  },
  {
    "id": 113,
    "chapter": 13,
    "question": "After initial sepsis treatment, a patient develops worsening pulmonary edema while blood pressure remains low. What is the best next principle?",
    "options": {
      "A": "Reassess fluid responsiveness, perfusion and congestion before giving more volume",
      "B": "Continue boluses while blood pressure is low, using that value as the response target",
      "C": "Begin diuresis immediately without reassessing circulation or respiratory status",
      "D": "Switch antibiotics because pulmonary edema establishes antimicrobial failure"
    },
    "answer": "A",
    "explanation": "The reassessment section warns that further fluid can worsen congestion; multiple perfusion and respiratory measures should guide the next step.",
    "domain": "critical_care"
  },
  {
    "id": 114,
    "chapter": 13,
    "question": "A patient is recovering from septic shock in the ICU but remains immobile and has a central catheter. Which daily reassessment best reduces preventable complications?",
    "options": {
      "A": "Keep all vascular access until shock treatment is complete regardless of need",
      "B": "Review catheter need, thrombosis prevention, pressure risk and nutrition each day",
      "C": "Continue deep sedation until antibiotics end and reassess devices at discharge",
      "D": "Use a daily lactate result as the primary substitute for bedside safety review"
    },
    "answer": "B",
    "explanation": "Recovery from shock also requires daily review of devices, thrombosis prevention, pressure injury risk and nutrition, as well as ongoing perfusion and infection care.",
    "domain": "critical_care"
  },
  {
    "id": 115,
    "chapter": 13,
    "question": "In a patient with suspected shock, which combination better indicates tissue hypoperfusion than a single cuff reading?",
    "options": {
      "A": "Use a single lactate value alone without repeating the bedside assessment",
      "B": "Use temperature and white count together to judge the shock trajectory",
      "C": "Integrate mentation, skin perfusion, capillary refill and urine output with pressure",
      "D": "Use mean arterial pressure alone to determine whether tissue perfusion is adequate"
    },
    "answer": "C",
    "explanation": "The chapter links mottling, confusion, low urine output, and poor peripheral perfusion with clinically important shock, even when a single pressure reading seems acceptable.",
    "domain": "critical_care"
  },
  {
    "id": 116,
    "chapter": 14,
    "question": "A 68-year-old man with chronic kidney disease has vomiting, orthostasis, a new creatinine rise, and recent ibuprofen use. What is the most useful immediate diagnostic approach?",
    "options": {
      "A": "Attribute the rise to ibuprofen alone and reassess after it is stopped",
      "B": "Give empiric fluid without checking for retention or pulmonary congestion",
      "C": "Assume chronic kidney disease explains the new change without an AKI review",
      "D": "Assess perfusion, medicines and obstruction alongside the creatinine trend"
    },
    "answer": "D",
    "explanation": "Acute kidney injury requires comparison with baseline and evaluation of perfusion, medication exposures, infection, and obstruction.",
    "domain": "kidney"
  },
  {
    "id": 117,
    "chapter": 14,
    "question": "A patient with acute kidney injury develops severe hyperkalemia with ECG changes despite initial stabilizing treatment. Which complication most strongly supports urgent kidney replacement assessment?",
    "options": {
      "A": "Persistent severe hyperkalemia despite appropriate medical treatment",
      "B": "A creatinine rise with stable electrolytes and preserved urine output",
      "C": "Stable chronic kidney disease with controlled fluid and potassium",
      "D": "Mild dependent edema without respiratory compromise or other symptoms"
    },
    "answer": "A",
    "explanation": "Refractory, life-threatening hyperkalemia is one of the urgent indications for kidney replacement; creatinine alone is insufficient.",
    "domain": "kidney"
  },
  {
    "id": 118,
    "chapter": 14,
    "question": "A patient with albuminuric chronic kidney disease starts an angiotensin receptor blocker. Which follow-up best balances possible kidney benefit with safety?",
    "options": {
      "A": "Follow blood pressure alone until the next annual kidney visit",
      "B": "Recheck creatinine and potassium after starting the ARB",
      "C": "Recheck albuminuria and LDL cholesterol without basic chemistry",
      "D": "Check hemoglobin and calcium but defer electrolyte assessment"
    },
    "answer": "B",
    "explanation": "The source identifies possible benefit of angiotensin blockade in selected proteinuric disease while requiring monitoring, especially with changing creatinine or potassium.",
    "domain": "kidney"
  },
  {
    "id": 119,
    "chapter": 14,
    "question": "A postoperative patient has produced 120 mL of urine over 8 hours, but the creatinine is unchanged from yesterday. Which interpretation is safest?",
    "options": {
      "A": "Attribute the low output to obstruction without checking catheter or bladder",
      "B": "Use the estimated GFR alone to decide whether the change is acute",
      "C": "Investigate oliguria as possible early AKI despite stable creatinine",
      "D": "Defer evaluation until creatinine rises above the laboratory reference interval"
    },
    "answer": "C",
    "explanation": "Acute changes in urine output can precede a measured creatinine rise; assess perfusion, exposures and obstruction now.",
    "domain": "kidney"
  },
  {
    "id": 120,
    "chapter": 14,
    "question": "A man with acute kidney injury has suprapubic fullness and no urine from his catheter for four hours. What bedside assessment is most directly useful?",
    "options": {
      "A": "Order renal ultrasonography before checking the catheter for a simple blockage",
      "B": "Measure urinary sodium before examining for lower-tract obstruction",
      "C": "Try an additional loop diuretic dose before assessing retention",
      "D": "Check catheter drainage and measure bladder volume at the bedside"
    },
    "answer": "D",
    "explanation": "The new distension and absent drainage make a postrenal problem plausible and immediately assessable.",
    "domain": "kidney"
  },
  {
    "id": 121,
    "chapter": 14,
    "question": "A patient develops vomiting and poor intake while taking an NSAID, an ARB and a diuretic. Creatinine rises and blood pressure falls. What medication decision belongs in the immediate AKI plan?",
    "options": {
      "A": "Review the drug combination and pause harmful exposures while correcting volume loss",
      "B": "Continue the NSAID and diuretic during volume replacement, then reassess creatinine after symptoms settle",
      "C": "Stop the ARB permanently without assessing volume, infection or obstruction",
      "D": "Treat dehydration alone and defer medication reconciliation until discharge"
    },
    "answer": "A",
    "explanation": "Hemodynamic kidney injury can be amplified by this drug combination; the drugs and doses need a contextual review alongside treatment of volume loss.",
    "domain": "kidney"
  },
  {
    "id": 122,
    "chapter": 14,
    "question": "Two adults have the same estimated GFR, but one has persistent substantial albuminuria and the other has none. Which finding changes kidney risk classification?",
    "options": {
      "A": "A normal serum sodium level makes albuminuria irrelevant to staging",
      "B": "Persistent albuminuria changes CKD risk classification at the same GFR",
      "C": "One normal blood pressure reading makes the kidney risks equivalent",
      "D": "The current medication count defines progression risk more than albumin loss"
    },
    "answer": "B",
    "explanation": "CKD assessment combines GFR and albuminuria with cause; albuminuria changes progression and cardiovascular risk.",
    "domain": "kidney"
  },
  {
    "id": 123,
    "chapter": 14,
    "question": "A patient with albuminuric CKD begins an ACE inhibitor. Which laboratory pair should be checked after initiation or titration?",
    "options": {
      "A": "Recheck only hemoglobin and serum calcium after initiation",
      "B": "Recheck only liver enzymes and fasting triglycerides after initiation",
      "C": "Recheck serum creatinine and potassium after ACE inhibitor initiation",
      "D": "Recheck only urinary albumin and LDL cholesterol after initiation"
    },
    "answer": "C",
    "explanation": "ACE inhibition may affect filtration and potassium; both require monitoring after treatment changes.",
    "domain": "kidney"
  },
  {
    "id": 124,
    "chapter": 14,
    "question": "A patient with type 2 diabetes and albuminuric CKD asks why an SGLT2 inhibitor was suggested despite near-target glucose. What is the best explanation?",
    "options": {
      "A": "The main purpose is to replace albuminuria testing with A1C monitoring",
      "B": "The main effect is improved glucose control in patients whose A1C remains high despite metformin",
      "C": "Treatment mainly prevents hypoglycemia in patients already near target",
      "D": "Eligible patients can gain kidney and cardiovascular protection beyond glucose lowering"
    },
    "answer": "D",
    "explanation": "SGLT2 treatment can be chosen for renal and cardiovascular protection in appropriate CKD, with eligibility and safety assessment.",
    "domain": "kidney"
  },
  {
    "id": 125,
    "chapter": 14,
    "question": "A patient with acute kidney injury has refractory pulmonary edema and hypoxemia despite appropriate medical treatment. Which next consultation is most urgent?",
    "options": {
      "A": "Request urgent kidney replacement assessment for refractory pulmonary edema",
      "B": "Continue diuretic escalation at home despite persistent hypoxemia",
      "C": "Plan an elective kidney biopsy before addressing respiratory failure",
      "D": "Repeat creatinine in two weeks to decide whether respiratory support is needed"
    },
    "answer": "A",
    "explanation": "Refractory fluid overload with respiratory compromise is an urgent clinical indication to assess kidney replacement, irrespective of a universal creatinine threshold.",
    "domain": "kidney"
  },
  {
    "id": 126,
    "chapter": 15,
    "question": "An older patient with heart failure has hypotension and edema. Which assessment best determines whether a fluid bolus is likely to help?",
    "options": {
      "A": "Use one serum sodium result alone as an estimate of intravascular volume",
      "B": "Assess perfusion, weight trend, intake and output, neck veins and lungs together",
      "C": "Use peripheral edema and weight gain alone to decide against a trial of fluid",
      "D": "Use orthostatic pressure alone to prescribe a large bolus despite congestion"
    },
    "answer": "B",
    "explanation": "Edema and dry skin can be misleading; fluid decisions require a whole-patient volume and perfusion assessment with a defined endpoint.",
    "domain": "electrolytes"
  },
  {
    "id": 127,
    "chapter": 15,
    "question": "A patient with severe hyperkalemia has a widened QRS complex. What is the first treatment priority while the cause is addressed?",
    "options": {
      "A": "Arrange dialysis first without stabilizing the ECG changes at the bedside",
      "B": "Use a potassium binder alone as the initial treatment for QRS widening",
      "C": "Stabilize the myocardium immediately, then shift and remove excess potassium",
      "D": "Give insulin and glucose first while waiting for a repeat ECG before calcium"
    },
    "answer": "C",
    "explanation": "ECG changes signal immediate arrhythmic risk; management includes membrane stabilization followed by shifting and removal of potassium.",
    "domain": "electrolytes"
  },
  {
    "id": 128,
    "chapter": 15,
    "question": "A patient has persistent hypokalemia despite potassium replacement and a low magnesium level. Which additional step is most relevant?",
    "options": {
      "A": "Increase potassium replacement alone without addressing the magnesium deficit",
      "B": "Stop potassium replacement while correcting magnesium despite persistent hypokalemia",
      "C": "Use a potassium-sparing diuretic without reviewing kidney function or medicines",
      "D": "Replace magnesium and reassess potassium, kidney function and ongoing losses"
    },
    "answer": "D",
    "explanation": "Magnesium deficiency can impede potassium correction, so both electrolytes and renal function need monitoring.",
    "domain": "electrolytes"
  },
  {
    "id": 129,
    "chapter": 15,
    "question": "A hypotensive patient with chronic kidney disease receives a small fluid bolus. Which result most directly indicates whether to continue the same strategy?",
    "options": {
      "A": "Reassess perfusion, oxygenation, lung findings and urine output after the bolus",
      "B": "Use the post-bolus blood pressure alone to infer fluid response without checking lungs or urine output",
      "C": "Continue the same bolus schedule based on the patient's age",
      "D": "Use yesterday's chest film as the main measure of response"
    },
    "answer": "A",
    "explanation": "The fluid prescription needs a defined endpoint and repeat assessment for both benefit and congestion.",
    "domain": "electrolytes"
  },
  {
    "id": 130,
    "chapter": 15,
    "question": "A patient has sodium of 125 mmol/L while taking a thiazide, and serum glucose is markedly elevated. What is the most useful next interpretation step?",
    "options": {
      "A": "Assume hyperglycemia has no effect on the measured sodium concentration",
      "B": "Interpret glucose, serum and urine osmolality, volume state and drug exposure",
      "C": "Treat the sodium concentration as a direct measure of total body sodium",
      "D": "Classify SIADH from sodium and thiazide exposure without checking osmolality"
    },
    "answer": "B",
    "explanation": "Hyperglycemia and water balance can alter sodium concentration; mechanism requires osmolality, volume and medication context.",
    "domain": "electrolytes"
  },
  {
    "id": 131,
    "chapter": 15,
    "question": "A patient with chronic hyponatremia develops a seizure. Which treatment principle is appropriate?",
    "options": {
      "A": "Correct to a normal sodium concentration immediately and recheck tomorrow",
      "B": "Wait for urine studies before treating the active neurologic emergency",
      "C": "Give urgent monitored partial correction and limit total correction in chronic disease",
      "D": "Give isotonic saline at a routine maintenance rate while monitoring for spontaneous seizure resolution"
    },
    "answer": "C",
    "explanation": "Severe neurologic symptoms require urgent monitored treatment; overcorrection of chronic hyponatremia risks osmotic demyelination.",
    "domain": "electrolytes"
  },
  {
    "id": 132,
    "chapter": 15,
    "question": "An adult with potassium of 7.1 mmol/L has a widening QRS complex. IV calcium is given. What is the essential next principle?",
    "options": {
      "A": "Repeat calcium alone because membrane stabilization clears serum potassium",
      "B": "Give a loop diuretic alone before checking renal function and volume state",
      "C": "Repeat calcium when the ECG changes recur, but defer strategies that shift or remove potassium",
      "D": "Follow calcium with potassium shift and removal plus repeat ECG and serum checks"
    },
    "answer": "D",
    "explanation": "Calcium stabilizes myocardium transiently but does not eliminate potassium; ongoing shift/removal and monitoring are required.",
    "domain": "electrolytes"
  },
  {
    "id": 133,
    "chapter": 15,
    "question": "A patient taking a loop diuretic has persistent hypokalemia despite replacement; magnesium is low and urinary potassium remains high. Why is potassium correction difficult?",
    "options": {
      "A": "Magnesium depletion promotes continued renal potassium loss despite supplementation",
      "B": "Low magnesium makes the serum potassium assay falsely low despite normal stores",
      "C": "The loop diuretic blocks all urinary potassium loss once serum magnesium falls",
      "D": "Magnesium deficiency prevents intestinal absorption of all oral potassium"
    },
    "answer": "A",
    "explanation": "Magnesium deficiency can promote renal potassium wasting and make hypokalemia refractory; the urine finding supports ongoing loss.",
    "domain": "electrolytes"
  },
  {
    "id": 134,
    "chapter": 15,
    "question": "An adult has pH 7.40, low bicarbonate and low arterial carbon dioxide. What is the safest interpretation?",
    "options": {
      "A": "Diagnose isolated respiratory acidosis from the low carbon dioxide value",
      "B": "Evaluate primary process, expected compensation and anion gap despite normal pH",
      "C": "Classify the result as normal because the pH is balanced, then repeat gases only if symptoms change",
      "D": "Diagnose isolated metabolic alkalosis from the low bicarbonate value"
    },
    "answer": "B",
    "explanation": "Primary changes, expected compensation and anion gap must be considered together; normal pH is not proof of normal acid–base physiology.",
    "domain": "electrolytes"
  },
  {
    "id": 135,
    "chapter": 16,
    "question": "A 70-year-old taking aspirin and an anticoagulant presents with melena, tachycardia, and a falling hemoglobin. What is the first priority?",
    "options": {
      "A": "Give a PPI and observe before repeating hemodynamic and hemoglobin measures",
      "B": "Reverse anticoagulation without assessing bleeding severity or indication",
      "C": "Stabilize circulation, obtain access and blood tests, and coordinate endoscopy",
      "D": "Schedule endoscopy before assessing shock or securing access for resuscitation"
    },
    "answer": "C",
    "explanation": "Hemodynamic assessment and measured resuscitation precede definitive endoscopic treatment in significant suspected upper gastrointestinal bleeding.",
    "domain": "gi_luminal"
  },
  {
    "id": 136,
    "chapter": 16,
    "question": "A patient with several weeks of dyspepsia now reports weight loss and progressive dysphagia. Which plan is most appropriate?",
    "options": {
      "A": "Use an H. pylori breath test alone before evaluating the dysphagia",
      "B": "Continue empiric acid suppression for months before assessing weight loss",
      "C": "Assign a functional diagnosis from the prior dyspepsia history alone",
      "D": "Evaluate progressive dysphagia and weight loss as alarm features promptly"
    },
    "answer": "D",
    "explanation": "Weight loss and dysphagia are alarm features that warrant evaluation; a functional label requires a safety check.",
    "domain": "gi_luminal"
  },
  {
    "id": 137,
    "chapter": 16,
    "question": "A hospitalized patient develops new frequent diarrhea after antibiotic exposure. Which test decision is best supported by the clinical context?",
    "options": {
      "A": "Assess new diarrhea for C. difficile and order symptom-appropriate testing",
      "B": "Order a molecular test on a formed stool after the diarrhea resolves",
      "C": "Attribute the symptoms to dietary intolerance before checking severity",
      "D": "Begin anti-inflammatory bowel therapy before considering infection"
    },
    "answer": "A",
    "explanation": "New diarrhea with antibiotic or health care exposure warrants appropriate C. difficile evaluation and severity assessment.",
    "domain": "gi_luminal"
  },
  {
    "id": 138,
    "chapter": 16,
    "question": "An adult with significant hematemesis is stabilized but may need red-cell transfusion during endoscopy. Which blood-bank preparation is most relevant now?",
    "options": {
      "A": "Rely on an old blood group entry without current sample verification",
      "B": "Obtain blood type and compatibility testing before a likely transfusion",
      "C": "Request a direct antiglobulin test to diagnose the bleeding lesion",
      "D": "Use a fecal occult-blood test to select compatible blood units"
    },
    "answer": "B",
    "explanation": "Blood typing and compatibility testing prepare for transfusion when substantial upper-GI bleeding is possible.",
    "domain": "gi_luminal"
  },
  {
    "id": 139,
    "chapter": 16,
    "question": "An adult with melena has stabilized after measured resuscitation. What is the most appropriate endoscopy plan?",
    "options": {
      "A": "Use PPI response alone to decide whether endoscopy can be deferred",
      "B": "Wait for melena to resolve before planning any endoscopic evaluation",
      "C": "Arrange timely inpatient endoscopy after stabilization and risk assessment",
      "D": "Proceed to endoscopy before correcting recurrent hypotension or airway risk"
    },
    "answer": "C",
    "explanation": "Guidelines place upper endoscopy after initial stabilization for admitted bleeds, with timing guided by risk and ongoing bleeding.",
    "domain": "gi_luminal"
  },
  {
    "id": 140,
    "chapter": 16,
    "question": "After endoscopic treatment of a bleeding peptic ulcer, which discharge review best reduces recurrence while protecting another condition?",
    "options": {
      "A": "Continue the same NSAID and antithrombotic regimen without ulcer review",
      "B": "Keep antithrombotics off indefinitely without reviewing vascular indication",
      "C": "Replace H. pylori testing with routine repeat transfusion at follow-up",
      "D": "Assess H. pylori and ulcerogenic drugs, then plan PPI and antithrombotic use"
    },
    "answer": "D",
    "explanation": "Secondary prevention requires addressing H. pylori and ulcerogenic drugs while balancing the original need for antithrombotic therapy.",
    "domain": "gi_luminal"
  },
  {
    "id": 141,
    "chapter": 16,
    "question": "A 66-year-old has new persistent dyspepsia but no weight loss, bleeding or dysphagia. Which initial investigation is generally recommended by the ACG/CAG age-based guidance?",
    "options": {
      "A": "Offer upper endoscopy to assess for organic upper-GI disease",
      "B": "Start long-term acid suppression without considering endoscopic evaluation",
      "C": "Order H. pylori serology as a substitute for age-based evaluation",
      "D": "Classify the symptoms as functional before completing the initial assessment"
    },
    "answer": "A",
    "explanation": "ACG/CAG generally suggests endoscopy for dyspepsia at age 60 or older; the threshold is separate from alarm-feature triage.",
    "domain": "gi_luminal"
  },
  {
    "id": 142,
    "chapter": 16,
    "question": "A patient completes H. pylori eradication treatment and asks how cure will be verified. Which plan follows current guidance?",
    "options": {
      "A": "Use symptom improvement at one month as the only evidence of eradication",
      "B": "Use breath or stool test after four weeks and appropriate acid-suppression washout",
      "C": "Check serum antibody one week after treatment while continuing the PPI",
      "D": "Perform a breath test the day after the antibiotic course while the patient continues the PPI"
    },
    "answer": "B",
    "explanation": "Test-of-cure should document eradication after the appropriate antibiotic and PPI/PCAB interval.",
    "domain": "gi_luminal"
  },
  {
    "id": 143,
    "chapter": 16,
    "question": "A hospitalized adult's watery diarrhea resolves before a stool sample is collected, but a molecular C. difficile test later returns positive on a formed specimen. What does the result establish?",
    "options": {
      "A": "Fulminant colitis because molecular positivity indicates severe disease",
      "B": "Exclusion of C. difficile carriage because the stool is now formed",
      "C": "Possible colonization; correlate the positive test with current diarrhea",
      "D": "Confirmed active CDI requiring treatment despite no ongoing diarrhea"
    },
    "answer": "C",
    "explanation": "A positive molecular test without compatible current symptoms can reflect colonization; test and treat the clinical syndrome.",
    "domain": "gi_luminal"
  },
  {
    "id": 144,
    "chapter": 16,
    "question": "A patient with known ulcerative colitis develops many bloody stools daily, tachycardia and dehydration. Which disposition is safest?",
    "options": {
      "A": "Begin an outpatient antispasmodic trial before assessing dehydration",
      "B": "Schedule elective colonoscopy in several months without acute review",
      "C": "Treat as uncomplicated irritable bowel symptoms at routine follow-up",
      "D": "Admit for monitored assessment of possible acute severe colitis"
    },
    "answer": "D",
    "explanation": "Systemic illness with frequent bloody stools can represent acute severe colitis requiring inpatient evaluation.",
    "domain": "gi_luminal"
  },
  {
    "id": 145,
    "chapter": 16,
    "question": "A patient with upper-GI bleeding is now stable but has coronary disease, chest discomfort and hemoglobin of 8.1 g/dL. How should transfusion be considered?",
    "options": {
      "A": "Assess ischemic symptoms and bleeding context rather than applying the routine stable threshold alone",
      "B": "Withhold red cells because the hemoglobin remains above the usual 7 g/dL threshold",
      "C": "Transfuse automatically to the normal reference range because coronary disease is present",
      "D": "Use the endoscopy result alone to determine whether symptoms are due to inadequate oxygen delivery"
    },
    "answer": "A",
    "explanation": "Cardiovascular symptoms and bleeding trajectory can change transfusion decisions; a restrictive threshold is not applied without clinical context.",
    "domain": "gi_luminal"
  },
  {
    "id": 146,
    "chapter": 17,
    "question": "A patient has fever, right upper quadrant pain, jaundice, confusion, and an obstructed bile duct on imaging. Which treatment pair addresses the cause?",
    "options": {
      "A": "Schedule elective gallbladder surgery without treating the current duct infection",
      "B": "Provide antibiotics and circulatory support while arranging biliary drainage",
      "C": "Give antibiotics and reassess the obstructed duct after completing the course",
      "D": "Arrange drainage alone while deferring treatment of systemic infection"
    },
    "answer": "B",
    "explanation": "Acute cholangitis with obstruction requires antimicrobial treatment and source control through drainage.",
    "domain": "hepatobiliary"
  },
  {
    "id": 147,
    "chapter": 17,
    "question": "A patient with cirrhosis and new ascites becomes more confused but has no fever. What diagnostic step should be considered?",
    "options": {
      "A": "Treat encephalopathy alone before assessing a possible precipitant",
      "B": "Wait for fever before ordering any investigation of the ascites",
      "C": "Perform diagnostic paracentesis to assess for ascitic infection",
      "D": "Use blood cultures alone and defer examination of the ascites"
    },
    "answer": "C",
    "explanation": "Cirrhosis may have ascitic infection without fever; new clinical deterioration warrants fluid assessment and testing.",
    "domain": "hepatobiliary"
  },
  {
    "id": 148,
    "chapter": 17,
    "question": "A patient with acute pancreatitis has dry mucosa and increasing oxygen need. What is the best fluid strategy?",
    "options": {
      "A": "Continue scheduled large boluses despite rising oxygen needs and lung crackles",
      "B": "Restrict all fluid because oxygen need has risen without assessing perfusion",
      "C": "Use the serum lipase trend alone to determine further resuscitation volume",
      "D": "Give measured fluid and reassess perfusion, oxygenation and organ dysfunction"
    },
    "answer": "D",
    "explanation": "The source emphasizes careful fluids with repeated assessment of oxygen need and organ failure, rather than unmonitored volume.",
    "domain": "hepatobiliary"
  },
  {
    "id": 149,
    "chapter": 17,
    "question": "An adult has alkaline phosphatase and bilirubin elevations out of proportion to aminotransferases. Which initial interpretation best guides the workup?",
    "options": {
      "A": "Assess a cholestatic pattern and evaluate biliary and drug-related causes",
      "B": "Attribute the pattern to alcohol use without assessing bile ducts",
      "C": "Use the normal AST as evidence that liver synthesis is preserved",
      "D": "Diagnose a hepatocellular pattern from the alkaline phosphatase rise"
    },
    "answer": "A",
    "explanation": "Disproportionate alkaline phosphatase and bilirubin suggest cholestasis; evaluate obstruction, drugs and other relevant causes.",
    "domain": "hepatobiliary"
  },
  {
    "id": 150,
    "chapter": 17,
    "question": "A patient with acute liver injury has modest enzyme elevation but new confusion and a prolonged INR. Which findings most change urgency?",
    "options": {
      "A": "Defer urgent assessment because the aminotransferases are modest and bilirubin has not peaked",
      "B": "Treat confusion and prolonged INR as urgent markers of serious liver dysfunction",
      "C": "Use aminotransferase height alone to decide whether failure is present",
      "D": "Interpret the INR as unrelated to the liver without medication review"
    },
    "answer": "B",
    "explanation": "Synthetic dysfunction and encephalopathy are severity signals even when aminotransferase height is not dramatic.",
    "domain": "hepatobiliary"
  },
  {
    "id": 151,
    "chapter": 17,
    "question": "A hospitalized patient with cirrhosis and ascites has diagnostic paracentesis; the ascitic neutrophil count is 420 cells/mm³. What does this result require?",
    "options": {
      "A": "Repeat the fluid count after discharge before making a treatment decision",
      "B": "Attribute the neutrophils to uncomplicated portal hypertension alone",
      "C": "Evaluate and treat spontaneous bacterial peritonitis promptly",
      "D": "Exclude spontaneous bacterial peritonitis unless cultures are also positive"
    },
    "answer": "C",
    "explanation": "An ascitic PMN count at or above 250 cells/mm³ supports SBP and warrants prompt treatment assessment.",
    "domain": "hepatobiliary"
  },
  {
    "id": 152,
    "chapter": 17,
    "question": "A patient has moderate acute cholangitis with an obstructed bile duct, but the hospital has no ERCP or biliary drainage service. What disposition best addresses the source?",
    "options": {
      "A": "Complete an oral antibiotic course locally before deciding on transfer",
      "B": "Defer drainage until bilirubin normalizes after supportive care",
      "C": "Schedule elective gallbladder surgery without evaluating the blocked duct",
      "D": "Arrange transfer to a centre able to provide timely biliary drainage"
    },
    "answer": "D",
    "explanation": "Moderate cholangitis generally needs early drainage; transfer is appropriate when the required capability is unavailable.",
    "domain": "hepatobiliary"
  },
  {
    "id": 153,
    "chapter": 17,
    "question": "A patient has acute pancreatitis without gallstones on initial history and denies alcohol use. Which cause should be specifically considered during the etiologic evaluation?",
    "options": {
      "A": "Check serum triglycerides during etiologic assessment",
      "B": "Repeat amylase after symptoms resolve to identify the original cause",
      "C": "Order a fecal calprotectin test to identify pancreatic necrosis",
      "D": "Use past liver enzymes alone to exclude a metabolic trigger"
    },
    "answer": "A",
    "explanation": "When usual causes are not evident, triglycerides and other less common etiologies should be assessed.",
    "domain": "hepatobiliary"
  },
  {
    "id": 154,
    "chapter": 17,
    "question": "A patient with pancreatitis receives early IV fluids; blood urea nitrogen and hematocrit continue to rise and there is no pulmonary congestion. Which reassessment is most appropriate?",
    "options": {
      "A": "Use serum lipase alone to decide whether further resuscitation is needed",
      "B": "Reassess perfusion and consider whether additional monitored fluid is needed",
      "C": "Stop fluid solely because abdominal pain has begun to improve",
      "D": "Increase the infusion without checking blood pressure or respiratory findings"
    },
    "answer": "B",
    "explanation": "Rising BUN or hematocrit may indicate inadequate resuscitation, but fluid decisions still require repeated clinical review.",
    "domain": "hepatobiliary"
  },
  {
    "id": 155,
    "chapter": 17,
    "question": "A patient with mild acute pancreatitis is improving and asks for food 24 hours after admission. Which plan is supported?",
    "options": {
      "A": "Begin parenteral nutrition despite tolerance of a light meal",
      "B": "Wait for a normal repeat CT before offering oral food",
      "C": "Offer early oral food as tolerated in improving mild pancreatitis",
      "D": "Maintain bowel rest until pancreatic enzymes normalize"
    },
    "answer": "C",
    "explanation": "Early oral feeding as tolerated is supported in mild pancreatitis; prolonged routine fasting is unnecessary.",
    "domain": "hepatobiliary"
  },
  {
    "id": 156,
    "chapter": 17,
    "question": "A patient with cirrhosis recovers from a first episode of ascites. Which ongoing plan most directly addresses future liver complications?",
    "options": {
      "A": "Monitor liver enzymes alone without reviewing decompensation risk",
      "B": "Focus only on the ascites response and defer complication screening",
      "C": "Use diuretic response as a substitute for transplant-risk assessment",
      "D": "Plan variceal and cancer surveillance, vaccination and hepatology review"
    },
    "answer": "D",
    "explanation": "Decompensated cirrhosis needs longitudinal prevention and complication screening, not only a short-term ascites response.",
    "domain": "hepatobiliary"
  },
  {
    "id": 157,
    "chapter": 18,
    "question": "A young adult with type 1 diabetes has vomiting, deep breathing, ketones, and metabolic acidosis after stopping insulin. Which finding best distinguishes the acute syndrome?",
    "options": {
      "A": "Ketosis and metabolic acidosis after interruption of insulin therapy",
      "B": "Marked hyperosmolality with little ketosis and preserved bicarbonate",
      "C": "Low glucose with preserved bicarbonate and no circulating ketones",
      "D": "Isolated hyperglycemia after eating with normal pH and no ketones"
    },
    "answer": "A",
    "explanation": "The constellation is diabetic ketoacidosis; potassium and volume status must be checked as treatment begins.",
    "domain": "diabetes"
  },
  {
    "id": 158,
    "chapter": 18,
    "question": "A patient with diabetic ketoacidosis has a serum potassium of 4.8 mmol/L before insulin treatment. Which monitoring plan best anticipates a treatment-related change?",
    "options": {
      "A": "Stop electrolyte monitoring after the first glucose improvement",
      "B": "Recheck potassium during insulin because levels can fall",
      "C": "Use the initial potassium value to guide the entire insulin course",
      "D": "Give potassium-lowering therapy before the next electrolyte check"
    },
    "answer": "B",
    "explanation": "Insulin and correction of acidosis can lower serum potassium even when the initial value is normal; the chapter calls for checks before and during treatment.",
    "domain": "diabetes"
  },
  {
    "id": 159,
    "chapter": 18,
    "question": "A patient recovers from diabetic ketoacidosis caused by inability to purchase insulin. Which discharge action directly reduces recurrence risk?",
    "options": {
      "A": "Provide education but defer the medication-supply problem to follow-up",
      "B": "Arrange follow-up alone while leaving the insulin affordability barrier unresolved",
      "C": "Verify insulin access and provide sick-day teaching before discharge",
      "D": "Write the prescription without checking pharmacy access or coverage"
    },
    "answer": "C",
    "explanation": "The case identifies interrupted insulin access as the precipitating factor; a practical access plan is part of prevention.",
    "domain": "diabetes"
  },
  {
    "id": 160,
    "chapter": 18,
    "question": "An asymptomatic adult has one A1C result of 6.6% but no prior abnormal glucose results. What is the most appropriate next diagnostic step?",
    "options": {
      "A": "Diagnose diabetes from the single borderline A1C and make treatment decisions before confirmation",
      "B": "Exclude diabetes because the patient has not noticed hyperglycemic symptoms",
      "C": "Classify diabetes type by age alone before confirming hyperglycemia",
      "D": "Confirm the result with another appropriate diagnostic test and assess A1C reliability"
    },
    "answer": "D",
    "explanation": "Outside unequivocal hyperglycemia, diagnostic confirmation is generally needed; altered red-cell turnover can affect A1C interpretation.",
    "domain": "diabetes"
  },
  {
    "id": 161,
    "chapter": 18,
    "question": "A frail older patient with diabetes has recurrent severe hypoglycemia while striving for a very low A1C. What change best matches an individualized goal?",
    "options": {
      "A": "Individualize a less stringent goal and adjust drugs to prevent severe lows",
      "B": "Increase basal insulin to reach the usual A1C target despite repeated severe hypoglycemic events",
      "C": "Use A1C alone without reviewing fingerstick patterns or symptoms",
      "D": "Stop monitoring entirely because the A1C is below the usual target"
    },
    "answer": "A",
    "explanation": "Goals should reflect frailty and hypoglycemia risk; preventing severe lows may be more important than a very low A1C.",
    "domain": "diabetes"
  },
  {
    "id": 162,
    "chapter": 18,
    "question": "A patient with type 2 diabetes and chronic kidney disease has glucose close to target but persistent albuminuria. Which factor should influence selection of an additional glucose-lowering drug?",
    "options": {
      "A": "Treat albuminuria as unrelated to glucose-lowering drug selection",
      "B": "Consider kidney and cardiovascular outcome evidence when selecting treatment",
      "C": "Prioritize the smallest immediate A1C change over organ-risk evidence",
      "D": "Choose therapy only by injection preference despite persistent albuminuria"
    },
    "answer": "B",
    "explanation": "Therapy selection in diabetes with CKD includes proven cardiorenal benefit as well as glycemic effect.",
    "domain": "diabetes"
  },
  {
    "id": 163,
    "chapter": 18,
    "question": "A patient with DKA has serum potassium of 2.9 mmol/L before insulin is started. Which sequence best limits arrhythmia risk?",
    "options": {
      "A": "Give an insulin bolus before checking a repeat potassium level",
      "B": "Delay potassium replacement until the anion gap has closed",
      "C": "Replace potassium; delay insulin until it exceeds 3.5 mmol/L",
      "D": "Begin insulin infusion and wait to replace potassium until glucose falls"
    },
    "answer": "C",
    "explanation": "The hyperglycemic-crises consensus advises potassium replacement and holding insulin when potassium is below 3.5 mmol/L until it rises above that threshold.",
    "domain": "diabetes"
  },
  {
    "id": 164,
    "chapter": 18,
    "question": "An older adult has severe hyperglycemia, high effective serum osmolality and dehydration, but little ketosis and no substantial acidosis. Which crisis is most likely?",
    "options": {
      "A": "Diabetic ketoacidosis with prominent ketones and acidemia",
      "B": "Stress hyperglycemia without hyperosmolality or dehydration",
      "C": "Hypoglycemia with secondary dehydration and low serum glucose",
      "D": "Hyperosmolar hyperglycemic state with limited ketoacidosis"
    },
    "answer": "D",
    "explanation": "HHS is characterized by marked hyperglycemia and hyperosmolality with less ketoacidosis, though overlap can occur.",
    "domain": "diabetes"
  },
  {
    "id": 165,
    "chapter": 18,
    "question": "An alert patient using insulin measures glucose of 58 mg/dL and can swallow safely. Which initial self-treatment is appropriate?",
    "options": {
      "A": "Give fast-acting glucose and repeat the measurement shortly afterward",
      "B": "Use a mixed meal first and check glucose at the next routine time",
      "C": "Administer a correction insulin dose before repeating the glucose",
      "D": "Observe without treatment if the patient is awake and talking"
    },
    "answer": "A",
    "explanation": "An alert patient with hypoglycemia can take fast-acting carbohydrate and reassess promptly; severe-risk patients also need a glucagon rescue plan.",
    "domain": "diabetes"
  },
  {
    "id": 166,
    "chapter": 18,
    "question": "A patient with diabetes and reduced foot sensation develops a plantar ulcer. Which assessment is most complete?",
    "options": {
      "A": "Check footwear only after the ulcer has healed completely",
      "B": "Evaluate pressure, neuropathy, infection and vascular supply together",
      "C": "Treat the ulcer as infection based on appearance without vascular review",
      "D": "Address glucose control alone before inspecting the wound bed"
    },
    "answer": "B",
    "explanation": "A diabetic foot wound needs neuropathy, pressure, infection and circulation assessment; absent pain may reflect sensory loss.",
    "domain": "diabetes"
  },
  {
    "id": 167,
    "chapter": 18,
    "question": "A person with type 1 diabetes calls during a vomiting illness: glucose and ketones are rising and oral fluids are not staying down. Which sick-day advice is safest?",
    "options": {
      "A": "Wait until the next scheduled appointment before repeating ketone tests",
      "B": "Take additional insulin without checking glucose, ketones or hydration status",
      "C": "Seek urgent assessment and follow the agreed insulin and ketone plan",
      "D": "Stop basal insulin until eating resumes to avoid every low glucose reading"
    },
    "answer": "C",
    "explanation": "Persistent vomiting with rising ketones can progress to DKA; the sick-day plan should cover insulin, ketones, hydration and urgent-care triggers.",
    "domain": "diabetes"
  },
  {
    "id": 168,
    "chapter": 19,
    "question": "A woman who abruptly stopped long-term prednisone has vomiting, hypotension, confusion, hyponatremia, and hypoglycemia. What should happen while diagnostic samples are obtained?",
    "options": {
      "A": "Wait for cortisol and ACTH reports before treating the persistent hypotension",
      "B": "Give oral thyroid replacement first while the patient remains in shock",
      "C": "Continue fluids alone and defer steroids until infection is ruled out",
      "D": "Give hydrocortisone and resuscitate without waiting for hormone results"
    },
    "answer": "D",
    "explanation": "Suspected adrenal crisis after steroid withdrawal is time-critical; empiric glucocorticoid therapy should not await every result.",
    "domain": "endocrine"
  },
  {
    "id": 169,
    "chapter": 19,
    "question": "A patient in the intensive care unit has a mildly abnormal thyroid test during severe nonthyroidal illness but no prior thyroid symptoms. What is a reasonable next diagnostic step after recovery?",
    "options": {
      "A": "Repeat thyroid testing after recovery if findings remain clinically relevant",
      "B": "Start long-term thyroid replacement from the isolated acute-illness result",
      "C": "Suppress thyroid function from the one result without review of symptoms",
      "D": "Repeat testing during the same unstable phase as the only next step"
    },
    "answer": "A",
    "explanation": "Severe illness can alter thyroid assays without primary disease; clinical context and repeat testing matter.",
    "domain": "endocrine"
  },
  {
    "id": 170,
    "chapter": 19,
    "question": "A patient with a new vertebral fragility fracture asks whether a normal-looking single bone density value excludes future risk. Which assessment is more complete?",
    "options": {
      "A": "Wait for another vertebral fracture before evaluating treatment need",
      "B": "Include the fragility fracture, age and drug exposure in risk assessment",
      "C": "Use the T score alone and defer review of the low-trauma fracture",
      "D": "Use serum calcium alone as a substitute for fracture-risk assessment"
    },
    "answer": "B",
    "explanation": "Osteoporosis is a clinical fracture-risk condition, so prior fracture and glucocorticoid exposure matter alongside density.",
    "domain": "endocrine"
  },
  {
    "id": 171,
    "chapter": 19,
    "question": "A patient with severe pneumonia has low T3 but no thyroid symptoms or prior thyroid disease. What treatment is appropriate for this isolated finding?",
    "options": {
      "A": "Start methimazole because low T3 during illness indicates thyroid storm",
      "B": "Give iodine to normalize T3 before treating the infection",
      "C": "Treat pneumonia; thyroid hormone is not indicated for isolated low T3",
      "D": "Start levothyroxine because low T3 establishes primary hypothyroidism"
    },
    "answer": "C",
    "explanation": "Low T3 can reflect nonthyroidal illness; thyroid replacement is not indicated for that isolated pattern, and the underlying illness should be treated.",
    "domain": "endocrine"
  },
  {
    "id": 172,
    "chapter": 19,
    "question": "An adult with known hyperthyroidism develops high fever, marked tachycardia, confusion and diarrhea after an infection. Which concern requires urgent endocrine care?",
    "options": {
      "A": "Treat as uncomplicated subclinical hyperthyroidism at routine follow-up",
      "B": "Diagnose myxedema coma based on confusion despite marked tachycardia",
      "C": "Repeat thyroid studies in several months before addressing instability",
      "D": "Suspect thyroid storm and arrange urgent monitored endocrine treatment"
    },
    "answer": "D",
    "explanation": "Marked adrenergic and systemic features in hyperthyroidism suggest thyroid storm, a clinical emergency.",
    "domain": "endocrine"
  },
  {
    "id": 173,
    "chapter": 19,
    "question": "A patient with suspected adrenal crisis after steroid withdrawal is vomiting and hypotensive. Which route of glucocorticoid replacement is appropriate now?",
    "options": {
      "A": "Give IV or IM hydrocortisone according to the emergency protocol",
      "B": "Rely on an oral tablet despite ongoing vomiting and shock",
      "C": "Wait for a routine outpatient stimulation test before any dose",
      "D": "Use inhaled corticosteroid as the only acute replacement route"
    },
    "answer": "A",
    "explanation": "Vomiting and shock make oral absorption unreliable; suspected adrenal crisis requires immediate IV or IM hydrocortisone and resuscitation.",
    "domain": "endocrine"
  },
  {
    "id": 174,
    "chapter": 19,
    "question": "A patient recovering from adrenal crisis asks how to prevent another episode during future vomiting illness. Which discharge plan is most important?",
    "options": {
      "A": "Reduce the dose at the next febrile illness to avoid fluid retention",
      "B": "Provide sick-day dosing instructions and emergency steroid access",
      "C": "Continue only the baseline tablet dose during recurrent vomiting",
      "D": "Rely on a blood pressure diary without an illness-dose plan"
    },
    "answer": "B",
    "explanation": "Intercurrent illness can increase glucocorticoid needs; education and emergency access reduce recurrent crisis risk.",
    "domain": "endocrine"
  },
  {
    "id": 175,
    "chapter": 19,
    "question": "A patient with a known pituitary mass develops sudden severe headache and loss of peripheral vision. Which action has the highest priority?",
    "options": {
      "A": "Treat the headache alone while monitoring for later visual recovery",
      "B": "Adjust thyroid medication before evaluating acute visual loss",
      "C": "Arrange urgent imaging plus endocrine and neurosurgical assessment",
      "D": "Repeat visual fields at the next routine pituitary clinic visit"
    },
    "answer": "C",
    "explanation": "The acute headache and visual loss are compatible with pituitary apoplexy, which needs emergency specialist evaluation.",
    "domain": "endocrine"
  },
  {
    "id": 176,
    "chapter": 19,
    "question": "A postmenopausal patient has a hip fracture after a fall from standing height and a bone-density T score in the osteopenic range. What treatment decision follows?",
    "options": {
      "A": "Defer treatment until the T score reaches the osteoporosis threshold",
      "B": "Use calcium concentration alone to decide whether fracture treatment is needed",
      "C": "Repeat bone density only if another hip fracture occurs",
      "D": "Consider osteoporosis therapy after the low-trauma hip fracture"
    },
    "answer": "D",
    "explanation": "A low-trauma hip fracture is a strong treatment-risk signal even when a single density measurement is above the osteoporosis cutoff.",
    "domain": "endocrine"
  },
  {
    "id": 177,
    "chapter": 19,
    "question": "A patient with known cancer has confirmed hypercalcemia and suppressed parathyroid hormone. Which interpretation best guides further testing?",
    "options": {
      "A": "Suppressed PTH favors a non-PTH cause such as malignancy",
      "B": "Primary hyperparathyroidism is confirmed because PTH is suppressed by the calcium",
      "C": "Familial hypocalciuric hypercalcemia is established without urinary calcium testing",
      "D": "The suppressed PTH excludes a cancer-related cause of the elevated calcium"
    },
    "answer": "A",
    "explanation": "Suppressed PTH points away from primary hyperparathyroidism and supports evaluation for a PTH-independent cause, including malignancy in this setting.",
    "domain": "endocrine"
  },
  {
    "id": 178,
    "chapter": 19,
    "question": "A patient receiving denosumab for high-risk postmenopausal osteoporosis asks to stop after the next injection. Which planning point matters?",
    "options": {
      "A": "Delay the next injection indefinitely while awaiting a new DXA study",
      "B": "Plan follow-on antiresorptive therapy if denosumab is discontinued",
      "C": "Stop at the scheduled dose without reassessing vertebral fracture risk",
      "D": "Replace denosumab with calcium intake alone without a transition plan"
    },
    "answer": "B",
    "explanation": "Denosumab cessation without subsequent antiresorptive treatment can cause rebound bone loss and vertebral fractures.",
    "domain": "endocrine"
  },
  {
    "id": 179,
    "chapter": 20,
    "question": "A patient with chronic microcytic anemia has fatigue but no visible bleeding. Which first diagnostic framework best narrows the cause?",
    "options": {
      "A": "Transfuse based on the laboratory flag before assessing symptoms or cause",
      "B": "Use a normal pulse to exclude clinically important chronic anemia",
      "C": "Use MCV, reticulocytes and iron studies with bleeding and disease history",
      "D": "Attribute microcytosis to thalassemia without reviewing iron status"
    },
    "answer": "C",
    "explanation": "The chapter recommends integrating indices, reticulocytes, symptoms, bleeding and comorbid disease rather than treating hemoglobin alone.",
    "domain": "hematology"
  },
  {
    "id": 180,
    "chapter": 20,
    "question": "A woman taking warfarin presents with confusion and headache; CT shows intracranial hemorrhage and INR is elevated. What is the immediate treatment direction?",
    "options": {
      "A": "Continue warfarin until the original anticoagulation indication is reviewed",
      "B": "Give red cells as the main reversal strategy and reassess the INR later",
      "C": "Delay reversal until a routine stroke consultation after discharge",
      "D": "Arrange rapid warfarin reversal with neurologic and blood-pressure care"
    },
    "answer": "D",
    "explanation": "Intracranial bleeding on warfarin is a major bleed requiring urgent reversal and specialist-supported neurologic care.",
    "domain": "hematology"
  },
  {
    "id": 181,
    "chapter": 20,
    "question": "A patient has an individualized indication for red-cell transfusion and agrees to proceed. Which safety steps belong in the transfusion plan?",
    "options": {
      "A": "Document indication and consent, monitor reactions, and reassess response",
      "B": "Record the pretransfusion hemoglobin without tracking clinical response",
      "C": "Observe for reactions after the unit ends rather than during infusion",
      "D": "Use the patient's request as the documentation of indication and consent"
    },
    "answer": "A",
    "explanation": "The source calls for a documented indication and consent, monitoring for reactions, and assessment of clinical response after transfusion.",
    "domain": "hematology"
  },
  {
    "id": 182,
    "chapter": 20,
    "question": "A patient with new anemia has a high corrected reticulocyte response. Which broad mechanism does that result suggest?",
    "options": {
      "A": "An assay result that cannot inform anemia classification",
      "B": "Marrow compensation for red-cell loss or destruction",
      "C": "Inadequate marrow response from nutrient deficiency alone",
      "D": "Complete absence of marrow erythropoiesis from renal disease"
    },
    "answer": "B",
    "explanation": "A raised reticulocyte response indicates active marrow production and directs evaluation toward blood loss or hemolysis in context.",
    "domain": "hematology"
  },
  {
    "id": 183,
    "chapter": 20,
    "question": "A patient with inflammatory arthritis has anemia, low transferrin saturation and a borderline ferritin level. Why might ferritin understate iron deficiency?",
    "options": {
      "A": "Transferrin saturation rises whenever ferritin is affected by inflammation",
      "B": "Inflammation changes red-cell size but cannot alter ferritin concentration",
      "C": "Inflammation can raise ferritin despite iron deficiency",
      "D": "Ferritin falls in every inflammatory illness regardless of iron stores"
    },
    "answer": "C",
    "explanation": "Inflammation can raise ferritin independently of iron stores, so a borderline value may mask deficiency; interpret transferrin saturation and the clinical setting.",
    "domain": "hematology"
  },
  {
    "id": 184,
    "chapter": 20,
    "question": "A 67-year-old with new iron-deficiency anemia improves after oral iron but has no identified source of loss. What remains important?",
    "options": {
      "A": "Continue iron and defer source evaluation because symptoms improved",
      "B": "Stop iron immediately and repeat hemoglobin at a routine visit",
      "C": "Attribute the deficiency to age without bleeding or diet assessment",
      "D": "Investigate the likely source of iron loss according to patient risk"
    },
    "answer": "D",
    "explanation": "Response to iron confirms replacement but not the cause; occult gastrointestinal bleeding may require evaluation.",
    "domain": "hematology"
  },
  {
    "id": 185,
    "chapter": 20,
    "question": "A woman has heavy menstrual bleeding and prolonged bleeding after dental extraction, but PT and aPTT are normal. Which interpretation is most appropriate?",
    "options": {
      "A": "Consider targeted von Willebrand testing despite normal PT and aPTT",
      "B": "Use normal routine coagulation tests to end the bleeding workup",
      "C": "Diagnose factor VIII deficiency from bleeding history alone",
      "D": "Attribute procedure bleeding to platelet count without checking it"
    },
    "answer": "A",
    "explanation": "Routine screening tests can be normal in mild von Willebrand disease; history guides targeted workup.",
    "domain": "hematology"
  },
  {
    "id": 186,
    "chapter": 20,
    "question": "A stable hospitalized adult without active bleeding or ischemic symptoms has hemoglobin of 7.8 g/dL. Which transfusion approach fits a restrictive strategy?",
    "options": {
      "A": "Defer all anemia evaluation because the patient is currently stable",
      "B": "Do not transfuse automatically; assess symptoms and the clinical context",
      "C": "Transfuse immediately to restore hemoglobin to the normal reference range",
      "D": "Transfuse because any value below 8 g/dL requires red cells"
    },
    "answer": "B",
    "explanation": "For many stable hospitalized adults, a restrictive strategy considers transfusion below about 7 g/dL while accounting for symptoms and comorbidity.",
    "domain": "hematology"
  },
  {
    "id": 187,
    "chapter": 20,
    "question": "A patient taking warfarin has intracerebral hemorrhage with INR 3.1. Which reversal regimen is generally preferred when available?",
    "options": {
      "A": "Oral vitamin K alone with reassessment at a routine clinic visit",
      "B": "Red-cell transfusion alone to replace vitamin K-dependent factors",
      "C": "Four-factor prothrombin complex concentrate with intravenous vitamin K",
      "D": "Fresh-frozen plasma without vitamin K as the only reversal treatment"
    },
    "answer": "C",
    "explanation": "The AHA/ASA guideline prefers four-factor PCC to plasma for rapid reversal of warfarin-associated ICH and adds IV vitamin K to prevent INR rebound.",
    "domain": "hematology"
  },
  {
    "id": 188,
    "chapter": 20,
    "question": "After control of a warfarin-associated intracranial hemorrhage, the patient asks whether anticoagulation will restart. Which framework is best?",
    "options": {
      "A": "Restart at the former dose on a preset date without risk assessment",
      "B": "Decide from discharge INR without reviewing the original indication",
      "C": "Avoid future discussion of anticoagulation after a single major bleed",
      "D": "Balance thrombotic indication, hemorrhage risk, imaging and patient goals"
    },
    "answer": "D",
    "explanation": "The restart decision must balance thrombosis and bleeding risks with the indication and patient priorities.",
    "domain": "hematology"
  },
  {
    "id": 189,
    "chapter": 20,
    "question": "A patient on a direct oral anticoagulant starts a new azole antifungal and reports bruising. Which medication step is most relevant?",
    "options": {
      "A": "Review the azole interaction and bleeding risk before continuing treatment",
      "B": "Increase the anticoagulant dose in response to new bruising",
      "C": "Continue both medicines at current doses and ask the patient to report if bruising worsens",
      "D": "Substitute oral iron for a medication and bleeding assessment"
    },
    "answer": "A",
    "explanation": "New drugs can change anticoagulant exposure and bleeding risk; reconciliation and product-specific interaction review are needed.",
    "domain": "hematology"
  },
  {
    "id": 190,
    "chapter": 21,
    "question": "A patient with known prostate cancer develops new back pain, progressive leg weakness, a sensory level, and uncertain bladder emptying. What is the next priority?",
    "options": {
      "A": "Manage urinary symptoms first without assessing the sensory level",
      "B": "Arrange urgent spine imaging and specialist review for suspected compression",
      "C": "Treat presumed peripheral neuropathy while monitoring for further weakness",
      "D": "Schedule routine follow-up imaging after a trial of analgesia alone"
    },
    "answer": "B",
    "explanation": "The case features time-critical neurologic signs of metastatic spinal cord compression that require urgent evaluation and treatment.",
    "domain": "oncology"
  },
  {
    "id": 191,
    "chapter": 21,
    "question": "A patient receiving cytotoxic treatment develops fever and appears unwell; neutrophil count is pending. Which approach is safest?",
    "options": {
      "A": "Treat fever symptomatically and repeat blood tests at next clinic visit",
      "B": "Begin antiviral treatment alone before assessing bacterial sepsis risk",
      "C": "Draw cultures promptly and begin empiric antibiotics now",
      "D": "Wait for the neutrophil result before starting antimicrobial treatment"
    },
    "answer": "C",
    "explanation": "Possible neutropenic fever is a time-sensitive infection risk; cultures should not delay prompt empiric treatment.",
    "domain": "oncology"
  },
  {
    "id": 192,
    "chapter": 21,
    "question": "A patient with active cancer is receiving chemotherapy and reports uncontrolled pain and caregiver strain. Which care model fits the chapter?",
    "options": {
      "A": "Defer specialist symptom care until disease-directed therapy ends",
      "B": "Address pain medication alone while deferring caregiver assessment",
      "C": "Treat caregiver strain as separate from the patient's cancer care plan",
      "D": "Offer palliative support for pain and caregiver strain during chemotherapy"
    },
    "answer": "D",
    "explanation": "Palliative care can run concurrently with cancer treatment and addresses symptoms, caregiver strain, and goals.",
    "domain": "oncology"
  },
  {
    "id": 193,
    "chapter": 21,
    "question": "A patient with a newly discovered lung mass and possible distant lesions is offered a cancer-specific regimen before pathology is available. What information is needed first?",
    "options": {
      "A": "Obtain the least hazardous useful tissue diagnosis and stage disease",
      "B": "Begin a site-specific regimen from imaging before pathology returns",
      "C": "Use serum tumor markers as a complete substitute for tissue diagnosis",
      "D": "Estimate stage from age and symptoms without examining other lesions"
    },
    "answer": "A",
    "explanation": "Definitive cancer treatment should ordinarily follow the least hazardous useful tissue diagnosis and staging.",
    "domain": "oncology"
  },
  {
    "id": 194,
    "chapter": 21,
    "question": "A patient with breast cancer develops new neck pain and rapidly progressive hand weakness, suggesting cervical cord compression. Which imaging plan is recommended?",
    "options": {
      "A": "No spinal imaging until the symptoms persist after analgesic treatment",
      "B": "Urgent whole-spine MRI as soon as possible and within 24 hours",
      "C": "A routine cervical radiograph at the next oncology visit",
      "D": "A bone-density scan before evaluating the hand weakness"
    },
    "answer": "B",
    "explanation": "NICE recommends urgent whole-spine MRI for suspected metastatic spinal cord compression with neurologic signs, even when symptoms localize to one region.",
    "domain": "oncology"
  },
  {
    "id": 195,
    "chapter": 21,
    "question": "A patient receiving cytotoxic chemotherapy arrives febrile and unwell; febrile neutropenia is suspected. What treatment timing is recommended?",
    "options": {
      "A": "Begin antibiotics only when the absolute neutrophil count is finalized",
      "B": "Schedule treatment after an outpatient risk score is completed next day",
      "C": "Give empiric antibiotics within an hour of triage if feasible",
      "D": "Wait for final culture identification before the first antibiotic dose"
    },
    "answer": "C",
    "explanation": "ASCO/IDSA recommends an initial empiric antibacterial dose within one hour of triage for febrile neutropenia.",
    "domain": "oncology"
  },
  {
    "id": 196,
    "chapter": 21,
    "question": "After initial treatment of bulky lymphoma, a patient develops rising potassium, phosphate and uric acid with acute kidney injury. Which syndrome fits best?",
    "options": {
      "A": "Diagnose isolated hypercalcemia despite rising phosphate and urate",
      "B": "Attribute the potassium change to dehydration without checking cell lysis",
      "C": "Classify the pattern as routine chemotherapy nausea without renal risk",
      "D": "Recognize tumor lysis syndrome with electrolyte and renal complications"
    },
    "answer": "D",
    "explanation": "Rapid cell breakdown after treatment can cause the tumor-lysis pattern of electrolyte and uric-acid changes with AKI.",
    "domain": "oncology"
  },
  {
    "id": 197,
    "chapter": 21,
    "question": "A patient with metastatic cancer has symptomatic hypercalcemia of 15.2 mg/dL and normal kidney function. After monitored volume treatment, which initial drug strategy matches guideline advice for severe disease?",
    "options": {
      "A": "Use calcitonin with an intravenous bisphosphonate or denosumab",
      "B": "Use calcitonin alone and defer all longer-acting antiresorptive therapy",
      "C": "Use a loop diuretic alone as the calcium-lowering medication",
      "D": "Use oral calcium and vitamin D while awaiting spontaneous correction"
    },
    "answer": "A",
    "explanation": "For severe hypercalcemia of malignancy above 14 mg/dL, the Endocrine Society suggests calcitonin with an IV bisphosphonate or denosumab, alongside volume and cancer care.",
    "domain": "oncology"
  },
  {
    "id": 198,
    "chapter": 21,
    "question": "A patient receiving opioids for cancer pain has bothersome constipation during ongoing chemotherapy. What can a concurrent palliative review address?",
    "options": {
      "A": "Treating constipation solely as proof that cancer therapy has failed",
      "B": "A bowel regimen and symptom goals while anticancer treatment continues",
      "C": "Stopping all analgesia before assessing bowel treatment options",
      "D": "Postponing constipation care until chemotherapy is completed"
    },
    "answer": "B",
    "explanation": "Palliative care can treat opioid-related symptoms alongside disease-directed therapy.",
    "domain": "oncology"
  },
  {
    "id": 199,
    "chapter": 21,
    "question": "An oncology team is considering a burdensome intervention for a patient with advanced disease. What conversation should inform the decision?",
    "options": {
      "A": "Let family preferences replace the patient's views without assessment",
      "B": "Use imaging stage alone to determine the acceptable care burden",
      "C": "Ask about understanding, priorities and acceptable treatment burden",
      "D": "Present the schedule first and postpone discussion of treatment goals"
    },
    "answer": "C",
    "explanation": "The patient's goals are relevant clinical information for planning proportionate treatment.",
    "domain": "oncology"
  },
  {
    "id": 200,
    "chapter": 22,
    "question": "An older patient with a urinary catheter has cloudy urine and a positive culture but no urinary symptoms, fever, or functional decline. Which action is best?",
    "options": {
      "A": "Treat cloudy urine with antibiotics before reviewing symptoms or function",
      "B": "Treat the positive culture until a follow-up sample is sterile",
      "C": "Leave the catheter indefinitely to avoid another urine collection",
      "D": "Check for urinary symptoms and catheter need; avoid treating colonization"
    },
    "answer": "D",
    "explanation": "A positive urine culture can reflect colonization; the case supports checking for a true syndrome and removing an unnecessary catheter.",
    "domain": "infection"
  },
  {
    "id": 201,
    "chapter": 22,
    "question": "A septic patient begins broad empiric antibiotics; cultures later identify a susceptible organism and the patient improves. What review is appropriate at 48 to 72 hours?",
    "options": {
      "A": "Narrow therapy when supported and reassess source, duration and oral route",
      "B": "Continue initial broad therapy despite a susceptible isolate and improvement",
      "C": "Add broad coverage because any positive culture suggests new resistance",
      "D": "Set a fixed long duration without reviewing source control or response"
    },
    "answer": "A",
    "explanation": "The stewardship loop calls for reassessing syndrome and cultures, then narrowing or stopping therapy and documenting duration and route.",
    "domain": "infection"
  },
  {
    "id": 202,
    "chapter": 22,
    "question": "A patient has a chronic wound culture growing multiple bacteria but no spreading erythema, fever, pain change, or systemic illness. What should guide antibiotic use?",
    "options": {
      "A": "Repeat the swab and choose therapy from results without wound reassessment",
      "B": "Use wound findings and symptoms to decide whether antibiotics are indicated",
      "C": "Treat cultured species before checking for spreading redness or systemic signs",
      "D": "Use the number of cultured organisms as the main infection-severity measure"
    },
    "answer": "B",
    "explanation": "Culture positivity can represent colonization; therapy should follow clinical syndrome and likely benefit.",
    "domain": "infection"
  },
  {
    "id": 203,
    "chapter": 22,
    "question": "A patient with diabetes has a foot ulcer and a positive wound culture. Which new finding would best support a diagnosis of clinical foot infection?",
    "options": {
      "A": "A low pain score in a patient with established neuropathy",
      "B": "An unchanged ulcer size on one follow-up photograph",
      "C": "Spreading erythema and purulent drainage around the ulcer",
      "D": "Persistence of a positive superficial swab without local inflammation"
    },
    "answer": "C",
    "explanation": "Diabetic foot infection is diagnosed clinically by local or systemic inflammatory signs, not culture positivity alone.",
    "domain": "infection"
  },
  {
    "id": 204,
    "chapter": 22,
    "question": "Which asymptomatic patient has a recognized indication to screen for and treat bacteriuria?",
    "options": {
      "A": "Screen an older catheterized patient because cloudy urine is present",
      "B": "Screen a healthy nonpregnant adult at a routine annual visit",
      "C": "Screen an asymptomatic patient with diabetes solely due to diabetes",
      "D": "Screen and treat bacteriuria in pregnancy at the indicated point"
    },
    "answer": "D",
    "explanation": "Pregnancy is an established exception to the usual no-treatment approach for asymptomatic bacteriuria.",
    "domain": "infection"
  },
  {
    "id": 205,
    "chapter": 22,
    "question": "A patient with severe community-onset pneumonia needs empiric antibiotics. Which information set most informs the initial choice?",
    "options": {
      "A": "Use source, severity, allergy, recent drugs and local resistance to select therapy",
      "B": "Select from the chest film alone without reviewing allergy history",
      "C": "Repeat a previously effective antibiotic course without checking current allergy or resistance data",
      "D": "Select by dosing frequency alone despite severe infection"
    },
    "answer": "A",
    "explanation": "Empiric selection is contextual and should account for likely source, severity, resistance and patient safety.",
    "domain": "infection"
  },
  {
    "id": 206,
    "chapter": 22,
    "question": "A patient has septic shock and blood cultures can be drawn immediately, but another requested specimen would delay antibiotics by an hour. What is the best sequence?",
    "options": {
      "A": "Defer therapy until culture susceptibility data are finalized",
      "B": "Draw available cultures promptly, then treat without waiting for delayed sampling",
      "C": "Wait for the delayed specimen before starting shock treatment",
      "D": "Start antibiotics before drawing immediately available blood cultures, then collect them after the dose"
    },
    "answer": "B",
    "explanation": "Cultures are useful when they do not delay time-sensitive antimicrobial treatment.",
    "domain": "infection"
  },
  {
    "id": 207,
    "chapter": 22,
    "question": "At 72 hours, a treated patient is afebrile, cultures are negative and an alternative noninfectious diagnosis is more likely. Which antibiotic review is appropriate?",
    "options": {
      "A": "Broaden the regimen because negative cultures prove resistance",
      "B": "Extend therapy until every nonspecific inflammatory marker normalizes",
      "C": "Reassess diagnosis and stop antibiotics if bacterial infection is unsupported",
      "D": "Continue the initiated antibiotic course despite a better-supported noninfectious diagnosis"
    },
    "answer": "C",
    "explanation": "A time-out revisits diagnosis and response and can justify stopping antibiotics when infection is unsupported.",
    "domain": "infection"
  },
  {
    "id": 208,
    "chapter": 22,
    "question": "A patient with reduced kidney function is prescribed a renally cleared antibiotic for a confirmed infection. What prescribing check is essential?",
    "options": {
      "A": "Use the standard adult dose until kidney function improves, then review exposure at follow-up",
      "B": "Assume a confirmed infection removes the need for dose adjustment",
      "C": "Select a longer course instead of adjusting exposure and monitoring",
      "D": "Adjust antibiotic dose and interval to current kidney function and monitor"
    },
    "answer": "D",
    "explanation": "Organ function can alter antibiotic exposure; product-specific dosing and monitoring are part of safe treatment.",
    "domain": "infection"
  },
  {
    "id": 209,
    "chapter": 22,
    "question": "A patient with fever and bacteremia has an infected vascular catheter that remains in place despite active antibiotics. What additional treatment question matters?",
    "options": {
      "A": "Assess whether the infected catheter requires removal for source control",
      "B": "Escalate antibiotics without examining the catheter as a focus",
      "C": "Leave the catheter in place while broadening antibiotics, then reassess device need after defervescence",
      "D": "Use repeat blood cultures as a replacement for source control"
    },
    "answer": "A",
    "explanation": "Persistent infected devices may require removal or replacement alongside appropriately targeted antimicrobials.",
    "domain": "infection"
  },
  {
    "id": 210,
    "chapter": 23,
    "question": "A 30-year-old patient has fever, rash, pharyngitis, and lymphadenopathy two weeks after a new sexual exposure. An HIV screening test is reactive. Which next step best addresses the immediate clinical problem?",
    "options": {
      "A": "Interpret the screening result as confirmed HIV and choose an ART regimen without supplemental testing or baseline review.",
      "B": "Repeat the screening assay in six months before addressing transmission risk or offering linkage to care.",
      "C": "Use the current CD4 count alone to decide whether the reactive screen represents acute or chronic infection.",
      "D": "Confirm HIV and link promptly to ART care after baseline evaluation."
    },
    "answer": "D",
    "explanation": "The presentation is compatible with acute HIV, but a reactive screening result needs diagnostic confirmation. Baseline evaluation and prompt linkage to ART care follow; immune stage cannot be inferred from the screening test alone.",
    "domain": "hiv_stis"
  },
  {
    "id": 211,
    "chapter": 23,
    "question": "A patient with newly diagnosed HIV is ready to start treatment. There is no apparent acute opportunistic infection, but kidney disease and several regular medicines are present. Which approach is best?",
    "options": {
      "A": "Start ART promptly with renal, coinfection, and interaction review.",
      "B": "Defer ART until kidney disease resolves completely, then assess whether HIV treatment is still needed.",
      "C": "Start a standard ART regimen before reviewing the kidney function and current medicines for interactions.",
      "D": "Treat suspected coinfections first and postpone all discussion of ART until their full courses end."
    },
    "answer": "A",
    "explanation": "ART is recommended for people with HIV and should begin promptly when feasible. Kidney status, coinfections, and interactions guide regimen choice; a long untreated delay is not justified here.",
    "domain": "hiv_stis"
  },
  {
    "id": 212,
    "chapter": 23,
    "question": "A patient receiving intensive chemotherapy develops fever, pleuritic pain, and a new pulmonary nodule. Which host feature most strongly raises concern for an invasive mold infection?",
    "options": {
      "A": "Short-lived leukocytosis after a recent bacterial infection.",
      "B": "Severe prolonged neutropenia.",
      "C": "Remote exposure to a household pet without immune suppression.",
      "D": "Mild isolated anemia with otherwise preserved marrow function."
    },
    "answer": "B",
    "explanation": "Neutropenia is a major host factor for invasive mold disease. The chapter uses immune defects to narrow the fungal differential and supports urgent specimen selection and specialist input.",
    "domain": "hiv_stis"
  },
  {
    "id": 213,
    "chapter": 23,
    "question": "A sexually active patient has pelvic pain, fever, and cervical tenderness. Pregnancy status is unknown. Which plan best addresses the risks before outpatient disposition?",
    "options": {
      "A": "Wait for all STI results before deciding whether pelvic inflammatory disease needs empiric antibiotics.",
      "B": "Treat as uncomplicated cervicitis without evaluating pregnancy status or possible upper-tract infection.",
      "C": "Obtain pelvic imaging first and defer treatment until an abscess is either demonstrated or excluded.",
      "D": "Start empiric PID treatment while checking pregnancy, severity, and infections."
    },
    "answer": "D",
    "explanation": "Cervical tenderness with pelvic pain and fever supports empiric PID treatment while pregnancy, severity, and competing urgent causes are assessed. STI tests inform follow-up but should not delay treatment. CDC guidance: https://www.cdc.gov/std/treatment-guidelines/pid.htm",
    "domain": "hiv_stis"
  },
  {
    "id": 214,
    "chapter": 23,
    "question": "A patient has fever, rash, and pharyngitis ten days after a high-risk exposure. A laboratory HIV antigen-antibody screen is nonreactive. Which next test best addresses suspected very early infection?",
    "options": {
      "A": "Repeat only the antigen-antibody screen after the symptoms have resolved and consider this episode unrelated.",
      "B": "Order CD4 lymphocyte subsets now and use a normal value to exclude early HIV infection.",
      "C": "Use the antibody differentiation test alone despite the nonreactive initial screen and recent exposure.",
      "D": "HIV-1 nucleic acid testing with follow-up testing according to the laboratory algorithm."
    },
    "answer": "D",
    "explanation": "A very early infection can precede screen reactivity; HIV-1 NAT and repeat algorithm testing are appropriate when acute HIV remains plausible. CD4 count does not establish infection.",
    "domain": "hiv_stis"
  },
  {
    "id": 215,
    "chapter": 23,
    "question": "An HIV antigen-antibody test is reactive, but the differentiation immunoassay is indeterminate. Which test resolves the possibility of acute HIV-1 infection?",
    "options": {
      "A": "Repeat the antigen-antibody screening test on the same specimen without resolving the indeterminate result.",
      "B": "Use the CD4 count to decide whether the screening result represents acute HIV infection.",
      "C": "HIV-1 nucleic acid testing.",
      "D": "Perform only a second antibody differentiation test immediately, without nucleic acid testing."
    },
    "answer": "C",
    "explanation": "The CDC laboratory algorithm uses HIV-1 NAT after a reactive screen with negative or indeterminate antibody differentiation.",
    "domain": "hiv_stis"
  },
  {
    "id": 216,
    "chapter": 23,
    "question": "A patient with newly diagnosed HIV is being treated for cryptococcal meningitis. Which ART timing plan best reflects current guidance?",
    "options": {
      "A": "Start ART within the first few days of antifungal therapy despite the risk of CNS immune reconstitution.",
      "B": "Delay ART until cryptococcal therapy is fully completed months later regardless of the patient’s course.",
      "C": "Treat the meningitis first and coordinate deferred ART initiation with an HIV specialist.",
      "D": "Begin ART but shorten the antifungal course to reduce overlapping drug exposure."
    },
    "answer": "C",
    "explanation": "Immediate ART can worsen outcomes through CNS immune reconstitution in cryptococcal meningitis; timing is individualized but usually deferred after antifungal treatment begins.",
    "domain": "hiv_stis"
  },
  {
    "id": 217,
    "chapter": 23,
    "question": "A patient has a painless genital ulcer and a positive treponemal screening assay. What additional laboratory result is most useful for baseline management and later response assessment?",
    "options": {
      "A": "Obtain a repeat treponemal antibody result alone as the baseline marker of treatment response.",
      "B": "Measure serum inflammatory markers to determine the stage and later response of syphilis.",
      "C": "Use an HIV viral load to follow the response of the genital ulcer to syphilis therapy.",
      "D": "A quantitative nontreponemal titer."
    },
    "answer": "D",
    "explanation": "A quantitative RPR or VDRL titer complements treponemal testing and provides a baseline for follow-up.",
    "domain": "hiv_stis"
  },
  {
    "id": 218,
    "chapter": 23,
    "question": "A patient treated as an outpatient for pelvic inflammatory disease returns after 72 hours with persistent fever and pain. Which step is best?",
    "options": {
      "A": "Reassess diagnosis, complications, and antimicrobial regimen, and consider hospitalization.",
      "B": "Continue outpatient therapy unchanged and reassess after the full course has ended despite persistent fever.",
      "C": "Switch to symptomatic analgesia alone because lack of early improvement excludes PID.",
      "D": "Repeat STI screening without examining for abscess or considering an alternative cause."
    },
    "answer": "A",
    "explanation": "Failure to improve within about 72 hours requires reassessment, possible inpatient care, and evaluation for an abscess or alternative diagnosis.",
    "domain": "hiv_stis"
  },
  {
    "id": 219,
    "chapter": 24,
    "question": "A 58-year-old taking methotrexate has a hot swollen knee and fever that began yesterday. Which action should come first when feasible without delaying care for an unstable patient?",
    "options": {
      "A": "Aspirate the joint urgently and treat suspected septic arthritis.",
      "B": "Treat presumed rheumatoid flare with a higher methotrexate dose while waiting for fever to resolve.",
      "C": "Start a systemic glucocorticoid before obtaining fluid or assessing the risk of joint infection.",
      "D": "Order serum inflammatory markers alone and schedule aspiration only if swelling persists after several days."
    },
    "answer": "A",
    "explanation": "An acutely hot joint in an immunosuppressed patient is septic arthritis until evaluated. Synovial fluid testing is urgent; aspiration before antibiotics is useful when feasible, but treatment must not be delayed in a critically ill patient.",
    "domain": "rheumatology"
  },
  {
    "id": 220,
    "chapter": 24,
    "question": "A patient with fever, palpable purpura, rising creatinine, and blood in the urine is referred for a routine arthritis visit. What feature makes this an urgent assessment?",
    "options": {
      "A": "Palpable purpura considered as a skin-limited finding despite the rising creatinine.",
      "B": "A possible medication-associated rash with no evidence that the kidney findings are related.",
      "C": "Possible organ-threatening vasculitis with kidney involvement.",
      "D": "Fever and joint symptoms that may need routine rheumatology follow-up after renal testing."
    },
    "answer": "C",
    "explanation": "Fever, purpura, hematuria, and kidney injury point to possible systemic vasculitis with organ involvement. The chapter directs urgent assessment when renal and systemic red flags occur.",
    "domain": "rheumatology"
  },
  {
    "id": 221,
    "chapter": 24,
    "question": "A patient taking long-term systemic glucocorticoids for autoimmune disease reports fever and asks whether to stop all tablets immediately. Which advice is safest?",
    "options": {
      "A": "Stop chronic glucocorticoids immediately while arranging infection tests, then restart only if fever persists.",
      "B": "Evaluate infection promptly and avoid abrupt steroid withdrawal.",
      "C": "Continue immunosuppressants unchanged without examining for a potentially serious infection.",
      "D": "Increase the steroid dose empirically for an autoimmune flare before assessing the cause of fever."
    },
    "answer": "B",
    "explanation": "Immunosuppression increases infection risk. Chronic glucocorticoids should not be stopped suddenly because of adrenal suppression; the febrile illness and medication plan need clinical review.",
    "domain": "rheumatology"
  },
  {
    "id": 222,
    "chapter": 24,
    "question": "A patient has six weeks of symmetric hand swelling and morning stiffness lasting an hour. A rheumatoid-factor test is negative. What is the best next step?",
    "options": {
      "A": "Treat the negative rheumatoid factor as sufficient to exclude inflammatory synovitis despite swollen joints.",
      "B": "Arrange clinical rheumatologic evaluation of persistent synovitis.",
      "C": "Order a broad autoantibody panel and defer joint examination until all results return.",
      "D": "Begin osteoarthritis treatment alone because hand involvement rules out inflammatory arthritis."
    },
    "answer": "B",
    "explanation": "Persistent swollen joints and prolonged stiffness are clinical red flags for inflammatory arthritis. Serology must be interpreted with the examination rather than used as a solitary rule-out.",
    "domain": "rheumatology"
  },
  {
    "id": 223,
    "chapter": 24,
    "question": "A newly diagnosed patient with rheumatoid arthritis has persistent moderate disease activity and no contraindication to methotrexate. Which disease-modifying initial strategy is favored by ACR guidance?",
    "options": {
      "A": "Use hydroxychloroquine alone despite persistent moderate activity and no reason to avoid methotrexate.",
      "B": "Use intermittent oral glucocorticoids as the sole long-term disease-modifying strategy.",
      "C": "Start a biologic combination immediately before assessing response to conventional DMARD therapy.",
      "D": "Methotrexate monotherapy with monitoring."
    },
    "answer": "D",
    "explanation": "Methotrexate is the preferred initial conventional DMARD for moderate-to-high activity. Symptom relief alone does not control inflammatory joint damage.",
    "domain": "rheumatology"
  },
  {
    "id": 224,
    "chapter": 24,
    "question": "A patient taking methotrexate for rheumatoid arthritis feels better and asks to stop all follow-up blood work. What is the best response?",
    "options": {
      "A": "Monitor joint symptoms only and omit laboratory safety checks after clinical improvement.",
      "B": "Continue blood counts and chemistry monitoring but stop assessing inflammatory disease activity.",
      "C": "Continue disease-activity and medication-safety monitoring at an individualized interval.",
      "D": "Replace toxicity monitoring with annual radiographs of the hands and feet alone."
    },
    "answer": "C",
    "explanation": "Disease control and medication toxicity are separate monitoring needs. Clinical and laboratory follow-up remains necessary while on methotrexate.",
    "domain": "rheumatology"
  },
  {
    "id": 225,
    "chapter": 24,
    "question": "A patient with newly diagnosed systemic lupus erythematosus asks which baseline disease-modifying medicine is commonly recommended unless contraindicated. Which answer is best?",
    "options": {
      "A": "Use prednisone alone as a maintenance strategy despite the goal of limiting steroid exposure.",
      "B": "Hydroxychloroquine.",
      "C": "Use methotrexate as the baseline medicine without considering the patient’s organ involvement.",
      "D": "Start a biologic infusion before evaluating disease activity and organ involvement."
    },
    "answer": "B",
    "explanation": "The 2025 ACR SLE guideline recommends hydroxychloroquine for most patients and aims to minimize glucocorticoid exposure.",
    "domain": "rheumatology"
  },
  {
    "id": 226,
    "chapter": 24,
    "question": "A patient with SLE has no known nephritis and reports a new flare of joint and skin symptoms. Which screening measure is important now?",
    "options": {
      "A": "Check a complete blood count alone and defer urine testing until edema develops.",
      "B": "Use a serum autoantibody result alone to conclude that the kidneys are unaffected.",
      "C": "Urine protein assessment and kidney function evaluation.",
      "D": "Wait until the next annual visit to assess renal involvement despite a current flare."
    },
    "answer": "C",
    "explanation": "Lupus nephritis can be silent; the ACR recommends urine protein surveillance and additional evaluation during flares.",
    "domain": "rheumatology"
  },
  {
    "id": 227,
    "chapter": 24,
    "question": "A patient with SLE has new persistent proteinuria above 0.5 g/g and rising creatinine with no alternate explanation. What is the most useful next step?",
    "options": {
      "A": "Escalate anti-inflammatory analgesics and defer renal evaluation until arthritis improves.",
      "B": "Treat the proteinuria as proof of a single lupus nephritis class without tissue evaluation.",
      "C": "Consider kidney biopsy with specialist input.",
      "D": "Follow serum creatinine alone and disregard persistent proteinuria above the stated threshold."
    },
    "answer": "C",
    "explanation": "ACR conditionally recommends biopsy with significant proteinuria or unexplained kidney dysfunction to classify nephritis and guide treatment.",
    "domain": "rheumatology"
  },
  {
    "id": 228,
    "chapter": 24,
    "question": "A patient has crystal-proven gout with visible tophi and three flares in the last year. Which long-term plan is supported by ACR guidance?",
    "options": {
      "A": "Treat each flare only with anti-inflammatory medicines despite recurrent attacks and tophi.",
      "B": "Offer urate-lowering therapy and follow serum urate.",
      "C": "Use long-term colchicine alone as the only strategy to reduce tissue urate deposits.",
      "D": "Delay urate-lowering discussion until tophi cause irreversible joint deformity."
    },
    "answer": "B",
    "explanation": "Tophi and frequent flares are strong indications for urate-lowering therapy, with monitoring to a serum urate target.",
    "domain": "rheumatology"
  },
  {
    "id": 229,
    "chapter": 24,
    "question": "A patient with recurrent gout begins allopurinol. Which follow-up approach best reflects treat-to-target therapy?",
    "options": {
      "A": "Start low and adjust dose using serial serum urate measurements toward below 6 mg/dL.",
      "B": "Maintain the initial dose without checking whether serum urate reaches the treatment target.",
      "C": "Adjust therapy based only on flare pain rather than serial serum urate measurements.",
      "D": "Stop urate-lowering treatment once the first symptom-free month has passed."
    },
    "answer": "A",
    "explanation": "ACR recommends low-dose initiation and urate-guided titration to maintain a target below 6 mg/dL.",
    "domain": "rheumatology"
  },
  {
    "id": 230,
    "chapter": 24,
    "question": "A 74-year-old with shoulder stiffness develops a new temporal headache, jaw pain while chewing, and transient visual blurring. What should the internist do?",
    "options": {
      "A": "Arrange urgent assessment and treatment for suspected giant cell arteritis.",
      "B": "Schedule elective temporal artery evaluation before acting on the transient visual symptoms.",
      "C": "Treat as isolated polymyalgia rheumatica while deferring assessment of headache and jaw pain.",
      "D": "Offer a routine ophthalmology appointment without urgent vasculitis treatment discussion."
    },
    "answer": "A",
    "explanation": "The combination is concerning for giant cell arteritis, which can cause sudden permanent visual loss. Urgent evaluation and treatment are warranted.",
    "domain": "rheumatology"
  },
  {
    "id": 231,
    "chapter": 24,
    "question": "A patient with knee osteoarthritis wants a plan that improves function without increasing medication risk. Which first-line component is appropriate?",
    "options": {
      "A": "Prescribe systemic glucocorticoids for continuous use before trying activity or physical therapy.",
      "B": "A tailored exercise and strengthening program with self-management support.",
      "C": "Advise permanent activity avoidance and rely on analgesics alone for functional recovery.",
      "D": "Refer for joint replacement immediately without evaluating goals, comorbidity, or conservative care."
    },
    "answer": "B",
    "explanation": "Exercise and self-management are core osteoarthritis interventions; weight management may help when appropriate.",
    "domain": "rheumatology"
  },
  {
    "id": 232,
    "chapter": 24,
    "question": "An asymptomatic patient requests immunosuppression after a low-titer positive ANA ordered for nonspecific fatigue. What is the best next step?",
    "options": {
      "A": "Assess symptoms and examination before attributing disease to the isolated result.",
      "B": "Begin systemic glucocorticoids based on the antibody result before identifying any organ manifestation.",
      "C": "Diagnose lupus from the low-titer ANA alone despite the absence of characteristic symptoms.",
      "D": "Repeat the same ANA weekly until it becomes negative before taking a clinical history."
    },
    "answer": "A",
    "explanation": "Autoantibodies can be positive without active systemic rheumatic disease. Clinical context determines whether further workup or treatment is appropriate.",
    "domain": "rheumatology"
  },
  {
    "id": 233,
    "chapter": 24,
    "question": "A patient with lupus is about to start stronger immunosuppression. Which preparation best addresses preventable treatment harm?",
    "options": {
      "A": "Begin the medicine and postpone infection and vaccine review until an adverse event occurs.",
      "B": "Give live vaccines during profound immunosuppression without checking regimen-specific advice.",
      "C": "Review infection risks, vaccination status, comorbidities, and a monitoring plan.",
      "D": "Use joint pain alone to judge treatment safety, leaving comorbidity and infection risk unassessed."
    },
    "answer": "C",
    "explanation": "The ACR SLE guideline includes screening and monitoring of comorbidities and treatment-related infection risk. Regimen-specific vaccine and safety planning should precede treatment.",
    "domain": "rheumatology"
  },
  {
    "id": 234,
    "chapter": 24,
    "question": "A patient with controlled lupus has been taking prednisone daily for a year and asks whether the same dose must continue indefinitely. What is the best response?",
    "options": {
      "A": "Stop chronic prednisone immediately without checking adrenal suppression, flare risk, or a replacement disease-modifying plan.",
      "B": "Continue the current prednisone dose indefinitely without reviewing disease control or toxicity.",
      "C": "Replace supervised taper planning with intermittent high-dose steroid courses whenever symptoms occur.",
      "D": "Review a supervised taper and disease-modifying plan rather than assuming indefinite unchanged steroid use."
    },
    "answer": "D",
    "explanation": "Long-term glucocorticoid toxicity makes tapering a goal when disease control permits; abrupt cessation is unsafe. The plan must be individualized with the treating team.",
    "domain": "rheumatology"
  },
  {
    "id": 235,
    "chapter": 25,
    "question": "Minutes after an antibiotic infusion, a patient develops generalized hives, wheeze, and hypotension. What is the first drug treatment?",
    "options": {
      "A": "Give intramuscular epinephrine into the lateral thigh.",
      "B": "Give inhaled albuterol to address wheeze and low blood pressure.",
      "C": "Give IV diphenhydramine to address hives and low blood pressure.",
      "D": "Give IV hydrocortisone to address wheeze and low blood pressure."
    },
    "answer": "A",
    "explanation": "Airway and circulatory involvement after an exposure indicate anaphylaxis. Intramuscular epinephrine is first-line and must not wait for antihistamines or steroids; stop the exposure and support airway and circulation.",
    "domain": "allergy_derm"
  },
  {
    "id": 236,
    "chapter": 25,
    "question": "A patient treated for anaphylaxis has stable vital signs after initial therapy. Which discharge preparation best reduces harm from a future exposure?",
    "options": {
      "A": "Provide a brief avoidance note but leave autoinjector technique for an outpatient visit.",
      "B": "Prescribe an autoinjector without confirming the suspected trigger or discussing when to use it.",
      "C": "Document the trigger, teach autoinjector use, and give an emergency plan.",
      "D": "Document the reaction in the chart but rely on the patient to explain future exposure risks."
    },
    "answer": "C",
    "explanation": "Recurrence and biphasic symptoms remain possible after initial improvement. Documentation, an emergency plan, autoinjector teaching, and follow-up are part of safe anaphylaxis care.",
    "domain": "allergy_derm"
  },
  {
    "id": 237,
    "chapter": 25,
    "question": "A patient started a new anticonvulsant two weeks ago and now has painful widespread rash, mouth erosions, fever, and blistering. What is the most appropriate immediate response?",
    "options": {
      "A": "Hold the medicine and arrange a nonurgent clinic visit after the blisters have fully resolved.",
      "B": "Stop the drug and arrange urgent assessment for a severe drug reaction.",
      "C": "Treat the rash with oral antihistamine alone while continuing the new anticonvulsant.",
      "D": "Use a topical steroid and wait for a biopsy result before considering hospital assessment."
    },
    "answer": "B",
    "explanation": "Skin pain, mucosal involvement, blistering, and fever are red flags for a severe drug reaction such as SJS/TEN. Prompt withdrawal of the culprit and urgent assessment are required.",
    "domain": "allergy_derm"
  },
  {
    "id": 238,
    "chapter": 25,
    "question": "An adult has a new nonblanching purpuric rash, fever, and looks unwell. Which feature makes routine treatment for dry skin unsafe?",
    "options": {
      "A": "A new focal rash that blanches with pressure and has no associated symptoms.",
      "B": "Nonblanching lesions together with systemic illness.",
      "C": "A chronic itchy scaling eruption restricted to sites of repeated irritant contact.",
      "D": "A stable wheal that migrates and resolves without fever or systemic change."
    },
    "answer": "B",
    "explanation": "Nonblanching spots, petechiae, necrosis, or an ill patient require urgent assessment for systemic disease or infection rather than simple barrier care.",
    "domain": "allergy_derm"
  },
  {
    "id": 239,
    "chapter": 25,
    "question": "A patient becomes hypotensive with stridor immediately after a bee sting but has no visible hives. Which diagnosis best explains the presentation?",
    "options": {
      "A": "A vasovagal episode causing hypotension but not allergic airway narrowing.",
      "B": "An isolated asthma exacerbation without a separate circulatory process.",
      "C": "Anaphylaxis with respiratory and circulatory involvement.",
      "D": "A panic response to the sting without objective airway compromise."
    },
    "answer": "C",
    "explanation": "Anaphylaxis can present without hives; the immediate airway and circulatory findings after a sting support the diagnosis and demand urgent epinephrine.",
    "domain": "allergy_derm"
  },
  {
    "id": 240,
    "chapter": 25,
    "question": "A patient with food-triggered anaphylaxis needed two epinephrine doses and IV fluid for hypotension. Symptoms have resolved. Which observation plan is most defensible?",
    "options": {
      "A": "Discharge after a brief symptom-free interval with no adjustment for the severe initial episode.",
      "B": "Rely on a dose of glucocorticoid to prevent recurrence and shorten monitoring.",
      "C": "Observe only until the rash clears, without considering the earlier hypotension or repeated epinephrine.",
      "D": "Individualize an extended monitored observation period and discharge education."
    },
    "answer": "D",
    "explanation": "Severe initial presentation and repeated epinephrine raise concern for recurrence. Observation time and discharge planning should be individualized.",
    "domain": "allergy_derm"
  },
  {
    "id": 241,
    "chapter": 25,
    "question": "A patient has recovered from a severe perioperative allergic reaction, but the culprit agent is unclear. What is the best follow-up?",
    "options": {
      "A": "Label all agents used during anesthesia as established allergies without further evaluation.",
      "B": "Repeat the identical anesthetic regimen because the patient recovered completely.",
      "C": "Document the event and refer for specialist allergy evaluation before future exposure.",
      "D": "Defer recording the event until a future operation reveals the specific culprit."
    },
    "answer": "C",
    "explanation": "Formal evaluation can identify likely triggers and make future care safer; broad unexamined labels can also be harmful.",
    "domain": "allergy_derm"
  },
  {
    "id": 242,
    "chapter": 25,
    "question": "Three weeks after starting allopurinol, a patient develops diffuse rash, fever, facial swelling, eosinophilia, and elevated liver enzymes. What diagnosis is most concerning?",
    "options": {
      "A": "A simple morbilliform drug eruption without organ involvement or systemic symptoms.",
      "B": "Acute urticaria with transient wheals but without delayed hepatitis or eosinophilia.",
      "C": "Localized fixed drug eruption with recurrence at the same limited skin site.",
      "D": "Drug reaction with eosinophilia and systemic symptoms."
    },
    "answer": "D",
    "explanation": "The delayed rash with fever, facial edema, eosinophilia, and hepatitis is typical of DRESS and needs urgent drug cessation and systemic assessment.",
    "domain": "allergy_derm"
  },
  {
    "id": 243,
    "chapter": 25,
    "question": "A new medication was followed by widespread rash. Which finding most strongly escalates concern for SJS/TEN?",
    "options": {
      "A": "A pruritic symmetric rash with no mucosal symptoms or systemic illness.",
      "B": "Painful skin with oral erosions and blistering.",
      "C": "A small localized plaque that recurs at one site after each medication exposure.",
      "D": "A dry flexural eruption that improves with emollient and has no skin tenderness."
    },
    "answer": "B",
    "explanation": "Mucosal injury and painful blistering are high-risk features of severe cutaneous adverse reaction and require urgent assessment.",
    "domain": "allergy_derm"
  },
  {
    "id": 244,
    "chapter": 25,
    "question": "A well patient develops a mild symmetric maculopapular eruption one week after a new antibiotic. No fever, skin pain, or mucosal involvement is present. Which assessment is most useful before labeling it benign?",
    "options": {
      "A": "Review drug timing and examine for systemic or mucosal red flags, with clear reassessment advice.",
      "B": "Classify the eruption by morphology alone before confirming the new medicine timeline.",
      "C": "Assume the absence of fever today rules out later systemic evolution of a drug eruption.",
      "D": "Check only the original prescriber’s medication list without asking about recent nonprescription use."
    },
    "answer": "A",
    "explanation": "Early drug eruptions can evolve. A timeline and red-flag assessment are needed before deciding on outpatient management.",
    "domain": "allergy_derm"
  },
  {
    "id": 245,
    "chapter": 25,
    "question": "An adult with recurrent itchy, dry flexural eczema asks for a practical first treatment plan. Which approach is supported by dermatology guidance?",
    "options": {
      "A": "Regular moisturizer plus a suitable topical anti-inflammatory medicine for active areas.",
      "B": "Use an oral antihistamine alone to treat barrier inflammation and recurrent flexural flares.",
      "C": "Use daily topical antibiotic without evidence of secondary bacterial infection.",
      "D": "Use a strong topical steroid continuously on all skin areas without reassessing response or risk."
    },
    "answer": "A",
    "explanation": "Barrier care with moisturizers and appropriately selected topical therapy addresses inflammation and reduces flares.",
    "domain": "allergy_derm"
  },
  {
    "id": 246,
    "chapter": 26,
    "question": "A 73-year-old develops sudden aphasia and right arm weakness. Family last saw him normal 90 minutes ago. What is the best immediate pathway?",
    "options": {
      "A": "Activate stroke care, check glucose and anticoagulants, and image urgently.",
      "B": "Begin antiplatelet treatment after bedside examination but before excluding intracranial bleeding.",
      "C": "Obtain a routine outpatient MRI while monitoring whether the weakness improves on its own.",
      "D": "Focus on blood-pressure reduction first and determine the last-known-well time after imaging."
    },
    "answer": "A",
    "explanation": "Focal onset, last-known-well time, glucose, and anticoagulant exposure determine acute stroke evaluation. Immediate imaging distinguishes hemorrhage and informs reperfusion eligibility.",
    "domain": "neurology_acute"
  },
  {
    "id": 247,
    "chapter": 26,
    "question": "A patient with possible acute stroke has a bedside glucose of 42 mg/dL and new confusion. What should the team do while continuing urgent neurologic evaluation?",
    "options": {
      "A": "Continue the stroke pathway but defer glucose correction until a complete chemistry panel confirms the bedside result.",
      "B": "Attribute all symptoms to hypoglycemia and close the stroke pathway before reassessing after treatment.",
      "C": "Give oral carbohydrate immediately even though the patient is confused and swallowing safety is uncertain.",
      "D": "Correct the hypoglycemia promptly and reassess neurologic findings."
    },
    "answer": "D",
    "explanation": "Hypoglycemia can mimic or worsen neurologic deficits and should be corrected rapidly. The stroke pathway continues because a second cause may still be present.",
    "domain": "neurology_acute"
  },
  {
    "id": 248,
    "chapter": 26,
    "question": "A patient with sudden severe headache says it reached maximal intensity within seconds and is unlike any prior headache. What dangerous diagnosis must be considered first?",
    "options": {
      "A": "A migraine attack with a new severe pattern that can be treated without emergency imaging.",
      "B": "Cervicogenic headache attributed to muscle spasm despite the sudden maximal onset.",
      "C": "Acute bacterial sinusitis as the leading cause despite the thunderclap presentation.",
      "D": "Subarachnoid hemorrhage."
    },
    "answer": "D",
    "explanation": "A thunderclap headache raises concern for subarachnoid hemorrhage and warrants urgent emergency evaluation rather than a routine headache label.",
    "domain": "neurology_acute"
  },
  {
    "id": 249,
    "chapter": 26,
    "question": "After a confirmed stroke, a patient is alert and asks for water. No swallow assessment has been completed. What is the safest next step?",
    "options": {
      "A": "Keep oral intake on hold until swallowing safety is assessed.",
      "B": "Give a small water trial at the bedside because the patient is alert and asking appropriately.",
      "C": "Begin oral medicines with thickened liquid before a formal swallow screen is completed.",
      "D": "Observe for coughing at the next meal and request assessment only if symptoms develop."
    },
    "answer": "A",
    "explanation": "Stroke can impair swallowing even in an alert patient. Screening before oral intake reduces aspiration risk.",
    "domain": "neurology_acute"
  },
  {
    "id": 250,
    "chapter": 26,
    "question": "A patient with sudden left hemiparesis arrives within an acute treatment window. What is the key role of urgent brain imaging?",
    "options": {
      "A": "Determine the exact stroke mechanism from the symptoms alone before reviewing brain imaging.",
      "B": "Use noncontrast imaging only to estimate prior disability, leaving hemorrhage assessment for later.",
      "C": "Begin an antithrombotic immediately without excluding intracranial hemorrhage.",
      "D": "Distinguish hemorrhage and assess suitability for reperfusion pathways."
    },
    "answer": "D",
    "explanation": "Imaging clarifies stroke type and treatment eligibility; history and bedside safety assessment remain necessary.",
    "domain": "neurology_acute"
  },
  {
    "id": 251,
    "chapter": 26,
    "question": "A patient has a disabling deficit and vascular imaging shows a proximal large-vessel occlusion. What additional treatment pathway should the stroke team consider?",
    "options": {
      "A": "Endovascular thrombectomy eligibility assessment.",
      "B": "Give anticoagulation immediately for the occlusion before evaluating hemorrhage risk or stroke size.",
      "C": "Rely on IV fluids alone while deferring vascular specialist review until after discharge.",
      "D": "Offer only routine secondary prevention without assessing acute reperfusion eligibility."
    },
    "answer": "A",
    "explanation": "Large-vessel occlusion may be amenable to endovascular therapy in selected patients; imaging, timing, and clinical factors determine eligibility.",
    "domain": "neurology_acute"
  },
  {
    "id": 252,
    "chapter": 26,
    "question": "A patient with ischemic stroke is found to have persistent atrial fibrillation. What should the secondary-prevention plan explicitly address?",
    "options": {
      "A": "Use antiplatelet therapy alone without discussing the newly identified cardioembolic source.",
      "B": "Whether and when anticoagulation is indicated after assessing stroke size and bleeding risk.",
      "C": "Start anticoagulation immediately without considering infarct size or hemorrhagic transformation.",
      "D": "Choose long-term dual antiplatelet therapy solely because atrial fibrillation is present."
    },
    "answer": "B",
    "explanation": "Atrial fibrillation suggests a cardioembolic mechanism; anticoagulation decisions and timing require individualized stroke-team assessment.",
    "domain": "neurology_acute"
  },
  {
    "id": 253,
    "chapter": 26,
    "question": "A stroke survivor has a wet voice after a sip of water during supervised swallow screening. Which action is safest?",
    "options": {
      "A": "Continue unrestricted water and tablets because the patient was alert during the screen.",
      "B": "Use thickened liquids immediately without assessing what consistency is actually safe.",
      "C": "Pause oral intake and request formal swallowing assessment.",
      "D": "Repeat unsupervised water trials at meals while waiting for a formal evaluation."
    },
    "answer": "C",
    "explanation": "Wet voice may indicate impaired swallow safety. Oral intake should pause pending specialist assessment and an appropriate diet plan.",
    "domain": "neurology_acute"
  },
  {
    "id": 254,
    "chapter": 27,
    "question": "A 45-year-old has a first generalized seizure and is now awake. Which initial assessment best seeks a reversible cause?",
    "options": {
      "A": "Check glucose, electrolytes, medicines, toxins, and structural causes.",
      "B": "Obtain brain imaging alone and postpone review of reversible metabolic or medication causes.",
      "C": "Order serum electrolytes alone and assume a normal result excludes toxic or structural triggers.",
      "D": "Review medications alone and defer glucose testing because the patient is now fully awake."
    },
    "answer": "A",
    "explanation": "First-seizure assessment includes metabolic, drug, toxic, infectious, and structural causes. Calling it stress without evaluation risks missing treatable disease.",
    "domain": "neurology_common"
  },
  {
    "id": 255,
    "chapter": 27,
    "question": "A person has continuous convulsive activity and does not regain consciousness. Which response is most appropriate?",
    "options": {
      "A": "Provide airway and injury support while waiting for a postictal period before giving medication.",
      "B": "Give oral antiseizure medicine during ongoing convulsions after positioning the patient safely.",
      "C": "Protect airway and patient, then treat status epilepticus promptly.",
      "D": "Arrange emergency imaging before beginning protocol-based treatment of the prolonged seizure."
    },
    "answer": "C",
    "explanation": "Prolonged or repeated seizures without recovery are status epilepticus, a medical emergency. Airway, injury prevention, and prompt treatment take priority.",
    "domain": "neurology_common"
  },
  {
    "id": 256,
    "chapter": 27,
    "question": "A 60-year-old with a history of migraine reports a new abrupt severe headache with fever and neck stiffness. Which interpretation is safest?",
    "options": {
      "A": "Manage as the patient’s usual migraine because a prior diagnosis remains the strongest clue.",
      "B": "The changed pattern and systemic signs require urgent assessment for a dangerous secondary cause.",
      "C": "Treat presumed viral illness first and assess the abrupt severe headache only if fever persists.",
      "D": "Give symptomatic migraine treatment and arrange follow-up without urgent secondary-cause evaluation."
    },
    "answer": "B",
    "explanation": "Sudden onset, fever, and neck stiffness are red flags. A prior migraine diagnosis does not explain away a new dangerous pattern.",
    "domain": "neurology_common"
  },
  {
    "id": 257,
    "chapter": 27,
    "question": "An 82-year-old becomes inattentive and disoriented overnight after surgery. She received an antihistamine and opioid and has urinary retention. What is the best initial plan?",
    "options": {
      "A": "Use a scheduled sedative for agitation while deferring investigation of retention and medication effects.",
      "B": "Find reversible causes, review medicines, and support orientation.",
      "C": "Assume the acute change is progression of dementia and request only a long-term cognitive assessment.",
      "D": "Address the urinary catheter alone while leaving hypoxia, pain, infection, and medicines unassessed."
    },
    "answer": "B",
    "explanation": "Acute impaired attention is delirium. Medication effects, retention, infection, pain, hypoxia, and metabolic causes should be sought; nonpharmacologic support is important.",
    "domain": "neurology_common"
  },
  {
    "id": 258,
    "chapter": 27,
    "question": "An adult has a first unprovoked seizure and returns to baseline. Which follow-up plan best addresses recurrence and etiology?",
    "options": {
      "A": "Arrange neurologic follow-up with EEG and appropriate brain imaging.",
      "B": "Treat the event as definitively provoked by stress without EEG or structural assessment.",
      "C": "Start lifelong antiseizure medicine solely because one event occurred, without risk evaluation.",
      "D": "Defer all follow-up because a return to baseline excludes a seizure disorder."
    },
    "answer": "A",
    "explanation": "EEG and neuroimaging can identify abnormalities relevant to recurrence risk and management after a first seizure.",
    "domain": "neurology_common"
  },
  {
    "id": 259,
    "chapter": 27,
    "question": "A 52-year-old describes a headache that reached maximal intensity instantly. What is the best initial imaging test in an emergency evaluation?",
    "options": {
      "A": "Obtain a contrast-enhanced sinus CT first because severe head pain usually arises from sinus disease.",
      "B": "Noncontrast head CT.",
      "C": "Order elective brain MRI as the sole initial test despite an acute thunderclap presentation.",
      "D": "Use a normal neurologic examination to exclude subarachnoid hemorrhage before imaging."
    },
    "answer": "B",
    "explanation": "Noncontrast CT is the initial test for suspected subarachnoid hemorrhage. Further testing depends on timing, image quality, and remaining concern.",
    "domain": "neurology_common"
  },
  {
    "id": 260,
    "chapter": 27,
    "question": "A patient with mild dementia becomes suddenly inattentive and fluctuates between agitation and drowsiness after hospitalization. Which interpretation is best?",
    "options": {
      "A": "Treat the sudden change as progression of baseline dementia without searching for triggers.",
      "B": "Assess for superimposed delirium and obtain baseline history from family.",
      "C": "Give a sedative first and assess attention only after the fluctuating symptoms settle.",
      "D": "Wait for a repeat long-term cognitive test before evaluating new infection or medicines."
    },
    "answer": "B",
    "explanation": "Acute inattention and fluctuation suggest delirium even in a person with dementia. Collateral baseline and reversible-cause evaluation matter.",
    "domain": "neurology_common"
  },
  {
    "id": 261,
    "chapter": 27,
    "question": "An older inpatient with delirium is restless but redirectable and is not endangering anyone. Which initial approach is preferred?",
    "options": {
      "A": "Review contributors and provide orientation, sleep, sensory, and mobility support.",
      "B": "Begin scheduled antipsychotic therapy before checking pain, medicines, sleep, or oxygenation.",
      "C": "Use physical restraints to prevent wandering despite redirectable behavior and no safety threat.",
      "D": "Provide orientation alone while leaving medication and metabolic contributors unexamined."
    },
    "answer": "A",
    "explanation": "Nonpharmacologic care and correction of causes are first-line. Sedatives and restraints may worsen harm and are reserved for specific safety circumstances.",
    "domain": "neurology_common"
  },
  {
    "id": 262,
    "chapter": 28,
    "question": "An 84-year-old who managed independently last month now walks slowly, eats little, and misses appointments. What assessment best captures the significance of these changes?",
    "options": {
      "A": "Compare baseline function and assess cognition, nutrition, and mobility.",
      "B": "Assess laboratory markers alone and use normal results to conclude that the functional change is minor.",
      "C": "Treat the slow walking as expected aging without comparing it with the patient’s prior independence.",
      "D": "Assess only the cardiovascular system because the symptoms do not localize to another organ."
    },
    "answer": "A",
    "explanation": "Small shifts in function, nutrition, or attention can reveal serious illness. A geriatric assessment compares current status with baseline across medical, functional, and social domains.",
    "domain": "geriatrics"
  },
  {
    "id": 263,
    "chapter": 28,
    "question": "An 80-year-old has two falls when rising at night. She reports dizziness, takes a sleep aid and antihypertensive, and has a drop in blood pressure on standing. Which intervention addresses a likely modifiable cause?",
    "options": {
      "A": "Modify the antihypertensive alone without reviewing the sedating sleep aid or gait impairment.",
      "B": "Recommend a walker alone while leaving orthostatic symptoms and medication effects unaddressed.",
      "C": "Focus on home lighting alone despite the documented postural pressure drop and dizziness.",
      "D": "Review fall-risk drugs and address orthostasis and gait."
    },
    "answer": "D",
    "explanation": "Orthostasis and sedation are plausible contributors. The chapter supports medication review alongside gait, injury, and environmental assessment.",
    "domain": "geriatrics"
  },
  {
    "id": 264,
    "chapter": 28,
    "question": "A patient’s medication list omits an over-the-counter sleep remedy and two supplements that the patient takes daily. What is the most useful next step?",
    "options": {
      "A": "Use the prescribed-medication list as final and review supplements only if a laboratory abnormality develops.",
      "B": "Add the over-the-counter remedy to the chart but postpone assessment of actual dosing and fall risk.",
      "C": "Ask the pharmacy for fill history alone and treat it as a complete record of what is actually taken.",
      "D": "Reconcile everything actually taken, including OTC products and supplements."
    },
    "answer": "D",
    "explanation": "Medication reconciliation includes over-the-counter products and supplements, actual use, indication, benefit, and risk. This can expose prescribing cascades and avoidable adverse effects.",
    "domain": "geriatrics"
  },
  {
    "id": 265,
    "chapter": 28,
    "question": "An older adult has urinary urgency after a new diuretic and was given an anticholinergic that caused confusion. Which prescribing review is most appropriate?",
    "options": {
      "A": "Add a second bladder medicine to counter urinary urgency without reassessing the original diuretic.",
      "B": "Reassess the diuretic before treating its adverse effect with another drug.",
      "C": "Treat confusion as an unrelated aging change and continue both new medicines without review.",
      "D": "Change the anticholinergic dose alone while leaving the diuretic timing and indication unexamined."
    },
    "answer": "B",
    "explanation": "The chapter warns against treating one drug’s adverse effect with another without reviewing the first drug. The overall treatment plan should be aligned with benefit, risk, and patient goals.",
    "domain": "geriatrics"
  },
  {
    "id": 266,
    "chapter": 28,
    "question": "An older adult falls twice after getting out of bed and reports lightheadedness on standing. Which bedside assessment directly tests a likely mechanism?",
    "options": {
      "A": "Measure a single seated pressure without comparing symptoms or standing values.",
      "B": "Order bone density testing first to explain the episodes of postural lightheadedness.",
      "C": "Focus on footwear only despite dizziness linked to position change.",
      "D": "Orthostatic blood pressure with symptom assessment."
    },
    "answer": "D",
    "explanation": "Postural blood pressure measurement can identify orthostatic hypotension; medications, hydration, and gait still need review.",
    "domain": "geriatrics"
  },
  {
    "id": 267,
    "chapter": 28,
    "question": "A patient has recurrent falls and slow, unsteady walking but no acute injury. Which intervention best addresses the observed impairment?",
    "options": {
      "A": "Use medication review alone, without addressing the observed gait and strength deficits.",
      "B": "Referral for physical therapy or a structured balance and strength program.",
      "C": "Recommend a home hazard inspection alone despite a reproducible balance impairment.",
      "D": "Advise limiting all activity for several months to reduce immediate fall exposure."
    },
    "answer": "B",
    "explanation": "Gait impairment is a modifiable fall risk; exercise and therapy are indicated alongside other risk-factor changes.",
    "domain": "geriatrics"
  },
  {
    "id": 268,
    "chapter": 28,
    "question": "A 79-year-old with repeated trips at home has blurred vision and loose slippers. Which plan best addresses these risks?",
    "options": {
      "A": "Address footwear alone and postpone assessment of the blurred vision.",
      "B": "Order a balance class alone without checking the visual and environmental contributors.",
      "C": "Vision assessment and footwear change as part of a multifactorial fall plan.",
      "D": "Change the antihypertensive regimen despite no postural symptoms or medication review."
    },
    "answer": "C",
    "explanation": "Falls are multifactorial. Vision, footwear, gait, medicines, and home hazards should be considered together.",
    "domain": "geriatrics"
  },
  {
    "id": 269,
    "chapter": 28,
    "question": "An older adult taking a benzodiazepine, diphenhydramine, and an herbal sleep product reports falls. Which medication history is most complete?",
    "options": {
      "A": "Record all three products, actual dosing, indication, and possible safer alternatives.",
      "B": "Review only the prescribed benzodiazepine and omit sleep remedies obtained without prescription.",
      "C": "Stop the benzodiazepine abruptly without assessing dependence or withdrawal risk.",
      "D": "Focus on sleep duration alone without relating any medicine to fall timing."
    },
    "answer": "A",
    "explanation": "All products may affect cognition or balance; a careful plan may require supervised taper rather than sudden cessation.",
    "domain": "geriatrics"
  },
  {
    "id": 270,
    "chapter": 28,
    "question": "A 76-year-old requests a nightly sleeping pill for longstanding insomnia without a new acute illness. Which first-line approach is safest?",
    "options": {
      "A": "Use a sedating antihistamine nightly because it can be obtained without prescription.",
      "B": "Begin a benzodiazepine as permanent therapy without assessing fall or cognition risk.",
      "C": "Use sleep hygiene advice alone without offering structured behavioral treatment.",
      "D": "Offer cognitive behavioral therapy for insomnia and assess contributing problems."
    },
    "answer": "D",
    "explanation": "CBT-I has durable benefit and avoids the cognitive and fall risks of routine sedatives in older adults.",
    "domain": "geriatrics"
  },
  {
    "id": 271,
    "chapter": 28,
    "question": "An 81-year-old starts a bladder antimuscarinic and soon becomes confused and less steady. Which hypothesis should be tested?",
    "options": {
      "A": "Attribute the abrupt confusion to dementia without reviewing the new bladder medication.",
      "B": "Assume the drug cannot affect cognition because it is prescribed for the urinary tract.",
      "C": "Treat the unsteadiness as isolated deconditioning without investigating the timing.",
      "D": "A medication effect from anticholinergic exposure."
    },
    "answer": "D",
    "explanation": "Anticholinergic medicines can precipitate acute cognitive impairment; other causes must also be assessed.",
    "domain": "geriatrics"
  },
  {
    "id": 272,
    "chapter": 28,
    "question": "A patient accepts a balance class but cannot travel to it. Which next step makes the care plan more likely to work?",
    "options": {
      "A": "Keep the original referral and classify nonattendance as a lack of motivation.",
      "B": "Switch to a sedating medicine for fall prevention because the class is inaccessible.",
      "C": "Find an accessible home or community program and confirm the patient can participate.",
      "D": "Postpone all exercise planning until the patient can arrange transport independently."
    },
    "answer": "C",
    "explanation": "Fall prevention succeeds only when the intervention is feasible; transport, preferences, and functional limitations should shape the plan.",
    "domain": "geriatrics"
  },
  {
    "id": 273,
    "chapter": 29,
    "question": "A patient of reproductive potential presents with new unilateral pelvic pain and light bleeding. Pregnancy status is unknown. Which initial diagnostic step is most consequential?",
    "options": {
      "A": "Order pelvic ultrasound without checking pregnancy status or the patient’s hemodynamic stability.",
      "B": "Treat presumed pelvic infection before assessing whether pregnancy changes the differential.",
      "C": "Exclude pregnancy promptly while assessing stability and other urgent pelvic causes.",
      "D": "Arrange outpatient gynecology review based on the bleeding pattern while deferring urgent causes."
    },
    "answer": "C",
    "explanation": "Pelvic pain with bleeding requires consideration of pregnancy, including ectopic pregnancy, as well as infection and torsion. Pregnancy status changes diagnostic and treatment pathways.",
    "domain": "womens_health"
  },
  {
    "id": 274,
    "chapter": 29,
    "question": "A patient at 31 weeks of pregnancy has severe headache, visual changes, high blood pressure, proteinuria, and abnormal liver tests. What is the safest response?",
    "options": {
      "A": "Treat the headache symptomatically and reassess blood pressure at the next routine prenatal visit.",
      "B": "Focus on isolated proteinuria and defer neurologic and liver assessment until after delivery.",
      "C": "Use the nonpregnant hypertension protocol alone without urgent obstetric coordination.",
      "D": "Urgently assess and stabilize suspected severe preeclampsia."
    },
    "answer": "D",
    "explanation": "New hypertension plus neurologic symptoms and organ findings is concerning for preeclampsia with severe features. Maternal stabilization and obstetric evaluation are urgent.",
    "domain": "womens_health"
  },
  {
    "id": 275,
    "chapter": 29,
    "question": "A patient with a serious chronic disease says she may become pregnant and asks whether to stop her effective treatment immediately. What is the best plan?",
    "options": {
      "A": "Stop the effective medicine now and review relapse risk at a later preconception appointment.",
      "B": "Continue the current regimen unchanged without evaluating pregnancy-related treatment risks.",
      "C": "Review maternal and fetal risks and coordinate a safe treatment plan.",
      "D": "Change to an alternative medicine based on fetal risk alone without considering maternal disease control."
    },
    "answer": "C",
    "explanation": "Pregnancy planning changes medication choices, but abrupt withdrawal of a stabilizing medicine may harm the patient. Coordination with obstetrics, pharmacy, and the treating clinician supports an individualized plan.",
    "domain": "womens_health"
  },
  {
    "id": 276,
    "chapter": 29,
    "question": "A pregnant patient reports mild breathlessness but also sudden pleuritic chest pain and new focal neurologic weakness. Which interpretation is safest?",
    "options": {
      "A": "Attribute both symptoms to normal pregnancy physiology because mild breathlessness can be expected.",
      "B": "Treat the chest pain and focal deficit as urgent warning signs.",
      "C": "Investigate the chest pain but treat the focal weakness as unrelated until it recurs.",
      "D": "Arrange a routine pregnancy visit and document a symptom diary before deciding on urgent assessment."
    },
    "answer": "B",
    "explanation": "Pregnancy can cause nonspecific symptoms, but chest pain and focal neurologic deficits are red flags. Serious cardiopulmonary and neurologic causes must be assessed promptly.",
    "domain": "womens_health"
  },
  {
    "id": 277,
    "chapter": 29,
    "question": "A patient with a positive pregnancy test, unilateral pelvic pain, vaginal bleeding, and new dizziness arrives at urgent care. What should be prioritized?",
    "options": {
      "A": "Arrange routine outpatient ultrasonography without assessing the dizziness or vital signs.",
      "B": "Treat the bleeding as expected menses despite the positive pregnancy test and focal pain.",
      "C": "Begin symptomatic analgesia while deferring evaluation of pregnancy location until later.",
      "D": "Assess hemodynamic stability and urgently evaluate for ectopic pregnancy."
    },
    "answer": "D",
    "explanation": "Pain and bleeding in early pregnancy, especially with dizziness, require urgent assessment for ectopic pregnancy and possible hemorrhage.",
    "domain": "womens_health"
  },
  {
    "id": 278,
    "chapter": 29,
    "question": "A patient planning pregnancy asks what supplement is recommended before conception to reduce neural tube defects. Which advice is best for the usual-risk patient?",
    "options": {
      "A": "Begin folic acid only after the first prenatal ultrasound confirms a viable pregnancy.",
      "B": "Rely on dietary iron alone to reduce neural tube defects before conception.",
      "C": "Start folic acid after organ formation in the second trimester rather than before conception.",
      "D": "Take 400 micrograms of folic acid daily starting before pregnancy."
    },
    "answer": "D",
    "explanation": "Folic acid is most protective when present before and during early pregnancy. Higher-risk patients may require individualized dosing.",
    "domain": "womens_health"
  },
  {
    "id": 279,
    "chapter": 29,
    "question": "A pregnant patient taking a medicine that controls severe epilepsy asks whether to stop it immediately after a positive test. What is the safest answer?",
    "options": {
      "A": "Stop the antiseizure medicine abruptly and review maternal seizure risk at the next routine visit.",
      "B": "Arrange prompt medication-risk review and specialist coordination before changing therapy.",
      "C": "Continue the current regimen without any pregnancy-specific risk or benefit review.",
      "D": "Change to another antiseizure medicine immediately without specialist input or transition planning."
    },
    "answer": "B",
    "explanation": "Maternal disease control matters; abrupt withdrawal may be dangerous. A clinician should review risks, benefits, and safer alternatives promptly.",
    "domain": "womens_health"
  },
  {
    "id": 280,
    "chapter": 29,
    "question": "A postpartum patient has a new generalized seizure with severe blood pressure elevation and no alternative cause evident. Which treatment pathway is most appropriate?",
    "options": {
      "A": "Treat the event as a primary seizure disorder and defer evaluation of postpartum hypertension until follow-up.",
      "B": "Use an antihypertensive alone while deferring seizure management until laboratory results return.",
      "C": "Assume delivery excludes eclampsia and evaluate only for a primary seizure disorder.",
      "D": "Emergency stabilization with magnesium sulfate and blood-pressure management under obstetric protocol."
    },
    "answer": "D",
    "explanation": "Eclampsia can occur after delivery. Airway support, magnesium sulfate, blood-pressure control, and urgent obstetric care are required.",
    "domain": "womens_health"
  },
  {
    "id": 281,
    "chapter": 30,
    "question": "A patient scheduled for nonurgent surgery has poor functional capacity and known heart disease. Which preoperative test strategy is most appropriate?",
    "options": {
      "A": "Order stress testing for all known heart disease regardless of procedure risk or decision impact.",
      "B": "Test only if results will change perioperative management or consent.",
      "C": "Cancel the operation solely because functional capacity is poor without assessing active disease.",
      "D": "Use one abnormal screening result to dictate management without clinical or procedural context."
    },
    "answer": "B",
    "explanation": "Preoperative evaluation considers procedure urgency, functional capacity, comorbidity, and active problems. Additional testing should have a decision it can change.",
    "domain": "perioperative"
  },
  {
    "id": 282,
    "chapter": 30,
    "question": "A patient taking an anticoagulant is scheduled for an invasive procedure. The operating clinician suggests stopping it without reviewing the indication. What is the safer approach?",
    "options": {
      "A": "Stop the anticoagulant for a fixed interval without reviewing why it was prescribed or the procedure risk.",
      "B": "Continue anticoagulation for the procedure solely because thrombosis is possible after interruption.",
      "C": "Coordinate anticoagulation after weighing bleeding and clot risk.",
      "D": "Replace it with aspirin without discussing bleeding and thrombosis risks with the prescribing clinician."
    },
    "answer": "C",
    "explanation": "Anticoagulant interruption is procedure- and patient-specific. The chapter calls for coordination with the procedural team and the original prescriber rather than a blanket rule.",
    "domain": "perioperative"
  },
  {
    "id": 283,
    "chapter": 30,
    "question": "Two days after hip surgery, a 77-year-old has new hypoxemia, tachycardia, confusion, and chest discomfort. What is the most appropriate initial response?",
    "options": {
      "A": "Treat postoperative pain first and reassess the new oxygen requirement after the next medication round.",
      "B": "Assume atelectasis is the sole cause of hypoxemia and defer assessment of chest pain and perfusion.",
      "C": "Order chest imaging alone without bedside oxygenation, hemodynamic, and medication review.",
      "D": "Assess oxygenation and perfusion while investigating cardiopulmonary causes."
    },
    "answer": "D",
    "explanation": "New hypoxemia and tachycardia after surgery need structured assessment for clot, infection, aspiration, cardiac injury, medication effects, and other causes. A single symptom label is unsafe.",
    "domain": "perioperative"
  },
  {
    "id": 284,
    "chapter": 30,
    "question": "A patient is ready for discharge after treatment for pneumonia but does not know which antibiotic to take, cannot obtain oxygen, and has a pending culture. What is the highest-value discharge action?",
    "options": {
      "A": "Provide a routine discharge summary and let the outpatient clinician resolve oxygen and culture issues.",
      "B": "Confirm the antibiotic prescription but leave medication access and pending-result ownership unclear.",
      "C": "Reconcile medicines, secure oxygen, and assign culture follow-up.",
      "D": "Arrange oxygen delivery but postpone medicine reconciliation and warning-sign teaching until follow-up."
    },
    "answer": "C",
    "explanation": "Discharge planning must be executable. Medication reconciliation, equipment, access, follow-up, warnings, and pending-result ownership reduce transition failures.",
    "domain": "perioperative"
  },
  {
    "id": 285,
    "chapter": 30,
    "question": "A patient taking an SGLT2 inhibitor for heart failure is scheduled for elective surgery next week. What medication issue should be included in the preoperative plan?",
    "options": {
      "A": "Continue the SGLT2 inhibitor until the morning of surgery because the indication is heart failure.",
      "B": "Coordinate withholding the SGLT2 inhibitor for the recommended preoperative interval.",
      "C": "Stop only the beta-blocker while leaving perioperative SGLT2 therapy unreviewed.",
      "D": "Replace the SGLT2 inhibitor with an extra diuretic without assessing volume status."
    },
    "answer": "B",
    "explanation": "SGLT2 inhibitors are generally stopped three to four days before planned surgery to reduce metabolic acidosis risk; the rest of the heart-failure regimen needs individualized planning.",
    "domain": "perioperative"
  },
  {
    "id": 286,
    "chapter": 30,
    "question": "A patient with good exercise capacity and no cardiac symptoms is scheduled for a low-risk outpatient procedure. What is the best stress-testing strategy?",
    "options": {
      "A": "Do not order routine preoperative stress testing solely for clearance.",
      "B": "Order stress testing because the patient has no test result from the current calendar year.",
      "C": "Order stress testing solely to obtain a current measure of coronary reserve.",
      "D": "Postpone the procedure until a stress test is completed despite low risk and good capacity."
    },
    "answer": "A",
    "explanation": "Guidelines reserve stress testing for selected patients when risk is elevated and results would change management; routine testing here adds little value.",
    "domain": "perioperative"
  },
  {
    "id": 287,
    "chapter": 30,
    "question": "A patient leaves hospital while a blood culture is pending. Which discharge process closes the loop?",
    "options": {
      "A": "List the culture as pending in the discharge summary but leave review and communication responsibility unassigned.",
      "B": "Ask the patient to interpret the laboratory report when it becomes available.",
      "C": "Record who will review the result, when it is expected, and how the patient will be contacted.",
      "D": "Send the discharge summary to primary care without a result communication plan."
    },
    "answer": "C",
    "explanation": "AHRQ discharge guidance assigns responsibility and patient communication for pending results.",
    "domain": "perioperative"
  },
  {
    "id": 288,
    "chapter": 31,
    "question": "A drowsy patient is found beside several empty pill bottles. Respiratory rate is six per minute and pupils are small. Which immediate action is most appropriate?",
    "options": {
      "A": "Give naloxone alone and reassess breathing only after a toxicology screen returns.",
      "B": "Support breathing and observe without naloxone despite severe respiratory depression and miosis.",
      "C": "Focus on cataloguing the pill bottles before supporting airway and ventilation.",
      "D": "Support breathing, give naloxone, and assess for coingestion."
    },
    "answer": "D",
    "explanation": "Respiratory depression with miosis suggests an opioid toxidrome. Airway and ventilation support plus naloxone take priority; mixed ingestion and recurrence after naloxone must be considered.",
    "domain": "toxicology"
  },
  {
    "id": 289,
    "chapter": 31,
    "question": "A farm worker arrives wheezing with copious secretions after a pesticide spill; the clothing is still wet. What immediate plan protects both patient and staff?",
    "options": {
      "A": "Move the patient into an ordinary treatment room before addressing contaminated clothing.",
      "B": "Use chemical PPE, remove contaminated clothes, and support breathing during decontamination.",
      "C": "Give symptom-directed medicines while postponing responder protection and decontamination.",
      "D": "Await a cholinesterase result before supporting breathing or removing the chemical exposure."
    },
    "answer": "B",
    "explanation": "Possible pesticide exposure can threaten breathing, and wet contaminated clothing may expose responders. Use appropriate chemical PPE, remove contaminated clothing, and decontaminate while supporting breathing and seeking toxicology guidance. HHS CHEMM PPE: https://chemm.hhs.gov/incident-primer/ppe ; HHS CHEMM decontamination: https://chemm.hhs.gov/incident-primer/decontamination",
    "domain": "toxicology"
  },
  {
    "id": 290,
    "chapter": 31,
    "question": "A patient found outdoors in extreme heat is markedly hyperthermic and confused. Which intervention is most time critical?",
    "options": {
      "A": "Begin IV fluids and wait for electrolytes before starting active temperature reduction.",
      "B": "Administer antipyretic medication first and assess whether temperature falls before cooling.",
      "C": "Rapid cooling while supporting airway and circulation.",
      "D": "Transport to a monitored setting without active cooling until a core thermometer is available."
    },
    "answer": "C",
    "explanation": "Heat stroke combines high body temperature with neurologic dysfunction. Rapid cooling is essential; supportive care and evaluation proceed in parallel.",
    "domain": "toxicology"
  },
  {
    "id": 291,
    "chapter": 31,
    "question": "An adult reports ringing in the ears and is breathing rapidly after taking many pain tablets. Which poisoning pattern should be considered?",
    "options": {
      "A": "Opioid toxicity characterized by hypoventilation and altered consciousness.",
      "B": "Acetaminophen toxicity without a typical early hyperventilation pattern.",
      "C": "Salicylate toxicity with possible mixed acid-base disturbance.",
      "D": "Anticholinergic toxicity with delirium, dry skin, and urinary retention."
    },
    "answer": "C",
    "explanation": "Tinnitus and hyperventilation are characteristic clues to salicylate toxicity. Acid-base assessment and poison-center input are appropriate.",
    "domain": "toxicology"
  },
  {
    "id": 292,
    "chapter": 31,
    "question": "Several people from one house have headache after a heater malfunction. Their ordinary fingertip pulse oximetry is normal. Which diagnostic test is most relevant?",
    "options": {
      "A": "Use standard pulse oximetry as the sole test because the displayed saturation is normal.",
      "B": "Blood carboxyhemoglobin measurement with urgent exposure management.",
      "C": "Measure urine ketones as the primary marker of inhaled carbon monoxide exposure.",
      "D": "Order a routine complete blood count alone before taking the exposure history further."
    },
    "answer": "B",
    "explanation": "Standard pulse oximetry may read normally despite carbon monoxide exposure; co-oximetry and clinical assessment are needed.",
    "domain": "toxicology"
  },
  {
    "id": 293,
    "chapter": 31,
    "question": "A patient resumes breathing after naloxone for suspected opioid overdose. Which next step addresses a predictable risk?",
    "options": {
      "A": "End observation after the first response because naloxone and the opioid have identical duration.",
      "B": "Continue observation with repeated respiratory assessment for recurrent depression.",
      "C": "Focus on a urine drug screen while postponing repeated respiratory measurements.",
      "D": "Give a second naloxone dose routinely without checking whether breathing remains depressed."
    },
    "answer": "B",
    "explanation": "Naloxone duration may be shorter than the opioid effect, so recurrent respiratory depression can occur.",
    "domain": "toxicology"
  },
  {
    "id": 294,
    "chapter": 32,
    "question": "A patient with heart failure and diabetes is admitted with fever, a foot wound, congestion, hypotension, and rising creatinine. What reasoning strategy best avoids a premature single-cause explanation?",
    "options": {
      "A": "Treat congestion as the sole cause of kidney injury before assessing infection or medication use.",
      "B": "Treat the foot infection in isolation and reassess hypotension and renal function later.",
      "C": "Stabilize, investigate infection and perfusion, and review linked organ and drug effects.",
      "D": "Assign an unrelated diagnosis to each finding without considering a linked systemic process."
    },
    "answer": "C",
    "explanation": "The chapter’s case combines infection, congestion, kidney injury, and possible medication harm. Stabilization and multisystem reasoning prevent anchoring on one organ.",
    "domain": "capstone"
  },
  {
    "id": 295,
    "chapter": 32,
    "question": "A patient has fever, a new murmur, hematuria, and a skin lesion. One clinician assumes four separate illnesses; another assumes a single cause without testing. What reasoning strategy is best?",
    "options": {
      "A": "Test a unifying hypothesis without forcing every finding into it.",
      "B": "Investigate each organ separately before considering a possible shared mechanism.",
      "C": "Commit to one explanation and disregard findings that do not support it.",
      "D": "Focus on the most symptomatic organ and defer assessment of other systems."
    },
    "answer": "A",
    "explanation": "A common process may link cardiac, renal, and skin findings, but the hypothesis must be tested and alternatives kept open. This asks about diagnostic reasoning rather than simply recognizing endocarditis.",
    "domain": "capstone"
  },
  {
    "id": 296,
    "chapter": 32,
    "question": "After hospitalization, a patient cannot explain the new medicine schedule and has no transport to the planned follow-up. What is the most useful next step before discharge?",
    "options": {
      "A": "Use teach-back and arrange an accessible medicine and follow-up plan.",
      "B": "Repeat the medicine list in technical language and assume nodding confirms understanding.",
      "C": "Arrange transport alone while leaving the patient unable to explain the changed medicines.",
      "D": "Simplify the medicine schedule but postpone follow-up access planning until after discharge."
    },
    "answer": "A",
    "explanation": "A plan succeeds only if the patient understands and can carry it out. The chapter calls for explicit follow-up, pending-result ownership, and assessment of transport, cost, caregiving, and health literacy.",
    "domain": "capstone"
  },
  {
    "id": 297,
    "chapter": 32,
    "question": "An older patient is discharged after acute kidney injury. A blood culture remains pending. Which handoff detail is most important?",
    "options": {
      "A": "Name the clinician responsible for reviewing and acting on the culture result.",
      "B": "Place the pending culture in the summary without assigning a clinician to review its result.",
      "C": "Ask the patient to check the laboratory portal and decide whether treatment needs changing.",
      "D": "Schedule routine follow-up while leaving culture interpretation to whichever clinician sees the result."
    },
    "answer": "A",
    "explanation": "Pending results require an owner and action plan. This is a concrete part of safe longitudinal and discharge care.",
    "domain": "capstone"
  },
  {
    "id": 298,
    "chapter": 32,
    "question": "A stable patient has fever, a new murmur, and embolic skin findings. Endocarditis is suspected. What diagnostic step should precede empiric antibiotics when feasible?",
    "options": {
      "A": "Begin antibiotics before cultures despite the patient being stable enough for collection.",
      "B": "Use one normal inflammatory marker to exclude endocarditis without microbiology.",
      "C": "Obtain appropriate blood cultures.",
      "D": "Order only a urine culture even though the suspected infection is intravascular."
    },
    "answer": "C",
    "explanation": "Pretreatment blood cultures improve pathogen identification. In an unstable patient, cultures should be obtained rapidly without undue treatment delay.",
    "domain": "capstone"
  },
  {
    "id": 299,
    "chapter": 32,
    "question": "A patient nods during discharge teaching but cannot describe which heart-failure medicines changed. Which communication method best checks understanding?",
    "options": {
      "A": "Ask the patient to explain the plan in their own words and correct gaps.",
      "B": "Ask the patient whether the written instructions are clear, without requesting a demonstration.",
      "C": "Give the discharge list to a family member and assume the patient understands the changes.",
      "D": "Repeat the medication names but omit the purpose and schedule of each new drug."
    },
    "answer": "A",
    "explanation": "Teach-back can reveal misunderstandings and allows the team to revise the plan before discharge.",
    "domain": "capstone"
  },
  {
    "id": 300,
    "chapter": 32,
    "question": "Two days after discharge for a urinary infection, a blood culture identifies an organism resistant to the prescribed antibiotic. The patient is at home. What should the assigned reviewer do?",
    "options": {
      "A": "Contact the patient and treating team promptly to reassess therapy and current symptoms.",
      "B": "File the final result in the chart and wait for the next visit because the patient has left hospital.",
      "C": "Send an automated portal message without confirming receipt or reassessing the prescribed treatment.",
      "D": "Repeat the culture at the next visit before alerting anyone to the actionable finding."
    },
    "answer": "A",
    "explanation": "A finalized result that may change treatment requires timely clinical assessment and closed-loop communication. This tests action after a result returns, rather than preparation of the discharge plan.",
    "domain": "capstone"
  }
];
