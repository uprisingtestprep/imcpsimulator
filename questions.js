const QUESTIONS = [
  {
    "id": 1,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "They obtain a focused infection history and examination",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: They obtain a focused infection history and examination, start cautious fluid reassessment because the patient may be depleted, and monitor response rather than giving a fixed large volume by routine. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 2,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on The Focused History and Problem Representation, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "B": "A patient may be admitted with atrial fibrillation after stopping a beta-blocker because of fatigue",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A patient may be admitted with atrial fibrillation after stopping a beta-blocker because of fatigue, or with confusion after taking a sleeping tablet and an antihistamine together. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 3,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on Communication and Handoff, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Use a structured handoff that names the patient",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Use a structured handoff that names the patient, the current syndrome, the key background, the active problem, the treatment being given, and the specific issue the next clinician must watch. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 4,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on The Focused History and Problem Representation, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Build a focused history around the reason for admission"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: After the initial safety check, build a focused history around the reason for admission, the course over time, and the patient's baseline function. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 5,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on A Safe First Assessment, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "A bedside glucose should be obtained for confusion",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: A bedside glucose should be obtained for confusion, sweating, seizure, or unexplained deterioration because hypoglycemia is fast to identify and fast to correct. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 6,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on Developing and Testing the Differential, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "A low pretest probability makes a positive screening test less trustworthy because false positives become a larger share",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A low pretest probability makes a positive screening test less trustworthy because false positives become a larger share of positive results. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 7,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on Communication and Handoff, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "\"Call if urine output is below 0.5 mL/kg/hour for two hours or oxygen need rises above 4 L/min\"",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: \"Call if urine output is below 0.5 mL/kg/hour for two hours or oxygen need rises above 4 L/min\" is more useful than \"monitor closely.\" The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 8,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on A Safe First Assessment, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "The first ward assessment is both a safety check and a reasoning exercise"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: The first ward assessment is both a safety check and a reasoning exercise. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 9,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on A Safe First Assessment, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Exposure asks about temperature, skin, wounds, drains, and the abdomen",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Exposure asks about temperature, skin, wounds, drains, and the abdomen. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 10,
    "domain": "clinical_reasoning",
    "chapter": 1,
    "question": "During the section on The Ward Playbook, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Use a consistent review order as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Use a consistent review order. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 11,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During the section on Shared Decision Making, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Describes the benefits and harms in plain language",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The clinician explains the options, including observation or no treatment, describes the benefits and harms in plain language, checks understanding, and invites the patient to state what matters most. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 12,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During this clinical scenario, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "And a home safety and gait assessment is arranged",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: The sedating antihistamine is stopped, the blood pressure plan is reviewed, and a home safety and gait assessment is arranged. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 13,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During this clinical scenario, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "He asks whether he can stop his anticoagulant because he has read that falls make it dangerous",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: He asks whether he can stop his anticoagulant because he has read that falls make it dangerous. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 14,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During this clinical scenario, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "And choose an anticoagulant compatible with his kidney function and preferences"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: It is how to reduce fall risk, review the medication that increases sedation, address orthostasis, and choose an anticoagulant compatible with his kidney function and preferences. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 15,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "The clinician explains the absolute stroke and bleeding risks",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The clinician explains the absolute stroke and bleeding risks, discusses that a direct oral anticoagulant may be safer than no treatment depending on renal function and drug interactions, and reviews the patient's fear of a fall. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 16,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During the section on Did You Know, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Always ask how many people must be treated",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Always ask how many people must be treated, for how long, to produce an outcome the patient can feel. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 17,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During the section on Absolute Risk and the Size of Benefit, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Three will have a stroke in the next five years without treatment",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: \"Out of 100 people like you, three will have a stroke in the next five years without treatment, and two will have a stroke with treatment\" is clearer than \"a one-third relative reduction.\" Use the same denominator, time frame, and endpoint for benefit and harm. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 18,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During the section on Screening and Diagnostic Tests, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "A screening test is justified when the disease is important"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: A screening test is justified when the disease is important, detectable before symptoms, treatable, and more likely to benefit when found early. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 19,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During the section on Screening and Diagnostic Tests, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "A positive result that leads to more testing without a plan for treatment is not useful",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: A positive result that leads to more testing without a plan for treatment is not useful. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 20,
    "domain": "evidence_communication",
    "chapter": 2,
    "question": "During the section on From Evidence to a Useful Clinical Question, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Clinical evidence comes from trials, cohort studies, case-control studies, systematic reviews, guidelines, and expert reasoning",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Clinical evidence comes from trials, cohort studies, case-control studies, systematic reviews, guidelines, and expert reasoning. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 21,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Prevention Is Part of Every Clinical Encounter, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "A patient with limited life expectancy may benefit more from symptom control and caregiver support than from",
      "B": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note",
      "C": "Leave all pending results without assigning a responsible clinician, review date, or clear escalation trigger",
      "D": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: A patient with limited life expectancy may benefit more from symptom control and caregiver support than from a cancer test that will not change the remaining years. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 22,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Cancer Screening, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "And the patient's willingness to undergo follow-up tests and treatment",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Cancer screening decisions depend on age, risk, life expectancy, prior results, and the patient's willingness to undergo follow-up tests and treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 23,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Cancer Screening, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "B": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "C": "A screening test is useful only when the patient would accept the next step after an abnormal result",
      "D": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: A screening test is useful only when the patient would accept the next step after an abnormal result. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 24,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Cancer Screening, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Or prior disease may need earlier or more intensive screening"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Patients at high risk because of genetics, occupational exposure, or prior disease may need earlier or more intensive screening. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 25,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Bone Health, Falls, and Home Safety, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "What treatments they would want if they could no longer speak",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Ask who the patient trusts, what matters most, what treatments they would want if they could no longer speak, and where documents are stored. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 26,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Smoking, Alcohol, and Weight, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Bariatric surgery or newer pharmacologic treatment may be appropriate for selected patients after risk and benefit review",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Bariatric surgery or newer pharmacologic treatment may be appropriate for selected patients after risk and benefit review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 27,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Vaccination, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "When a patient has an uncertain history, obtain records when possible and use the safest available schedule",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: When a patient has an uncertain history, obtain records when possible and use the safest available schedule. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 28,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Bone Health, Falls, and Home Safety, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "D": "Osteoporosis treatment can reduce fracture risk, but adherence depends on explaining the benefit and monitoring side effects"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Osteoporosis treatment can reduce fracture risk, but adherence depends on explaining the benefit and monitoring side effects. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 29,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Vaccination, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Review the record rather than assuming that adult patients are up to date",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Review the record rather than assuming that adult patients are up to date. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 30,
    "domain": "prevention",
    "chapter": 3,
    "question": "During the section on Prevention Is Part of Every Clinical Encounter, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "A patient admitted with a fall may need bone health review",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A patient admitted with a fall may need bone health review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 31,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Measuring Risk and Measuring Blood Pressure, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Blood pressure should be checked with a cuff of the correct size",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Blood pressure should be checked with a cuff of the correct size, the arm supported at heart level, and the patient rested. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 32,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Monitoring and Follow-Up, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Withhold all treatment until the patient can provide a complete history, every old record, and full documentation",
      "B": "For lifestyle change, ask what actually happened rather than asking whether the patient was \"good.\" A patient who",
      "C": "Order the most specialized test first and postpone airway, breathing, circulation, and glucose checks until later",
      "D": "Use one fixed management plan for every patient without reviewing baseline function, medicines, or personal goals"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: For lifestyle change, ask what actually happened rather than asking whether the patient was \"good.\" A patient who reduced sodium on three days of the week has useful information even if the result is incomplete. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 33,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Treating Hypertension, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "Check for orthostasis and kidney function after starting or increasing medications in a susceptible patient",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Check for orthostasis and kidney function after starting or increasing medications in a susceptible patient. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 34,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Measuring Risk and Measuring Blood Pressure, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "And use home or ambulatory readings when the diagnosis is uncertain"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Repeat the measurement, check the other arm when appropriate, and use home or ambulatory readings when the diagnosis is uncertain. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 35,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Measuring Risk and Measuring Blood Pressure, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Secondary causes deserve consideration when hypertension is resistant",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Secondary causes deserve consideration when hypertension is resistant, starts early, worsens abruptly, or is accompanied by clues such as hypokalemia, abdominal bruit, episodic sweating and palpitations, snoring with daytime sleepiness, or deteriorating kidney function after an angiotensin receptor blocker. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 36,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Lipids and Atherosclerotic Risk, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "Severe hypertriglyceridemia may need urgent treatment, including dietary change, glucose control, and specialist input",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Severe hypertriglyceridemia may need urgent treatment, including dietary change, glucose control, and specialist input. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 37,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Lipids and Atherosclerotic Risk, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Very high levels can cause pancreatitis, especially with uncontrolled diabetes or alcohol use",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Very high levels can cause pancreatitis, especially with uncontrolled diabetes or alcohol use. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 38,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Acute Presentations That Change the Plan, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "The medication review is part of acute assessment"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: The medication review is part of acute assessment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 39,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Measuring Risk and Measuring Blood Pressure, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "A patient with mildly elevated pressure and no other risk factors may need lifestyle treatment and follow-up",
      "B": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note",
      "C": "Leave all pending results without assigning a responsible clinician, review date, or clear escalation trigger",
      "D": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: A patient with mildly elevated pressure and no other risk factors may need lifestyle treatment and follow-up, while a patient with diabetes and prior stroke may need medication at a lower pressure threshold. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 40,
    "domain": "cardiovascular_risk",
    "chapter": 4,
    "question": "During the section on Treating Hypertension, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "A patient who is pregnant or could become pregnant needs a different plan because some antihypertensives are harmful",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A patient who is pregnant or could become pregnant needs a different plan because some antihypertensives are harmful in pregnancy. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 41,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During the section on Immediate Actions, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Treat hypoxemia, but do not give oxygen routinely to a patient with normal saturation",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Treat hypoxemia, but do not give oxygen routinely to a patient with normal saturation. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 42,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During the section on Immediate Actions, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "B": "Check glucose and electrolytes, and review medicines that affect heart rate, blood pressure, or clotting",
      "C": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Check glucose and electrolytes, and review medicines that affect heart rate, blood pressure, or clotting. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 43,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During the section on Immediate Actions, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Give aspirin when acute coronary syndrome is suspected unless there is a clear contraindication",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Give aspirin when acute coronary syndrome is suspected unless there is a clear contraindication. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 44,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During the section on Immediate Actions, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Control severe pain and anxiety while avoiding unnecessary sedation"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Control severe pain and anxiety while avoiding unnecessary sedation. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 45,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During the section on Focused Assessment, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Chest pain assessment starts with stability as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Chest pain assessment starts with stability. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 46,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During this clinical scenario, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Secondary prevention includes high-intensity lipid therapy, blood pressure control, glucose review, smoking cessation, and a clear medication schedule",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Secondary prevention includes high-intensity lipid therapy, blood pressure control, glucose review, smoking cessation, and a clear medication schedule. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 47,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During the section on Immediate Actions, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Place the patient on cardiac monitoring and obtain intravenous access when unstable",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Place the patient on cardiac monitoring and obtain intravenous access when unstable. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 48,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During this clinical scenario, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "She receives aspirin, monitoring, and urgent cardiology review"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: She receives aspirin, monitoring, and urgent cardiology review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 49,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During the section on Risk Stratification, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "High-risk patients need early invasive assessment as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: High-risk patients need early invasive assessment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 50,
    "domain": "acute_cardiology",
    "chapter": 5,
    "question": "During this clinical scenario, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "B": "Anti-ischemic and anticoagulant treatment is selected with attention to bleeding risk and kidney function",
      "C": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Anti-ischemic and anticoagulant treatment is selected with attention to bleeding risk and kidney function. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 51,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Congestion and perfusion are reassessed after each treatment step",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Congestion and perfusion are reassessed after each treatment step. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 52,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During the section on Bedside Hemodynamics, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Look for the trigger of decompensation: missed medications, excess sodium, arrhythmia, ischemia, infection, uncontrolled pressure, anemia, kidney injury,",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Look for the trigger of decompensation: missed medications, excess sodium, arrhythmia, ischemia, infection, uncontrolled pressure, anemia, kidney injury, alcohol, or a medicine that promotes fluid retention. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 53,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During the section on Guideline Therapy, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "For heart failure with preserved ejection fraction, congestion control, blood pressure management, rhythm control, and selected medication treatment",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: For heart failure with preserved ejection fraction, congestion control, blood pressure management, rhythm control, and selected medication treatment are important. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 54,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During the section on Acute Management, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "When oxygen is low, support oxygenation while treating the cause"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: When oxygen is low, support oxygenation while treating the cause. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 55,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During the section on Acute Management, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Inotropic support belongs in a monitored setting with a clear question about whether the patient is a candidate",
      "B": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines",
      "C": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart",
      "D": "Withhold all treatment until the patient can provide a complete history, every old record, and full documentation"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Inotropic support belongs in a monitored setting with a clear question about whether the patient is a candidate for advanced therapy. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 56,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During this clinical scenario, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "The team avoids medications that lower pressure unnecessarily",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: The team avoids medications that lower pressure unnecessarily, checks renal function and potassium, and arranges social support and medication access. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 57,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During the section on Bedside Hemodynamics, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "A patient can be fluid overloaded without crackles, and crackles can come from pneumonia or another cause",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: A patient can be fluid overloaded without crackles, and crackles can come from pneumonia or another cause. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 58,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During the section on Acute Management, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "D": "Use noninvasive ventilation for selected patients with severe respiratory distress from pulmonary edema and no contraindication"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Use noninvasive ventilation for selected patients with severe respiratory distress from pulmonary edema and no contraindication. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 59,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During this clinical scenario, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Treat the congestion and the cause while protecting pressure and perfusion",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Treat the congestion and the cause while protecting pressure and perfusion. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 60,
    "domain": "heart_failure",
    "chapter": 6,
    "question": "During the section on Acute Management, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "A hypotensive patient with congestion needs urgent senior review",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A hypotensive patient with congestion needs urgent senior review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 61,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During the section on Syncope Evaluation, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Admit or monitor patients with a likely arrhythmic cause",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Admit or monitor patients with a likely arrhythmic cause, structural heart disease, serious injury, or an unexplained high-risk presentation. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 62,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During the section on Rhythm Assessment, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "A patient with palpitations and a normal examination needs a thoughtful rhythm history",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A patient with palpitations and a normal examination needs a thoughtful rhythm history, but an unstable patient with hypotension, ischemia, altered consciousness, or heart failure needs immediate rhythm assessment and treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 63,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During the section on Rhythm Assessment, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines",
      "B": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart",
      "C": "Rate control is enough for some patients; rhythm control may improve symptoms or be preferred in selected cases",
      "D": "Withhold all treatment until the patient can provide a complete history, every old record, and full documentation"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Rate control is enough for some patients; rhythm control may improve symptoms or be preferred in selected cases. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 64,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During this clinical scenario, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "The QT-active drug is stopped, electrolytes are corrected, and her diuretic plan is reviewed"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: The QT-active drug is stopped, electrolytes are corrected, and her diuretic plan is reviewed. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 65,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "She is admitted until the rhythm risk is clarified",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: She is admitted until the rhythm risk is clarified, and a wearable monitor is arranged if the evaluation is otherwise reassuring. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 66,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During the section on Rhythm Assessment, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Review medicines that prolong the QT interval, stimulate the heart, or cause bradycardia",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Review medicines that prolong the QT interval, stimulate the heart, or cause bradycardia. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 67,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During the section on Valve Red Flags, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Seek urgent input for syncope or heart failure from a suspected valve lesion",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Seek urgent input for syncope or heart failure from a suspected valve lesion, a new murmur with fever and positive cultures, acute severe aortic regurgitation, or a rapidly worsening patient. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 68,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During the section on Syncope Evaluation, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Reassure with a structured follow-up plan only when the risk has been assessed"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Reassure with a structured follow-up plan only when the risk has been assessed. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 69,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During the section on Rhythm Assessment, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Estimate embolic risk, assess bleeding risk, and decide whether anticoagulation is indicated",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Estimate embolic risk, assess bleeding risk, and decide whether anticoagulation is indicated. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 70,
    "domain": "rhythm_valve",
    "chapter": 7,
    "question": "During this clinical scenario, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "B": "Syncope becomes a high-risk problem when the situation, heart disease, or ECG points to an arrhythmic cause",
      "C": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Syncope becomes a high-risk problem when the situation, heart disease, or ECG points to an arrhythmic cause. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 71,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Arterial Assessment, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Stop smoking, control blood pressure, use statin therapy, and manage diabetes as part of limb risk reduction",
      "B": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note",
      "C": "Leave all pending results without assigning a responsible clinician, review date, or clear escalation trigger",
      "D": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Stop smoking, control blood pressure, use statin therapy, and manage diabetes as part of limb risk reduction. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 72,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on VTE Assessment, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "B": "For suspected deep vein thrombosis, assess leg swelling, asymmetry, risk factors, and alternative diagnoses",
      "C": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: For suspected deep vein thrombosis, assess leg swelling, asymmetry, risk factors, and alternative diagnoses. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 73,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Arterial Assessment, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Anticoagulation may be started while urgent vascular expertise is arranged",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Anticoagulation may be started while urgent vascular expertise is arranged, but the main treatment is prompt restoration of flow. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 74,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Treatment Safety, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Treat the underlying cause after the acute event"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Treat the underlying cause after the acute event: cancer, surgery, immobility, estrogen use, inherited clotting disorders, or a missed prophylaxis opportunity. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 75,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Treatment Safety, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Compression and mobilization may reduce post-thrombotic symptoms in the right patient",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Compression and mobilization may reduce post-thrombotic symptoms in the right patient, but a swollen limb with severe pain or compromised arterial flow needs urgent review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 76,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Arterial Assessment, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Check pulses and inspect the feet in every patient with diabetes or established vascular disease",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Check pulses and inspect the feet in every patient with diabetes or established vascular disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 77,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During this clinical scenario, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Leave all pending results without assigning a responsible clinician, review date, or clear escalation trigger",
      "B": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic",
      "C": "His anticoagulation plan is restarted with access support, and follow-up includes vascular and cardiac review",
      "D": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: His anticoagulation plan is restarted with access support, and follow-up includes vascular and cardiac review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 78,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Treatment Safety, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart",
      "B": "Continue antibiotics indefinitely without reviewing the syndrome, culture results, source control, or a stop date",
      "C": "Order the most specialized test first and postpone airway, breathing, circulation, and glucose checks until later",
      "D": "Check baseline blood counts, renal and liver function, pregnancy status when relevant, and interacting medicines"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Check baseline blood counts, renal and liver function, pregnancy status when relevant, and interacting medicines. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 79,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Arterial Assessment, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Chronic peripheral artery disease may cause claudication, rest pain, nonhealing wounds, or gangrene",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Chronic peripheral artery disease may cause claudication, rest pain, nonhealing wounds, or gangrene. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 80,
    "domain": "vascular_vte",
    "chapter": 8,
    "question": "During the section on Arterial Assessment, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Suspect it with sudden pain, pallor, pulselessness, paresthesia, paralysis, or cool skin",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Suspect it with sudden pain, pallor, pulselessness, paresthesia, paralysis, or cool skin. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 81,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on Asthma, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Do not rely on a reliever alone when the patient needs controller treatment",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Do not rely on a reliever alone when the patient needs controller treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 82,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During this clinical scenario, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Her reliever overuse indicates poor control and possible undertreated inflammation",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Her reliever overuse indicates poor control and possible undertreated inflammation. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 83,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on Asthma, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "B": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "C": "Poor control may be due to untreated inflammation, exposure, sleep apnea, reflux, or a wrong diagnosis",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Poor control may be due to untreated inflammation, exposure, sleep apnea, reflux, or a wrong diagnosis. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 84,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on COPD, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Controlled oxygen is appropriate, and the care plan should avoid both hypoxemia and unnecessary high-flow exposure"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Controlled oxygen is appropriate, and the care plan should avoid both hypoxemia and unnecessary high-flow exposure. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 85,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on Asthma, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Ask about prior intensive care admission, nebulizer use, corticosteroids, and adherence",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Ask about prior intensive care admission, nebulizer use, corticosteroids, and adherence. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 86,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During this clinical scenario, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Treat the severe episode and the long-term control problem",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat the severe episode and the long-term control problem. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 87,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on Chapter Recap, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Treat severe bronchospasm promptly and monitor for exhaustion",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Treat severe bronchospasm promptly and monitor for exhaustion. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 88,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on Chapter Recap, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Use vaccination and smoking cessation as core treatment"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Use vaccination and smoking cessation as core treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 89,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on COPD, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Assess severity by oxygen, work of breathing, ability to speak, mental status, and presence of pneumonia or another",
      "B": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Assess severity by oxygen, work of breathing, ability to speak, mental status, and presence of pneumonia or another trigger. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 90,
    "domain": "airway_disease",
    "chapter": 9,
    "question": "During the section on Asthma, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic",
      "B": "Assess speech, work of breathing, oxygen saturation, air entry, mental status, and response to bronchodilators",
      "C": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines",
      "D": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Assess speech, work of breathing, oxygen saturation, air entry, mental status, and response to bronchodilators. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 91,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Pleural Disease, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "A pleural procedure can cause pneumothorax or bleeding, so obtain consent and monitor after the procedure",
      "B": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "C": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: A pleural procedure can cause pneumothorax or bleeding, so obtain consent and monitor after the procedure. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 92,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Tuberculosis, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Do not stop airborne precautions solely because a test is pending",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Do not stop airborne precautions solely because a test is pending. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 93,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Pneumonia, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Reassess after 48 to 72 hours as part of safe care",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Reassess after 48 to 72 hours. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 94,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Pneumonia, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note",
      "D": "Aspiration pneumonia is not a reason to give antibiotics to every patient with a witnessed choking episode"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Aspiration pneumonia is not a reason to give antibiotics to every patient with a witnessed choking episode. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 95,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Reassess the pneumonia pathway when fluid, obstruction, or an unusual exposure changes the case",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Reassess the pneumonia pathway when fluid, obstruction, or an unusual exposure changes the case. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 96,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Chapter Recap, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Use severity and home support to decide where pneumonia is treated",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Use severity and home support to decide where pneumonia is treated. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 97,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During this clinical scenario, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "The team assesses for loculation, infection, and drainage response",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: The team assesses for loculation, infection, and drainage response. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 98,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Chapter Recap, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Start airborne precautions early when tuberculosis is suspected"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Start airborne precautions early when tuberculosis is suspected. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 99,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Chapter Recap, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Reassess nonresponse for wrong diagnosis and complications as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Reassess nonresponse for wrong diagnosis and complications. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 100,
    "domain": "respiratory_infection",
    "chapter": 10,
    "question": "During the section on Pneumonia, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "And the ability to eat and take medicines",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Assess severity with vital signs, oxygen need, confusion, kidney function, blood pressure, and the ability to eat and take medicines. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 101,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During the section on Pulmonary Embolism, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Look for the provoking cause and document the plan for follow-up imaging or repeat assessment",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: After the acute event, look for the provoking cause and document the plan for follow-up imaging or repeat assessment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 102,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During this clinical scenario, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "And she is referred urgently to a pulmonary hypertension center",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Oxygen is used as needed, fluid status is reviewed, and she is referred urgently to a pulmonary hypertension center. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 103,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During this clinical scenario, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "She is diagnosed with pulmonary arterial hypertension and starts a monitored treatment plan",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: She is diagnosed with pulmonary arterial hypertension and starts a monitored treatment plan. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 104,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During the section on Pulmonary Embolism, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Assess bleeding risk, kidney function, pregnancy, cancer, and duration of treatment"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Assess bleeding risk, kidney function, pregnancy, cancer, and duration of treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 105,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During the section on Interstitial Lung Disease, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Referral to a specialist is appropriate when the diagnosis is unclear",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Referral to a specialist is appropriate when the diagnosis is unclear, the disease is progressive, or treatment may require immunosuppression. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 106,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During the section on Pulmonary Hypertension, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Referral to a center with expertise is appropriate for suspected pulmonary arterial hypertension or chronic thromboembolic disease",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Referral to a center with expertise is appropriate for suspected pulmonary arterial hypertension or chronic thromboembolic disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 107,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During this clinical scenario, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "B": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "C": "The team avoids empiric pulmonary vasodilators and screens for autoimmune and cardiac complications",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: The team avoids empiric pulmonary vasodilators and screens for autoimmune and cardiac complications. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 108,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During the section on Chapter Recap, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Search for the cause of pulmonary hypertension before starting vasodilators"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Search for the cause of pulmonary hypertension before starting vasodilators. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 109,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During this clinical scenario, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Treatment should be guided by the cause and hemodynamics",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Treatment should be guided by the cause and hemodynamics. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 110,
    "domain": "respiratory_special",
    "chapter": 11,
    "question": "During the section on Chapter Recap, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Ask about exposures when interstitial lung disease is suspected",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Ask about exposures when interstitial lung disease is suspected. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 111,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Noninvasive Support, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Set the device, monitor the leak, and reassess blood gas and work of breathing",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Set the device, monitor the leak, and reassess blood gas and work of breathing. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 112,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Oxygen, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Monitor mental status and blood gas rather than withholding oxygen from a hypoxemic patient",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: In patients with chronic carbon dioxide retention, monitor mental status and blood gas rather than withholding oxygen from a hypoxemic patient. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 113,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Did You Know, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Look at the patient and the blood gas, not the monitor alone",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Look at the patient and the blood gas, not the monitor alone. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 114,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Respiratory Failure, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "D": "Assess rate, work of breathing, speech, mental status, air entry, accessory muscle use, and ability to clear secretions"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Assess rate, work of breathing, speech, mental status, air entry, accessory muscle use, and ability to clear secretions. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 115,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Oxygen, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Look for the cause while supporting oxygenation: pneumonia, pulmonary edema, asthma, COPD, pulmonary embolism, pneumothorax, opioid toxicity, neuromuscular",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Look for the cause while supporting oxygenation: pneumonia, pulmonary edema, asthma, COPD, pulmonary embolism, pneumothorax, opioid toxicity, neuromuscular weakness, or a metabolic disturbance. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 116,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Respiratory Failure, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Repeat assessment after every treatment as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Repeat assessment after every treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 117,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During this clinical scenario, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "The team optimizes bronchodilators and corticosteroids, considers antibiotics for a bacterial trigger, and starts noninvasive ventilation under close",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: The team optimizes bronchodilators and corticosteroids, considers antibiotics for a bacterial trigger, and starts noninvasive ventilation under close monitoring. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 118,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Oxygen, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Use a delivery device that matches the target and the patient's work of breathing"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Use a delivery device that matches the target and the patient's work of breathing. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 119,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Respiratory Failure, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "A tired patient with rising carbon dioxide may look quieter just before deterioration",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: A tired patient with rising carbon dioxide may look quieter just before deterioration. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 120,
    "domain": "respiratory_support",
    "chapter": 12,
    "question": "During the section on Chapter Recap, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Use noninvasive ventilation only with monitoring and an escalation plan",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Use noninvasive ventilation only with monitoring and an escalation plan. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 121,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Early Management, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Start it through a monitored line and avoid waiting until the patient is nearly arrested",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Start it through a monitored line and avoid waiting until the patient is nearly arrested. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 122,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Early Management, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Give balanced crystalloid in measured amounts and reassess blood pressure, capillary refill, mental status, lungs, and urine output",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Give balanced crystalloid in measured amounts and reassess blood pressure, capillary refill, mental status, lungs, and urine output. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 123,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Early Management, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Source control is treatment: drain an abscess, remove an infected device, relieve obstruction, or debride dead tissue",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Source control is treatment: drain an abscess, remove an infected device, relieve obstruction, or debride dead tissue. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 124,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During this clinical scenario, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "D": "The team replaces the blocked catheter, obtains urine and blood cultures, gives prompt antibiotics, and resuscitates in small"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: The team replaces the blocked catheter, obtains urine and blood cultures, gives prompt antibiotics, and resuscitates in small reassessed steps. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 125,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Recognizing Sepsis, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "The first task is to find the likely source and determine how quickly the patient is deteriorating",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The first task is to find the likely source and determine how quickly the patient is deteriorating. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 126,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Early Management, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "A patient with heart failure or kidney disease may need smaller steps and closer review",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A patient with heart failure or kidney disease may need smaller steps and closer review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 127,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Reassessment and De-escalation, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "Review sedation, catheters, glucose, nutrition, pressure injury risk, and venous thrombosis prevention",
      "D": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Review sedation, catheters, glucose, nutrition, pressure injury risk, and venous thrombosis prevention. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 128,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During this clinical scenario, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "In sepsis, antibiotics and source control are both urgent treatments"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: In sepsis, antibiotics and source control are both urgent treatments. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 129,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Chapter Recap, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Resuscitate in measured steps and reassess after each",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Resuscitate in measured steps and reassess after each. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 130,
    "domain": "critical_care",
    "chapter": 13,
    "question": "During the section on Chapter Recap, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Give timely antibiotics and achieve source control as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Give timely antibiotics and achieve source control. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 131,
    "domain": "kidney",
    "chapter": 14,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "The team stops the harmful combination, treats hyperkalemia according to severity, gives cautious fluid, and reassesses urine output",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The team stops the harmful combination, treats hyperkalemia according to severity, gives cautious fluid, and reassesses urine output. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 132,
    "domain": "kidney",
    "chapter": 14,
    "question": "During the section on Treatment Safety, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "B": "Do not use kidney function as an excuse to withhold needed treatment without considering dose adjustment",
      "C": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Do not use kidney function as an excuse to withhold needed treatment without considering dose adjustment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 133,
    "domain": "kidney",
    "chapter": 14,
    "question": "During the section on Acute Kidney Injury, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Give fluid only when volume depletion is likely and monitor response",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Give fluid only when volume depletion is likely and monitor response. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 134,
    "domain": "kidney",
    "chapter": 14,
    "question": "During the section on Chronic Kidney Disease, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Medication doses must be checked for kidney clearance"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Medication doses must be checked for kidney clearance, and dialysis patients need attention to vascular access, fluid balance, potassium, and missed dialysis. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 135,
    "domain": "kidney",
    "chapter": 14,
    "question": "During the section on Chronic Kidney Disease, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Angiotensin blockade can reduce progression in selected patients with proteinuria, but requires monitoring",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Angiotensin blockade can reduce progression in selected patients with proteinuria, but requires monitoring. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 136,
    "domain": "kidney",
    "chapter": 14,
    "question": "During this clinical scenario, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Kidney injury care begins with cause, perfusion, obstruction, and drug review",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Kidney injury care begins with cause, perfusion, obstruction, and drug review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 137,
    "domain": "kidney",
    "chapter": 14,
    "question": "During the section on Chronic Kidney Disease, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Review blood pressure, diabetes, lipid risk, medicines, and cardiovascular disease",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Review blood pressure, diabetes, lipid risk, medicines, and cardiovascular disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 138,
    "domain": "kidney",
    "chapter": 14,
    "question": "During this clinical scenario, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Kidney function improves after the medicine review and volume correction"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Kidney function improves after the medicine review and volume correction. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 139,
    "domain": "kidney",
    "chapter": 14,
    "question": "During the section on Treatment Safety, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Every patient with kidney disease deserves a medication review",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Every patient with kidney disease deserves a medication review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 140,
    "domain": "kidney",
    "chapter": 14,
    "question": "During the section on Acute Kidney Injury, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "A rising creatinine after starting an angiotensin receptor blocker or diuretic may be hemodynamic",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A rising creatinine after starting an angiotensin receptor blocker or diuretic may be hemodynamic, but obstruction and infection must be excluded. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 141,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During the section on Fluid Balance, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "If the patient needs volume for hypotension or poor intake, reassess after a small amount",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: If the patient needs volume for hypotension or poor intake, reassess after a small amount. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 142,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During the section on Fluid Balance, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "If the patient is congested, use diuresis and monitor response",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: If the patient is congested, use diuresis and monitor response. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 143,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During the section on Chapter Recap, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Treat fluid with a target and reassess as part of safe care",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Treat fluid with a target and reassess. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 144,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During the section on Sodium and Potassium, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Correct sodium slowly when the change is chronic because rapid correction can injure the brain"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Correct sodium slowly when the change is chronic because rapid correction can injure the brain. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 145,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "The team treats volume depletion with monitored fluid and replaces potassium and magnesium",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The team treats volume depletion with monitored fluid and replaces potassium and magnesium. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 146,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During this clinical scenario, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "It avoids guessing the final dose before reviewing renal function",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: It avoids guessing the final dose before reviewing renal function. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 147,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During this clinical scenario, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Acid-base analysis should identify a cause and a treatment action",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Acid-base analysis should identify a cause and a treatment action. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 148,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During this clinical scenario, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Medication review is needed because diuretics can contribute"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Medication review is needed because diuretics can contribute. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 149,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During the section on Fluid Balance, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Assess volume from the whole picture: weight trend, intake and output, blood pressure, orthostasis, jugular veins, lungs, edema,",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Assess volume from the whole picture: weight trend, intake and output, blood pressure, orthostasis, jugular veins, lungs, edema, mucous membranes, and urine concentration. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 150,
    "domain": "electrolytes",
    "chapter": 15,
    "question": "During the section on Sodium and Potassium, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Treat dangerous hyperkalemia promptly with membrane stabilization, intracellular shift, and removal according to the clinical setting",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat dangerous hyperkalemia promptly with membrane stabilization, intracellular shift, and removal according to the clinical setting. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 151,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Dyspepsia and Inflammation, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Stop unnecessary antibiotics and use the recommended treatment strategy",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Stop unnecessary antibiotics and use the recommended treatment strategy. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 152,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Functional and Chronic Symptoms, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "And altered bowel habit require a safety check before a label of functional disease",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Chronic abdominal pain, bloating, nausea, and altered bowel habit require a safety check before a label of functional disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 153,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Acute GI Bleeding, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Do not give a PPI and assume the bleeding is controlled",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Do not give a PPI and assume the bleeding is controlled. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 154,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Acute GI Bleeding, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Reassess pressure, hemoglobin, recurrent hematemesis, melena, and urine output"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Reassess pressure, hemoglobin, recurrent hematemesis, melena, and urine output. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 155,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "GI bleeding treatment includes the lesion and the medicines that caused or complicate it",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: GI bleeding treatment includes the lesion and the medicines that caused or complicate it. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 156,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Acute GI Bleeding, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "A patient with suspected upper bleeding needs early endoscopic planning after stabilization",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A patient with suspected upper bleeding needs early endoscopic planning after stabilization. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 157,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Chapter Recap, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Stabilize before endoscopy and reassess bleeding continuously as part of safe care",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Stabilize before endoscopy and reassess bleeding continuously. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 158,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During this clinical scenario, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Anticoagulation is reviewed with the clinician responsible for the original indication"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Anticoagulation is reviewed with the clinician responsible for the original indication. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 159,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Chapter Recap, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Review every drug that increases bleeding risk as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Review every drug that increases bleeding risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 160,
    "domain": "gi_luminal",
    "chapter": 16,
    "question": "During the section on Dyspepsia and Inflammation, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "B": "Inflammatory bowel disease may cause chronic diarrhea, blood, urgency, abdominal pain, and extraintestinal symptoms",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Inflammatory bowel disease may cause chronic diarrhea, blood, urgency, abdominal pain, and extraintestinal symptoms. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 161,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Chapter Recap, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Review medicines and alcohol as causes and treatment risks",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Review medicines and alcohol as causes and treatment risks. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 162,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Treatment Safety, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Discuss alcohol use without judgment and offer treatment for withdrawal risk",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Discuss alcohol use without judgment and offer treatment for withdrawal risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 163,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Biliary and Pancreatic Disease, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Assess hydration, oxygen, pain control, and evidence of organ failure",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Assess hydration, oxygen, pain control, and evidence of organ failure. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 164,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Liver Patterns, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Screen for complications and stop harmful drugs as part of safe care"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Screen for complications and stop harmful drugs. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 165,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Biliary and Pancreatic Disease, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Early fluids should be measured and reassessed as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Early fluids should be measured and reassessed. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 166,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During this clinical scenario, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "The team gives antibiotics, supports circulation, and arranges urgent biliary drainage",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: The team gives antibiotics, supports circulation, and arranges urgent biliary drainage. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 167,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Liver Patterns, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Assess severity with mental status, clotting, glucose, kidney function, and the trend of bilirubin and liver enzymes",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Assess severity with mental status, clotting, glucose, kidney function, and the trend of bilirubin and liver enzymes. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 168,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Biliary and Pancreatic Disease, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "D": "Gallstone disease may cause uncomplicated colic or acute cholecystitis, but the severity and complication determine the plan"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Gallstone disease may cause uncomplicated colic or acute cholecystitis, but the severity and complication determine the plan. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 169,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Liver Patterns, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Review alcohol, viral hepatitis, medicines, supplements, autoimmune disease, metabolic disease, vascular injury, and obstruction",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Review alcohol, viral hepatitis, medicines, supplements, autoimmune disease, metabolic disease, vascular injury, and obstruction. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 170,
    "domain": "hepatobiliary",
    "chapter": 17,
    "question": "During the section on Biliary and Pancreatic Disease, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "B": "Obtain imaging and involve gastroenterology for urgent drainage when infection or obstruction is present",
      "C": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Obtain imaging and involve gastroenterology for urgent drainage when infection or obstruction is present. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 171,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Acute Complications, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Potassium must be checked before and during insulin treatment",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Potassium must be checked before and during insulin treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 172,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Chronic Complications, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Screen for kidney disease, eye disease, nerve damage, foot risk, and cardiovascular disease",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Screen for kidney disease, eye disease, nerve damage, foot risk, and cardiovascular disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 173,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Chronic Complications, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "B": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "C": "Reduce amputation risk by treating infection, pressure, arterial disease, and footwear problems together",
      "D": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Reduce amputation risk by treating infection, pressure, arterial disease, and footwear problems together. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 174,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During this clinical scenario, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "He receives monitored fluids, insulin, potassium replacement, and treatment of the trigger"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: He receives monitored fluids, insulin, potassium replacement, and treatment of the trigger. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 175,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "He stopped insulin because he could not afford it",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: He stopped insulin because he could not afford it. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 176,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Chapter Recap, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Treat ketoacidosis with fluids, insulin, potassium, and trigger control",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat ketoacidosis with fluids, insulin, potassium, and trigger control. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 177,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Chapter Recap, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Screen eyes, feet, kidneys, nerves, and cardiovascular risk",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Screen eyes, feet, kidneys, nerves, and cardiovascular risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 178,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Acute Complications, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "D": "Both need fluids, insulin and electrolyte treatment, and a search for infection, missed medicine, cardiovascular events, or another"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Both need fluids, insulin and electrolyte treatment, and a search for infection, missed medicine, cardiovascular events, or another trigger. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 179,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Medication Selection, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Metformin is often a useful early option when kidney function and tolerance allow",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Metformin is often a useful early option when kidney function and tolerance allow. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 180,
    "domain": "diabetes",
    "chapter": 18,
    "question": "During the section on Chronic Complications, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Inspect the feet at every opportunity and teach daily checks",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Inspect the feet at every opportunity and teach daily checks. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 181,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Adrenal and Pituitary, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Adrenal insufficiency should be suspected with unexplained hypotension",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Adrenal insufficiency should be suspected with unexplained hypotension, fatigue, salt craving, hyperpigmentation, or a patient who improves with fluids but remains unstable. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 182,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During this clinical scenario, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart",
      "B": "The team gives hydrocortisone according to protocol while obtaining samples and treating electrolytes and volume",
      "C": "Continue antibiotics indefinitely without reviewing the syndrome, culture results, source control, or a stop date",
      "D": "Order the most specialized test first and postpone airway, breathing, circulation, and glucose checks until later"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: The team gives hydrocortisone according to protocol while obtaining samples and treating electrolytes and volume. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 183,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Adrenal and Pituitary, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "A patient with acute pituitary apoplexy may need urgent imaging and specialist treatment",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: A patient with acute pituitary apoplexy may need urgent imaging and specialist treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 184,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During this clinical scenario, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "They look for infection and arrange endocrine review"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: They look for infection and arrange endocrine review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 185,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Chapter Recap, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Review steroid withdrawal as a cause of shock",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Review steroid withdrawal as a cause of shock. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 186,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Chapter Recap, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Treat fracture risk, not only the bone density result",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat fracture risk, not only the bone density result. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 187,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Chapter Recap, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Give every steroid-dependent patient an emergency plan as part of safe care",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Give every steroid-dependent patient an emergency plan. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 188,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Thyroid, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "D": "Check thyroid function when symptoms, medications, pregnancy, atrial fibrillation, or an abnormal examination suggest disease"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Check thyroid function when symptoms, medications, pregnancy, atrial fibrillation, or an abnormal examination suggest disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 189,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Adrenal and Pituitary, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Do not delay empiric steroid in suspected adrenal crisis while waiting for every hormone result",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Do not delay empiric steroid in suspected adrenal crisis while waiting for every hormone result. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 190,
    "domain": "endocrine",
    "chapter": 19,
    "question": "During the section on Adrenal and Pituitary, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Pituitary disease can cause headache, visual change, hormone deficiency, or excess",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Pituitary disease can cause headache, visual change, hormone deficiency, or excess. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 191,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Clotting, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Document the intended duration and who will reassess it",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Document the intended duration and who will reassess it. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 192,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Anemia Patterns, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Treat the cause, not just the number as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat the cause, not just the number. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 193,
    "domain": "hematology",
    "chapter": 20,
    "question": "During this clinical scenario, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic",
      "B": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines",
      "C": "She needs urgent reversal and blood pressure control while the team reviews the indication for anticoagulation",
      "D": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: She needs urgent reversal and blood pressure control while the team reviews the indication for anticoagulation. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 194,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Clotting, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "B": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "C": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note",
      "D": "Thrombosis treatment depends on the site, trigger, kidney function, pregnancy, cancer, and bleeding risk"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Thrombosis treatment depends on the site, trigger, kidney function, pregnancy, cancer, and bleeding risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 195,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Transfusion and Reversal, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Restart anticoagulation only after a plan that balances recurrent clot and bleeding risk",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Restart anticoagulation only after a plan that balances recurrent clot and bleeding risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 196,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Transfusion and Reversal, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Use restrictive transfusion practice for stable patients when appropriate",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Use restrictive transfusion practice for stable patients when appropriate. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 197,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Chapter Recap, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Transfuse for clinical need and monitor response as part of safe care",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Transfuse for clinical need and monitor response. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 198,
    "domain": "hematology",
    "chapter": 20,
    "question": "During this clinical scenario, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Warfarin is not restarted until the stroke team and patient decide on a safer long-term plan"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Warfarin is not restarted until the stroke team and patient decide on a safer long-term plan. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 199,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Anemia Patterns, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Use red cell size, reticulocyte response, symptoms, bleeding, kidney function, inflammation, and nutrition to classify anemia",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Use red cell size, reticulocyte response, symptoms, bleeding, kidney function, inflammation, and nutrition to classify anemia. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 200,
    "domain": "hematology",
    "chapter": 20,
    "question": "During the section on Clotting, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "B": "A normal screening test does not exclude mild von Willebrand disease or medication-related bleeding",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A normal screening test does not exclude mild von Willebrand disease or medication-related bleeding. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 201,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Diagnosis and Staging in the Medical Patient, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Ask what the patient understands, what matters, and how much treatment burden is acceptable",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Ask what the patient understands, what matters, and how much treatment burden is acceptable. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 202,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Diagnosis and Staging in the Medical Patient, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Review previous imaging and pathology so the patient avoids unnecessary repeat tests",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Review previous imaging and pathology so the patient avoids unnecessary repeat tests. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 203,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Diagnosis and Staging in the Medical Patient, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "A patient can choose aggressive treatment, symptom-focused care, or a combination",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: A patient can choose aggressive treatment, symptom-focused care, or a combination. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 204,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Oncologic Emergencies, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Brain metastases may require steroids and seizure treatment while definitive options are reviewed"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Brain metastases may require steroids and seizure treatment while definitive options are reviewed. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 205,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Palliative and Supportive Care, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Pain, nausea, breathlessness, constipation, anxiety, and insomnia are treatable",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Pain, nausea, breathlessness, constipation, anxiety, and insomnia are treatable. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 206,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Oncologic Emergencies, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Superior vena cava obstruction can cause facial swelling and breathlessness; tissue diagnosis and urgent specialist planning are needed",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Superior vena cava obstruction can cause facial swelling and breathlessness; tissue diagnosis and urgent specialist planning are needed. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 207,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Oncologic Emergencies, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "B": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "C": "Spinal cord compression causes back pain, weakness, sensory change, or bowel and bladder dysfunction",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Spinal cord compression causes back pain, weakness, sensory change, or bowel and bladder dysfunction. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 208,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Oncologic Emergencies, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Treat as an emergency with urgent imaging and steroid treatment according to protocol"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Treat as an emergency with urgent imaging and steroid treatment according to protocol. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 209,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Palliative and Supportive Care, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Palliative care can occur alongside disease treatment and does not mean giving up",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Palliative care can occur alongside disease treatment and does not mean giving up. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 210,
    "domain": "oncology",
    "chapter": 21,
    "question": "During the section on Diagnosis and Staging in the Medical Patient, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Obtain tissue with the least hazardous route when it will change treatment",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Obtain tissue with the least hazardous route when it will change treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 211,
    "domain": "infection",
    "chapter": 22,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "And avoids treatment unless a true infection is present",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The team checks for symptoms and obstruction, reviews the catheter indication, and avoids treatment unless a true infection is present. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 212,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on Empiric Treatment, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Start treatment promptly for severe infection as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Start treatment promptly for severe infection. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 213,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on The Stewardship Loop, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Ask whether source control is needed as part of safe care",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Ask whether source control is needed. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 214,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on Syndrome Before Specimen, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Decide what syndrome the patient has before treating a culture"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Decide what syndrome the patient has before treating a culture. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 215,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on Syndrome Before Specimen, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Asymptomatic bacteriuria and chronic wound cultures should not automatically be treated",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Asymptomatic bacteriuria and chronic wound cultures should not automatically be treated. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 216,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on Empiric Treatment, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Review every dose for kidney and liver function and for interactions",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Review every dose for kidney and liver function and for interactions. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 217,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on The Stewardship Loop, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Document the stop date and the plan for oral transition",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Document the stop date and the plan for oral transition. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 218,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on The Stewardship Loop, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Review antibiotics at 48 to 72 hours as part of safe care"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Review antibiotics at 48 to 72 hours. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 219,
    "domain": "infection",
    "chapter": 22,
    "question": "During the section on The Stewardship Loop, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "The syndrome may have changed, cultures may identify an organism, or the patient may have no bacterial infection",
      "B": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart",
      "C": "Withhold all treatment until the patient can provide a complete history, every old record, and full documentation",
      "D": "Order the most specialized test first and postpone airway, breathing, circulation, and glucose checks until later"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The syndrome may have changed, cultures may identify an organism, or the patient may have no bacterial infection. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 220,
    "domain": "infection",
    "chapter": 22,
    "question": "During this clinical scenario, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Treat the syndrome, not the culture alone as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat the syndrome, not the culture alone. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 221,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "And starts antiretroviral treatment in partnership with HIV care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The team provides confidential counseling, checks renal and liver function, screens for other infections, and starts antiretroviral treatment in partnership with HIV care. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 222,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on HIV Care, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Check immunity, viral control, coinfection, kidney and liver function, and interactions",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Check immunity, viral control, coinfection, kidney and liver function, and interactions. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 223,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on HIV Care, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "B": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "C": "Do not delay antiretroviral treatment for a patient who is ready and has no urgent contraindication",
      "D": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Do not delay antiretroviral treatment for a patient who is ready and has no urgent contraindication. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 224,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During this clinical scenario, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "He needs staging, coinfection screening, and a treatment plan"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: He needs staging, coinfection screening, and a treatment plan. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 225,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on Chapter Recap, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Use host immune status to interpret fungal risk",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Use host immune status to interpret fungal risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 226,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on Chapter Recap, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Link patients to treatment and partner care as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Link patients to treatment and partner care. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 227,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on Sexually Transmitted Infections, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "And provide treatment according to the syndrome and local guidance",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Test the relevant sites, offer HIV and syphilis testing, and provide treatment according to the syndrome and local guidance. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 228,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on Sexually Transmitted Infections, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Take a nonjudgmental history of symptoms, exposure, pregnancy, and partner treatment"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Take a nonjudgmental history of symptoms, exposure, pregnancy, and partner treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 229,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on HIV Care, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Acute infection may cause fever, rash, sore throat, and lymphadenopathy",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Acute infection may cause fever, rash, sore throat, and lymphadenopathy. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 230,
    "domain": "hiv_stis",
    "chapter": 23,
    "question": "During the section on HIV Care, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Prevent and screen for tuberculosis, hepatitis, and sexually transmitted infections",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Prevent and screen for tuberculosis, hepatitis, and sexually transmitted infections. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 231,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Treatment Safety, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Corticosteroids and immunosuppressants require infection screening, bone protection, glucose review, and vaccination",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Corticosteroids and immunosuppressants require infection screening, bone protection, glucose review, and vaccination. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 232,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Treatment Safety, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "B": "A patient starting a new immune medicine needs a plan for fever, live vaccines, and drug interactions",
      "C": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A patient starting a new immune medicine needs a plan for fever, live vaccines, and drug interactions. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 233,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During this clinical scenario, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Orthopedics and rheumatology are involved, and treatment is adjusted with attention to infection and disease control",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Orthopedics and rheumatology are involved, and treatment is adjusted with attention to infection and disease control. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 234,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Urgent Rheumatology, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "A patient with fever, weight loss, hematuria, and rash needs urgent assessment"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: A patient with fever, weight loss, hematuria, and rash needs urgent assessment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 235,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "The infection is treated and her arthritis plan is reviewed safely",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The infection is treated and her arthritis plan is reviewed safely. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 236,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Urgent Rheumatology, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Inflammatory myopathy can cause weakness and aspiration risk",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Inflammatory myopathy can cause weakness and aspiration risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 237,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Pattern Recognition, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "Ask about joint number, symmetry, morning stiffness, swelling, duration, and extra-articular symptoms",
      "D": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Ask about joint number, symmetry, morning stiffness, swelling, duration, and extra-articular symptoms. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 238,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Treatment Safety, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Do not stop chronic steroids abruptly as part of safe care"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Do not stop chronic steroids abruptly. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 239,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Chapter Recap, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Use joint and organ patterns to narrow diagnosis",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Use joint and organ patterns to narrow diagnosis. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 240,
    "domain": "rheumatology",
    "chapter": 24,
    "question": "During the section on Chapter Recap, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Give a clear plan for steroids and vaccines",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Give a clear plan for steroids and vaccines. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 241,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "The team gives epinephrine immediately, stops the infusion, supports the airway and circulation, and monitors closely",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The team gives epinephrine immediately, stops the infusion, supports the airway and circulation, and monitors closely. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 242,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Chapter Recap, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Stop the suspected drug and assess mucosal and systemic involvement",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Stop the suspected drug and assess mucosal and systemic involvement. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 243,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Drug Eruptions, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Stop suspected medicines and examine the skin, mucous membranes, face, and systemic status",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Stop suspected medicines and examine the skin, mucous membranes, face, and systemic status. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 244,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Common Skin Problems, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "A rash with petechiae, nonblanching spots, necrosis, or a sick patient deserves urgent review"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: A rash with petechiae, nonblanching spots, necrosis, or a sick patient deserves urgent review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 245,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Anaphylaxis, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "A patient with wheeze or hypotension needs urgent monitoring",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: A patient with wheeze or hypotension needs urgent monitoring. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 246,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Common Skin Problems, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Review soaps, new drugs, infections, and systemic disease",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Review soaps, new drugs, infections, and systemic disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 247,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Anaphylaxis, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Give epinephrine promptly and call for help as part of safe care",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Give epinephrine promptly and call for help. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 248,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Anaphylaxis, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Repeat treatment according to response as part of safe care"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Repeat treatment according to response. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 249,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Anaphylaxis, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Place the patient supine with legs raised if tolerated",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Place the patient supine with legs raised if tolerated. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 250,
    "domain": "allergy_derm",
    "chapter": 25,
    "question": "During the section on Did You Know, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Do not require hives before treating a severe reaction",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Do not require hives before treating a severe reaction. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 251,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Acute Stroke, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Start secondary prevention after the cause is clarified",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Start secondary prevention after the cause is clarified, including antithrombotics, lipid therapy, pressure control, and atrial fibrillation care when present. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 252,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During this clinical scenario, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "B": "The stroke team obtains urgent imaging, reviews anticoagulant use, and treats according to the protocol",
      "C": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: The stroke team obtains urgent imaging, reviews anticoagulant use, and treats according to the protocol. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 253,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Acute Stroke, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "B": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response",
      "C": "Maintain airway and oxygen, correct hypoglycemia, and manage pressure according to the treatment plan",
      "D": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Maintain airway and oxygen, correct hypoglycemia, and manage pressure according to the treatment plan. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 254,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Other Neurologic Emergencies, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Check glucose and consider toxic and metabolic causes in any acute encephalopathy"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Check glucose and consider toxic and metabolic causes in any acute encephalopathy. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 255,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Chapter Recap, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Start secondary prevention after cause is clear as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Start secondary prevention after cause is clear. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 256,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Acute Stroke, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Avoid examining the patient because an electronic diagnosis already appears in the previous clinician's note",
      "B": "Record the last known well time, current deficits, glucose, blood pressure, medications, and anticoagulation",
      "C": "Leave all pending results without assigning a responsible clinician, review date, or clear escalation trigger",
      "D": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Record the last known well time, current deficits, glucose, blood pressure, medications, and anticoagulation. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 257,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Other Neurologic Emergencies, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Meningitis causes fever, headache, neck stiffness, or altered mental status",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Meningitis causes fever, headache, neck stiffness, or altered mental status. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 258,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Acute Stroke, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Do not delay treatment for nonessential tests as part of safe care"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Do not delay treatment for nonessential tests. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 259,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Acute Stroke, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Admit to a stroke unit when available as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Admit to a stroke unit when available. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 260,
    "domain": "neurology_acute",
    "chapter": 26,
    "question": "During the section on Other Neurologic Emergencies, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Subarachnoid hemorrhage often causes sudden severe headache as part of safe care",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Subarachnoid hemorrhage often causes sudden severe headache. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 261,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During the section on Chapter Recap, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Check glucose and reversible causes after a first seizure",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Check glucose and reversible causes after a first seizure. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 262,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During the section on Seizures, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "And a search for infection or toxic exposure",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: A first seizure requires glucose, electrolytes, medication review, pregnancy consideration, imaging, and a search for infection or toxic exposure. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 263,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During the section on Delirium, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Look for infection, medicines, pain, constipation, urinary retention, dehydration, hypoxia, withdrawal, glucose, electrolytes, stroke, and organ failure",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Look for infection, medicines, pain, constipation, urinary retention, dehydration, hypoxia, withdrawal, glucose, electrolytes, stroke, and organ failure. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 264,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During the section on Seizures, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Do not dismiss a seizure as stress until reversible causes have been considered"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Do not dismiss a seizure as stress until reversible causes have been considered. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 265,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During the section on Delirium, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Use sedatives only when needed for safety and discover the cause",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Use sedatives only when needed for safety and discover the cause. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 266,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During the section on Headache, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Use early imaging when a dangerous cause is possible",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Use early imaging when a dangerous cause is possible. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 267,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During this clinical scenario, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Delirium is a syndrome with causes, not a normal part of aging",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Delirium is a syndrome with causes, not a normal part of aging. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 268,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During the section on Seizures, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Protect the patient from injury and support airway and breathing"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Protect the patient from injury and support airway and breathing. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 269,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During this clinical scenario, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "The team checks pain, oxygen, glucose, urine retention, and infection",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The team checks pain, oxygen, glucose, urine retention, and infection. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 270,
    "domain": "neurology_common",
    "chapter": 27,
    "question": "During this clinical scenario, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "It removes the unnecessary catheter and reviews sedating medicines",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: It removes the unnecessary catheter and reviews sedating medicines. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 271,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Polypharmacy, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Avoid using a new medicine to treat the side effect of another without reviewing the original",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Avoid using a new medicine to treat the side effect of another without reviewing the original. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 272,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Polypharmacy, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "B": "Ask what the patient actually takes, why each drug was started, and whether it still matches the goal",
      "C": "Focus on the most dramatic laboratory number while ignoring mental status, urine output, and skin perfusion",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Ask what the patient actually takes, why each drug was started, and whether it still matches the goal. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 273,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During this clinical scenario, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic",
      "B": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines",
      "C": "The team reviews each medicine, reduces the risk, checks for injury, and arranges home safety and gait support",
      "D": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: The team reviews each medicine, reduces the risk, checks for injury, and arranges home safety and gait support. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 274,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Falls, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Review medicines that cause sedation, orthostasis, low glucose, urinary urgency, or confusion"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Review medicines that cause sedation, orthostasis, low glucose, urinary urgency, or confusion. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 275,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Polypharmacy, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Stop or reduce drugs with no current benefit and high risk",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Stop or reduce drugs with no current benefit and high risk. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 276,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Falls, which statement best captures the chapter's decision rule?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Treat pain and weakness so the patient can move safely",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat pain and weakness so the patient can move safely. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 277,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Chapter Recap, a clinician is teaching this topic. Which principle should be emphasized?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Look for cardiac, medication, vision, and home causes of falls",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Look for cardiac, medication, vision, and home causes of falls. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 278,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on The Geriatric Assessment, which choice best follows the practical ward and clinic playbook?",
    "options": {
      "A": "Leave all pending results without assigning a responsible clinician, review date, or clear escalation trigger",
      "B": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic",
      "C": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines",
      "D": "Assess function, cognition, mood, nutrition, continence, mobility, vision, hearing, social support, and goals"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Assess function, cognition, mood, nutrition, continence, mobility, vision, hearing, social support, and goals. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 279,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Falls, a patient's care is being reviewed. Which statement best fits the recommended plan?",
    "options": {
      "A": "Check orthostatic pressure, heart rhythm, gait, feet, footwear, vision, neuropathy, and home hazards",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "Give treatment before checking airway, breathing, circulation, glucose, or the patient's immediate response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Check orthostatic pressure, heart rhythm, gait, feet, footwear, vision, neuropathy, and home hazards. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 280,
    "domain": "geriatrics",
    "chapter": 28,
    "question": "During the section on Falls, which rule best supports safe reassessment and follow-up?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Ask about the circumstances, loss of consciousness, injury, and prior falls",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Ask about the circumstances, loss of consciousness, injury, and prior falls. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 281,
    "domain": "womens_health",
    "chapter": 29,
    "question": "During the section on Medication and Coordination, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Use the lowest-risk effective treatment and avoid abrupt withdrawal of a medicine that stabilizes a serious disease",
      "B": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Use the lowest-risk effective treatment and avoid abrupt withdrawal of a medicine that stabilizes a serious disease. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 282,
    "domain": "womens_health",
    "chapter": 29,
    "question": "During this clinical scenario, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "Urgent obstetric review, monitoring, pressure treatment, seizure prevention, and delivery planning occur in parallel",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Urgent obstetric review, monitoring, pressure treatment, seizure prevention, and delivery planning occur in parallel. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 283,
    "domain": "womens_health",
    "chapter": 29,
    "question": "During the section on Chapter Recap, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Check pregnancy status before high-risk testing or treatment",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Check pregnancy status before high-risk testing or treatment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 284,
    "domain": "womens_health",
    "chapter": 29,
    "question": "During the section on Common Women's Health Problems, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "And screening history without assumptions about partner or fertility"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Review menstrual history, pregnancy intention, contraception, sexual symptoms, breast symptoms, and screening history without assumptions about partner or fertility. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 285,
    "domain": "womens_health",
    "chapter": 29,
    "question": "During the section on Medical Illness in Pregnancy, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Do not use a medicine that is harmful to the fetus without specialist review",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Do not use a medicine that is harmful to the fetus without specialist review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 286,
    "domain": "perioperative",
    "chapter": 30,
    "question": "During the section on Transitions and Discharge, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Reconcile medicines, stop unnecessary drugs, confirm follow-up, provide warning signs, and name who will review pending results",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Reconcile medicines, stop unnecessary drugs, confirm follow-up, provide warning signs, and name who will review pending results. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 287,
    "domain": "perioperative",
    "chapter": 30,
    "question": "During the section on Chapter Recap, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Treat postoperative change as a new diagnostic problem",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Treat postoperative change as a new diagnostic problem. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 288,
    "domain": "perioperative",
    "chapter": 30,
    "question": "During the section on Preoperative Risk, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Ask about the planned operation, urgency, expected stress, functional capacity, heart disease, lung disease, kidney disease, diabetes, bleeding,",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Ask about the planned operation, urgency, expected stress, functional capacity, heart disease, lung disease, kidney disease, diabetes, bleeding, and prior complications. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 289,
    "domain": "perioperative",
    "chapter": 30,
    "question": "During the section on Postoperative Complications, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "And tachycardia should prompt a full assessment rather than a single test"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: Shortness of breath, chest pain, confusion, low urine output, and tachycardia should prompt a full assessment rather than a single test. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 290,
    "domain": "perioperative",
    "chapter": 30,
    "question": "During the section on Postoperative Complications, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Later infection, wound dehiscence, clot, bleeding, delirium, and organ failure require review",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Later infection, wound dehiscence, clot, bleeding, delirium, and organ failure require review. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 291,
    "domain": "toxicology",
    "chapter": 31,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "Treat the patient and the poison while protecting staff and reassessing for delayed effects",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Treat the patient and the poison while protecting staff and reassessing for delayed effects. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 292,
    "domain": "toxicology",
    "chapter": 31,
    "question": "During the section on Common Patterns, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Ignore medicine access, cost, and caregiver capacity because adherence belongs only to the primary care clinic",
      "B": "Carbon monoxide can cause headache, confusion, syncope, and metabolic acidosis; pulse oximetry may look normal",
      "C": "Continue the same treatment even when symptoms worsen, blood pressure falls, and urine output steadily declines",
      "D": "Delay the full bedside assessment until every laboratory result and consultant opinion has returned to the chart"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: Carbon monoxide can cause headache, confusion, syncope, and metabolic acidosis; pulse oximetry may look normal. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 293,
    "domain": "toxicology",
    "chapter": 31,
    "question": "During the section on Initial Toxicology Assessment, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Repeated assessment is essential because some poisons cause delayed deterioration",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Repeated assessment is essential because some poisons cause delayed deterioration. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 294,
    "domain": "toxicology",
    "chapter": 31,
    "question": "During this clinical scenario, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response",
      "B": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "The team supports airway and breathing, gives naloxone according to response, checks glucose and ECG, and contacts"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: The team supports airway and breathing, gives naloxone according to response, checks glucose and ECG, and contacts the poison center. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 295,
    "domain": "toxicology",
    "chapter": 31,
    "question": "During the section on Chapter Recap, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "Use poison center guidance and repeated assessment as part of safe care",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: Use poison center guidance and repeated assessment. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 296,
    "domain": "capstone",
    "chapter": 32,
    "question": "During this clinical scenario, during a ward review, which statement best matches the clinical playbook?",
    "options": {
      "A": "The team stabilizes airway and circulation, checks glucose, searches for infection, reviews every medicine, and treats the trigger",
      "B": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "C": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: The team stabilizes airway and circulation, checks glucose, searches for infection, reviews every medicine, and treats the trigger. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 297,
    "domain": "capstone",
    "chapter": 32,
    "question": "During the section on Longitudinal Care, a clinician is reassessing the patient after a change. Which action best matches the playbook?",
    "options": {
      "A": "Document clinical stability without comparing today's findings with the patient's baseline function and prior trajectory",
      "B": "The discharge plan should include what changed, which medicines are essential, which can be stopped, what monitoring is",
      "C": "Discharge the patient before confirming medicine access, warning signs, follow-up ownership, and understanding of the plan",
      "D": "Raise the medication dose without reviewing kidney function, interactions, adverse effects, or the current response"
    },
    "answer": "B",
    "explanation": "The chapter guidance is: The discharge plan should include what changed, which medicines are essential, which can be stopped, what monitoring is needed, and who owns each pending result. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 298,
    "domain": "capstone",
    "chapter": 32,
    "question": "During the section on Multisystem Reasoning, which statement best reflects the recommended practical approach?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Look for one cause that explains several findings before adding unrelated diagnoses",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "C",
    "explanation": "The chapter guidance is: Look for one cause that explains several findings before adding unrelated diagnoses. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 299,
    "domain": "capstone",
    "chapter": 32,
    "question": "During the section on The Connected Patient, a team is planning the next step. Which principle best matches the chapter guidance?",
    "options": {
      "A": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "B": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "C": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent",
      "D": "A useful plan connects the active syndrome to the patient's baseline, medicines, home, and goals"
    },
    "answer": "D",
    "explanation": "The chapter guidance is: A useful plan connects the active syndrome to the patient's baseline, medicines, home, and goals. The alternatives conflict with safe assessment, treatment, or follow-up."
  },
  {
    "id": 300,
    "domain": "capstone",
    "chapter": 32,
    "question": "During this clinical scenario, which action should guide safe bedside care in this situation?",
    "options": {
      "A": "After source control and careful treatment adjustment, his pressure and kidney function improve",
      "B": "Delay source control while waiting for every culture result even when the patient remains unstable",
      "C": "Apply a population rule without checking whether this patient resembles the group used in validation",
      "D": "Interpret one normal test result as definite proof that every dangerous alternative diagnosis is absent"
    },
    "answer": "A",
    "explanation": "The chapter guidance is: After source control and careful treatment adjustment, his pressure and kidney function improve. The alternatives conflict with safe assessment, treatment, or follow-up."
  }
];
