// Critical Care question bank. This file is the edit source; then run python3 -I tools/build-atlas.py.
// The block starts 2027-02-22.
// Exam 1 is 2027-03-01 and has SDLs 1-12.
// Exam 2 is the final, on 2027-03-05, and has SDLs 13-24.
// To append: copy an exam object and leave questions as [].
// An empty questions array shows as "coming soon".
window.QUIZ_DATA = {
  "exams": [
    {
      "examNumber": 1,
      "sdls": [
        {
          "sdlNumber": 1,
          "title": "SDL 1 — Foundations: Pharmacokinetics and Medication Safety",
          "questions": [
            {
              "id": "sdl01_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Apply absorption, distribution, metabolism, and elimination principles to predict a drug’s onset, intensity, and duration of effect.",
              "batch": 1,
              "stem": "A 31-year-old man is brought to the emergency department with status epilepticus, and the team needs an anticonvulsant that acts within minutes. Which of the following routes of administration delivers 100% bioavailability with the most rapid onset?",
              "choices": {
                "A": "Intravenous administration",
                "B": "Oral administration",
                "C": "Intramuscular administration",
                "D": "Subcutaneous administration",
                "E": "Transdermal administration"
              },
              "correct": "A",
              "explanation": "Intravenous administration delivers 100% bioavailability directly into the bloodstream, producing the most rapid onset and making it ideal for emergencies such as this patient's status epilepticus. Oral absorption is slower and often incomplete, so the oral route does not give the most rapid onset in this emergency. Intramuscular administration does not deliver the full dose directly into the bloodstream, so it is slower than the intravenous route. Subcutaneous administration does not deliver the full dose directly into the bloodstream, so it is slower than the intravenous route. Transdermal administration releases drug gradually through the skin, so it does not give the rapid onset needed in this emergency. Sources: Critical Care SDL 01 notes (route of administration and bioavailability).",
              "boardPrep": "Step 1: intravenous dosing gives complete bioavailability and the fastest onset, which is why it is preferred in emergencies. COMLEX: an actively seizing patient needs a route that puts the full dose into the blood at once.",
              "crossRef": "📎 SDL 1 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Oral absorption is slower and often incomplete, so the oral route does not give the most rapid onset in this emergency.",
                "C": "Intramuscular administration does not deliver the full dose directly into the bloodstream, so it is slower than the intravenous route.",
                "D": "Subcutaneous administration does not deliver the full dose directly into the bloodstream, so it is slower than the intravenous route.",
                "E": "Transdermal administration releases drug gradually through the skin, so it does not give the rapid onset needed in this emergency."
              }
            },
            {
              "id": "sdl01_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Apply absorption, distribution, metabolism, and elimination principles to predict a drug’s onset, intensity, and duration of effect.",
              "batch": 1,
              "stem": "A 46-year-old woman with migraine is switched from an oral tablet to a sublingual tablet of a drug that undergoes extensive hepatic first-pass metabolism. Which of the following best explains why the sublingual route can produce a greater effect from the same dose?",
              "choices": {
                "A": "Sublingual absorption enters the portal vein and passes through the liver",
                "B": "Sublingual absorption slows delivery of the drug into the circulation",
                "C": "Sublingual absorption raises binding of the drug to plasma albumin",
                "D": "Sublingual absorption enters systemic veins and bypasses the liver",
                "E": "Sublingual absorption raises the renal clearance of the unchanged drug"
              },
              "correct": "D",
              "explanation": "Sublingual absorption provides direct access to systemic veins rather than portal veins, so the drug can produce a greater effect from the same dose. Drug absorbed into the portal vein passes through the liver before reaching the systemic circulation, which is the route taken after swallowing a tablet. Sublingual absorption gives rapid access to the circulation, so it does not slow delivery of the drug. The route of administration does not raise binding of the drug to plasma albumin. The route of administration does not raise the renal clearance of the unchanged drug. Sources: Critical Care SDL 01 notes, Katzung B&C 16e Ch 3 and BRS Pharmacology 8e Ch 1 (alternative routes and the first-pass effect).",
              "boardPrep": "Step 1: the sublingual route delivers drug into systemic veins rather than the portal vein. COMLEX: switching to the sublingual route can change the effect of a drug that undergoes extensive hepatic first-pass metabolism.",
              "crossRef": "📎 SDL 1 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Drug absorbed into the portal vein passes through the liver before reaching the systemic circulation, which is the route taken after swallowing a tablet.",
                "B": "Sublingual absorption gives rapid access to the circulation, so it does not slow delivery of the drug.",
                "C": "The route of administration does not raise binding of the drug to plasma albumin.",
                "E": "The route of administration does not raise the renal clearance of the unchanged drug."
              }
            },
            {
              "id": "sdl01_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Apply absorption, distribution, metabolism, and elimination principles to predict a drug’s onset, intensity, and duration of effect.",
              "batch": 1,
              "stem": "A 37-year-old man receives a single intravenous dose of the lipophilic anesthetic thiopental. He loses consciousness quickly and wakes within minutes, even though the drug is eliminated from the body slowly. Which of the following best explains the short duration of anesthesia?",
              "choices": {
                "A": "Rapid enzymatic conversion of the drug to inactive metabolites in the liver",
                "B": "Rapid excretion of the unchanged drug by glomerular filtration in the kidney",
                "C": "Active transport of the drug out of the brain across the blood-brain barrier",
                "D": "Extensive binding of the drug to plasma proteins within the vascular space",
                "E": "Redistribution of the drug from the brain to muscle and adipose tissue"
              },
              "correct": "E",
              "explanation": "Thiopental is highly lipophilic and first accumulates in the well-perfused brain, then quickly redistributes to less perfused tissues such as skeletal muscle and adipose tissue, which ends the anesthetic effect long before the drug is eliminated. Thiopental is eliminated from the body slowly, so rapid hepatic conversion to inactive metabolites does not explain the brief anesthesia. Thiopental is lipophilic and is not rapidly excreted unchanged by the kidney, so renal excretion does not end its effect. The drug leaves the brain by redistribution down its concentration gradient as plasma levels fall, not by active transport out of the brain. Plasma protein binding does not remove the drug from its site of action in the brain within minutes. Sources: Critical Care SDL 01 notes, BRS Pharmacology 8e Ch 1 (redistribution) and Katzung B&C 16e Ch 3 (distribution delay).",
              "boardPrep": "Step 1: the brief action of a single thiopental dose reflects redistribution out of the brain rather than metabolism or excretion. COMLEX: a lipophilic anesthetic can wear off quickly after one dose while the drug remains in the body.",
              "crossRef": "📎 SDL 1 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Thiopental is eliminated from the body slowly, so rapid hepatic conversion to inactive metabolites does not explain the brief anesthesia.",
                "B": "Thiopental is lipophilic and is not rapidly excreted unchanged by the kidney, so renal excretion does not end its effect.",
                "C": "The drug leaves the brain by redistribution down its concentration gradient as plasma levels fall, not by active transport out of the brain.",
                "D": "Plasma protein binding does not remove the drug from its site of action in the brain within minutes."
              }
            },
            {
              "id": "sdl01_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret clearance, volume of distribution, half-life, and steady-state concentrations to explain appropriate dosing intervals.",
              "batch": 1,
              "stem": "A 58-year-old woman is started on a continuous intravenous infusion of a drug that follows first-order elimination. The infusion rate is kept constant. Which of the following best describes the time needed to reach steady state?",
              "choices": {
                "A": "About one half-life, regardless of the infusion rate",
                "B": "About four to five half-lives, regardless of the infusion rate",
                "C": "About four to five doses, regardless of the half-life",
                "D": "A time that shortens as the infusion rate is increased",
                "E": "A time that lengthens as the infusion rate is increased"
              },
              "correct": "B",
              "explanation": "During a constant-rate infusion, 50% of steady state is reached after one half-life, 75% after two, and over 90% after four, so steady state takes about four to five half-lives whatever the infusion rate. After one half-life a constant infusion has reached about 50% of the steady-state concentration, so one half-life is not enough. Steady state is reached after four to five half-lives, not after four to five doses. Time to steady state depends on the half-life and does not shorten when the infusion rate is increased. Time to steady state depends on the half-life and does not lengthen when the infusion rate is increased. Sources: Critical Care SDL 01 notes, Katzung B&C 16e Ch 3 (half-life) and BRS Pharmacology 8e Ch 1 (multidose kinetics).",
              "boardPrep": "Step 1: a drug given at a constant rate takes 4–5 half-lives to reach steady state, and the time depends on half-life rather than dose or dosing frequency (First Aid 2025, p.229). COMLEX: after a dose change, wait about four to five half-lives before judging the new steady-state level.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "After one half-life a constant infusion has reached about 50% of the steady-state concentration, so one half-life is not enough.",
                "C": "Steady state is reached after four to five half-lives, not after four to five doses.",
                "D": "Time to steady state depends on the half-life and does not shorten when the infusion rate is increased.",
                "E": "Time to steady state depends on the half-life and does not lengthen when the infusion rate is increased."
              }
            },
            {
              "id": "sdl01_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret clearance, volume of distribution, half-life, and steady-state concentrations to explain appropriate dosing intervals.",
              "batch": 1,
              "stem": "A 63-year-old man is started on a continuous intravenous infusion of a drug, and the clinician wants to choose the maintenance dose rate that will achieve a desired steady-state plasma concentration. Which of the following pairs of parameters determines that maintenance dose rate?",
              "choices": {
                "A": "The infusion duration and the volume of distribution",
                "B": "The half-life and the volume of distribution",
                "C": "The dosing interval and the desired plasma concentration",
                "D": "The desired plasma concentration and the clearance",
                "E": "The elimination rate constant and the half-life"
              },
              "correct": "D",
              "explanation": "At steady state the rate of drug input equals the rate of elimination, so the maintenance dose rate is directly proportional to the clearance and the desired plasma concentration: maintenance dose rate = desired plasma concentration × clearance. The infusion duration and the volume of distribution do not set the maintenance dose rate for this patient. The half-life and the volume of distribution describe how quickly the concentration changes, not the maintenance dose rate needed to hold a steady-state concentration. The dosing interval and the desired plasma concentration do not set the maintenance dose rate for this patient. The elimination rate constant and the half-life describe the rate of decline of the concentration, not the maintenance dose rate. Sources: Critical Care SDL 01 notes (maintenance dose rate).",
              "boardPrep": "Step 1: the maintenance dose rate equals the target concentration times clearance, so a patient with lower clearance needs a lower maintenance dose rate. COMLEX: when clearance falls, the maintenance dose rate is reduced to keep the same steady-state concentration.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "The infusion duration and the volume of distribution do not set the maintenance dose rate for this patient.",
                "B": "The half-life and the volume of distribution describe how quickly the concentration changes, not the maintenance dose rate needed to hold a steady-state concentration.",
                "C": "The dosing interval and the desired plasma concentration do not set the maintenance dose rate for this patient.",
                "E": "The elimination rate constant and the half-life describe the rate of decline of the concentration, not the maintenance dose rate."
              }
            },
            {
              "id": "sdl01_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret clearance, volume of distribution, half-life, and steady-state concentrations to explain appropriate dosing intervals.",
              "batch": 1,
              "stem": "A 51-year-old woman starts a drug that has a volume of distribution of 35 L and a clearance of 3.5 L/h. Using a half-life of 0.7 × volume of distribution ÷ clearance, which of the following is the elimination half-life?",
              "choices": {
                "A": "0.07 hours",
                "B": "0.7 hours",
                "C": "7 hours",
                "D": "10 hours",
                "E": "70 hours"
              },
              "correct": "C",
              "explanation": "The elimination half-life is 0.7 × volume of distribution ÷ clearance, so 0.7 × 35 L ÷ 3.5 L/h = 7 hours. A half-life of 0.07 hours would result from dividing clearance by volume of distribution and then by 10, which inverts the relationship. A half-life of 0.7 hours equals the constant 0.7 itself and ignores the volume of distribution and clearance. A half-life of 10 hours is the volume of distribution divided by clearance without multiplying by 0.7. A half-life of 70 hours is ten times the correct value and does not match 0.7 × 35 L ÷ 3.5 L/h. Sources: Critical Care SDL 01 notes, Katzung B&C 16e Ch 3 (half-life equation).",
              "boardPrep": "Step 1: t1/2 = 0.7 × Vd ÷ CL, so half-life rises when Vd rises or CL falls (First Aid 2025, p.229). COMLEX: a change in half-life can come from a change in distribution even when clearance is unchanged.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "A half-life of 0.07 hours would result from dividing clearance by volume of distribution and then by 10, which inverts the relationship.",
                "B": "A half-life of 0.7 hours equals the constant 0.7 itself and ignores the volume of distribution and clearance.",
                "D": "A half-life of 10 hours is the volume of distribution divided by clearance without multiplying by 0.7.",
                "E": "A half-life of 70 hours is ten times the correct value and does not match 0.7 × 35 L ÷ 3.5 L/h."
              }
            },
            {
              "id": "sdl01_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict how impaired renal or hepatic clearance in acute organ dysfunction alters drug exposure and toxicity.",
              "batch": 1,
              "stem": "A 74-year-old man with acute kidney injury continues his usual doses of a drug that is cleared mainly by the kidney. Which of the following changes in drug exposure is most likely?",
              "choices": {
                "A": "Lower plasma concentrations because renal clearance is increased",
                "B": "Higher plasma concentrations because renal clearance is reduced",
                "C": "Higher plasma concentrations because oral bioavailability is reduced",
                "D": "Lower plasma concentrations because tissue binding of the drug is reduced",
                "E": "Unchanged plasma concentrations because hepatic clearance rises to offset the loss"
              },
              "correct": "B",
              "explanation": "In renal failure the clearance of a renally cleared drug may fall substantially, which produces higher plasma concentrations and may require dose reduction. Renal failure lowers rather than raises the clearance of a renally cleared drug, so plasma concentrations do not fall. Reduced oral bioavailability would lower rather than raise plasma concentrations, and renal failure does not reduce bioavailability. Reduced tissue binding would change distribution, but the sustained rise in exposure comes from reduced clearance. Hepatic clearance does not rise to offset lost renal clearance of a drug that the kidney mainly clears. Sources: Critical Care SDL 01 notes, BRS Pharmacology 8e Ch 1 (renal clearance) and Katzung B&C 16e Ch 3 (clearance and renal function).",
              "boardPrep": "Step 1: clearance may be impaired by cardiac, hepatic, or renal dysfunction (First Aid 2025, p.229). COMLEX: acute kidney injury raises exposure to renally cleared drugs, so maintenance doses are often reduced.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Renal failure lowers rather than raises the clearance of a renally cleared drug, so plasma concentrations do not fall.",
                "C": "Reduced oral bioavailability would lower rather than raise plasma concentrations, and renal failure does not reduce bioavailability.",
                "D": "Reduced tissue binding would change distribution, but the sustained rise in exposure comes from reduced clearance.",
                "E": "Hepatic clearance does not rise to offset lost renal clearance of a drug that the kidney mainly clears."
              }
            },
            {
              "id": "sdl01_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict how impaired renal or hepatic clearance in acute organ dysfunction alters drug exposure and toxicity.",
              "batch": 1,
              "stem": "A 56-year-old woman with cirrhosis and portosystemic shunting takes an oral drug that is highly extracted by the liver. Which of the following changes in oral drug availability is most likely?",
              "choices": {
                "A": "A substantial decrease in the oral bioavailability",
                "B": "An oral bioavailability that stays near its usual value",
                "C": "A substantial increase in the intravenous bioavailability",
                "D": "A decrease in the fraction of the dose absorbed from the gut",
                "E": "A substantial increase in bioavailability of the oral dose"
              },
              "correct": "E",
              "explanation": "For drugs that are highly extracted by the liver, bypassing hepatic elimination through portosystemic shunting substantially increases oral availability. Shunting blood past the liver lets more of a highly extracted drug escape first-pass removal, so oral bioavailability rises rather than falls. Because this drug is highly extracted by the liver, shunting raises its oral bioavailability, so an oral bioavailability that stays near its usual value is not expected. Portosystemic shunting does not change the bioavailability of an intravenous dose. Portosystemic shunting changes how much absorbed drug survives the liver, not how much of the dose is absorbed from the gut. Sources: Critical Care SDL 01 notes, Katzung B&C 16e Ch 3 (extraction ratio and the first-pass effect).",
              "boardPrep": "Step 1: oral bioavailability falls with first-pass metabolism (First Aid 2025, p.229), so bypassing the liver raises it for highly extracted drugs. COMLEX: cirrhosis with shunting can raise exposure to an oral drug that normally undergoes extensive first-pass extraction.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Shunting blood past the liver lets more of a highly extracted drug escape first-pass removal, so oral bioavailability rises rather than falls.",
                "B": "Because this drug is highly extracted by the liver, shunting raises its oral bioavailability, so an oral bioavailability that stays near its usual value is not expected.",
                "C": "Portosystemic shunting does not change the bioavailability of an intravenous dose.",
                "D": "Portosystemic shunting changes how much absorbed drug survives the liver, not how much of the dose is absorbed from the gut."
              }
            },
            {
              "id": "sdl01_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict how impaired renal or hepatic clearance in acute organ dysfunction alters drug exposure and toxicity.",
              "batch": 1,
              "stem": "A 70-year-old man with acute kidney injury continues to take his usual doses of metformin, which is excreted unchanged by the kidneys. Which of the following adverse effects is most likely as the drug accumulates?",
              "choices": {
                "A": "Respiratory alkalosis",
                "B": "Hypernatremia",
                "C": "Lactic acidosis",
                "D": "Hypoglycemia",
                "E": "Hypercalcemia"
              },
              "correct": "C",
              "explanation": "Metformin is excreted unchanged by the kidneys and accumulates in renal insufficiency, which increases the risk of dose-related lactic acidosis, so this patient with acute kidney injury is at risk for lactic acidosis. Respiratory alkalosis comes from hyperventilation lowering the carbon dioxide level, which metformin accumulation does not cause in this patient. Metformin accumulation in renal insufficiency does not raise the serum sodium in this patient. Metformin does not stimulate insulin release, so hypoglycemia is not the adverse effect expected from its accumulation in this patient. Metformin accumulation in renal insufficiency does not raise the serum calcium in this patient. Sources: Critical Care SDL 01 notes (impaired renal clearance).",
              "boardPrep": "Step 1: metformin is cleared by the kidney, and accumulation in renal impairment causes lactic acidosis. COMLEX: a rising creatinine in a patient taking metformin should prompt review of the drug because of the risk of lactic acidosis.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Respiratory alkalosis comes from hyperventilation lowering the carbon dioxide level, which metformin accumulation does not cause in this patient.",
                "B": "Metformin accumulation in renal insufficiency does not raise the serum sodium in this patient.",
                "D": "Metformin does not stimulate insulin release, so hypoglycemia is not the adverse effect expected from its accumulation in this patient.",
                "E": "Metformin accumulation in renal insufficiency does not raise the serum calcium in this patient."
              }
            },
            {
              "id": "sdl01_q10",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret serum creatinine, hepatic laboratory findings, and drug concentrations to explain the rationale for dose adjustment and therapeutic monitoring.",
              "batch": 1,
              "stem": "An 86-year-old man takes a renally cleared drug, and his serum creatinine is within the reference range. Which of the following best explains why he can still have a prolonged drug half-life and accumulate the drug?",
              "choices": {
                "A": "Falling muscle mass raises creatinine production as nephrons are lost",
                "B": "Declining muscle mass lowers creatinine production as nephrons are lost",
                "C": "Stable muscle mass keeps creatinine production matched to nephron loss",
                "D": "Creatinine production rises with age in proportion to dietary protein intake",
                "E": "Falling renal blood flow raises creatinine production as nephrons are lost"
              },
              "correct": "B",
              "explanation": "Aging causes progressive loss of nephrons, but declining muscle mass simultaneously lowers creatinine production, so an elderly patient such as this man can have prolonged half-lives and accumulate renally cleared drugs even with a normal serum creatinine. Aging lowers rather than raises creatinine production, because muscle mass declines. Muscle mass falls with age, so creatinine production does not stay matched to the loss of nephrons in this patient. Creatinine production depends on muscle mass and falls with age, so a rise tied to dietary protein does not explain this patient's normal serum creatinine. Creatinine production depends on muscle mass, and it falls rather than rises in an elderly patient. Sources: Critical Care SDL 01 notes (serum creatinine in elderly patients).",
              "boardPrep": "Step 1: a normal serum creatinine in an older adult can hide reduced renal clearance because less muscle produces less creatinine. COMLEX: renally cleared drugs are dosed cautiously in older adults even when the serum creatinine looks normal.",
              "crossRef": "📎 SDL 1 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Aging lowers rather than raises creatinine production, because muscle mass declines.",
                "C": "Muscle mass falls with age, so creatinine production does not stay matched to the loss of nephrons in this patient.",
                "D": "Creatinine production depends on muscle mass and falls with age, so a rise tied to dietary protein does not explain this patient's normal serum creatinine.",
                "E": "Creatinine production depends on muscle mass, and it falls rather than rises in an elderly patient."
              }
            },
            {
              "id": "sdl01_q11",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret serum creatinine, hepatic laboratory findings, and drug concentrations to explain the rationale for dose adjustment and therapeutic monitoring.",
              "batch": 1,
              "stem": "An 81-year-old woman with decompensated cirrhosis has elevated ALT, AST, and bilirubin and a prolonged prothrombin time. She needs a drug that is cleared by hepatic metabolism. Which of the following best explains the dosing rationale for this patient?",
              "choices": {
                "A": "Reduced metabolic clearance, which may prompt dose reduction",
                "B": "Increased metabolic clearance, which may prompt a dose increase",
                "C": "Preserved metabolic clearance, which supports continued usual dosing",
                "D": "Increased first-pass extraction, which lowers oral drug exposure",
                "E": "Increased biliary excretion, which shortens the drug half-life"
              },
              "correct": "A",
              "explanation": "Abnormal hepatic laboratory findings or decompensated liver failure indicate reduced metabolic clearance and greater vulnerability to metabolic complications, prompting dose reduction, interval extension, or drug avoidance. Decompensated liver failure reduces rather than increases metabolic clearance, so a dose increase is not the rationale. Abnormal hepatic laboratory findings indicate reduced metabolic clearance, so continued usual dosing is not the rationale for this patient. Increased first-pass extraction is not the dosing change indicated by this patient's abnormal hepatic laboratory findings. Hepatic insufficiency impairs biliary clearance, so increased biliary excretion does not explain the dosing rationale. Sources: Critical Care SDL 01 notes (hepatic laboratory findings and dosing rationale).",
              "boardPrep": "COMLEX: abnormal liver tests or decompensated cirrhosis signal reduced hepatic drug clearance, so a hepatically cleared drug may need a lower dose or a longer dosing interval.",
              "crossRef": "📎 SDL 1 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Decompensated liver failure reduces rather than increases metabolic clearance, so a dose increase is not the rationale.",
                "C": "Abnormal hepatic laboratory findings indicate reduced metabolic clearance, so continued usual dosing is not the rationale for this patient.",
                "D": "Increased first-pass extraction is not the dosing change indicated by this patient's abnormal hepatic laboratory findings.",
                "E": "Hepatic insufficiency impairs biliary clearance, so increased biliary excretion does not explain the dosing rationale."
              }
            },
            {
              "id": "sdl01_q12",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret serum creatinine, hepatic laboratory findings, and drug concentrations to explain the rationale for dose adjustment and therapeutic monitoring.",
              "batch": 1,
              "stem": "A 64-year-old man is receiving vancomycin for a serious infection, and the team selects a monitoring strategy. Which of the following monitoring approaches is preferred to optimize target attainment while lowering the risk of nephrotoxicity?",
              "choices": {
                "A": "Trough concentration of 15–20 mcg/mL",
                "B": "Peak concentration of 5–10 mcg/mL",
                "C": "Trough concentration below 2 mcg/mL",
                "D": "Concentration below 1 mcg/mL at 18–24 hours",
                "E": "AUC:MIC ratio of 400–600 mcg·h/mL"
              },
              "correct": "E",
              "explanation": "Vancomycin is titrated to trough concentrations of 15–20 mcg/mL or an AUC:MIC ratio of 400–600 mcg·h/mL, and AUC monitoring is preferred to optimize target attainment while lowering the risk of nephrotoxicity. A trough concentration of 15–20 mcg/mL is one vancomycin target, but AUC monitoring is preferred to optimize target attainment while lowering nephrotoxicity risk. A peak concentration of 5–10 mcg/mL is an aminoglycoside target in traditional dosing, not the preferred vancomycin monitoring approach. A trough concentration below 2 mcg/mL is an aminoglycoside trough target, not the preferred vancomycin monitoring approach. A concentration below 1 mcg/mL at 18–24 hours is checked with once-daily aminoglycoside dosing, not the preferred vancomycin monitoring approach. Sources: Critical Care SDL 01 notes (vancomycin monitoring).",
              "boardPrep": "COMLEX: vancomycin can be followed with trough levels or with AUC monitoring, and AUC monitoring is preferred because it improves target attainment with less nephrotoxicity.",
              "crossRef": "📎 SDL 1 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "A trough concentration of 15–20 mcg/mL is one vancomycin target, but AUC monitoring is preferred to optimize target attainment while lowering nephrotoxicity risk.",
                "B": "A peak concentration of 5–10 mcg/mL is an aminoglycoside target in traditional dosing, not the preferred vancomycin monitoring approach.",
                "C": "A trough concentration below 2 mcg/mL is an aminoglycoside trough target, not the preferred vancomycin monitoring approach.",
                "D": "A concentration below 1 mcg/mL at 18–24 hours is checked with once-daily aminoglycoside dosing, not the preferred vancomycin monitoring approach."
              }
            },
            {
              "id": "sdl01_q13",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Apply absorption, distribution, metabolism, and elimination principles to predict a drug’s onset, intensity, and duration of effect.",
              "batch": 2,
              "stem": "A 52-year-old man is brought to the emergency department after a motor vehicle collision and has a brief seizure. Intravenous lorazepam is given, and the seizure stops within a minute. A few minutes later he is drowsy but breathing normally. Which of the following factors best explains why the drug reached his brain so quickly after the injection?",
              "choices": {
                "A": "High blood flow to the brain relative to other tissues",
                "B": "Active transport of the drug into neurons by membrane carriers",
                "C": "High fat content of the brain relative to other tissues",
                "D": "Low ionization of the drug within the brain tissue",
                "E": "Slow clearance of the drug by the liver and kidneys"
              },
              "correct": "A",
              "explanation": "In most tissues drugs leave the circulation readily by diffusion, so the initial rate of distribution depends heavily on blood flow, which is highest to the brain, liver, and kidney. High blood flow to the brain explains the rapid onset of an intravenous benzodiazepine. Most drugs leave the circulation by diffusion across or between capillary endothelial cells, so active transport into neurons does not determine the early distribution. Fat content influences how much drug a tissue holds at equilibrium, not how quickly the drug first arrives. The degree of ionization affects membrane passage, but the initial rate of distribution to a tissue depends mainly on its blood flow. Clearance determines how quickly the drug leaves the body, not how quickly it reaches the brain after injection. Sources: Critical Care SDL 01 notes, BRS Pharmacology 8e Ch 1 (distribution and blood flow; review question 13).",
              "boardPrep": "COMLEX: after an intravenous dose, well-perfused organs such as the brain receive drug first, which is why intravenous benzodiazepines stop seizures quickly.",
              "crossRef": "📎 SDL 1 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Most drugs leave the circulation by diffusion across or between capillary endothelial cells, so active transport into neurons does not determine the early distribution.",
                "C": "Fat content influences how much drug a tissue holds at equilibrium, not how quickly the drug first arrives.",
                "D": "The degree of ionization affects membrane passage, but the initial rate of distribution to a tissue depends mainly on its blood flow.",
                "E": "Clearance determines how quickly the drug leaves the body, not how quickly it reaches the brain after injection."
              }
            },
            {
              "id": "sdl01_q14",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Apply absorption, distribution, metabolism, and elimination principles to predict a drug’s onset, intensity, and duration of effect.",
              "batch": 2,
              "stem": "A 44-year-old woman takes an oral calcium channel blocker each morning. For the past week she has also drunk a large glass of grapefruit juice with breakfast. She now reports more lightheadedness after each dose, and her blood pressure is lower than at her previous visits. The juice inhibits an efflux transporter and gut wall metabolism. Which of the following changes best explains her increased drug effect?",
              "choices": {
                "A": "Slower gastric emptying that delays delivery to the intestine",
                "B": "Increased renal excretion of the unchanged drug",
                "C": "Increased binding of the drug to plasma proteins",
                "D": "Increased absorption of the drug from the intestine",
                "E": "Decreased delivery of the drug to its site of action"
              },
              "correct": "D",
              "explanation": "P-glycoprotein pumps drug out of gut wall cells back into the gut lumen, and inhibiting it together with gut wall metabolism, as grapefruit juice can, substantially increases drug absorption and the intensity of effect. Grapefruit juice acts on efflux and gut wall metabolism, and slower gastric emptying would delay rather than intensify the effect. Increased renal excretion would lower drug exposure and would not explain a greater effect. Increased plasma protein binding would not increase the amount of drug absorbed or the drug effect. Decreased delivery of the drug to its site of action would reduce rather than increase the effect. Sources: Critical Care SDL 01 notes, Katzung B&C 16e Ch 3 (extent of absorption) and BRS Pharmacology 8e Ch 1 (enzyme inhibition).",
              "boardPrep": "COMLEX: grapefruit juice can raise exposure to an oral drug by inhibiting intestinal efflux and gut wall metabolism, which increases the intensity of the drug effect.",
              "crossRef": "📎 SDL 1 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Grapefruit juice acts on efflux and gut wall metabolism, and slower gastric emptying would delay rather than intensify the effect.",
                "B": "Increased renal excretion would lower drug exposure and would not explain a greater effect.",
                "C": "Increased plasma protein binding would not increase the amount of drug absorbed or the drug effect.",
                "E": "Decreased delivery of the drug to its site of action would reduce rather than increase the effect."
              }
            },
            {
              "id": "sdl01_q15",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Apply absorption, distribution, metabolism, and elimination principles to predict a drug’s onset, intensity, and duration of effect.",
              "batch": 2,
              "stem": "A 54-year-old man with erosive esophagitis takes a proton pump inhibitor once each morning. His heartburn stays controlled through the next day, although the plasma concentration of the drug falls to low levels within a few hours after each dose. Which of the following mechanisms best explains why the duration of acid suppression exceeds the plasma half-life of the drug?",
              "choices": {
                "A": "Redistribution of the drug from plasma into adipose tissue",
                "B": "Conversion of the drug to an active metabolite with a long half-life",
                "C": "Covalent inhibition of the gastric H+/K+-ATPase",
                "D": "Slow release of the drug from plasma protein binding sites",
                "E": "Continued absorption of the drug from an enteric coating"
              },
              "correct": "C",
              "explanation": "Clinical duration does not always mirror plasma half-life, and a drug can sustain its effect when it binds irreversibly to its target, as proton pump inhibitors do by covalently inhibiting the H+/K+-ATPase. Acid suppression therefore continues in this patient after the plasma concentration falls. Redistribution of drug into adipose tissue does not explain why acid suppression continues after the plasma concentration falls. The prolonged effect of this drug comes from irreversible binding to its target, not from conversion to an active metabolite. Slow release from plasma protein binding sites does not explain why acid suppression continues after the plasma concentration falls. Continued absorption from an enteric coating would keep the plasma concentration up, but the plasma concentration falls within a few hours. Sources: Critical Care SDL 01 notes (pharmacodynamic coupling).",
              "boardPrep": "Step 1: irreversible binding to the target lets a drug act longer than its plasma half-life predicts. COMLEX: once-daily proton pump inhibitor dosing works because the pump stays inhibited after the drug has left the plasma.",
              "crossRef": "📎 SDL 1 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Redistribution of drug into adipose tissue does not explain why acid suppression continues after the plasma concentration falls.",
                "B": "The prolonged effect of this drug comes from irreversible binding to its target, not from conversion to an active metabolite.",
                "D": "Slow release from plasma protein binding sites does not explain why acid suppression continues after the plasma concentration falls.",
                "E": "Continued absorption from an enteric coating would keep the plasma concentration up, but the plasma concentration falls within a few hours."
              }
            },
            {
              "id": "sdl01_q16",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret clearance, volume of distribution, half-life, and steady-state concentrations to explain appropriate dosing intervals.",
              "batch": 2,
              "stem": "A 34-year-old woman is admitted with sepsis, and intravenous antibiotics are started. Because she is critically ill, the team wants a therapeutic plasma concentration within minutes rather than after several days of maintenance dosing. A loading dose is planned. Which of the following parameters determines the size of that loading dose?",
              "choices": {
                "A": "The volume of distribution and the desired plasma concentration",
                "B": "The clearance and the elimination half-life",
                "C": "The half-life and the desired plasma concentration",
                "D": "The clearance and the dosing interval",
                "E": "The elimination rate constant and the bioavailability"
              },
              "correct": "A",
              "explanation": "The loading dose equals the desired plasma concentration multiplied by the volume of distribution, because the volume of distribution relates the amount of drug in the body to its concentration. Clearance and the elimination half-life do not determine the size of the loading dose for this patient. The half-life does not determine the size of the loading dose for this patient. Clearance and the dosing interval do not determine the size of the loading dose for this patient. The elimination rate constant and bioavailability do not determine the amount of drug needed to fill the volume of distribution. Sources: Critical Care SDL 01 notes, Katzung B&C 16e Ch 3 (loading dose) and BRS Pharmacology 8e Ch 1 (loading dose).",
              "boardPrep": "Step 1: for an intravenous loading dose, loading dose = Cp × Vd (First Aid 2025, p.229). COMLEX: a loading dose is useful when a therapeutic level is needed quickly, as in severe infection.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Clearance and the elimination half-life do not determine the size of the loading dose for this patient.",
                "C": "The half-life does not determine the size of the loading dose for this patient.",
                "D": "Clearance and the dosing interval do not determine the size of the loading dose for this patient.",
                "E": "The elimination rate constant and bioavailability do not determine the amount of drug needed to fill the volume of distribution."
              }
            },
            {
              "id": "sdl01_q17",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret clearance, volume of distribution, half-life, and steady-state concentrations to explain appropriate dosing intervals.",
              "batch": 2,
              "stem": "A 48-year-old man takes 100 mg of a drug once daily and has an average steady-state plasma concentration of 10 mg/L, but he has trough symptoms before each dose and mild peak adverse effects after each dose. His regimen is changed to 50 mg every 12 hours. Which of the following best describes the result after steady state is reached again?",
              "choices": {
                "A": "The same average concentration with wider swings between peaks and troughs",
                "B": "Half the average concentration with smaller peak-to-trough fluctuations",
                "C": "The same average concentration with smaller peak-to-trough fluctuations",
                "D": "Twice the average concentration with an unchanged swing between doses",
                "E": "Half the average concentration with peaks and troughs farther apart"
              },
              "correct": "C",
              "explanation": "Splitting 100 mg daily into 50 mg every 12 hours keeps the dose rate the same, so the average steady-state concentration remains 10 mg/L, while the shorter dosing interval decreases peak-to-trough fluctuations. A shorter dosing interval decreases rather than widens the swings between peaks and troughs. The daily dose rate is unchanged at 100 mg per day, so the average steady-state concentration stays the same rather than falling by half. The daily dose rate is unchanged, so the average concentration does not double. Splitting the same daily dose into two doses does not halve the average concentration. Sources: Critical Care SDL 01 notes, BRS Pharmacology 8e Ch 1 (review question 12 and dosing interval) and Katzung B&C 16e Ch 3 (dosing frequency).",
              "boardPrep": "COMLEX: dividing the same daily dose into more frequent doses keeps the average steady-state level and narrows the swing between peaks and troughs.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "A shorter dosing interval decreases rather than widens the swings between peaks and troughs.",
                "B": "The daily dose rate is unchanged at 100 mg per day, so the average steady-state concentration stays the same rather than falling by half.",
                "D": "The daily dose rate is unchanged, so the average concentration does not double.",
                "E": "Splitting the same daily dose into two doses does not halve the average concentration."
              }
            },
            {
              "id": "sdl01_q18",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret clearance, volume of distribution, half-life, and steady-state concentrations to explain appropriate dosing intervals.",
              "batch": 2,
              "stem": "A 47-year-old woman has taken an oral drug with first-order elimination for several weeks for chronic neuropathic pain and has reached steady state. At a follow-up visit today she reports intolerable drowsiness, and her physician stops the drug. The drug has an elimination half-life of 8 hours. Which of the following best describes elimination of the drug after therapy is stopped?",
              "choices": {
                "A": "More than 95% of the drug is eliminated within 1 half-life",
                "B": "About 50% of the drug is eliminated within 4 half-lives",
                "C": "More than 95% of the drug is eliminated within 2 half-lives",
                "D": "About 75% of the drug is eliminated within 3 half-lives",
                "E": "More than 95% of the drug is eliminated within 5 half-lives"
              },
              "correct": "E",
              "explanation": "After therapy is stopped, more than 95% of a first-order drug is eliminated in 5 half-lives, so this patient's drug is more than 95% eliminated within 40 hours. One half-life removes about half of the drug, so more than 95% is not eliminated within 1 half-life. About 50% of the drug is eliminated in 1 half-life, and much more than 50% is eliminated within 4 half-lives. Two half-lives remove about 75% of the drug, so more than 95% is not eliminated within 2 half-lives. About 75% of the drug is eliminated in 2 half-lives, and more than 95% is eliminated within 5 half-lives. Sources: Critical Care SDL 01 notes (time to steady state and elimination after stopping).",
              "boardPrep": "Step 1: after a first-order drug is stopped, more than 95% is gone after 5 half-lives. COMLEX: the time for a stopped drug to clear from the body can be estimated as about 5 half-lives.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "One half-life removes about half of the drug, so more than 95% is not eliminated within 1 half-life.",
                "B": "About 50% of the drug is eliminated in 1 half-life, and much more than 50% is eliminated within 4 half-lives.",
                "C": "Two half-lives remove about 75% of the drug, so more than 95% is not eliminated within 2 half-lives.",
                "D": "About 75% of the drug is eliminated in 2 half-lives, and more than 95% is eliminated within 5 half-lives."
              }
            },
            {
              "id": "sdl01_q19",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict how impaired renal or hepatic clearance in acute organ dysfunction alters drug exposure and toxicity.",
              "batch": 2,
              "stem": "A 73-year-old woman with recurrent cystitis is prescribed nitrofurantoin. Her kidney function has declined, and her estimated glomerular filtration rate is 22 mL/min/1.73 m² (reference range: greater than 60 mL/min/1.73 m²). Which of the following outcomes is most likely with this drug in this patient?",
              "choices": {
                "A": "High urinary drug concentrations with low blood levels",
                "B": "Low urinary drug concentrations with toxic blood levels",
                "C": "Low urinary drug concentrations with subtherapeutic blood levels",
                "D": "High urinary drug concentrations with toxic blood levels",
                "E": "Unchanged urinary drug concentrations with falling blood levels"
              },
              "correct": "B",
              "explanation": "Renal dysfunction can blunt efficacy when drug delivery to the nephron is required, and nitrofurantoin fails to reach therapeutic urinary concentrations while accumulating to toxic blood levels. This patient therefore gets less drug into the urine and more into the blood. With reduced kidney function, nitrofurantoin fails to reach therapeutic urinary concentrations, so high urinary concentrations with low blood levels are not expected. Nitrofurantoin accumulates to toxic blood levels when kidney function is reduced, so subtherapeutic blood levels are not expected. Nitrofurantoin fails to reach therapeutic urinary concentrations when kidney function is reduced, so high urinary concentrations are not expected. Reduced kidney function lowers urinary delivery of nitrofurantoin and raises blood levels, so unchanged urinary concentrations with falling blood levels are not expected. Sources: Critical Care SDL 01 notes (altered efficacy and adverse effects in renal dysfunction).",
              "boardPrep": "COMLEX: in reduced kidney function, nitrofurantoin both loses urinary efficacy and accumulates in the blood, so it is a poor choice for cystitis in this setting.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "With reduced kidney function, nitrofurantoin fails to reach therapeutic urinary concentrations, so high urinary concentrations with low blood levels are not expected.",
                "C": "Nitrofurantoin accumulates to toxic blood levels when kidney function is reduced, so subtherapeutic blood levels are not expected.",
                "D": "Nitrofurantoin fails to reach therapeutic urinary concentrations when kidney function is reduced, so high urinary concentrations are not expected.",
                "E": "Reduced kidney function lowers urinary delivery of nitrofurantoin and raises blood levels, so unchanged urinary concentrations with falling blood levels are not expected."
              }
            },
            {
              "id": "sdl01_q20",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict how impaired renal or hepatic clearance in acute organ dysfunction alters drug exposure and toxicity.",
              "batch": 2,
              "stem": "A 49-year-old woman with acute liver failure from viral hepatitis is given a standard dose of acetaminophen for fever. The half-life of acetaminophen is normally 2–3 hours. Which of the following changes in acetaminophen disposition is most likely in this patient?",
              "choices": {
                "A": "The half-life shortens to less than half its usual value",
                "B": "The half-life stays within its usual range of 2–3 hours",
                "C": "Hepatic clearance rises and overall drug exposure falls",
                "D": "The half-life lengthens to at least twice its usual value",
                "E": "Biliary excretion increases and the half-life shortens"
              },
              "correct": "D",
              "explanation": "Hepatic insufficiency impairs Phase I CYP450 oxidation and biliary clearance, increasing drug exposure and prolonging half-life, and acetaminophen half-life, normally 2–3 hours, can double or more in liver disease. Liver disease slows rather than speeds acetaminophen elimination, so the half-life does not shorten. Acetaminophen half-life can double or more in liver disease, so it does not stay within its usual range in this patient. Hepatic insufficiency reduces metabolic clearance, so hepatic clearance does not rise and exposure does not fall. Hepatic insufficiency impairs biliary clearance, so biliary excretion does not increase. Sources: Critical Care SDL 01 notes (impaired hepatic clearance).",
              "boardPrep": "COMLEX: acute liver failure slows elimination of hepatically metabolized drugs such as acetaminophen, so exposure rises on a standard dose.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Liver disease slows rather than speeds acetaminophen elimination, so the half-life does not shorten.",
                "B": "Acetaminophen half-life can double or more in liver disease, so it does not stay within its usual range in this patient.",
                "C": "Hepatic insufficiency reduces metabolic clearance, so hepatic clearance does not rise and exposure does not fall.",
                "E": "Hepatic insufficiency impairs biliary clearance, so biliary excretion does not increase."
              }
            },
            {
              "id": "sdl01_q21",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict how impaired renal or hepatic clearance in acute organ dysfunction alters drug exposure and toxicity.",
              "batch": 2,
              "stem": "A 57-year-old woman is hospitalized with acute decompensated heart failure. She has poor hepatic perfusion, and an oral drug that she takes long term is cleared partly by hepatic metabolism. Her serum creatinine is 1.1 mg/dL (reference range: 0.6–1.1 mg/dL). On the same dose, her plasma concentration of the drug rises. Which of the following changes best explains the higher concentration?",
              "choices": {
                "A": "Increased hepatic clearance from induction of metabolic enzymes",
                "B": "Decreased hepatic clearance from increased hepatic blood flow",
                "C": "Decreased hepatic clearance from congestion and hypoxia",
                "D": "Increased renal clearance from improved renal perfusion",
                "E": "Decreased oral absorption from reduced intestinal blood flow"
              },
              "correct": "C",
              "explanation": "Heart failure can reduce hepatic clearance because of hepatic congestion and hypoxia, so the same daily dose produces a higher plasma concentration. Hepatic congestion and hypoxia reduce hepatic clearance, and nothing in this illness induces metabolic enzymes. Heart failure reduces hepatic blood flow, so decreased clearance is not caused by increased hepatic blood flow. Increased renal clearance would lower rather than raise the plasma concentration. Decreased oral absorption would lower rather than raise the plasma concentration. Sources: Critical Care SDL 01 notes, Katzung B&C 16e Ch 3 (revising clearance estimates, heart failure) and BRS Pharmacology 8e Ch 1 (half-life table, cardiac failure).",
              "boardPrep": "Step 1: clearance may be impaired with defects in cardiac, hepatic, or renal function (First Aid 2025, p.229). COMLEX: decompensated heart failure can raise drug concentrations through reduced hepatic clearance.",
              "crossRef": "📎 SDL 1 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Hepatic congestion and hypoxia reduce hepatic clearance, and nothing in this illness induces metabolic enzymes.",
                "B": "Heart failure reduces hepatic blood flow, so decreased clearance is not caused by increased hepatic blood flow.",
                "D": "Increased renal clearance would lower rather than raise the plasma concentration.",
                "E": "Decreased oral absorption would lower rather than raise the plasma concentration."
              }
            },
            {
              "id": "sdl01_q22",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret serum creatinine, hepatic laboratory findings, and drug concentrations to explain the rationale for dose adjustment and therapeutic monitoring.",
              "batch": 2,
              "stem": "A 55-year-old man with epilepsy started primidone 3 days ago, and a drug concentration is drawn to guide dosing. Primidone is converted to the active metabolite phenobarbital. Which of the following best explains why interpreting this concentration as a steady-state value would be misleading?",
              "choices": {
                "A": "The active metabolite reaches steady state much sooner than the parent drug",
                "B": "The active metabolite and the parent drug reach steady state at the same time",
                "C": "The parent drug has no active metabolite that contributes to the effect",
                "D": "The active metabolite reaches steady state much later than the parent drug",
                "E": "The active metabolite is cleared before the parent drug is absorbed"
              },
              "correct": "D",
              "explanation": "Steady-state interpretation is misleading unless steady state has been reached. For drugs with active metabolites, such as primidone converting to phenobarbital, monitoring must account for the metabolite's much slower attainment of steady state, about 20 days for phenobarbital versus 30–40 hours for primidone. After 3 days, this patient's active metabolite is far from steady state. Phenobarbital reaches steady state in about 20 days, much later rather than sooner than primidone. Phenobarbital reaches steady state in about 20 days, while primidone takes 30–40 hours, so the two do not reach steady state at the same time. Primidone is converted to phenobarbital, an active metabolite, so the parent drug does have an active metabolite. Phenobarbital persists and reaches steady state slowly, so it is not cleared before primidone is absorbed. Sources: Critical Care SDL 01 notes (interpreting measured levels).",
              "boardPrep": "COMLEX: when a drug forms an active metabolite with a long half-life, a concentration drawn early in therapy does not reflect the eventual steady-state effect.",
              "crossRef": "📎 SDL 1 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Phenobarbital reaches steady state in about 20 days, much later rather than sooner than primidone.",
                "B": "Phenobarbital reaches steady state in about 20 days, while primidone takes 30–40 hours, so the two do not reach steady state at the same time.",
                "C": "Primidone is converted to phenobarbital, an active metabolite, so the parent drug does have an active metabolite.",
                "E": "Phenobarbital persists and reaches steady state slowly, so it is not cleared before primidone is absorbed."
              }
            },
            {
              "id": "sdl01_q23",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret serum creatinine, hepatic laboratory findings, and drug concentrations to explain the rationale for dose adjustment and therapeutic monitoring.",
              "batch": 2,
              "stem": "A 72-year-old woman with poor nutrition and a low serum albumin takes a drug that is highly bound to plasma proteins. Her total plasma drug concentration is within the usual range, but she develops signs of drug toxicity. Which of the following changes best explains the toxicity?",
              "choices": {
                "A": "Reduced renal clearance that raises total drug exposure",
                "B": "Increased free drug concentration from reduced plasma protein binding",
                "C": "Increased tissue binding of free drug in peripheral tissues",
                "D": "Faster hepatic clearance of unbound drug from plasma",
                "E": "Unchanged free drug concentration because bound drug is the active form"
              },
              "correct": "B",
              "explanation": "Only free, unbound drug is pharmacologically active, so reduced plasma protein binding increases the free drug concentration and can heighten intensity or toxicity even when the total measured plasma concentration is normal or low. This explains toxicity in this patient despite a total concentration within the usual range. Reduced renal clearance raises total drug exposure, but it does not explain toxicity when the total concentration is within the usual range. Low serum albumin reduces plasma protein binding, which raises the free drug concentration rather than increasing tissue binding. Faster hepatic clearance would lower drug exposure and does not explain toxicity with a total concentration in the usual range. Only free, unbound drug is pharmacologically active, so the free concentration is not unchanged when binding falls. Sources: Critical Care SDL 01 notes (volume of distribution and plasma protein binding).",
              "boardPrep": "COMLEX: in a patient with low albumin, a total drug concentration in the usual range can still go with a high free concentration and toxicity.",
              "crossRef": "📎 SDL 1 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Reduced renal clearance raises total drug exposure, but it does not explain toxicity when the total concentration is within the usual range.",
                "C": "Low serum albumin reduces plasma protein binding, which raises the free drug concentration rather than increasing tissue binding.",
                "D": "Faster hepatic clearance would lower drug exposure and does not explain toxicity with a total concentration in the usual range.",
                "E": "Only free, unbound drug is pharmacologically active, so the free concentration is not unchanged when binding falls."
              }
            },
            {
              "id": "sdl01_q24",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret serum creatinine, hepatic laboratory findings, and drug concentrations to explain the rationale for dose adjustment and therapeutic monitoring.",
              "batch": 2,
              "stem": "A 62-year-old man in the intensive care unit develops acute kidney injury after septic shock. His serum creatinine was 0.9 mg/dL (reference range: 0.7–1.3 mg/dL) on admission and is 2.1 mg/dL (reference range: 0.7–1.3 mg/dL) today. He is receiving a renally cleared antibiotic. Which of the following monitoring approaches is most appropriate for dosing this antibiotic?",
              "choices": {
                "A": "Frequent monitoring of renal function while the illness evolves",
                "B": "A single creatinine measurement obtained at the time of admission",
                "C": "Monitoring of renal function once the creatinine returns to baseline",
                "D": "Monitoring of hepatic enzymes in place of renal function",
                "E": "Monitoring of renal function once weekly during the acute illness"
              },
              "correct": "A",
              "explanation": "In acute kidney injury, rapidly changing renal function requires frequent monitoring to avoid both overdosing and underdosing, so this patient's renal function should be checked frequently while his illness evolves. The admission creatinine does not reflect this patient's current renal function, which has changed since admission. Waiting until the creatinine returns to baseline leaves the changing renal function unmonitored while the antibiotic is being dosed. Hepatic enzymes do not measure renal function, which determines clearance of this renally cleared antibiotic. Once-weekly monitoring is too infrequent for rapidly changing renal function in acute kidney injury. Sources: Critical Care SDL 01 notes (body composition and acute illness).",
              "boardPrep": "COMLEX: in acute kidney injury, renal function can change quickly, so doses of renally cleared drugs are adjusted with frequent checks rather than a single creatinine value.",
              "crossRef": "📎 SDL 1 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "The admission creatinine does not reflect this patient's current renal function, which has changed since admission.",
                "C": "Waiting until the creatinine returns to baseline leaves the changing renal function unmonitored while the antibiotic is being dosed.",
                "D": "Hepatic enzymes do not measure renal function, which determines clearance of this renally cleared antibiotic.",
                "E": "Once-weekly monitoring is too infrequent for rapidly changing renal function in acute kidney injury."
              }
            }
          ]
        },
        {
          "sdlNumber": 2,
          "title": "SDL 2 — Foundations: Autonomic Drugs - Cholinomimetics and Acetylcholinesterase Inhibitors",
          "questions": [
            {
              "id": "sdl02_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare direct-acting cholinomimetics and acetylcholinesterase inhibitors by molecular target, muscarinic and nicotinic effects, pharmacokinetics, and CNS penetration.",
              "batch": 1,
              "stem": "A 26-year-old man receives a direct-acting cholinomimetic in a pharmacology teaching session. Which of the following is the molecular target of direct-acting cholinomimetics?",
              "choices": {
                "A": "Acetylcholinesterase at cholinergic synapses",
                "B": "Butyrylcholinesterase in the plasma",
                "C": "Presynaptic choline transporters on nerve terminals",
                "D": "Vesicular acetylcholine transporters in nerve terminals",
                "E": "Muscarinic and nicotinic cholinoceptors on effector cells"
              },
              "correct": "E",
              "explanation": "Direct-acting cholinomimetics bind directly to and activate muscarinic and/or nicotinic cholinoceptors, mimicking the actions of endogenous acetylcholine. Acetylcholinesterase is the target of the indirect-acting cholinomimetics, not of direct-acting cholinomimetics. Butyrylcholinesterase is inhibited by some acetylcholinesterase inhibitors, not by direct-acting cholinomimetics. Direct-acting cholinomimetics act on postsynaptic cholinoceptors, not on the presynaptic choline transporter. Direct-acting cholinomimetics act on cholinoceptors, not on the vesicular acetylcholine transporter. Sources: Critical Care SDL 02 notes (molecular target and mechanism of action).",
              "boardPrep": "Step 1: direct-acting cholinomimetics bind the receptor, while indirect-acting agents block the enzyme that breaks down acetylcholine. COMLEX: classifying a cholinomimetic starts with whether it acts on the receptor or on acetylcholinesterase.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Acetylcholinesterase is the target of the indirect-acting cholinomimetics, not of direct-acting cholinomimetics.",
                "B": "Butyrylcholinesterase is inhibited by some acetylcholinesterase inhibitors, not by direct-acting cholinomimetics.",
                "C": "Direct-acting cholinomimetics act on postsynaptic cholinoceptors, not on the presynaptic choline transporter.",
                "D": "Direct-acting cholinomimetics act on cholinoceptors, not on the vesicular acetylcholine transporter."
              }
            },
            {
              "id": "sdl02_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare direct-acting cholinomimetics and acetylcholinesterase inhibitors by molecular target, muscarinic and nicotinic effects, pharmacokinetics, and CNS penetration.",
              "batch": 1,
              "stem": "A 41-year-old woman is treated with bethanechol. Which of the following best describes the receptor selectivity of bethanechol?",
              "choices": {
                "A": "Preferential activation of nicotinic receptors",
                "B": "Equal activation of muscarinic and nicotinic receptors",
                "C": "Preferential activation of muscarinic receptors",
                "D": "Selective activation of nicotinic receptors in autonomic ganglia",
                "E": "Selective activation of alpha4-beta2 nicotinic receptors"
              },
              "correct": "C",
              "explanation": "Bethanechol, because of its added methyl group, and pilocarpine preferentially activate muscarinic receptors. Bethanechol preferentially activates muscarinic receptors. Acetylcholine and carbachol stimulate both muscarinic and nicotinic receptors, whereas bethanechol is muscarinic-preferring. Bethanechol does not selectively activate receptors in autonomic ganglia. Varenicline acts selectively on alpha4-beta2 nicotinic receptors, whereas bethanechol preferentially activates muscarinic receptors. Sources: Critical Care SDL 02 notes (muscarinic and nicotinic effects).",
              "boardPrep": "Step 1: bethanechol and pilocarpine are muscarinic-preferring, while carbachol also stimulates nicotinic receptors. COMLEX: bethanechol acts mainly at muscarinic receptors.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Bethanechol preferentially activates muscarinic receptors.",
                "B": "Acetylcholine and carbachol stimulate both muscarinic and nicotinic receptors, whereas bethanechol is muscarinic-preferring.",
                "D": "Bethanechol does not selectively activate receptors in autonomic ganglia.",
                "E": "Varenicline acts selectively on alpha4-beta2 nicotinic receptors, whereas bethanechol preferentially activates muscarinic receptors."
              }
            },
            {
              "id": "sdl02_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare direct-acting cholinomimetics and acetylcholinesterase inhibitors by molecular target, muscarinic and nicotinic effects, pharmacokinetics, and CNS penetration.",
              "batch": 1,
              "stem": "A 33-year-old man receives neostigmine, a quaternary ammonium compound. Which of the following best explains why neostigmine does not enter the central nervous system?",
              "choices": {
                "A": "A tertiary amine structure that keeps the molecule uncharged",
                "B": "A permanent positive charge that makes the molecule polar",
                "C": "High lipid solubility that limits passage across membranes",
                "D": "Rapid hydrolysis by acetylcholinesterase in the blood",
                "E": "Active transport of the drug out of the brain by efflux pumps"
              },
              "correct": "B",
              "explanation": "Quaternary ammonium compounds carry a permanent positive charge, making them polar, poorly absorbed from the gastrointestinal tract, and unable to cross the blood-brain barrier. Neostigmine is a quaternary compound, so it does not enter the central nervous system. Neostigmine is not a tertiary amine, so a tertiary amine structure does not explain its behavior. Quaternary ammonium compounds are polar rather than lipid soluble, and it is their polarity that prevents central nervous system entry. Neostigmine is a carbamate that is hydrolyzed slowly, and its lack of central nervous system entry comes from its permanent charge. The lack of central nervous system penetration comes from the permanent charge and polarity of quaternary compounds such as neostigmine, not from efflux transport. Sources: Critical Care SDL 02 notes (quaternary vs tertiary amines).",
              "boardPrep": "Step 1: quaternary cholinomimetics do not cross the blood-brain barrier. COMLEX: a charged quaternary drug acts in the periphery and avoids central nervous system effects.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Neostigmine is not a tertiary amine, so a tertiary amine structure does not explain its behavior.",
                "C": "Quaternary ammonium compounds are polar rather than lipid soluble, and it is their polarity that prevents central nervous system entry.",
                "D": "Neostigmine is a carbamate that is hydrolyzed slowly, and its lack of central nervous system entry comes from its permanent charge.",
                "E": "The lack of central nervous system penetration comes from the permanent charge and polarity of quaternary compounds such as neostigmine, not from efflux transport."
              }
            },
            {
              "id": "sdl02_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Predict cardiovascular, respiratory, gastrointestinal, genitourinary, ocular, glandular, and neuromuscular responses to cholinergic stimulation using receptor physiology.",
              "batch": 1,
              "stem": "A 58-year-old woman receives a muscarinic agonist that slows the firing rate of the sinoatrial node. Which of the following receptor and signaling mechanisms mediates this effect on the heart?",
              "choices": {
                "A": "M3 receptors coupled to Gq proteins",
                "B": "M1 receptors coupled to Gq proteins",
                "C": "M2 receptors coupled to Gi proteins",
                "D": "NM nicotinic receptors that are ligand-gated ion channels",
                "E": "NN nicotinic receptors that are ligand-gated ion channels"
              },
              "correct": "C",
              "explanation": "Activation of cardiac M2 receptors, which couple to Gi/o, opens K+ channels (IK,ACh), causing K+ efflux and hyperpolarization, decreases inward calcium current, and reduces the pacemaker current by lowering cAMP. This causes negative chronotropy, with bradycardia from slowed sinoatrial node firing. M3 receptors coupled to Gq mediate effects such as glandular secretion and smooth muscle contraction, not the slowing of the sinoatrial node. M1 receptors coupled to Gq do not mediate the cardiac slowing produced by muscarinic stimulation. NM nicotinic receptors are found at the skeletal muscle neuromuscular junction, not on the sinoatrial node. NN nicotinic receptors are found in autonomic ganglia, the adrenal medulla, and the central nervous system, not on the sinoatrial node. Sources: Critical Care SDL 02 notes (cardiovascular system, heart).",
              "boardPrep": "Step 1: cardiac muscarinic effects are mediated by M2 receptors coupled to Gi. COMLEX: muscarinic stimulation slows the heart through M2 receptors on the sinoatrial node.",
              "crossRef": "📎 SDL 2 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "M3 receptors coupled to Gq mediate effects such as glandular secretion and smooth muscle contraction, not the slowing of the sinoatrial node.",
                "B": "M1 receptors coupled to Gq do not mediate the cardiac slowing produced by muscarinic stimulation.",
                "D": "NM nicotinic receptors are found at the skeletal muscle neuromuscular junction, not on the sinoatrial node.",
                "E": "NN nicotinic receptors are found in autonomic ganglia, the adrenal medulla, and the central nervous system, not on the sinoatrial node."
              }
            },
            {
              "id": "sdl02_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Predict cardiovascular, respiratory, gastrointestinal, genitourinary, ocular, glandular, and neuromuscular responses to cholinergic stimulation using receptor physiology.",
              "batch": 1,
              "stem": "A 62-year-old man receives an exogenous muscarinic agonist that lowers his blood pressure. Which of the following sequences mediates the vasodilation in vessels with intact endothelium?",
              "choices": {
                "A": "Endothelial M3 receptors, nitric oxide release, and increased cGMP in smooth muscle",
                "B": "Endothelial M2 receptors, reduced cAMP in endothelium, and potassium channel opening",
                "C": "Smooth muscle M3 receptors, IP3 release, and increased calcium in smooth muscle",
                "D": "Smooth muscle NN nicotinic receptors, sodium influx, and smooth muscle depolarization",
                "E": "Endothelial M3 receptors, reduced nitric oxide release, and decreased cGMP in smooth muscle"
              },
              "correct": "A",
              "explanation": "Most vascular beds lack parasympathetic innervation, but exogenous muscarinic agonists bind M3 receptors on intact vascular endothelium to stimulate nitric oxide synthesis. Nitric oxide diffuses to adjacent vascular smooth muscle, activates guanylyl cyclase, raises cGMP, and produces vasodilation and hypotension. Vascular effects of muscarinic agonists are mediated by M3 receptors on the endothelium, not by M2 receptors. Direct action on vascular smooth muscle M3 receptors through IP3 and calcium causes vasoconstriction and occurs when the endothelium is denuded. Vascular smooth muscle responses to muscarinic agonists are mediated by muscarinic receptors, not by nicotinic receptors. Muscarinic stimulation of intact endothelium increases rather than decreases nitric oxide synthesis. Sources: Critical Care SDL 02 notes (cardiovascular system, blood vessels).",
              "boardPrep": "Step 1: muscarinic vasodilation depends on endothelial M3 receptors and nitric oxide acting through cGMP. COMLEX: a muscarinic agonist lowers blood pressure by releasing nitric oxide from intact endothelium.",
              "crossRef": "📎 SDL 2 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Vascular effects of muscarinic agonists are mediated by M3 receptors on the endothelium, not by M2 receptors.",
                "C": "Direct action on vascular smooth muscle M3 receptors through IP3 and calcium causes vasoconstriction and occurs when the endothelium is denuded.",
                "D": "Vascular smooth muscle responses to muscarinic agonists are mediated by muscarinic receptors, not by nicotinic receptors.",
                "E": "Muscarinic stimulation of intact endothelium increases rather than decreases nitric oxide synthesis."
              }
            },
            {
              "id": "sdl02_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Predict cardiovascular, respiratory, gastrointestinal, genitourinary, ocular, glandular, and neuromuscular responses to cholinergic stimulation using receptor physiology.",
              "batch": 1,
              "stem": "A 47-year-old woman receives a topical muscarinic agonist in one eye. Which of the following pairs of ocular effects is expected?",
              "choices": {
                "A": "Mydriasis and accommodation for near vision",
                "B": "Miosis and accommodation for distant vision",
                "C": "Mydriasis and accommodation for distant vision",
                "D": "Miosis and accommodation for near vision",
                "E": "Miosis with relaxation of the ciliary muscle"
              },
              "correct": "D",
              "explanation": "In the eye, contraction of the circular iris sphincter muscle produces miosis, and contraction of the ciliary muscle produces accommodation for near vision. Both muscles respond to M3 receptor activation. Contraction of the circular iris sphincter produces miosis, not mydriasis. Contraction of the ciliary muscle produces accommodation for near vision, not distant vision. Muscarinic stimulation produces miosis and accommodation for near vision, not mydriasis and distant accommodation. Muscarinic stimulation contracts rather than relaxes the ciliary muscle. Sources: Critical Care SDL 02 notes (ocular system).",
              "boardPrep": "Step 1: muscarinic agonists constrict the pupil and focus the lens for near vision. COMLEX: a cholinergic drug in the eye causes pupillary constriction and near-vision accommodation.",
              "crossRef": "📎 SDL 2 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Contraction of the circular iris sphincter produces miosis, not mydriasis.",
                "B": "Contraction of the ciliary muscle produces accommodation for near vision, not distant vision.",
                "C": "Muscarinic stimulation produces miosis and accommodation for near vision, not mydriasis and distant accommodation.",
                "E": "Muscarinic stimulation contracts rather than relaxes the ciliary muscle."
              }
            },
            {
              "id": "sdl02_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for cholinergic therapy in myasthenia gravis, postoperative ileus, urinary retention, glaucoma, and reversal of nondepolarizing neuromuscular blockade.",
              "batch": 1,
              "stem": "A 36-year-old woman with myasthenia gravis is treated with pyridostigmine. Which of the following best explains the pharmacologic rationale for this therapy?",
              "choices": {
                "A": "Increased synthesis of new nicotinic receptors at the end plate",
                "B": "Preserved acetylcholine activates the remaining nicotinic receptors",
                "C": "Blockade of antibodies that bind nicotinic receptors",
                "D": "Reduced acetylcholine release from motor nerve terminals",
                "E": "Direct blockade of nicotinic receptors at the end plate"
              },
              "correct": "B",
              "explanation": "In myasthenia gravis, antibodies target the alpha1 subunits of NM nicotinic receptors, reducing functional receptors. Quaternary acetylcholinesterase inhibitors such as pyridostigmine prevent acetylcholine degradation in the synaptic cleft, raising local acetylcholine levels so that the remaining functional nicotinic receptors are fully activated. Pyridostigmine does not increase synthesis of nicotinic receptors; it preserves acetylcholine so the remaining receptors are activated. Pyridostigmine does not block the antibodies that target nicotinic receptors in myasthenia gravis. Pyridostigmine raises rather than reduces acetylcholine levels at the neuromuscular junction. Pyridostigmine inhibits acetylcholinesterase and has a minor direct nicotinic agonist effect, rather than blocking nicotinic receptors. Sources: Critical Care SDL 02 notes (myasthenia gravis).",
              "boardPrep": "Step 1: acetylcholinesterase inhibitors help in myasthenia gravis by keeping acetylcholine available to the receptors that remain. COMLEX: weakness from loss of end-plate receptors improves when acetylcholine breakdown is slowed.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Pyridostigmine does not increase synthesis of nicotinic receptors; it preserves acetylcholine so the remaining receptors are activated.",
                "C": "Pyridostigmine does not block the antibodies that target nicotinic receptors in myasthenia gravis.",
                "D": "Pyridostigmine raises rather than reduces acetylcholine levels at the neuromuscular junction.",
                "E": "Pyridostigmine inhibits acetylcholinesterase and has a minor direct nicotinic agonist effect, rather than blocking nicotinic receptors."
              }
            },
            {
              "id": "sdl02_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for cholinergic therapy in myasthenia gravis, postoperative ileus, urinary retention, glaucoma, and reversal of nondepolarizing neuromuscular blockade.",
              "batch": 1,
              "stem": "A 67-year-old man has postoperative ileus after abdominal surgery, and bethanechol is considered. Which of the following best explains the pharmacologic rationale for a direct muscarinic agonist in this condition?",
              "choices": {
                "A": "Reduced muscarinic stimulation of gastrointestinal smooth muscle relaxes the bowel wall",
                "B": "Enhanced nicotinic stimulation of skeletal muscle increases abdominal wall tone",
                "C": "Blockade of muscarinic receptors on gastrointestinal sphincters contracts the sphincters",
                "D": "Enhanced muscarinic stimulation of gastrointestinal smooth muscle restores peristalsis",
                "E": "Reduced gastrointestinal secretions decrease bowel distention"
              },
              "correct": "D",
              "explanation": "Postoperative ileus is a nonobstructive depression of gastrointestinal smooth muscle motility after surgical manipulation. Direct muscarinic agonists such as oral bethanechol enhance muscarinic M3/M2 stimulation of gastrointestinal smooth muscle, restoring peristalsis, increasing intestinal tone, and relaxing sphincters. Mechanical bowel obstruction must be excluded before therapy to avoid perforation. Muscarinic stimulation increases rather than reduces gastrointestinal smooth muscle tone and motility. The rationale is muscarinic stimulation of gastrointestinal smooth muscle, not nicotinic stimulation of skeletal muscle. Muscarinic stimulation relaxes gastrointestinal sphincters, and bethanechol activates rather than blocks muscarinic receptors. Muscarinic stimulation increases gastrointestinal secretions, and the therapeutic effect comes from restored motility. Sources: Critical Care SDL 02 notes (postoperative ileus).",
              "boardPrep": "Step 1: muscarinic agonists restore bowel motility in ileus by stimulating gastrointestinal smooth muscle. COMLEX: before a muscarinic agonist is used for ileus, mechanical bowel obstruction must be excluded.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Muscarinic stimulation increases rather than reduces gastrointestinal smooth muscle tone and motility.",
                "B": "The rationale is muscarinic stimulation of gastrointestinal smooth muscle, not nicotinic stimulation of skeletal muscle.",
                "C": "Muscarinic stimulation relaxes gastrointestinal sphincters, and bethanechol activates rather than blocks muscarinic receptors.",
                "E": "Muscarinic stimulation increases gastrointestinal secretions, and the therapeutic effect comes from restored motility."
              }
            },
            {
              "id": "sdl02_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for cholinergic therapy in myasthenia gravis, postoperative ileus, urinary retention, glaucoma, and reversal of nondepolarizing neuromuscular blockade.",
              "batch": 1,
              "stem": "A 52-year-old woman has postpartum urinary retention without mechanical obstruction, and a direct muscarinic agonist is chosen. Which of the following best explains why bethanechol is the preferred direct muscarinic agonist for this use?",
              "choices": {
                "A": "It lacks nicotinic ganglionic effects",
                "B": "It selectively activates nicotinic receptors",
                "C": "It readily enters the central nervous system",
                "D": "It is rapidly hydrolyzed by acetylcholinesterase",
                "E": "It relaxes the detrusor muscle"
              },
              "correct": "A",
              "explanation": "Bethanechol is the preferred direct muscarinic agonist for urinary retention because it lacks nicotinic ganglionic effects. Selective activation of nicotinic receptors is not a property of bethanechol. Bethanechol is a quaternary ammonium compound and does not enter the central nervous system. Bethanechol is not rapidly hydrolyzed by acetylcholinesterase. Bethanechol contracts the detrusor muscle. Sources: Critical Care SDL 02 notes (urinary retention).",
              "boardPrep": "Step 1: bethanechol is preferred for urinary retention because it acts on muscarinic receptors without ganglionic nicotinic effects. COMLEX: mechanical obstruction must be ruled out before treating urinary retention with a muscarinic agonist.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Selective activation of nicotinic receptors is not a property of bethanechol.",
                "C": "Bethanechol is a quaternary ammonium compound and does not enter the central nervous system.",
                "D": "Bethanechol is not rapidly hydrolyzed by acetylcholinesterase.",
                "E": "Bethanechol contracts the detrusor muscle."
              }
            },
            {
              "id": "sdl02_q10",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare direct-acting cholinomimetics and acetylcholinesterase inhibitors by molecular target, muscarinic and nicotinic effects, pharmacokinetics, and CNS penetration.",
              "batch": 2,
              "stem": "A 29-year-old man with suspected myasthenia gravis receives a short-acting acetylcholinesterase inhibitor as a diagnostic test. The drug binds reversibly to the enzyme through electrostatic and hydrogen bonds without forming a covalent bond, and its effect lasts 5–15 minutes. Which of the following drugs matches this description?",
              "choices": {
                "A": "Neostigmine",
                "B": "Edrophonium",
                "C": "Pyridostigmine",
                "D": "Physostigmine",
                "E": "Echothiophate"
              },
              "correct": "B",
              "explanation": "Quaternary alcohols such as edrophonium bind reversibly to acetylcholinesterase through electrostatic and hydrogen bonds without forming a covalent bond, producing a brief duration of action of 5–15 minutes. Carbamates last 30 minutes to 6 hours, and organophosphates are long-acting. Neostigmine is a carbamate that forms a covalent carbamoylated enzyme intermediate, with an intermediate duration of action. Pyridostigmine is a carbamate that forms a covalent carbamoylated enzyme intermediate, with an intermediate duration of action. Physostigmine is a carbamate that forms a covalent carbamoylated enzyme intermediate, with an intermediate duration of action. Echothiophate is an organophosphate that phosphorylates the active site and is long-acting. Sources: Critical Care SDL 02 notes (chemical subgroups of acetylcholinesterase inhibitors).",
              "boardPrep": "Step 1: edrophonium binds acetylcholinesterase reversibly and acts for only minutes. COMLEX: a very brief acetylcholinesterase inhibitor historically used in diagnosing myasthenia gravis binds the enzyme without a covalent bond.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Neostigmine is a carbamate that forms a covalent carbamoylated enzyme intermediate, with an intermediate duration of action.",
                "C": "Pyridostigmine is a carbamate that forms a covalent carbamoylated enzyme intermediate, with an intermediate duration of action.",
                "D": "Physostigmine is a carbamate that forms a covalent carbamoylated enzyme intermediate, with an intermediate duration of action.",
                "E": "Echothiophate is an organophosphate that phosphorylates the active site and is long-acting."
              }
            },
            {
              "id": "sdl02_q11",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare direct-acting cholinomimetics and acetylcholinesterase inhibitors by molecular target, muscarinic and nicotinic effects, pharmacokinetics, and CNS penetration.",
              "batch": 2,
              "stem": "A 71-year-old man with neurogenic bladder atony is treated with oral bethanechol. Unlike acetylcholine, which is rapidly degraded by cholinesterases, bethanechol acts for about 30 minutes to 1 hour. Which of the following structural features best explains this longer duration of action?",
              "choices": {
                "A": "An acetic acid ester that is rapidly cleaved by acetylcholinesterase",
                "B": "A phosphate group that phosphorylates the acetylcholinesterase active site",
                "C": "A carbamic acid ester that resists acetylcholinesterase hydrolysis",
                "D": "A tertiary amine structure that slows renal excretion of the drug",
                "E": "A methyl group that blocks binding of the drug to muscarinic receptors"
              },
              "correct": "C",
              "explanation": "Bethanechol and carbachol contain a carbamic acid ester that resists acetylcholinesterase hydrolysis, extending their duration of action, for example about 30 minutes to 1 hour for bethanechol. Acetylcholine contains an acetic acid ester and is rapidly hydrolyzed, whereas bethanechol resists hydrolysis. Phosphorylation of acetylcholinesterase is a property of organophosphates, not of bethanechol. Bethanechol is a quaternary ammonium compound, not a tertiary amine. The added methyl group of bethanechol accounts for its muscarinic preference, not for its resistance to hydrolysis. Sources: Critical Care SDL 02 notes (resistance to hydrolysis).",
              "boardPrep": "Step 1: choline esters with a carbamic acid ester resist cholinesterase and act longer than acetylcholine. COMLEX: bethanechol can be used clinically because it is not broken down quickly by acetylcholinesterase.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Acetylcholine contains an acetic acid ester and is rapidly hydrolyzed, whereas bethanechol resists hydrolysis.",
                "B": "Phosphorylation of acetylcholinesterase is a property of organophosphates, not of bethanechol.",
                "D": "Bethanechol is a quaternary ammonium compound, not a tertiary amine.",
                "E": "The added methyl group of bethanechol accounts for its muscarinic preference, not for its resistance to hydrolysis."
              }
            },
            {
              "id": "sdl02_q12",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare direct-acting cholinomimetics and acetylcholinesterase inhibitors by molecular target, muscarinic and nicotinic effects, pharmacokinetics, and CNS penetration.",
              "batch": 2,
              "stem": "A 64-year-old woman with Alzheimer disease takes donepezil, an acetylcholinesterase inhibitor. Her family asks why the drug can affect the brain. Which of the following properties best explains why donepezil reaches central nervous system synapses?",
              "choices": {
                "A": "It is a tertiary amine that readily crosses the blood-brain barrier",
                "B": "It is a quaternary ammonium compound that readily crosses the blood-brain barrier",
                "C": "It is a quaternary ammonium compound that is actively transported into the brain",
                "D": "It is a choline ester that resists hydrolysis and enters the brain",
                "E": "It is a polar molecule that crosses the blood-brain barrier by active uptake"
              },
              "correct": "A",
              "explanation": "Tertiary amines cross membranes in their uncharged form and readily enter the CNS, unlike permanently charged quaternary compounds. Indirect-acting examples include physostigmine, donepezil, galantamine, and rivastigmine. Quaternary ammonium compounds do not cross the blood-brain barrier. Quaternary acetylcholinesterase inhibitors such as neostigmine do not enter the brain, and donepezil is a tertiary amine. Donepezil is an acetylcholinesterase inhibitor, not a choline ester, and choline esters such as bethanechol are quaternary and do not enter the brain. Donepezil crosses the blood-brain barrier by passive diffusion as an uncharged tertiary amine, not by active uptake. Sources: Critical Care SDL 02 notes (quaternary vs tertiary amines).",
              "boardPrep": "Step 1: tertiary amine acetylcholinesterase inhibitors enter the central nervous system, while quaternary ones act peripherally. COMLEX: central nervous system effects of an acetylcholinesterase inhibitor depend on whether the drug is a tertiary or quaternary amine.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Quaternary ammonium compounds do not cross the blood-brain barrier.",
                "C": "Quaternary acetylcholinesterase inhibitors such as neostigmine do not enter the brain, and donepezil is a tertiary amine.",
                "D": "Donepezil is an acetylcholinesterase inhibitor, not a choline ester, and choline esters such as bethanechol are quaternary and do not enter the brain.",
                "E": "Donepezil crosses the blood-brain barrier by passive diffusion as an uncharged tertiary amine, not by active uptake."
              }
            },
            {
              "id": "sdl02_q13",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Predict cardiovascular, respiratory, gastrointestinal, genitourinary, ocular, glandular, and neuromuscular responses to cholinergic stimulation using receptor physiology.",
              "batch": 2,
              "stem": "A 22-year-old man with asthma is exposed to an insecticide that inhibits acetylcholinesterase. Over the next hour he develops wheezing and shortness of breath, and auscultation reveals diffuse expiratory wheezes. Which of the following airway responses to cholinergic stimulation best explains his wheezing?",
              "choices": {
                "A": "M3-mediated relaxation of bronchial smooth muscle",
                "B": "M2-mediated relaxation of bronchial smooth muscle",
                "C": "NM nicotinic receptor activation in bronchial smooth muscle",
                "D": "M3-mediated bronchoconstriction of bronchial smooth muscle",
                "E": "Beta2 receptor activation in bronchial smooth muscle"
              },
              "correct": "D",
              "explanation": "Muscarinic stimulation contracts bronchial smooth muscle, causing bronchoconstriction and increasing airway resistance, and stimulates tracheobronchial mucosal glands to secrete mucins and fluid. These actions are mediated by M3 receptors coupled to Gq and can precipitate symptoms in patients with asthma. Muscarinic stimulation contracts rather than relaxes bronchial smooth muscle. Muscarinic stimulation causes bronchoconstriction, not M2-mediated relaxation of bronchial smooth muscle. Bronchial smooth muscle contraction is mediated by muscarinic M3 receptors, not by NM nicotinic receptors. Beta2 receptor activation relaxes bronchial smooth muscle and is not a response to cholinergic stimulation. Sources: Critical Care SDL 02 notes (respiratory system).",
              "boardPrep": "Step 1: cholinergic stimulation narrows the airways through M3 receptors on bronchial smooth muscle. COMLEX: excess acetylcholine, as in cholinesterase inhibitor poisoning, can trigger bronchospasm in a patient with asthma.",
              "crossRef": "📎 SDL 2 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Muscarinic stimulation contracts rather than relaxes bronchial smooth muscle.",
                "B": "Muscarinic stimulation causes bronchoconstriction, not M2-mediated relaxation of bronchial smooth muscle.",
                "C": "Bronchial smooth muscle contraction is mediated by muscarinic M3 receptors, not by NM nicotinic receptors.",
                "E": "Beta2 receptor activation relaxes bronchial smooth muscle and is not a response to cholinergic stimulation."
              }
            },
            {
              "id": "sdl02_q14",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Predict cardiovascular, respiratory, gastrointestinal, genitourinary, ocular, glandular, and neuromuscular responses to cholinergic stimulation using receptor physiology.",
              "batch": 2,
              "stem": "A 45-year-old woman receives a muscarinic agonist, and the effects on her urinary bladder are observed. Which of the following patterns of bladder response is expected from cholinergic stimulation?",
              "choices": {
                "A": "Detrusor contraction with relaxation of the trigone and sphincter",
                "B": "Detrusor relaxation with contraction of the trigone and sphincter",
                "C": "Detrusor contraction with contraction of the trigone and sphincter",
                "D": "Detrusor relaxation with relaxation of the trigone and sphincter",
                "E": "No change in detrusor tone with contraction of the sphincter"
              },
              "correct": "A",
              "explanation": "In the urinary bladder, cholinergic stimulation contracts the detrusor muscle while relaxing the trigone and sphincter muscles, promoting bladder emptying. These actions involve M3 and M2 receptors. Cholinergic stimulation contracts rather than relaxes the detrusor muscle. Cholinergic stimulation relaxes rather than contracts the trigone and sphincter. Cholinergic stimulation contracts the detrusor muscle, so detrusor relaxation is not expected. Cholinergic stimulation increases detrusor tone and relaxes the sphincter. Sources: Critical Care SDL 02 notes (genitourinary system).",
              "boardPrep": "Step 1: cholinergic stimulation empties the bladder by contracting the detrusor and relaxing the outlet. COMLEX: muscarinic agonists promote urination, while antimuscarinic drugs can cause urinary retention.",
              "crossRef": "📎 SDL 2 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Cholinergic stimulation contracts rather than relaxes the detrusor muscle.",
                "C": "Cholinergic stimulation relaxes rather than contracts the trigone and sphincter.",
                "D": "Cholinergic stimulation contracts the detrusor muscle, so detrusor relaxation is not expected.",
                "E": "Cholinergic stimulation increases detrusor tone and relaxes the sphincter."
              }
            },
            {
              "id": "sdl02_q15",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Predict cardiovascular, respiratory, gastrointestinal, genitourinary, ocular, glandular, and neuromuscular responses to cholinergic stimulation using receptor physiology.",
              "batch": 2,
              "stem": "A 39-year-old farmer is brought to the emergency department after heavy exposure to an organophosphate pesticide. He has muscle twitching, followed by weakness and flaccid paralysis of the limbs. Which of the following neuromuscular events best explains the weakness and flaccid paralysis?",
              "choices": {
                "A": "Reduced acetylcholine release from motor nerve terminals",
                "B": "Competitive blockade of nicotinic receptors at the motor end plate",
                "C": "Failure of acetylcholine synthesis in motor nerve terminals",
                "D": "Shortened acetylcholine action at the motor end plate",
                "E": "Persistent end-plate depolarization from acetylcholine accumulation"
              },
              "correct": "E",
              "explanation": "Excessive acetylcholine accumulation from high-dose acetylcholinesterase inhibition or organophosphate poisoning causes persistent end-plate depolarization, resulting in fasciculations followed by depolarizing neuromuscular blockade, weakness, and flaccid paralysis. Organophosphate poisoning causes acetylcholine to accumulate, not reduced acetylcholine release. The paralysis comes from persistent depolarization caused by excess acetylcholine, not from competitive receptor blockade. Acetylcholine synthesis is not impaired by acetylcholinesterase inhibition. Acetylcholinesterase inhibition prolongs rather than shortens acetylcholine action. Sources: Critical Care SDL 02 notes (neuromuscular system).",
              "boardPrep": "Step 1: too much acetylcholine at the end plate first causes fasciculations and then depolarizing paralysis. COMLEX: flaccid paralysis after organophosphate exposure reflects a depolarizing block from accumulated acetylcholine.",
              "crossRef": "📎 SDL 2 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Organophosphate poisoning causes acetylcholine to accumulate, not reduced acetylcholine release.",
                "B": "The paralysis comes from persistent depolarization caused by excess acetylcholine, not from competitive receptor blockade.",
                "C": "Acetylcholine synthesis is not impaired by acetylcholinesterase inhibition.",
                "D": "Acetylcholinesterase inhibition prolongs rather than shortens acetylcholine action."
              }
            },
            {
              "id": "sdl02_q16",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for cholinergic therapy in myasthenia gravis, postoperative ileus, urinary retention, glaucoma, and reversal of nondepolarizing neuromuscular blockade.",
              "batch": 2,
              "stem": "A 69-year-old woman comes to the emergency department with severe eye pain, blurred vision, halos around lights, and a fixed mid-dilated pupil. She is diagnosed with acute angle-closure glaucoma, and topical pilocarpine is given before corrective laser iridotomy. Which of the following best explains how pilocarpine lowers intraocular pressure in this patient?",
              "choices": {
                "A": "Decreased aqueous humor production by the ciliary epithelium",
                "B": "Reduced uveoscleral drainage of aqueous humor",
                "C": "Relaxation of the ciliary muscle that closes the trabecular meshwork",
                "D": "Increased aqueous humor outflow through the trabecular meshwork",
                "E": "Mydriasis that pushes the iris toward the anterior chamber angle"
              },
              "correct": "D",
              "explanation": "Topical direct muscarinic agonists such as pilocarpine activate M3 receptors to contract the ciliary muscle and iris sphincter. Ciliary contraction opens the trabecular meshwork and miosis pulls the iris away from the anterior chamber angle, increasing aqueous humor outflow into the canal of Schlemm and rapidly lowering intraocular pressure. Pilocarpine remains important in acute angle-closure glaucoma to lower intraocular pressure before corrective laser iridotomy. Pilocarpine lowers intraocular pressure by increasing aqueous humor outflow, not by decreasing aqueous humor production. Pilocarpine lowers intraocular pressure by increasing trabecular outflow, not by reducing uveoscleral drainage. Pilocarpine contracts the ciliary muscle, which opens rather than closes the trabecular meshwork. Pilocarpine produces miosis, which pulls the iris away from the anterior chamber angle. Sources: Critical Care SDL 02 notes (glaucoma).",
              "boardPrep": "Step 1: muscarinic agonists lower intraocular pressure by opening outflow pathways for aqueous humor. COMLEX: pilocarpine is used in acute angle-closure glaucoma to lower intraocular pressure before laser iridotomy.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Pilocarpine lowers intraocular pressure by increasing aqueous humor outflow, not by decreasing aqueous humor production.",
                "B": "Pilocarpine lowers intraocular pressure by increasing trabecular outflow, not by reducing uveoscleral drainage.",
                "C": "Pilocarpine contracts the ciliary muscle, which opens rather than closes the trabecular meshwork.",
                "E": "Pilocarpine produces miosis, which pulls the iris away from the anterior chamber angle."
              }
            },
            {
              "id": "sdl02_q17",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for cholinergic therapy in myasthenia gravis, postoperative ileus, urinary retention, glaucoma, and reversal of nondepolarizing neuromuscular blockade.",
              "batch": 2,
              "stem": "A 76-year-old man underwent abdominal surgery under general anesthesia with rocuronium, a nondepolarizing neuromuscular blocker. In the recovery room he has shallow breathing and weak hand grip, and residual neuromuscular blockade is suspected. Neostigmine is given. Which of the following best explains how neostigmine restores skeletal muscle contraction in this patient?",
              "choices": {
                "A": "Decreased synaptic acetylcholine allows the blocker to dissociate from receptors",
                "B": "Increased synaptic acetylcholine outcompetes the blocker at nicotinic receptors",
                "C": "Direct enzymatic breakdown of the blocker at the motor end plate",
                "D": "Competitive blockade of muscarinic receptors at the motor end plate",
                "E": "Reduced release of acetylcholine from motor nerve terminals"
              },
              "correct": "B",
              "explanation": "Nondepolarizing neuromuscular blockers such as rocuronium act as competitive antagonists at NM nicotinic receptors. Quaternary acetylcholinesterase inhibitors such as neostigmine inhibit acetylcholinesterase at the motor end plate, increasing synaptic acetylcholine levels enough to outcompete the nondepolarizing blocker and restore skeletal muscle contraction. Neostigmine increases rather than decreases synaptic acetylcholine. Neostigmine inhibits acetylcholinesterase and does not break down the neuromuscular blocker. Neostigmine acts by raising acetylcholine at nicotinic receptors, not by blocking muscarinic receptors. Neostigmine modestly enhances rather than reduces presynaptic acetylcholine release. Sources: Critical Care SDL 02 notes (reversal of nondepolarizing neuromuscular blockade).",
              "boardPrep": "Step 1: acetylcholinesterase inhibitors reverse nondepolarizing blockade by letting acetylcholine outcompete the blocker. COMLEX: residual weakness after a nondepolarizing blocker can be reversed by raising acetylcholine at the end plate.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Neostigmine increases rather than decreases synaptic acetylcholine.",
                "C": "Neostigmine inhibits acetylcholinesterase and does not break down the neuromuscular blocker.",
                "D": "Neostigmine acts by raising acetylcholine at nicotinic receptors, not by blocking muscarinic receptors.",
                "E": "Neostigmine modestly enhances rather than reduces presynaptic acetylcholine release."
              }
            },
            {
              "id": "sdl02_q18",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for cholinergic therapy in myasthenia gravis, postoperative ileus, urinary retention, glaucoma, and reversal of nondepolarizing neuromuscular blockade.",
              "batch": 2,
              "stem": "A 50-year-old woman received succinylcholine for rapid sequence intubation and has prolonged weakness afterward from Phase I depolarizing blockade. A colleague suggests giving neostigmine to reverse the blockade. Which of the following best explains why acetylcholinesterase inhibitors are not used for this purpose?",
              "choices": {
                "A": "They reverse depolarizing blockade more slowly than nondepolarizing blockade",
                "B": "They block nicotinic receptors and deepen the paralysis",
                "C": "They intensify the depolarizing blockade",
                "D": "They reduce acetylcholine levels at the motor end plate",
                "E": "They convert depolarizing blockade into competitive blockade"
              },
              "correct": "C",
              "explanation": "Acetylcholinesterase inhibitors are not used to reverse depolarizing Phase I blockade from succinylcholine, because they augment rather than reverse depolarizing block. Acetylcholinesterase inhibitors are not used to reverse Phase I depolarizing blockade because they augment it, not because reversal is slower. Acetylcholinesterase inhibitors do not block nicotinic receptors; they raise acetylcholine at the end plate. Acetylcholinesterase inhibitors increase rather than reduce acetylcholine levels at the motor end plate. Acetylcholinesterase inhibitors do not convert depolarizing blockade into competitive blockade. Sources: Critical Care SDL 02 notes (reversal of nondepolarizing neuromuscular blockade).",
              "boardPrep": "Step 1: acetylcholinesterase inhibitors reverse nondepolarizing blockade but worsen Phase I depolarizing blockade. COMLEX: prolonged paralysis after succinylcholine is not treated with neostigmine.",
              "crossRef": "📎 SDL 2 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Acetylcholinesterase inhibitors are not used to reverse Phase I depolarizing blockade because they augment it, not because reversal is slower.",
                "B": "Acetylcholinesterase inhibitors do not block nicotinic receptors; they raise acetylcholine at the end plate.",
                "D": "Acetylcholinesterase inhibitors increase rather than reduce acetylcholine levels at the motor end plate.",
                "E": "Acetylcholinesterase inhibitors do not convert depolarizing blockade into competitive blockade."
              }
            }
          ]
        },
        {
          "sdlNumber": 3,
          "title": "SDL 3 — Foundations: Autonomic Drugs - Sympathomimetics",
          "questions": [
            {
              "id": "sdl03_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze alpha-1, alpha-2, beta-1, beta-2, and dopamine receptor activation to predict effects on vascular tone, cardiac function, airway smooth muscle, renal blood flow, and metabolism.",
              "batch": 1,
              "stem": "A 27-year-old man receives a selective alpha-1 receptor agonist. Which of the following G proteins and second messenger pathways mediates alpha-1 receptor signaling?",
              "choices": {
                "A": "Gq protein, phospholipase C, and increased IP3 and DAG",
                "B": "Gi protein, inhibition of adenylyl cyclase, and decreased cAMP",
                "C": "Gs protein, stimulation of adenylyl cyclase, and increased cAMP",
                "D": "Gi protein, stimulation of adenylyl cyclase, and increased cAMP",
                "E": "Gs protein, phospholipase C, and increased IP3 and DAG"
              },
              "correct": "A",
              "explanation": "Alpha-1 receptors couple to Gq proteins, activating phospholipase C to generate inositol trisphosphate (IP3) and diacylglycerol (DAG) and increase intracellular calcium. Alpha-2 receptors couple to Gi proteins and inhibit adenylyl cyclase, whereas alpha-1 receptors couple to Gq proteins. Beta-1 receptors couple to Gs proteins and stimulate adenylyl cyclase, whereas alpha-1 receptors act through phospholipase C. Alpha-1 receptors do not couple to Gi proteins or stimulate adenylyl cyclase. Alpha-1 receptors couple to Gq proteins rather than Gs proteins. Sources: Critical Care SDL 03 notes (alpha-1 receptors).",
              "boardPrep": "Step 1: alpha-1 receptors signal through Gq, phospholipase C, IP3, and DAG. COMLEX: matching an adrenergic receptor to its G protein and second messenger is a common first step in predicting its effects.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Alpha-2 receptors couple to Gi proteins and inhibit adenylyl cyclase, whereas alpha-1 receptors couple to Gq proteins.",
                "C": "Beta-1 receptors couple to Gs proteins and stimulate adenylyl cyclase, whereas alpha-1 receptors act through phospholipase C.",
                "D": "Alpha-1 receptors do not couple to Gi proteins or stimulate adenylyl cyclase.",
                "E": "Alpha-1 receptors couple to Gq proteins rather than Gs proteins."
              }
            },
            {
              "id": "sdl03_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze alpha-1, alpha-2, beta-1, beta-2, and dopamine receptor activation to predict effects on vascular tone, cardiac function, airway smooth muscle, renal blood flow, and metabolism.",
              "batch": 1,
              "stem": "A 49-year-old woman takes clonidine, a central alpha-2 agonist. Which of the following sets of cardiovascular effects results from central alpha-2 stimulation?",
              "choices": {
                "A": "Increased heart rate, contractility, and sympathetic vasomotor outflow",
                "B": "Decreased heart rate, cardiac output, total peripheral resistance, and blood pressure",
                "C": "Reduced renin release, renal vasodilation, and higher blood pressure",
                "D": "Peripheral vasoconstriction, reflex tachycardia, and higher blood pressure",
                "E": "Increased contractility, cardiac output, and central sympathetic outflow"
              },
              "correct": "B",
              "explanation": "Systemically, central alpha-2 stimulation in the central nervous system inhibits sympathetic vasomotor outflow, decreasing heart rate, contractility, cardiac output, total peripheral resistance, and blood pressure. Clonidine is a central alpha-2 agonist. Central alpha-2 stimulation inhibits rather than increases sympathetic vasomotor outflow. Alpha-2 activation inhibits renin release, and central alpha-2 stimulation lowers blood pressure. Peripheral alpha-2 vasoconstriction is normally masked by central sympatholysis, which lowers blood pressure. Central alpha-2 stimulation decreases cardiac contractility by inhibiting sympathetic outflow. Sources: Critical Care SDL 03 notes (alpha-2 receptors).",
              "boardPrep": "Step 1: central alpha-2 agonists reduce sympathetic outflow and lower heart rate and blood pressure. COMLEX: the blood pressure lowering effect of clonidine comes from reduced central sympathetic outflow.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Central alpha-2 stimulation inhibits rather than increases sympathetic vasomotor outflow.",
                "C": "Alpha-2 activation inhibits renin release, and central alpha-2 stimulation lowers blood pressure.",
                "D": "Peripheral alpha-2 vasoconstriction is normally masked by central sympatholysis, which lowers blood pressure.",
                "E": "Central alpha-2 stimulation decreases cardiac contractility by inhibiting sympathetic outflow."
              }
            },
            {
              "id": "sdl03_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze alpha-1, alpha-2, beta-1, beta-2, and dopamine receptor activation to predict effects on vascular tone, cardiac function, airway smooth muscle, renal blood flow, and metabolism.",
              "batch": 1,
              "stem": "A 35-year-old man receives a drug that selectively stimulates beta-1 receptors in the heart. Which of the following sets of cardiac effects is expected?",
              "choices": {
                "A": "Slower SA node firing, reduced calcium influx, and lower heart rate",
                "B": "Prolonged AV node refractory period, slower conduction, and AV block",
                "C": "Weaker ventricular contraction, reduced stroke volume, and lower cardiac output",
                "D": "Slowed myocardial relaxation, longer diastole, and reduced oxygen consumption",
                "E": "Increased heart rate, AV conduction, and contractility"
              },
              "correct": "E",
              "explanation": "Beta-1 is the predominant adrenoceptor in the heart. Its activation increases calcium influx in cardiac cells, producing positive chronotropy, positive dromotropy, positive inotropy, and accelerated relaxation, which raises cardiac output. Beta-1 activation increases calcium influx in cardiac cells. Beta-1 activation shortens the AV node refractory period. Beta-1 activation strengthens ventricular contraction and raises cardiac output. Beta-1 activation accelerates myocardial relaxation. Sources: Critical Care SDL 03 notes (beta-1 receptors).",
              "boardPrep": "Step 1: beta-1 stimulation makes the heart beat faster, conduct faster, and contract harder.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Beta-1 activation increases calcium influx in cardiac cells.",
                "B": "Beta-1 activation shortens the AV node refractory period.",
                "C": "Beta-1 activation strengthens ventricular contraction and raises cardiac output.",
                "D": "Beta-1 activation accelerates myocardial relaxation."
              }
            },
            {
              "id": "sdl03_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pathophysiology of distributive and cardiogenic shock and predict the effects of receptor selectivity and baroreceptor reflexes on blood pressure, heart rate, cardiac output, and tissue perfusion.",
              "batch": 1,
              "stem": "A 68-year-old man develops cardiogenic shock after a large myocardial infarction. Which of the following is the initiating hemodynamic event in cardiogenic shock?",
              "choices": {
                "A": "Loss of vascular tone in the skin and splanchnic beds",
                "B": "Reduced contractility lowers stroke volume and cardiac output",
                "C": "Baroreceptor loading that increases vagal tone to the heart",
                "D": "Increased capillary permeability causes fluid extravasation",
                "E": "Renal sodium retention that raises stroke volume above baseline"
              },
              "correct": "B",
              "explanation": "In cardiogenic shock, reduced intrinsic myocardial contractility lowers stroke volume and cardiac output. Falling arterial pressure then unloads carotid baroreceptors, which disinhibits sympathetic outflow. Loss of vascular tone is not the event that initiates cardiogenic shock, which begins in the myocardium. Falling arterial pressure unloads rather than loads carotid baroreceptors, which disinhibits sympathetic outflow. Increased capillary permeability with fluid extravasation is a feature of anaphylactic shock, not the initiating event in cardiogenic shock. Renal sodium retention is a later compensatory response and does not raise stroke volume above baseline in cardiogenic shock. Sources: Critical Care SDL 03 notes (cardiogenic shock).",
              "boardPrep": "Step 1: cardiogenic shock begins with a fall in myocardial contractility, stroke volume, and cardiac output. COMLEX: compensatory tachycardia and vasoconstriction in cardiogenic shock follow the fall in arterial pressure.",
              "crossRef": "📎 SDL 3 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Loss of vascular tone is not the event that initiates cardiogenic shock, which begins in the myocardium.",
                "C": "Falling arterial pressure unloads rather than loads carotid baroreceptors, which disinhibits sympathetic outflow.",
                "D": "Increased capillary permeability with fluid extravasation is a feature of anaphylactic shock, not the initiating event in cardiogenic shock.",
                "E": "Renal sodium retention is a later compensatory response and does not raise stroke volume above baseline in cardiogenic shock."
              }
            },
            {
              "id": "sdl03_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pathophysiology of distributive and cardiogenic shock and predict the effects of receptor selectivity and baroreceptor reflexes on blood pressure, heart rate, cardiac output, and tissue perfusion.",
              "batch": 1,
              "stem": "A 55-year-old woman with septic shock has hypotension with a normal cardiac output. Which of the following best explains the hypotension in distributive shock?",
              "choices": {
                "A": "Reduced myocardial contractility with a low cardiac output",
                "B": "Systemic vasoconstriction with increased peripheral vascular resistance",
                "C": "Systemic vasodilation with loss of peripheral vascular resistance",
                "D": "Reduced circulating blood volume from acute hemorrhage",
                "E": "Pulmonary vascular obstruction with reduced left ventricular filling"
              },
              "correct": "C",
              "explanation": "In distributive shock, including septic and anaphylactic shock, systemic vasodilation and loss of peripheral vascular resistance drop arterial pressure despite normal or elevated cardiac output. Reduced myocardial contractility with a low cardiac output does not fit distributive shock, in which cardiac output is normal or elevated. Distributive shock involves systemic vasodilation, not vasoconstriction. Distributive shock is caused by vasodilation with loss of peripheral resistance, not by hemorrhage. Distributive shock is caused by systemic vasodilation, not by pulmonary vascular obstruction. Sources: Critical Care SDL 03 notes (distributive shock).",
              "boardPrep": "Step 1: distributive shock lowers blood pressure through vasodilation while cardiac output is preserved or increased. COMLEX: hypotension with warm skin and a normal or high cardiac output fits distributive shock.",
              "crossRef": "📎 SDL 3 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Reduced myocardial contractility with a low cardiac output does not fit distributive shock, in which cardiac output is normal or elevated.",
                "B": "Distributive shock involves systemic vasodilation, not vasoconstriction.",
                "D": "Distributive shock is caused by vasodilation with loss of peripheral resistance, not by hemorrhage.",
                "E": "Distributive shock is caused by systemic vasodilation, not by pulmonary vascular obstruction."
              }
            },
            {
              "id": "sdl03_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pathophysiology of distributive and cardiogenic shock and predict the effects of receptor selectivity and baroreceptor reflexes on blood pressure, heart rate, cardiac output, and tissue perfusion.",
              "batch": 1,
              "stem": "A 44-year-old man with intact baroreceptor reflexes receives intravenous phenylephrine, a selective alpha-1 agonist, and his blood pressure rises. Which of the following heart rate responses is expected?",
              "choices": {
                "A": "Reflex bradycardia mediated by increased vagal tone",
                "B": "Reflex tachycardia from baroreceptor unloading",
                "C": "Direct beta-1 stimulation of the sinoatrial node",
                "D": "Direct slowing of sinoatrial node firing by the drug",
                "E": "Direct alpha-1 stimulation of the sinoatrial node"
              },
              "correct": "A",
              "explanation": "Selective alpha-1 agonists such as phenylephrine cause potent vasoconstriction that raises blood pressure. In patients with intact reflexes, this triggers a marked reflex bradycardia that can lower cardiac output. Rising blood pressure increases baroreceptor firing, which produces reflex bradycardia rather than reflex tachycardia. Phenylephrine is a selective alpha-1 agonist, so direct beta-1 stimulation does not explain the heart rate response. Phenylephrine does not directly slow the sinoatrial node; the slowing is reflex mediated. The bradycardia after phenylephrine is a reflex response, not direct alpha-1 stimulation of the sinoatrial node. Sources: Critical Care SDL 03 notes (selective alpha-1 agonists).",
              "boardPrep": "Step 1: a rise in blood pressure from an alpha-1 agonist slows the heart through the baroreceptor reflex. COMLEX: bradycardia after phenylephrine is a reflex response to the rise in blood pressure.",
              "crossRef": "📎 SDL 3 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Rising blood pressure increases baroreceptor firing, which produces reflex bradycardia rather than reflex tachycardia.",
                "C": "Phenylephrine is a selective alpha-1 agonist, so direct beta-1 stimulation does not explain the heart rate response.",
                "D": "Phenylephrine does not directly slow the sinoatrial node; the slowing is reflex mediated.",
                "E": "The bradycardia after phenylephrine is a reflex response, not direct alpha-1 stimulation of the sinoatrial node."
              }
            },
            {
              "id": "sdl03_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Apply adrenergic receptor pharmacology to explain sympathomimetic selection in anaphylaxis, acute bronchospasm, hypotension or shock, and selected bradyarrhythmias.",
              "batch": 1,
              "stem": "A 19-year-old woman develops anaphylaxis after a bee sting. Which of the following is the treatment of choice, including its route and site of administration?",
              "choices": {
                "A": "Norepinephrine given intramuscularly into the anterolateral thigh",
                "B": "Epinephrine given subcutaneously into the anterior abdominal wall",
                "C": "Phenylephrine given intramuscularly into the anterolateral thigh",
                "D": "Epinephrine given intramuscularly into the anterolateral thigh",
                "E": "Isoproterenol given intramuscularly into the deltoid muscle"
              },
              "correct": "D",
              "explanation": "Epinephrine, administered intramuscularly into the anterolateral thigh, is the treatment of choice for anaphylaxis. Its alpha-1, beta-1, and beta-2 activity reverses the major life-threatening mechanisms of anaphylaxis. Norepinephrine is not the treatment of choice for anaphylaxis. Epinephrine for anaphylaxis is given intramuscularly into the anterolateral thigh, not subcutaneously into the abdominal wall. Phenylephrine is an alpha-1 agonist used for short-term blood pressure support, not the treatment of choice for anaphylaxis. Isoproterenol is used for bradyarrhythmias, not as the treatment of choice for anaphylaxis. Sources: Critical Care SDL 03 notes (anaphylaxis).",
              "boardPrep": "Step 1: anaphylaxis is treated with intramuscular epinephrine in the anterolateral thigh. COMLEX: epinephrine treats anaphylaxis because it acts on alpha-1, beta-1, and beta-2 receptors.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Norepinephrine is not the treatment of choice for anaphylaxis.",
                "B": "Epinephrine for anaphylaxis is given intramuscularly into the anterolateral thigh, not subcutaneously into the abdominal wall.",
                "C": "Phenylephrine is an alpha-1 agonist used for short-term blood pressure support, not the treatment of choice for anaphylaxis.",
                "E": "Isoproterenol is used for bradyarrhythmias, not as the treatment of choice for anaphylaxis."
              }
            },
            {
              "id": "sdl03_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Apply adrenergic receptor pharmacology to explain sympathomimetic selection in anaphylaxis, acute bronchospasm, hypotension or shock, and selected bradyarrhythmias.",
              "batch": 1,
              "stem": "A 24-year-old man with asthma has an episode of acute bronchospasm. Which of the following is the drug class of choice for acute bronchospasm?",
              "choices": {
                "A": "Inhaled short-acting alpha-1 selective agonists",
                "B": "Inhaled short-acting beta-2 selective agonists",
                "C": "Intravenous nonselective beta agonists",
                "D": "Inhaled short-acting beta-1 selective agonists",
                "E": "Intravenous selective alpha-1 agonists"
              },
              "correct": "B",
              "explanation": "Inhaled short-acting beta-2 selective agonists, such as albuterol, are the drugs of choice for acute bronchospasm. Inhalation delivers high local concentrations directly to airway beta-2 receptors, with onset in 1–5 minutes, while minimizing systemic beta-1 cardiac stimulation compared with epinephrine or isoproterenol. Alpha-1 agonists are not the drug class of choice for acute bronchospasm. Intravenous nonselective beta agonists cause more systemic beta-1 cardiac stimulation than inhaled beta-2 selective agonists. Inhaled short-acting beta-1 selective agonists are not the drug class of choice for acute bronchospasm. Intravenous selective alpha-1 agonists are not the drug class of choice for acute bronchospasm. Sources: Critical Care SDL 03 notes (acute bronchospasm).",
              "boardPrep": "Step 1: acute bronchospasm is treated with an inhaled short-acting beta-2 agonist. COMLEX: inhaled delivery puts the beta-2 agonist where it is needed and limits cardiac stimulation.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Alpha-1 agonists are not the drug class of choice for acute bronchospasm.",
                "C": "Intravenous nonselective beta agonists cause more systemic beta-1 cardiac stimulation than inhaled beta-2 selective agonists.",
                "D": "Inhaled short-acting beta-1 selective agonists are not the drug class of choice for acute bronchospasm.",
                "E": "Intravenous selective alpha-1 agonists are not the drug class of choice for acute bronchospasm."
              }
            },
            {
              "id": "sdl03_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Apply adrenergic receptor pharmacology to explain sympathomimetic selection in anaphylaxis, acute bronchospasm, hypotension or shock, and selected bradyarrhythmias.",
              "batch": 1,
              "stem": "A 73-year-old man with septic shock remains hypotensive after fluid resuscitation. Which of the following is the first-line vasopressor for distributive or septic shock?",
              "choices": {
                "A": "Dopamine",
                "B": "Dobutamine",
                "C": "Isoproterenol",
                "D": "Phenylephrine",
                "E": "Norepinephrine"
              },
              "correct": "E",
              "explanation": "Norepinephrine is the first-line vasopressor for distributive or septic shock because its strong alpha-1 vasoconstriction restores mean arterial pressure while its modest beta-1 activity maintains cardiac output. Dopamine offers no advantage over norepinephrine and carries a higher incidence of arrhythmias and mortality. Dobutamine is not the first-line vasopressor for septic shock. Isoproterenol is used for bradyarrhythmias, not as the first-line vasopressor for septic shock. Phenylephrine is used for short-term support of transient acute hypotension, not as the first-line vasopressor for septic shock. Sources: Critical Care SDL 03 notes (hypotension or shock).",
              "boardPrep": "Step 1: norepinephrine is first-line for septic shock after fluids. COMLEX: norepinephrine raises mean arterial pressure in septic shock while maintaining cardiac output.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Dopamine offers no advantage over norepinephrine and carries a higher incidence of arrhythmias and mortality.",
                "B": "Dobutamine is not the first-line vasopressor for septic shock.",
                "C": "Isoproterenol is used for bradyarrhythmias, not as the first-line vasopressor for septic shock.",
                "D": "Phenylephrine is used for short-term support of transient acute hypotension, not as the first-line vasopressor for septic shock."
              }
            },
            {
              "id": "sdl03_q10",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Correlate blood pressure, heart rate, ECG changes, and cardiac biomarkers with sympathomimetic effects and adverse reactions, including arrhythmias, myocardial ischemia, hypokalemia, and hyperglycemia.",
              "batch": 1,
              "stem": "A 61-year-old woman receiving a dobutamine infusion develops palpitations, and an ECG is recorded. Which of the following sets of ECG findings is associated with excessive beta-1 stimulation?",
              "choices": {
                "A": "Sinus bradycardia, AV nodal block, and ventricular escape rhythms",
                "B": "Sinus bradycardia, atrial tachycardias, and ventricular tachycardia",
                "C": "Sinus tachycardia, atrial tachycardias, PVCs, and ventricular tachycardia",
                "D": "Sinus tachycardia, AV nodal block, and ventricular escape rhythms",
                "E": "Sinus bradycardia, prolonged AV conduction, and atrial escape rhythms"
              },
              "correct": "C",
              "explanation": "Excessive beta-1 stimulation of the SA node, AV node, Purkinje fibers, and ventricular myocardium increases automaticity and conduction velocity while shortening the refractory period. This precipitates sinus tachycardia, atrial tachycardias, premature ventricular contractions, and ventricular tachycardia or arrhythmias. Excessive beta-1 stimulation increases automaticity and conduction velocity, so bradyarrhythmias and escape rhythms are not the expected findings. Excessive beta-1 stimulation causes sinus tachycardia rather than sinus bradycardia. Excessive beta-1 stimulation speeds AV conduction rather than causing AV nodal block. Excessive beta-1 stimulation increases automaticity, producing tachyarrhythmias rather than bradycardia and escape rhythms. Sources: Critical Care SDL 03 notes (arrhythmias and ECG changes).",
              "boardPrep": "Step 1: excess beta-1 stimulation produces tachyarrhythmias on the ECG. COMLEX: palpitations during a catecholamine infusion should prompt review of the ECG for tachyarrhythmias.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Excessive beta-1 stimulation increases automaticity and conduction velocity, so bradyarrhythmias and escape rhythms are not the expected findings.",
                "B": "Excessive beta-1 stimulation causes sinus tachycardia rather than sinus bradycardia.",
                "D": "Excessive beta-1 stimulation speeds AV conduction rather than causing AV nodal block.",
                "E": "Excessive beta-1 stimulation increases automaticity, producing tachyarrhythmias rather than bradycardia and escape rhythms."
              }
            },
            {
              "id": "sdl03_q11",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Correlate blood pressure, heart rate, ECG changes, and cardiac biomarkers with sympathomimetic effects and adverse reactions, including arrhythmias, myocardial ischemia, hypokalemia, and hyperglycemia.",
              "batch": 1,
              "stem": "A 30-year-old woman receives high-dose systemic beta-2 agonist therapy, and her serum potassium is checked. Which of the following changes in serum potassium is expected, and by what mechanism?",
              "choices": {
                "A": "Decreased serum potassium from beta-2 mediated uptake into skeletal muscle",
                "B": "Increased serum potassium from beta-2 mediated release from skeletal muscle",
                "C": "Decreased serum potassium from alpha-1 mediated uptake into skeletal muscle",
                "D": "Increased serum potassium from beta-1 mediated release from cardiac muscle",
                "E": "Unchanged serum potassium because adrenergic receptors do not affect potassium"
              },
              "correct": "A",
              "explanation": "Stimulation of beta-2 receptors on skeletal muscle promotes intracellular potassium uptake, shifting potassium out of the extracellular space and lowering serum potassium levels. Hypokalemia further predisposes to cardiac arrhythmias. Beta-2 stimulation drives potassium into skeletal muscle, which lowers rather than raises serum potassium. Intracellular potassium uptake in skeletal muscle is mediated by beta-2 receptors, not alpha-1 receptors. Beta-2 stimulation lowers serum potassium by driving uptake into skeletal muscle, rather than raising it. Beta-2 receptors on skeletal muscle promote intracellular potassium uptake, so serum potassium changes. Sources: Critical Care SDL 03 notes (hypokalemia).",
              "boardPrep": "Step 1: beta-2 agonists can lower serum potassium by driving potassium into skeletal muscle. COMLEX: serum potassium is monitored during high-dose beta-2 agonist therapy because hypokalemia predisposes to arrhythmias.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Beta-2 stimulation drives potassium into skeletal muscle, which lowers rather than raises serum potassium.",
                "C": "Intracellular potassium uptake in skeletal muscle is mediated by beta-2 receptors, not alpha-1 receptors.",
                "D": "Beta-2 stimulation lowers serum potassium by driving uptake into skeletal muscle, rather than raising it.",
                "E": "Beta-2 receptors on skeletal muscle promote intracellular potassium uptake, so serum potassium changes."
              }
            },
            {
              "id": "sdl03_q12",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Correlate blood pressure, heart rate, ECG changes, and cardiac biomarkers with sympathomimetic effects and adverse reactions, including arrhythmias, myocardial ischemia, hypokalemia, and hyperglycemia.",
              "batch": 1,
              "stem": "A 57-year-old man receives intensive sympathomimetic therapy, and his blood glucose is monitored. Which of the following mechanisms contributes to sympathomimetic hyperglycemia?",
              "choices": {
                "A": "Alpha-2 mediated stimulation of insulin secretion from pancreatic beta cells",
                "B": "Beta-2 mediated inhibition of hepatic glycogenolysis",
                "C": "Alpha-1 mediated inhibition of hepatic gluconeogenesis",
                "D": "Alpha-2 mediated inhibition of insulin secretion from pancreatic beta cells",
                "E": "Beta-1 mediated inhibition of insulin secretion from pancreatic beta cells"
              },
              "correct": "D",
              "explanation": "Sympathomimetic stimulation of hepatic beta-2 and alpha-1 receptors accelerates glycogenolysis and gluconeogenesis, releasing glucose into the circulation, while alpha-2 receptor activation on pancreatic beta cells inhibits insulin secretion. Blood glucose monitoring is warranted during intensive sympathomimetic therapy or overdose. Alpha-2 receptor activation on pancreatic beta cells inhibits rather than stimulates insulin secretion. Beta-2 stimulation increases rather than inhibits hepatic glycogenolysis. Alpha-1 receptors play a secondary role in stimulating hepatic glycogenolysis, and sympathomimetics accelerate gluconeogenesis. Inhibition of insulin secretion is mediated by alpha-2 receptors on pancreatic beta cells, while beta receptors stimulate insulin secretion. Sources: Critical Care SDL 03 notes (hyperglycemia).",
              "boardPrep": "Step 1: sympathomimetics raise blood glucose by increasing hepatic glucose output and reducing insulin secretion. COMLEX: blood glucose is monitored during intensive sympathomimetic therapy to detect hyperglycemia.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Alpha-2 receptor activation on pancreatic beta cells inhibits rather than stimulates insulin secretion.",
                "B": "Beta-2 stimulation increases rather than inhibits hepatic glycogenolysis.",
                "C": "Alpha-1 receptors play a secondary role in stimulating hepatic glycogenolysis, and sympathomimetics accelerate gluconeogenesis.",
                "E": "Inhibition of insulin secretion is mediated by alpha-2 receptors on pancreatic beta cells, while beta receptors stimulate insulin secretion."
              }
            },
            {
              "id": "sdl03_q13",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze alpha-1, alpha-2, beta-1, beta-2, and dopamine receptor activation to predict effects on vascular tone, cardiac function, airway smooth muscle, renal blood flow, and metabolism.",
              "batch": 2,
              "stem": "A 38-year-old woman with asthma receives an inhaled beta-2 selective agonist during a clinic visit for wheezing. Spirometry improves within minutes. Which of the following airway effects of beta-2 receptor activation accounts for the improvement?",
              "choices": {
                "A": "Contraction of bronchial smooth muscle through muscarinic receptors",
                "B": "Relaxation of bronchial smooth muscle with decreased airway resistance",
                "C": "Increased mediator release from airway mast cells",
                "D": "Contraction of airway smooth muscle through histamine H1 receptors",
                "E": "Reduced mucociliary transport in the airways"
              },
              "correct": "B",
              "explanation": "Beta-2 activation relaxes bronchial smooth muscle, decreasing airway resistance. It also inhibits mast cell mediator release and enhances mucociliary transport. Beta-2 activation relaxes bronchial smooth muscle, whereas muscarinic stimulation contracts it. Beta-2 activation inhibits rather than increases mediator release from airway mast cells. Histamine H1 receptor activation contracts airway smooth muscle, whereas beta-2 activation relaxes it. Beta-2 activation enhances rather than reduces mucociliary transport. Sources: Critical Care SDL 03 notes (beta-2 receptors).",
              "boardPrep": "Step 1: beta-2 receptors relax bronchial smooth muscle and lower airway resistance. COMLEX: improvement after an inhaled beta-2 agonist reflects bronchial smooth muscle relaxation.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Beta-2 activation relaxes bronchial smooth muscle, whereas muscarinic stimulation contracts it.",
                "C": "Beta-2 activation inhibits rather than increases mediator release from airway mast cells.",
                "D": "Histamine H1 receptor activation contracts airway smooth muscle, whereas beta-2 activation relaxes it.",
                "E": "Beta-2 activation enhances rather than reduces mucociliary transport."
              }
            },
            {
              "id": "sdl03_q14",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze alpha-1, alpha-2, beta-1, beta-2, and dopamine receptor activation to predict effects on vascular tone, cardiac function, airway smooth muscle, renal blood flow, and metabolism.",
              "batch": 2,
              "stem": "A 66-year-old man in a research study receives low-dose dopamine, which preferentially activates D1 receptors. Renal blood flow and urine output increase. Which of the following best explains the increase in renal blood flow?",
              "choices": {
                "A": "D1 mediated vasodilation of the renal vascular bed",
                "B": "D1 mediated vasoconstriction of the renal vascular bed",
                "C": "Alpha-1 mediated vasodilation of the renal vascular bed",
                "D": "Beta-2 mediated vasoconstriction of the renal vascular bed",
                "E": "D2 mediated vasodilation of the renal vascular bed"
              },
              "correct": "A",
              "explanation": "D1 receptors stimulate adenylyl cyclase on smooth muscle in the renal, mesenteric, and coronary vascular beds, producing vasodilation, reduced arterial resistance, and increased renal blood flow, glomerular filtration rate, and diuresis. D1 receptor activation produces vasodilation, not vasoconstriction, in the renal vascular bed. Alpha-1 receptor activation does not dilate the renal vascular bed. Beta-2 stimulation relaxes vascular smooth muscle, and vasoconstriction is not a beta-2 effect. D2 receptors on presynaptic adrenergic terminals inhibit norepinephrine release, and the renal vasodilation at low dopamine doses is attributed to D1 receptors. Sources: Critical Care SDL 03 notes (dopamine receptors).",
              "boardPrep": "Step 1: D1 receptor activation dilates renal vessels and increases renal blood flow. COMLEX: low-dose dopamine preferentially activates dopamine receptors that dilate the renal and mesenteric beds.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "D1 receptor activation produces vasodilation, not vasoconstriction, in the renal vascular bed.",
                "C": "Alpha-1 receptor activation does not dilate the renal vascular bed.",
                "D": "Beta-2 stimulation relaxes vascular smooth muscle, and vasoconstriction is not a beta-2 effect.",
                "E": "D2 receptors on presynaptic adrenergic terminals inhibit norepinephrine release, and the renal vasodilation at low dopamine doses is attributed to D1 receptors."
              }
            },
            {
              "id": "sdl03_q15",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze alpha-1, alpha-2, beta-1, beta-2, and dopamine receptor activation to predict effects on vascular tone, cardiac function, airway smooth muscle, renal blood flow, and metabolism.",
              "batch": 2,
              "stem": "A 59-year-old woman receives an infusion of a selective alpha-1 agonist, and renal blood flow is measured before and during the infusion. Which of the following changes in renal blood flow is expected from alpha-1 receptor activation?",
              "choices": {
                "A": "Increased renal blood flow from beta-2 receptor activation",
                "B": "Decreased renal blood flow from reduced cardiac output",
                "C": "Increased renal blood flow from central alpha-2 receptor activation",
                "D": "Decreased renal blood flow from constriction of renal resistance vessels",
                "E": "Unchanged renal blood flow because alpha-1 receptors are absent from renal vessels"
              },
              "correct": "D",
              "explanation": "Postsynaptic alpha-1 activation constricts arterial and venous smooth muscle, prominently in the skin, mucosa, splanchnic, and renal beds. Vasoconstriction of renal resistance vessels reduces renal blood flow. Beta-2 mediated vasodilation is not the effect of the selective alpha-1 agonist given to this patient, which reduces renal blood flow. The fall in renal blood flow comes from constriction of renal resistance vessels, not from reduced cardiac output. Central alpha-2 agonists preserve renal blood flow, whereas alpha-1 activation reduces it. Alpha-1 mediated vasoconstriction is prominent in the renal beds, so renal blood flow changes. Sources: Critical Care SDL 03 notes (alpha-1 receptors).",
              "boardPrep": "Step 1: alpha-1 vasoconstriction in the renal bed lowers renal blood flow. COMLEX: pure alpha stimulation raises blood pressure but can impair renal blood flow.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Beta-2 mediated vasodilation is not the effect of the selective alpha-1 agonist given to this patient, which reduces renal blood flow.",
                "B": "The fall in renal blood flow comes from constriction of renal resistance vessels, not from reduced cardiac output.",
                "C": "Central alpha-2 agonists preserve renal blood flow, whereas alpha-1 activation reduces it.",
                "E": "Alpha-1 mediated vasoconstriction is prominent in the renal beds, so renal blood flow changes."
              }
            },
            {
              "id": "sdl03_q16",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pathophysiology of distributive and cardiogenic shock and predict the effects of receptor selectivity and baroreceptor reflexes on blood pressure, heart rate, cardiac output, and tissue perfusion.",
              "batch": 2,
              "stem": "A 51-year-old man in a physiology study receives an infusion of isoproterenol, a nonselective beta agonist. His diastolic blood pressure falls. Which of the following best explains the fall in diastolic blood pressure?",
              "choices": {
                "A": "Alpha-1 mediated vasoconstriction in skeletal muscle and splanchnic beds",
                "B": "Beta-1 mediated vasodilation in skeletal muscle and splanchnic beds",
                "C": "Beta-2 mediated vasodilation in skeletal muscle and splanchnic beds",
                "D": "Beta-2 mediated vasoconstriction in skeletal muscle and splanchnic beds",
                "E": "Baroreceptor mediated vasoconstriction in skeletal muscle and splanchnic beds"
              },
              "correct": "C",
              "explanation": "With nonselective beta agonists such as isoproterenol, beta-1 stimulation increases heart rate, contractility, and cardiac output, while beta-2 stimulation dilates skeletal muscle and splanchnic beds, dropping total peripheral resistance and diastolic blood pressure. Isoproterenol does not activate alpha-1 receptors, and alpha-1 activation causes vasoconstriction that raises diastolic pressure. Beta-1 stimulation acts mainly on the heart and does not cause vasodilation in skeletal muscle and splanchnic beds. Beta-2 stimulation causes vasodilation rather than vasoconstriction. A fall in mean arterial pressure disinhibits sympathetic outflow, but the vasodilation that lowers diastolic pressure is beta-2 mediated. Sources: Critical Care SDL 03 notes (nonselective beta agonists).",
              "boardPrep": "Step 1: beta-2 vasodilation lowers diastolic pressure. COMLEX: a fall in diastolic pressure during isoproterenol is a beta-2 mediated effect.",
              "crossRef": "📎 SDL 3 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Isoproterenol does not activate alpha-1 receptors, and alpha-1 activation causes vasoconstriction that raises diastolic pressure.",
                "B": "Beta-1 stimulation acts mainly on the heart and does not cause vasodilation in skeletal muscle and splanchnic beds.",
                "D": "Beta-2 stimulation causes vasodilation rather than vasoconstriction.",
                "E": "A fall in mean arterial pressure disinhibits sympathetic outflow, but the vasodilation that lowers diastolic pressure is beta-2 mediated."
              }
            },
            {
              "id": "sdl03_q17",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pathophysiology of distributive and cardiogenic shock and predict the effects of receptor selectivity and baroreceptor reflexes on blood pressure, heart rate, cardiac output, and tissue perfusion.",
              "batch": 2,
              "stem": "A 70-year-old woman with septic shock receives a norepinephrine infusion. Her blood pressure rises, but her heart rate stays unchanged or falls slightly even though norepinephrine has beta-1 activity. Which of the following best explains the heart rate response?",
              "choices": {
                "A": "Baroreceptor mediated sympathetic activation masking direct beta-1 chronotropy",
                "B": "Direct beta-1 blockade at the sinoatrial node by norepinephrine",
                "C": "Beta-2 mediated slowing of sinoatrial node firing",
                "D": "Direct alpha-1 mediated slowing of sinoatrial node firing",
                "E": "Baroreceptor mediated vagal reflex bradycardia masking direct beta-1 chronotropy"
              },
              "correct": "E",
              "explanation": "Norepinephrine causes intense alpha-1 vasoconstriction that raises blood pressure, while beta-1 stimulation preserves contractility. The rise in blood pressure triggers baroreceptor-mediated vagal reflex bradycardia that typically masks direct beta-1 chronotropy, leaving heart rate unchanged or slightly decreased while positive inotropy persists. The rise in blood pressure enhances vagal tone and inhibits sympathetic discharge, so the reflex is vagal rather than sympathetic activation. Norepinephrine stimulates rather than blocks beta-1 receptors. The heart rate response to norepinephrine is caused by the baroreceptor reflex, not by beta-2 effects. The heart rate response to norepinephrine is caused by baroreceptor-mediated vagal reflex bradycardia. Sources: Critical Care SDL 03 notes (norepinephrine).",
              "boardPrep": "Step 1: with norepinephrine, reflex vagal slowing offsets direct beta-1 effects on heart rate. COMLEX: a stable or slightly slower heart rate during norepinephrine does not mean the drug lacks beta-1 activity.",
              "crossRef": "📎 SDL 3 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "The rise in blood pressure enhances vagal tone and inhibits sympathetic discharge, so the reflex is vagal rather than sympathetic activation.",
                "B": "Norepinephrine stimulates rather than blocks beta-1 receptors.",
                "C": "The heart rate response to norepinephrine is caused by the baroreceptor reflex, not by beta-2 effects.",
                "D": "The heart rate response to norepinephrine is caused by baroreceptor-mediated vagal reflex bradycardia."
              }
            },
            {
              "id": "sdl03_q18",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pathophysiology of distributive and cardiogenic shock and predict the effects of receptor selectivity and baroreceptor reflexes on blood pressure, heart rate, cardiac output, and tissue perfusion.",
              "batch": 2,
              "stem": "A 46-year-old man in an intensive care unit receives an epinephrine infusion that is titrated upward from a low dose to a high dose. Which of the following best describes how the vascular response to epinephrine changes as the dose increases?",
              "choices": {
                "A": "Low doses favor beta-2 vasodilation, and high doses favor alpha-1 vasoconstriction",
                "B": "Low doses favor alpha-1 vasoconstriction, and high doses favor beta-2 vasodilation",
                "C": "Low doses favor beta-2 vasoconstriction, and high doses favor alpha-1 vasodilation",
                "D": "Low doses and high doses both favor alpha-1 vasoconstriction",
                "E": "Low doses and high doses both favor beta-2 vasodilation"
              },
              "correct": "A",
              "explanation": "Responses to epinephrine are dose-dependent. Low doses primarily activate beta-1 and beta-2 receptors, increasing heart rate, contractility, and cardiac output while lowering total peripheral resistance and diastolic blood pressure. Medium doses balance alpha-1 vasoconstriction against beta-2 vasodilation, and high doses shift toward alpha-1 predominance, raising total peripheral resistance and blood pressure. Low doses of epinephrine primarily activate beta-1 and beta-2 receptors, and high doses shift toward alpha-1 predominance. Beta-2 stimulation causes vasodilation and alpha-1 stimulation causes vasoconstriction, so these vascular effects are reversed in this choice. Low doses of epinephrine lower total peripheral resistance through beta-2 vasodilation rather than raising it. High doses of epinephrine raise total peripheral resistance and blood pressure through alpha-1 predominance. Sources: Critical Care SDL 03 notes (epinephrine dose dependence).",
              "boardPrep": "Step 1: epinephrine acts mainly on beta receptors at low doses and mainly on alpha-1 receptors at high doses. COMLEX: the vascular effect of epinephrine depends on the dose.",
              "crossRef": "📎 SDL 3 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Low doses of epinephrine primarily activate beta-1 and beta-2 receptors, and high doses shift toward alpha-1 predominance.",
                "C": "Beta-2 stimulation causes vasodilation and alpha-1 stimulation causes vasoconstriction, so these vascular effects are reversed in this choice.",
                "D": "Low doses of epinephrine lower total peripheral resistance through beta-2 vasodilation rather than raising it.",
                "E": "High doses of epinephrine raise total peripheral resistance and blood pressure through alpha-1 predominance."
              }
            },
            {
              "id": "sdl03_q19",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Apply adrenergic receptor pharmacology to explain sympathomimetic selection in anaphylaxis, acute bronchospasm, hypotension or shock, and selected bradyarrhythmias.",
              "batch": 2,
              "stem": "A 78-year-old man with acute decompensated heart failure develops cardiogenic shock with cool extremities and low urine output. Fluids are not indicated, and augmentation of cardiac output is required. Which of the following is the inotropic agent of choice, and why?",
              "choices": {
                "A": "Norepinephrine, because beta-2 vasodilation avoids excessive afterload elevation",
                "B": "Phenylephrine, because alpha-1 vasoconstriction lowers cardiac afterload",
                "C": "Isoproterenol, because beta-2 vasoconstriction lowers cardiac afterload",
                "D": "Dopamine, because alpha-1 vasodilation avoids excessive afterload elevation",
                "E": "Dobutamine, because beta-2 vasodilation avoids excessive afterload elevation"
              },
              "correct": "E",
              "explanation": "Dobutamine is the inotropic agent of choice in cardiogenic shock or acute decompensated heart failure when augmentation of cardiac output is required, because beta-1 stimulation enhances contractility while beta-2 vasodilation avoids excessive afterload elevation. Norepinephrine causes intense alpha-1 vasoconstriction without beta-2 mediated skeletal muscle vasodilation. Phenylephrine raises afterload through alpha-1 vasoconstriction. Isoproterenol causes beta-2 vasodilation rather than vasoconstriction, and it is used for bradyarrhythmias. Alpha-1 activation causes vasoconstriction, and dopamine offers no advantage over norepinephrine in shock. Sources: Critical Care SDL 03 notes (cardiogenic shock treatment).",
              "boardPrep": "Step 1: dobutamine raises cardiac output in cardiogenic shock without excessive afterload. COMLEX: an inotrope that also vasodilates is useful when the failing heart needs less afterload.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Norepinephrine causes intense alpha-1 vasoconstriction without beta-2 mediated skeletal muscle vasodilation.",
                "B": "Phenylephrine raises afterload through alpha-1 vasoconstriction.",
                "C": "Isoproterenol causes beta-2 vasodilation rather than vasoconstriction, and it is used for bradyarrhythmias.",
                "D": "Alpha-1 activation causes vasoconstriction, and dopamine offers no advantage over norepinephrine in shock."
              }
            },
            {
              "id": "sdl03_q20",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Apply adrenergic receptor pharmacology to explain sympathomimetic selection in anaphylaxis, acute bronchospasm, hypotension or shock, and selected bradyarrhythmias.",
              "batch": 2,
              "stem": "A 64-year-old woman is admitted with symptomatic bradycardia from AV nodal block, and isoproterenol is started. Which of the following best explains why isoproterenol is useful for this bradyarrhythmia?",
              "choices": {
                "A": "Beta-1 activation slows SA node firing and AV nodal conduction",
                "B": "Alpha-1 activation accelerates SA node firing and AV nodal conduction",
                "C": "Muscarinic blockade accelerates SA node firing and AV nodal conduction",
                "D": "Beta-1 activation accelerates SA node firing and AV nodal conduction",
                "E": "Beta-2 activation slows SA node firing and AV nodal conduction"
              },
              "correct": "D",
              "explanation": "Isoproterenol, a beta-1 and beta-2 agonist, is used for bradyarrhythmias, including AV nodal block, because beta-1 activation accelerates SA node pacemaker firing and AV nodal conduction velocity. Beta-1 activation accelerates rather than slows SA node firing and AV nodal conduction. Isoproterenol is a beta-1 and beta-2 agonist and does not act through alpha-1 receptors. Isoproterenol acts on beta receptors, whereas atropine is the antimuscarinic agent used when bradycardia is driven by excessive vagal tone. The chronotropic and dromotropic effects of isoproterenol are mediated by beta-1 receptors, which accelerate rather than slow the heart. Sources: Critical Care SDL 03 notes (selected bradyarrhythmias).",
              "boardPrep": "Step 1: isoproterenol speeds the sinus node and AV conduction through beta-1 receptors. COMLEX: a beta agonist can be used for bradyarrhythmias such as AV nodal block.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Beta-1 activation accelerates rather than slows SA node firing and AV nodal conduction.",
                "B": "Isoproterenol is a beta-1 and beta-2 agonist and does not act through alpha-1 receptors.",
                "C": "Isoproterenol acts on beta receptors, whereas atropine is the antimuscarinic agent used when bradycardia is driven by excessive vagal tone.",
                "E": "The chronotropic and dromotropic effects of isoproterenol are mediated by beta-1 receptors, which accelerate rather than slow the heart."
              }
            },
            {
              "id": "sdl03_q21",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Apply adrenergic receptor pharmacology to explain sympathomimetic selection in anaphylaxis, acute bronchospasm, hypotension or shock, and selected bradyarrhythmias.",
              "batch": 2,
              "stem": "A 32-year-old man develops anaphylaxis with hypotension and wheezing. A colleague suggests norepinephrine instead of epinephrine. Which of the following best explains why norepinephrine is ineffective in anaphylaxis?",
              "choices": {
                "A": "It lacks significant alpha-1 activity",
                "B": "It lacks significant beta-2 activity",
                "C": "It lacks significant beta-1 activity",
                "D": "It has excessive beta-2 activity",
                "E": "It blocks beta-2 receptors in bronchial smooth muscle"
              },
              "correct": "B",
              "explanation": "Norepinephrine is ineffective in anaphylaxis or bronchospasm because it lacks significant beta-2 activity. Epinephrine is effective because its beta-2 activation suppresses mast cell mediator release, while its alpha-1 and beta-1 actions support blood pressure and cardiac output. Norepinephrine has strong alpha-1 activity. Norepinephrine has modest beta-1 activity that maintains cardiac output. Norepinephrine lacks significant beta-2 activity rather than having excessive beta-2 activity. Norepinephrine does not block beta-2 receptors; it simply lacks significant beta-2 agonist activity. Sources: Critical Care SDL 03 notes (anaphylaxis).",
              "boardPrep": "Step 1: treating anaphylaxis requires beta-2 activity, which norepinephrine lacks. COMLEX: norepinephrine is not a substitute for epinephrine in anaphylaxis.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Norepinephrine has strong alpha-1 activity.",
                "C": "Norepinephrine has modest beta-1 activity that maintains cardiac output.",
                "D": "Norepinephrine lacks significant beta-2 activity rather than having excessive beta-2 activity.",
                "E": "Norepinephrine does not block beta-2 receptors; it simply lacks significant beta-2 agonist activity."
              }
            },
            {
              "id": "sdl03_q22",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Correlate blood pressure, heart rate, ECG changes, and cardiac biomarkers with sympathomimetic effects and adverse reactions, including arrhythmias, myocardial ischemia, hypokalemia, and hyperglycemia.",
              "batch": 2,
              "stem": "A 72-year-old man with coronary artery disease receives an isoproterenol infusion for symptomatic bradycardia. He develops substernal chest pressure. Which of the following best explains how sympathomimetics can precipitate angina in this patient?",
              "choices": {
                "A": "Coronary vasoconstriction, reduced coronary blood flow, and lower oxygen supply",
                "B": "Coronary vasodilation, increased oxygen supply, and relief of ischemia",
                "C": "Increased myocardial oxygen demand from higher heart rate and contractility",
                "D": "Coronary vasospasm and lower oxygen supply",
                "E": "Lower blood pressure and decreased oxygen demand"
              },
              "correct": "C",
              "explanation": "By increasing heart rate and contractility, sympathomimetics, especially epinephrine, isoproterenol, and dobutamine, substantially elevate myocardial oxygen demand. In patients with coronary artery disease, this oxygen supply-demand mismatch can precipitate angina pectoris or myocardial infarction. Isoproterenol causes ischemia by raising oxygen demand; beta stimulation tends to dilate coronaries. Any increase in coronary blood flow would not offset the rise in myocardial oxygen demand caused by sympathomimetics. Isoproterenol causes ischemia by raising oxygen demand, not by coronary vasospasm; beta stimulation tends to dilate coronaries. Isoproterenol may lower mean BP, but it raises HR and contractility, which increases myocardial O2 demand. Sources: Critical Care SDL 03 notes (myocardial ischemia).",
              "boardPrep": "Step 1: sympathomimetics can cause ischemia by raising myocardial oxygen demand. COMLEX: chest pain during a catecholamine infusion in a patient with coronary artery disease suggests demand ischemia.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Isoproterenol causes ischemia by raising oxygen demand; beta stimulation tends to dilate coronaries.",
                "B": "Any increase in coronary blood flow would not offset the rise in myocardial oxygen demand caused by sympathomimetics.",
                "D": "Isoproterenol causes ischemia by raising oxygen demand, not by coronary vasospasm; beta stimulation tends to dilate coronaries.",
                "E": "Isoproterenol may lower mean BP, but it raises HR and contractility, which increases myocardial O2 demand."
              }
            },
            {
              "id": "sdl03_q23",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Correlate blood pressure, heart rate, ECG changes, and cardiac biomarkers with sympathomimetic effects and adverse reactions, including arrhythmias, myocardial ischemia, hypokalemia, and hyperglycemia.",
              "batch": 2,
              "stem": "A 53-year-old woman receives an isoproterenol infusion, and continuous hemodynamic monitoring is used to track her response. Which of the following patterns is monitored for as an adverse beta-mediated effect of isoproterenol?",
              "choices": {
                "A": "Tachycardia, widened pulse pressure, and beta-2 driven hypotension",
                "B": "Bradycardia, narrowed pulse pressure, and hypertension",
                "C": "Reflex bradycardia, narrowed pulse pressure, and rising diastolic pressure",
                "D": "Sinus bradycardia, rising diastolic pressure, and hypertension",
                "E": "Reflex hypertension, rising diastolic pressure, and narrowed pulse pressure"
              },
              "correct": "A",
              "explanation": "Continuous hemodynamic monitoring tracks whether target perfusion pressure is achieved and guards against excessive alpha-1 mediated hypertension, as with phenylephrine or norepinephrine, or beta-mediated tachycardia, widened pulse pressure, and beta-2 driven hypotension, as with isoproterenol or low-dose epinephrine. Isoproterenol causes beta-mediated tachycardia rather than bradycardia. Isoproterenol causes tachycardia and widens rather than narrows the pulse pressure. Isoproterenol causes tachycardia and beta-2 driven hypotension rather than bradycardia and hypertension. Isoproterenol lowers blood pressure through beta-2 vasodilation rather than causing hypertension. Sources: Critical Care SDL 03 notes (blood pressure and heart rate monitoring).",
              "boardPrep": "Step 1: hemodynamic monitoring during sympathomimetic infusions looks for both alpha-mediated hypertension and beta-mediated tachycardia with hypotension. COMLEX: tachycardia with a widened pulse pressure during isoproterenol is a beta-mediated effect.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Isoproterenol causes beta-mediated tachycardia rather than bradycardia.",
                "C": "Isoproterenol causes tachycardia and widens rather than narrows the pulse pressure.",
                "D": "Isoproterenol causes tachycardia and beta-2 driven hypotension rather than bradycardia and hypertension.",
                "E": "Isoproterenol lowers blood pressure through beta-2 vasodilation rather than causing hypertension."
              }
            },
            {
              "id": "sdl03_q24",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Correlate blood pressure, heart rate, ECG changes, and cardiac biomarkers with sympathomimetic effects and adverse reactions, including arrhythmias, myocardial ischemia, hypokalemia, and hyperglycemia.",
              "batch": 2,
              "stem": "A 43-year-old man is treated with repeated doses of nebulized albuterol for severe bronchospasm and then develops tremor and palpitations. Which of the following monitoring measures is essential in severe beta-2 agonist overdose?",
              "choices": {
                "A": "Intermittent blood pressure checks once daily",
                "B": "Continuous ECG monitoring for tachyarrhythmias",
                "C": "Continuous EEG monitoring for seizure activity",
                "D": "Single ECG on admission with no further monitoring",
                "E": "Continuous pulse oximetry as the primary monitor"
              },
              "correct": "B",
              "explanation": "Continuous ECG monitoring is essential during infusions of epinephrine, isoproterenol, dopamine, and dobutamine, as well as in severe beta-2 agonist or theophylline overdose, because excessive beta stimulation can precipitate tachyarrhythmias. Once-daily blood pressure checks do not provide the continuous rhythm monitoring needed in severe beta-2 agonist overdose. Continuous ECG monitoring, not EEG monitoring, is essential in severe beta-2 agonist overdose. A single ECG does not provide the continuous monitoring that is essential in severe beta-2 agonist overdose. Pulse oximetry does not detect the tachyarrhythmias that continuous ECG monitoring is used to find. Sources: Critical Care SDL 03 notes (arrhythmias and ECG changes).",
              "boardPrep": "Step 1: severe beta-2 agonist overdose calls for continuous ECG monitoring. COMLEX: palpitations after heavy beta-2 agonist use should prompt continuous ECG monitoring.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Once-daily blood pressure checks do not provide the continuous rhythm monitoring needed in severe beta-2 agonist overdose.",
                "C": "Continuous ECG monitoring, not EEG monitoring, is essential in severe beta-2 agonist overdose.",
                "D": "A single ECG does not provide the continuous monitoring that is essential in severe beta-2 agonist overdose.",
                "E": "Pulse oximetry does not detect the tachyarrhythmias that continuous ECG monitoring is used to find."
              }
            }
          ]
        },
        {
          "sdlNumber": 4,
          "title": "SDL 4 — Infectious Disease - Penicillins, Cephalosporins, and Other Beta-Lactams",
          "questions": [
            {
              "id": "sdl04_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify beta-lactam subclasses by penicillin-binding protein target, spectrum of activity, pharmacokinetics, and resistance mechanisms.",
              "batch": 1,
              "stem": "A 22-year-old man is started on a beta-lactam antibiotic for a bacterial infection. Which of the following bacterial targets do beta-lactam antibiotics bind?",
              "choices": {
                "A": "DNA gyrase that supercoils the bacterial chromosome",
                "B": "Penicillin-binding proteins that cross-link peptidoglycan",
                "C": "The 30S ribosomal subunit that binds aminoacyl-tRNA",
                "D": "The 50S ribosomal subunit that forms peptide bonds",
                "E": "Dihydrofolate reductase that regenerates tetrahydrofolate"
              },
              "correct": "B",
              "explanation": "Beta-lactam antibiotics structurally mimic the terminal D-Ala-D-Ala portion of nascent peptidoglycan and covalently bind penicillin-binding proteins, the bacterial transpeptidases that cross-link peptidoglycan strands in the final step of cell wall synthesis. Inhibiting transpeptidation weakens cell wall rigidity and leads to osmotic lysis and cell death. DNA gyrase is not the target of beta-lactam antibiotics, which act on cell wall synthesis. The 30S ribosomal subunit is not the target of beta-lactam antibiotics, which act on cell wall synthesis. The 50S ribosomal subunit is not the target of beta-lactam antibiotics, which act on cell wall synthesis. Dihydrofolate reductase is not the target of beta-lactam antibiotics, which act on cell wall synthesis. Sources: Critical Care SDL 04 notes (beta-lactam mechanism).",
              "boardPrep": "Step 1: beta-lactams bind penicillin-binding proteins and block the transpeptidation that cross-links peptidoglycan. COMLEX: a drug that weakens the bacterial cell wall kills by osmotic lysis.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "DNA gyrase is not the target of beta-lactam antibiotics, which act on cell wall synthesis.",
                "C": "The 30S ribosomal subunit is not the target of beta-lactam antibiotics, which act on cell wall synthesis.",
                "D": "The 50S ribosomal subunit is not the target of beta-lactam antibiotics, which act on cell wall synthesis.",
                "E": "Dihydrofolate reductase is not the target of beta-lactam antibiotics, which act on cell wall synthesis."
              }
            },
            {
              "id": "sdl04_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify beta-lactam subclasses by penicillin-binding protein target, spectrum of activity, pharmacokinetics, and resistance mechanisms.",
              "batch": 1,
              "stem": "A 31-year-old woman receives an intravenous beta-lactam for a serious infection, and the team considers an extended infusion. Which of the following pharmacodynamic measures best predicts the efficacy of beta-lactam antibiotics?",
              "choices": {
                "A": "Time that free drug levels remain above the minimum inhibitory concentration",
                "B": "Ratio of the peak drug level to the minimum inhibitory concentration",
                "C": "Ratio of the area under the curve to the minimum inhibitory concentration",
                "D": "Fraction of the dosing interval spent at the peak drug level",
                "E": "Peak drug level reached during the dosing interval"
              },
              "correct": "A",
              "explanation": "Beta-lactam antibiotics are time-dependent bactericidal agents, so efficacy correlates with the duration that free drug concentrations remain above the pathogen's minimum inhibitory concentration (T > MIC). This exposure can be optimized clinically with extended (3–4 hour) or continuous (24 hour) infusions. The ratio of the peak drug level to the minimum inhibitory concentration describes concentration-dependent killing, whereas beta-lactam killing is time-dependent. The ratio of the area under the curve to the minimum inhibitory concentration is not the measure that correlates with beta-lactam efficacy. The fraction of the interval spent at the peak level does not describe the time that free drug levels remain above the minimum inhibitory concentration. The peak drug level reached during the dosing interval does not predict the efficacy of time-dependent beta-lactam killing. Sources: Critical Care SDL 04 notes (time-dependent killing).",
              "boardPrep": "Step 1: beta-lactam killing depends on the time free drug levels remain above the MIC. COMLEX: extending the infusion lengthens the time above the MIC for a time-dependent antibiotic.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "The ratio of the peak drug level to the minimum inhibitory concentration describes concentration-dependent killing, whereas beta-lactam killing is time-dependent.",
                "C": "The ratio of the area under the curve to the minimum inhibitory concentration is not the measure that correlates with beta-lactam efficacy.",
                "D": "The fraction of the interval spent at the peak level does not describe the time that free drug levels remain above the minimum inhibitory concentration.",
                "E": "The peak drug level reached during the dosing interval does not predict the efficacy of time-dependent beta-lactam killing."
              }
            },
            {
              "id": "sdl04_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify beta-lactam subclasses by penicillin-binding protein target, spectrum of activity, pharmacokinetics, and resistance mechanisms.",
              "batch": 1,
              "stem": "A 44-year-old man has an infection caused by a Gram-negative rod. Which of the following features of Gram-negative bacteria limits beta-lactam access to penicillin-binding proteins in the periplasmic space?",
              "choices": {
                "A": "A thick peptidoglycan layer that blocks beta-lactam entry",
                "B": "Penicillin-binding proteins located on the outer membrane surface",
                "C": "A capsule that binds beta-lactams before they reach the cell wall",
                "D": "An outer lipopolysaccharide membrane that restricts entry to porin channels",
                "E": "Absence of a periplasmic space between the cell membranes"
              },
              "correct": "D",
              "explanation": "To reach penicillin-binding proteins in the periplasmic space, beta-lactams easily traverse the porous peptidoglycan layer of Gram-positive bacteria, whereas Gram-negative bacteria possess an outer lipopolysaccharide membrane that restricts entry to water-filled porin channels. Gram-positive bacteria have the thick, porous peptidoglycan layer, which beta-lactams easily traverse, so a thick peptidoglycan layer does not block entry. Penicillin-binding proteins lie in the periplasmic space, not on the outer membrane surface. The barrier that restricts beta-lactam entry in Gram-negative bacteria is the outer lipopolysaccharide membrane, not a capsule. Gram-negative bacteria have a periplasmic space, and the penicillin-binding proteins lie within it. Sources: Critical Care SDL 04 notes (access to penicillin-binding proteins).",
              "boardPrep": "Step 1: Gram-negative outer membranes limit beta-lactam entry to porin channels. COMLEX: porin loss is one route by which Gram-negative bacteria become resistant to beta-lactams.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Gram-positive bacteria have the thick, porous peptidoglycan layer, which beta-lactams easily traverse, so a thick peptidoglycan layer does not block entry.",
                "B": "Penicillin-binding proteins lie in the periplasmic space, not on the outer membrane surface.",
                "C": "The barrier that restricts beta-lactam entry in Gram-negative bacteria is the outer lipopolysaccharide membrane, not a capsule.",
                "E": "Gram-negative bacteria have a periplasmic space, and the penicillin-binding proteins lie within it."
              }
            },
            {
              "id": "sdl04_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for empiric beta-lactam selection in a focused infection vignette using likely pathogen, infection site, severity, and resistance risk.",
              "batch": 1,
              "stem": "A 45-year-old man with fever, productive cough, headache, and confusion is hypotensive at 90/54 mm Hg, and bacterial meningitis with sepsis is suspected. Which of the following describes the appropriate timing of intravenous bactericidal therapy?",
              "choices": {
                "A": "After 24 hours of observation for sepsis",
                "B": "Within 1 hour of recognizing sepsis",
                "C": "After the fever resolves with supportive care",
                "D": "After a trial of oral antibiotics",
                "E": "After final culture results return"
              },
              "correct": "B",
              "explanation": "Because this patient is hypotensive and acutely ill with suspected meningitis and sepsis, intravenous bactericidal therapy must be initiated immediately, within 1 hour of sepsis recognition, ideally right after blood and cerebrospinal fluid cultures are obtained. Waiting 24 hours to observe the patient delays therapy that should start within 1 hour of recognizing sepsis. Therapy should not wait for the fever to resolve, because the patient is hypotensive and acutely ill. A trial of oral antibiotics is not appropriate for a hypotensive patient with suspected meningitis and sepsis. Therapy should not be delayed until final culture results return in a patient with suspected meningitis and sepsis. Sources: Critical Care SDL 04 notes (timing and route of empiric therapy).",
              "boardPrep": "Step 1: suspected bacterial meningitis with sepsis calls for prompt intravenous bactericidal antibiotics. COMLEX: hypotension in a patient with suspected sepsis is a reason to start antibiotics without delay.",
              "crossRef": "📎 SDL 5 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Waiting 24 hours to observe the patient delays therapy that should start within 1 hour of recognizing sepsis.",
                "C": "Therapy should not wait for the fever to resolve, because the patient is hypotensive and acutely ill.",
                "D": "A trial of oral antibiotics is not appropriate for a hypotensive patient with suspected meningitis and sepsis.",
                "E": "Therapy should not be delayed until final culture results return in a patient with suspected meningitis and sepsis."
              }
            },
            {
              "id": "sdl04_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for empiric beta-lactam selection in a focused infection vignette using likely pathogen, infection site, severity, and resistance risk.",
              "batch": 1,
              "stem": "A 52-year-old woman has community-acquired pneumonia followed by headache and confusion, and bacterial meningitis is suspected. Which of the following pairs lists the pathogens that empiric therapy must primarily cover in this middle-aged adult?",
              "choices": {
                "A": "Streptococcus pneumoniae and Neisseria meningitidis",
                "B": "Listeria monocytogenes and Enterococcus faecalis",
                "C": "Pseudomonas aeruginosa and Acinetobacter baumannii",
                "D": "Clostridioides difficile and Bacteroides fragilis",
                "E": "Staphylococcus epidermidis and Corynebacterium species"
              },
              "correct": "A",
              "explanation": "Community-acquired pneumonia plus meningitis in a middle-aged adult points primarily to Streptococcus pneumoniae and Neisseria meningitidis, along with Haemophilus influenzae in the lung. Listeria monocytogenes and enterococci are not the primary pathogens of community-acquired pneumonia with meningitis in a middle-aged adult. Pseudomonas aeruginosa and Acinetobacter baumannii are not the primary pathogens of community-acquired pneumonia with meningitis in a middle-aged adult. Clostridioides difficile and Bacteroides fragilis are not the primary pathogens of community-acquired pneumonia with meningitis. Staphylococcus epidermidis and Corynebacterium species are not the primary pathogens of community-acquired pneumonia with meningitis. Sources: Critical Care SDL 04 notes (likely pathogens and site of infection).",
              "boardPrep": "Step 1: Streptococcus pneumoniae and Neisseria meningitidis are leading causes of bacterial meningitis in adults. COMLEX: empiric therapy is chosen to cover the pathogens most likely at the suspected sites of infection.",
              "crossRef": "📎 SDL 5 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Listeria monocytogenes and enterococci are not the primary pathogens of community-acquired pneumonia with meningitis in a middle-aged adult.",
                "C": "Pseudomonas aeruginosa and Acinetobacter baumannii are not the primary pathogens of community-acquired pneumonia with meningitis in a middle-aged adult.",
                "D": "Clostridioides difficile and Bacteroides fragilis are not the primary pathogens of community-acquired pneumonia with meningitis.",
                "E": "Staphylococcus epidermidis and Corynebacterium species are not the primary pathogens of community-acquired pneumonia with meningitis."
              }
            },
            {
              "id": "sdl04_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for empiric beta-lactam selection in a focused infection vignette using likely pathogen, infection site, severity, and resistance risk.",
              "batch": 1,
              "stem": "A 36-year-old man with suspected pneumococcal meningitis is started on intravenous ceftriaxone. Which of the following best explains why intravenous vancomycin is added empirically until culture and susceptibility results return?",
              "choices": {
                "A": "Vancomycin is needed to cover pneumococcal strains resistant to vancomycin",
                "B": "Ceftriaxone does not reach therapeutic levels in the CSF",
                "C": "Some pneumococcal strains may fail cephalosporin monotherapy",
                "D": "Ceftriaxone lacks activity against Neisseria meningitidis",
                "E": "Vancomycin prevents Clostridioides difficile colitis"
              },
              "correct": "C",
              "explanation": "Streptococcus pneumoniae frequently harbors altered penicillin-binding proteins that cause resistance to penicillin G, and pneumococcal strains with penicillin MICs above 1 mcg/mL may fail cephalosporin monotherapy, so intravenous vancomycin is added empirically until culture and susceptibility results return. Vancomycin is added for pneumococcal strains that may fail cephalosporin monotherapy, and it would not be added to cover strains resistant to vancomycin itself. Ceftriaxone reaches therapeutic levels in the CSF. Ceftriaxone retains activity against meningococci, so vancomycin is not added for that reason. Vancomycin is added to treat possible resistant pneumococci, not to prevent Clostridioides difficile colitis. Sources: Critical Care SDL 04 notes (severity and resistance risk).",
              "boardPrep": "Step 1: vancomycin is added empirically to a third-generation cephalosporin for suspected pneumococcal meningitis. COMLEX: empiric coverage accounts for resistant strains until susceptibility results return.",
              "crossRef": "📎 SDL 5 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Vancomycin is added for pneumococcal strains that may fail cephalosporin monotherapy, and it would not be added to cover strains resistant to vancomycin itself.",
                "B": "Ceftriaxone reaches therapeutic levels in the CSF.",
                "D": "Ceftriaxone retains activity against meningococci, so vancomycin is not added for that reason.",
                "E": "Vancomycin is added to treat possible resistant pneumococci, not to prevent Clostridioides difficile colitis."
              }
            },
            {
              "id": "sdl04_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Relate renal or hepatic function, CNS penetration, allergy history, and concomitant medications to beta-lactam exposure, toxicity, and dose adjustment.",
              "batch": 1,
              "stem": "A 68-year-old woman with renal failure has a serum creatinine of 4.8 mg/dL (reference range: 0.6–1.1 mg/dL) and is receiving penicillin G. Which of the following changes in penicillin G exposure and dosing is expected?",
              "choices": {
                "A": "A longer half-life, requiring dose reduction",
                "B": "A shorter half-life, requiring a dose increase",
                "C": "An unchanged half-life, requiring no dose change",
                "D": "A longer half-life, requiring a shorter dosing interval",
                "E": "Faster clearance, requiring a larger loading dose"
              },
              "correct": "A",
              "explanation": "Most penicillins are eliminated by glomerular filtration and active tubular secretion. In renal insufficiency, clearance falls and the half-life lengthens markedly; the penicillin G half-life rises from 30 minutes to 10 hours in renal failure, requiring dose reduction. Renal insufficiency lengthens rather than shortens the penicillin G half-life, so a dose increase is not appropriate. The penicillin G half-life rises from about 30 minutes to 10 hours in renal failure, so the half-life is not unchanged. A longer half-life calls for dose reduction, not a shorter dosing interval. Renal insufficiency lowers rather than raises penicillin G clearance. Sources: Critical Care SDL 04 notes (renal and hepatic function).",
              "boardPrep": "Step 1: renally cleared penicillins accumulate when kidney function declines. COMLEX: a rising creatinine during penicillin therapy should prompt review of the dose.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Renal insufficiency lengthens rather than shortens the penicillin G half-life, so a dose increase is not appropriate.",
                "C": "The penicillin G half-life rises from about 30 minutes to 10 hours in renal failure, so the half-life is not unchanged.",
                "D": "A longer half-life calls for dose reduction, not a shorter dosing interval.",
                "E": "Renal insufficiency lowers rather than raises penicillin G clearance."
              }
            },
            {
              "id": "sdl04_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Relate renal or hepatic function, CNS penetration, allergy history, and concomitant medications to beta-lactam exposure, toxicity, and dose adjustment.",
              "batch": 1,
              "stem": "A 73-year-old man with chronic kidney disease has a creatinine clearance of 22 mL/min (reference range: 90–140 mL/min) and needs an antistaphylococcal or cephalosporin antibiotic. Which of the following pairs of beta-lactams does not require renal dose adjustment?",
              "choices": {
                "A": "Penicillin G and ampicillin",
                "B": "Cefazolin and cefepime",
                "C": "Meropenem and aztreonam",
                "D": "Piperacillin and cefotaxime",
                "E": "Nafcillin and ceftriaxone"
              },
              "correct": "E",
              "explanation": "Nafcillin, oxacillin, dicloxacillin, and ceftriaxone rely substantially on biliary and hepatic excretion and do not require renal dose adjustment, whereas most other penicillins, cephalosporins, carbapenems, and aztreonam are eliminated by the kidneys. Penicillin G and ampicillin are cleared by the kidneys and require renal dose adjustment. Cefazolin and cefepime are renally cleared and require renal dose adjustment. Meropenem and aztreonam are renally cleared and require renal dose adjustment. Piperacillin and cefotaxime are renally cleared and require renal dose adjustment. Sources: Critical Care SDL 04 notes (renal and hepatic function).",
              "boardPrep": "Step 1: nafcillin and ceftriaxone undergo substantial biliary excretion and do not need renal dose adjustment. COMLEX: knowing which beta-lactams are cleared by the liver helps when dosing a patient with kidney disease.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Penicillin G and ampicillin are cleared by the kidneys and require renal dose adjustment.",
                "B": "Cefazolin and cefepime are renally cleared and require renal dose adjustment.",
                "C": "Meropenem and aztreonam are renally cleared and require renal dose adjustment.",
                "D": "Piperacillin and cefotaxime are renally cleared and require renal dose adjustment."
              }
            },
            {
              "id": "sdl04_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Relate renal or hepatic function, CNS penetration, allergy history, and concomitant medications to beta-lactam exposure, toxicity, and dose adjustment.",
              "batch": 1,
              "stem": "A 29-year-old woman without meningeal inflammation receives a beta-lactam antibiotic. Which of the following properties of beta-lactams explains their poor passage across an intact blood-brain barrier?",
              "choices": {
                "A": "They are un-ionized at physiologic pH and highly lipid-soluble",
                "B": "They are actively transported out of the cerebrospinal fluid",
                "C": "They are ionized at physiologic pH and poorly lipid-soluble",
                "D": "They bind plasma proteins and remain confined to the circulation",
                "E": "They are degraded by enzymes in the cerebral capillary wall"
              },
              "correct": "C",
              "explanation": "Because beta-lactams are ionized at physiologic pH and poorly lipid-soluble, they cross an intact blood-brain barrier poorly. Meningeal inflammation increases permeability, enabling therapeutic cerebrospinal fluid levels early in treatment, which decline as inflammation resolves. Beta-lactams are ionized at physiologic pH and poorly lipid-soluble, not un-ionized and highly lipid-soluble. Poor passage across an intact blood-brain barrier reflects the ionization and low lipid solubility of beta-lactams, not active transport out of the cerebrospinal fluid. Plasma protein binding does not explain why beta-lactams cross an intact blood-brain barrier poorly. Degradation by enzymes in the cerebral capillary wall is not the reason beta-lactams cross an intact blood-brain barrier poorly. Sources: Critical Care SDL 04 notes (CNS penetration).",
              "boardPrep": "Step 1: ionized, poorly lipid-soluble drugs cross the intact blood-brain barrier poorly.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Beta-lactams are ionized at physiologic pH and poorly lipid-soluble, not un-ionized and highly lipid-soluble.",
                "B": "Poor passage across an intact blood-brain barrier reflects the ionization and low lipid solubility of beta-lactams, not active transport out of the cerebrospinal fluid.",
                "D": "Plasma protein binding does not explain why beta-lactams cross an intact blood-brain barrier poorly.",
                "E": "Degradation by enzymes in the cerebral capillary wall is not the reason beta-lactams cross an intact blood-brain barrier poorly."
              }
            },
            {
              "id": "sdl04_q10",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret culture and susceptibility results to explain targeted beta-lactam selection based on bacterial resistance mechanisms.",
              "batch": 1,
              "stem": "A 58-year-old man is admitted with suspected bacteremia, and blood cultures are planned before antibiotics are chosen. Which of the following best explains why microbiologic specimens must be collected before antibiotic administration?",
              "choices": {
                "A": "Prior drug exposure can yield false-positive cultures",
                "B": "Prior drug exposure raises the measured minimum inhibitory concentration",
                "C": "Prior drug exposure prevents Gram staining of the specimen",
                "D": "Prior drug exposure converts the organism to a resistant strain",
                "E": "Prior drug exposure can yield false-negative cultures"
              },
              "correct": "E",
              "explanation": "Microbiologic specimens must be collected prior to antibiotic administration so that prior drug exposure does not yield false-negative cultures. Prior drug exposure can yield false-negative, not false-positive, cultures. The reason to collect specimens first is to avoid false-negative cultures, not a change in the measured minimum inhibitory concentration. Prior drug exposure does not prevent Gram staining of the specimen. Collecting specimens before antibiotics prevents false-negative cultures; a single exposure does not convert the organism to a resistant strain. Sources: Critical Care SDL 04 notes (specimen collection).",
              "boardPrep": "Step 1: obtain cultures before starting antibiotics whenever this does not delay care. COMLEX: antibiotics given before cultures are drawn can make the cultures falsely negative.",
              "crossRef": "📎 SDL 5 → Obj 5",
              "isHighYield": true,
              "whyNot": {
                "A": "Prior drug exposure can yield false-negative, not false-positive, cultures.",
                "B": "The reason to collect specimens first is to avoid false-negative cultures, not a change in the measured minimum inhibitory concentration.",
                "C": "Prior drug exposure does not prevent Gram staining of the specimen.",
                "D": "Collecting specimens before antibiotics prevents false-negative cultures; a single exposure does not convert the organism to a resistant strain."
              }
            },
            {
              "id": "sdl04_q11",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret culture and susceptibility results to explain targeted beta-lactam selection based on bacterial resistance mechanisms.",
              "batch": 1,
              "stem": "A 41-year-old woman has a urinary tract infection, and the laboratory reports susceptibility results for the isolate. Which of the following defines the minimum inhibitory concentration?",
              "choices": {
                "A": "The lowest concentration that kills the bacterial inoculum",
                "B": "The highest concentration that still allows visible growth",
                "C": "The plasma concentration measured 1 hour after a dose",
                "D": "The lowest concentration that prevents visible bacterial growth",
                "E": "The concentration that blocks half of bacterial protein synthesis"
              },
              "correct": "D",
              "explanation": "Once an organism is isolated, in vitro susceptibility testing determines the minimum inhibitory concentration (MIC), the lowest concentration preventing visible bacterial growth. In severe infections requiring bactericidal eradication, such as endocarditis, meningitis, and neutropenic sepsis, the minimum bactericidal concentration is occasionally determined. The lowest concentration that kills the bacterial inoculum defines the minimum bactericidal concentration, not the minimum inhibitory concentration. The minimum inhibitory concentration is the lowest concentration that prevents visible growth, not the highest concentration that allows it. The minimum inhibitory concentration is measured in vitro against the isolate, not as a plasma concentration after a dose. The minimum inhibitory concentration is defined by visible growth, not by inhibition of bacterial protein synthesis. Sources: Critical Care SDL 04 notes (susceptibility testing).",
              "boardPrep": "Step 1: the MIC is the lowest antibiotic concentration that prevents visible bacterial growth. COMLEX: comparing the MIC with achievable drug levels at the infection site helps guide targeted therapy.",
              "crossRef": "📎 SDL 5 → Obj 5",
              "isHighYield": true,
              "whyNot": {
                "A": "The lowest concentration that kills the bacterial inoculum defines the minimum bactericidal concentration, not the minimum inhibitory concentration.",
                "B": "The minimum inhibitory concentration is the lowest concentration that prevents visible growth, not the highest concentration that allows it.",
                "C": "The minimum inhibitory concentration is measured in vitro against the isolate, not as a plasma concentration after a dose.",
                "E": "The minimum inhibitory concentration is defined by visible growth, not by inhibition of bacterial protein synthesis."
              }
            },
            {
              "id": "sdl04_q12",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret culture and susceptibility results to explain targeted beta-lactam selection based on bacterial resistance mechanisms.",
              "batch": 1,
              "stem": "A 63-year-old man with bacteremia grows Staphylococcus aureus that is reported as beta-lactamase-positive and methicillin-susceptible. Which of the following pairs of beta-lactams is active against this isolate?",
              "choices": {
                "A": "Penicillin G and penicillin V",
                "B": "Ampicillin and amoxicillin",
                "C": "Nafcillin and cefazolin",
                "D": "Aztreonam and piperacillin",
                "E": "Ceftazidime and cefiderocol"
              },
              "correct": "C",
              "explanation": "Beta-lactamase-positive MSSA is susceptible to antistaphylococcal penicillins (nafcillin, oxacillin, dicloxacillin) and first-generation cephalosporins (cefazolin), which allows de-escalation from broad-spectrum empiric regimens or vancomycin. Penicillin G and penicillin V are hydrolyzed by staphylococcal beta-lactamase, so they are not active against this beta-lactamase-positive isolate. Ampicillin and amoxicillin are hydrolyzed by staphylococcal beta-lactamase, so they are not active against this beta-lactamase-positive isolate. Aztreonam has no Gram-positive coverage, and piperacillin is susceptible to staphylococcal beta-lactamase. Ceftazidime and cefiderocol are chosen for resistant Gram-negative organisms, not for targeted therapy of beta-lactamase-positive MSSA. Sources: Critical Care SDL 04 notes (beta-lactamase-positive MSSA).",
              "boardPrep": "Step 1: methicillin-susceptible Staphylococcus aureus is treated with an antistaphylococcal penicillin or cefazolin. COMLEX: identifying MSSA allows a switch from vancomycin to a narrower beta-lactam.",
              "crossRef": "📎 SDL 5 → Obj 5",
              "isHighYield": true,
              "whyNot": {
                "A": "Penicillin G and penicillin V are hydrolyzed by staphylococcal beta-lactamase, so they are not active against this beta-lactamase-positive isolate.",
                "B": "Ampicillin and amoxicillin are hydrolyzed by staphylococcal beta-lactamase, so they are not active against this beta-lactamase-positive isolate.",
                "D": "Aztreonam has no Gram-positive coverage, and piperacillin is susceptible to staphylococcal beta-lactamase.",
                "E": "Ceftazidime and cefiderocol are chosen for resistant Gram-negative organisms, not for targeted therapy of beta-lactamase-positive MSSA."
              }
            },
            {
              "id": "sdl04_q13",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Explain how systemic infection may progress to sepsis and shock, and relate clinical and laboratory responses to the rationale for narrowing or changing antimicrobial therapy.",
              "batch": 1,
              "stem": "A 55-year-old woman with Gram-negative bacteremia develops sepsis. Which of the following enzymes produces the sustained nitric oxide that causes the widespread vasodilation of septic shock?",
              "choices": {
                "A": "Constitutive endothelial nitric oxide synthase",
                "B": "Cyclooxygenase-2 in activated macrophages",
                "C": "Adenylyl cyclase in vascular smooth muscle",
                "D": "Inducible nitric oxide synthase",
                "E": "Phospholipase A2 in circulating neutrophils"
              },
              "correct": "D",
              "explanation": "Sepsis is a systemic inflammatory response triggered by infection. Bacterial cell wall components such as Gram-negative endotoxin and host inflammatory cytokines including tumor necrosis factor-alpha transcriptionally induce inducible nitric oxide synthase (iNOS, NOS-2) in macrophages, neutrophils, T cells, endothelial cells, vascular smooth muscle, and hepatocytes. Endothelial nitric oxide synthase is constitutively expressed, whereas the enzyme induced during sepsis is inducible nitric oxide synthase. Cyclooxygenase-2 does not produce the nitric oxide that drives vasodilation in septic shock. Adenylyl cyclase does not produce the nitric oxide that drives vasodilation in septic shock. Phospholipase A2 does not produce the nitric oxide that drives vasodilation in septic shock. Sources: Critical Care SDL 04 notes (progression to sepsis and shock).",
              "boardPrep": "Step 1: endotoxin and tumor necrosis factor-alpha induce iNOS during sepsis. COMLEX: septic shock is a form of distributive shock driven by widespread vasodilation.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Endothelial nitric oxide synthase is constitutively expressed, whereas the enzyme induced during sepsis is inducible nitric oxide synthase.",
                "B": "Cyclooxygenase-2 does not produce the nitric oxide that drives vasodilation in septic shock.",
                "C": "Adenylyl cyclase does not produce the nitric oxide that drives vasodilation in septic shock.",
                "E": "Phospholipase A2 does not produce the nitric oxide that drives vasodilation in septic shock."
              }
            },
            {
              "id": "sdl04_q14",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Explain how systemic infection may progress to sepsis and shock, and relate clinical and laboratory responses to the rationale for narrowing or changing antimicrobial therapy.",
              "batch": 1,
              "stem": "A 77-year-old man with sepsis and risk factors for resistant pathogens is started on empiric vancomycin plus meropenem. Which of the following sets of responses is monitored to judge how he is responding to therapy?",
              "choices": {
                "A": "Serum drug levels and infusion-site inspection",
                "B": "Clinical trajectory together with microbiologic and laboratory data",
                "C": "Antibiotic serum concentrations and infusion duration",
                "D": "Trough concentrations and dosing interval records",
                "E": "Renal function and serum electrolyte trends"
              },
              "correct": "B",
              "explanation": "Once empiric broad-spectrum therapy is started, clinicians monitor both the clinical trajectory (defervescence, hemodynamic stabilization, mental status, organ perfusion) and microbiologic and laboratory data (Gram stain, rapid PCR, culture identification, and MICs). Serum drug levels and infusion-site inspection do not show whether the infection is responding or which organism is present. Antibiotic serum concentrations and infusion duration address drug exposure, not the clinical and microbiologic response to therapy. Trough concentrations and dosing interval records address drug exposure, not the clinical and microbiologic response to therapy. Renal function and electrolyte trends guide dosing safety but do not show the clinical or microbiologic response to therapy. Sources: Critical Care SDL 04 notes (monitoring response to therapy).",
              "boardPrep": "Step 1: response to empiric antibiotics is judged by the clinical course and by culture and susceptibility data. COMLEX: defervescence and hemodynamic stabilization are clinical signs that therapy is working.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Serum drug levels and infusion-site inspection do not show whether the infection is responding or which organism is present.",
                "C": "Antibiotic serum concentrations and infusion duration address drug exposure, not the clinical and microbiologic response to therapy.",
                "D": "Trough concentrations and dosing interval records address drug exposure, not the clinical and microbiologic response to therapy.",
                "E": "Renal function and electrolyte trends guide dosing safety but do not show the clinical or microbiologic response to therapy."
              }
            },
            {
              "id": "sdl04_q15",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Explain how systemic infection may progress to sepsis and shock, and relate clinical and laboratory responses to the rationale for narrowing or changing antimicrobial therapy.",
              "batch": 1,
              "stem": "A 48-year-old woman with sepsis was started on vancomycin plus meropenem. Cultures identify the causative organism and confirm susceptibility to a narrower agent. Which of the following describes the appropriate narrowing of therapy?",
              "choices": {
                "A": "The broad empiric combination, continued unchanged",
                "B": "The current regimen plus a second antipseudomonal agent",
                "C": "No antibiotic therapy once the Gram stain is reported",
                "D": "A broader regimen selected for a lower MIC",
                "E": "The most targeted, least toxic single agent"
              },
              "correct": "E",
              "explanation": "When cultures identify the causative organism and confirm susceptibility to a narrower agent, therapy is narrowed to the most targeted, least toxic single agent. Continuing the broad empiric combination unchanged forgoes the benefits of narrowing therapy once susceptibility to a narrower agent is confirmed. Adding a second antipseudomonal agent broadens rather than narrows therapy. Antibiotics are not stopped once the Gram stain is reported; therapy is narrowed to a targeted agent. Switching to a broader regimen is the opposite of narrowing therapy to a targeted agent. Sources: Critical Care SDL 04 notes (narrowing therapy).",
              "boardPrep": "Step 1: once culture and susceptibility results identify a narrower active agent, therapy is de-escalated. COMLEX: de-escalation means moving to the most targeted agent that treats the identified organism.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Continuing the broad empiric combination unchanged forgoes the benefits of narrowing therapy once susceptibility to a narrower agent is confirmed.",
                "B": "Adding a second antipseudomonal agent broadens rather than narrows therapy.",
                "C": "Antibiotics are not stopped once the Gram stain is reported; therapy is narrowed to a targeted agent.",
                "D": "Switching to a broader regimen is the opposite of narrowing therapy to a targeted agent."
              }
            },
            {
              "id": "sdl04_q16",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify beta-lactam subclasses by penicillin-binding protein target, spectrum of activity, pharmacokinetics, and resistance mechanisms.",
              "batch": 2,
              "stem": "A 26-year-old man has cellulitis caused by methicillin-susceptible Staphylococcus aureus that produces penicillinase. Nafcillin is chosen for treatment. Which of the following structural features of nafcillin accounts for its activity against this organism?",
              "choices": {
                "A": "Bulky side chains that sterically hinder staphylococcal penicillinase",
                "B": "A monocyclic beta-lactam ring that resists penicillinase",
                "C": "A beta-lactam ring fused to a dihydrothiazine ring",
                "D": "Enhanced ability to cross the porin channels of Gram-negative bacteria",
                "E": "Co-formulation with a beta-lactamase inhibitor such as clavulanic acid"
              },
              "correct": "A",
              "explanation": "Antistaphylococcal penicillins such as nafcillin, oxacillin, and dicloxacillin have bulky side chains that sterically hinder staphylococcal penicillinase, conferring activity against methicillin-susceptible Staphylococcus aureus and streptococci, but not enterococci, anaerobes, or Gram-negative bacteria. A monocyclic beta-lactam ring describes aztreonam, not nafcillin, whose penicillinase resistance comes from its bulky side chains. A beta-lactam ring fused to a dihydrothiazine ring describes cephalosporins, not nafcillin. Enhanced ability to cross Gram-negative porin channels describes the extended-spectrum penicillins, and this organism is Gram-positive. Nafcillin is not co-formulated with a beta-lactamase inhibitor; its bulky side chains hinder staphylococcal penicillinase. Sources: Critical Care SDL 04 notes (antistaphylococcal penicillins).",
              "boardPrep": "Step 1: bulky side chains protect antistaphylococcal penicillins from staphylococcal penicillinase. COMLEX: nafcillin is active against MSSA but not against MRSA, whose resistance comes from an altered penicillin-binding protein.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "A monocyclic beta-lactam ring describes aztreonam, not nafcillin, whose penicillinase resistance comes from its bulky side chains.",
                "C": "A beta-lactam ring fused to a dihydrothiazine ring describes cephalosporins, not nafcillin.",
                "D": "Enhanced ability to cross Gram-negative porin channels describes the extended-spectrum penicillins, and this organism is Gram-positive.",
                "E": "Nafcillin is not co-formulated with a beta-lactamase inhibitor; its bulky side chains hinder staphylococcal penicillinase."
              }
            },
            {
              "id": "sdl04_q17",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify beta-lactam subclasses by penicillin-binding protein target, spectrum of activity, pharmacokinetics, and resistance mechanisms.",
              "batch": 2,
              "stem": "A 39-year-old woman with hospital-acquired pneumonia is treated with aztreonam. Which of the following describes the spectrum of activity of this monobactam?",
              "choices": {
                "A": "Gram-positive cocci, including methicillin-resistant Staphylococcus aureus",
                "B": "Anaerobic bacteria, including Bacteroides fragilis",
                "C": "Gram-positive cocci and anaerobic bacteria",
                "D": "Atypical organisms, including Mycoplasma pneumoniae",
                "E": "Aerobic Gram-negative rods, including Pseudomonas aeruginosa"
              },
              "correct": "E",
              "explanation": "Aztreonam contains a monocyclic beta-lactam ring not fused to another ring. Its activity is restricted to aerobic Gram-negative rods, including Pseudomonas aeruginosa and Enterobacterales, with no Gram-positive or anaerobic coverage. Aztreonam has no Gram-positive coverage. Aztreonam has no anaerobic coverage. Aztreonam covers neither Gram-positive cocci nor anaerobic bacteria. Aztreonam is active against aerobic Gram-negative rods, not atypical organisms such as Mycoplasma pneumoniae. Sources: Critical Care SDL 04 notes (monobactams).",
              "boardPrep": "Step 1: aztreonam covers aerobic Gram-negative rods, including Pseudomonas, but not Gram-positive or anaerobic organisms. COMLEX: a monobactam is recognized by its single beta-lactam ring.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Aztreonam has no Gram-positive coverage.",
                "B": "Aztreonam has no anaerobic coverage.",
                "C": "Aztreonam covers neither Gram-positive cocci nor anaerobic bacteria.",
                "D": "Aztreonam is active against aerobic Gram-negative rods, not atypical organisms such as Mycoplasma pneumoniae."
              }
            },
            {
              "id": "sdl04_q18",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify beta-lactam subclasses by penicillin-binding protein target, spectrum of activity, pharmacokinetics, and resistance mechanisms.",
              "batch": 2,
              "stem": "A 61-year-old man with an intra-abdominal infection is being considered for carbapenem therapy, and coverage of Pseudomonas aeruginosa is required. Which of the following beta-lactams lacks activity against Pseudomonas aeruginosa and Acinetobacter baumannii?",
              "choices": {
                "A": "Meropenem",
                "B": "Ertapenem",
                "C": "Imipenem",
                "D": "Doripenem",
                "E": "Cefepime"
              },
              "correct": "B",
              "explanation": "Carbapenems possess the broadest spectrum of the beta-lactams, covering Gram-positive cocci (not MRSA or Enterococcus faecium), Gram-negative rods, and anaerobes. All carbapenems except ertapenem cover Pseudomonas aeruginosa and Acinetobacter baumannii. Meropenem covers Pseudomonas aeruginosa and Acinetobacter baumannii. Imipenem covers Pseudomonas aeruginosa and Acinetobacter baumannii. Doripenem covers Pseudomonas aeruginosa and Acinetobacter baumannii. Cefepime covers Pseudomonas aeruginosa. Sources: Critical Care SDL 04 notes (carbapenems).",
              "boardPrep": "Step 1: ertapenem does not cover Pseudomonas aeruginosa. COMLEX: when Pseudomonas coverage is needed, ertapenem is not an appropriate carbapenem.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Meropenem covers Pseudomonas aeruginosa and Acinetobacter baumannii.",
                "C": "Imipenem covers Pseudomonas aeruginosa and Acinetobacter baumannii.",
                "D": "Doripenem covers Pseudomonas aeruginosa and Acinetobacter baumannii.",
                "E": "Cefepime covers Pseudomonas aeruginosa."
              }
            },
            {
              "id": "sdl04_q19",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for empiric beta-lactam selection in a focused infection vignette using likely pathogen, infection site, severity, and resistance risk.",
              "batch": 2,
              "stem": "A 47-year-old woman with pneumonia develops fever, neck stiffness, and confusion, and cerebrospinal fluid findings support bacterial meningitis. Which of the following best explains why an intravenous third-generation cephalosporin such as ceftriaxone is selected for empiric therapy?",
              "choices": {
                "A": "It is cleared by the kidneys and reaches high concentrations in the urine and bladder",
                "B": "It covers Listeria monocytogenes, a cause of meningitis in older adults and neonates",
                "C": "It penetrates inflamed meninges and covers most penicillin-non-susceptible pneumococci",
                "D": "It binds PBP2a and covers methicillin-resistant Staphylococcus aureus in the meninges",
                "E": "It resists hydrolysis by extended-spectrum beta-lactamases produced by Gram-negative rods"
              },
              "correct": "C",
              "explanation": "An intravenous third-generation cephalosporin, ceftriaxone or cefotaxime, is selected for suspected bacterial meningitis because both penetrate inflamed meninges well and retain activity against most penicillin-non-susceptible pneumococci and meningococci. Urinary concentrations do not explain the choice of ceftriaxone for meningitis, which depends on penetration into the meninges. Cephalosporins lack activity against Listeria monocytogenes. Ceftriaxone does not bind PBP2a and does not cover methicillin-resistant Staphylococcus aureus. Third-generation cephalosporins are hydrolyzed by extended-spectrum beta-lactamases. Sources: Critical Care SDL 04 notes (severity and resistance risk).",
              "boardPrep": "Step 1: ceftriaxone and cefotaxime penetrate inflamed meninges and are used for bacterial meningitis. COMLEX: empiric meningitis therapy must cover resistant pneumococci.",
              "crossRef": "📎 SDL 5 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Urinary concentrations do not explain the choice of ceftriaxone for meningitis, which depends on penetration into the meninges.",
                "B": "Cephalosporins lack activity against Listeria monocytogenes.",
                "D": "Ceftriaxone does not bind PBP2a and does not cover methicillin-resistant Staphylococcus aureus.",
                "E": "Third-generation cephalosporins are hydrolyzed by extended-spectrum beta-lactamases."
              }
            },
            {
              "id": "sdl04_q20",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for empiric beta-lactam selection in a focused infection vignette using likely pathogen, infection site, severity, and resistance risk.",
              "batch": 2,
              "stem": "A 33-year-old man with suspected bacterial meningitis and sepsis needs ceftriaxone. Years ago he developed a rash after amoxicillin, without anaphylaxis, mucosal erosions, or skin detachment. Which of the following best explains why ceftriaxone can still be given?",
              "choices": {
                "A": "A history of penicillin rash means the patient is not allergic to penicillins or cephalosporins",
                "B": "Cephalosporins share no structural features with penicillins, including the beta-lactam ring",
                "C": "Cross-reactivity with penicillins is lowest with first-generation cephalosporins",
                "D": "Cross-reactivity between penicillins and third-generation cephalosporins is very low",
                "E": "Meningitis with sepsis can be treated with oral antibiotics if allergy is a concern"
              },
              "correct": "D",
              "explanation": "Aminopenicillins frequently cause non-IgE-mediated rashes, and this patient's remote rash lacks features of anaphylaxis, Stevens-Johnson syndrome, or toxic epidermal necrolysis. Cross-reactivity between penicillins and third-generation cephalosporins is very low, about 1% overall, so the life-threatening nature of meningitis and sepsis justifies administering ceftriaxone rather than substituting a less reliable regimen. A remote rash does not prove the absence of allergy, but its lack of severe features and the low cross-reactivity of third-generation cephalosporins support giving ceftriaxone. Cephalosporins share the beta-lactam ring with penicillins. Cross-reactivity with penicillins is highest with first-generation cephalosporins and lowest with third- and fourth-generation agents. Bacterial meningitis with sepsis requires intravenous bactericidal therapy, not oral antibiotics. Sources: Critical Care SDL 04 notes (allergy history assessment).",
              "boardPrep": "Step 1: a remote, mild penicillin rash does not preclude a third-generation cephalosporin. COMLEX: the severity of the prior reaction and the generation of the cephalosporin both inform allergy decisions.",
              "crossRef": "📎 SDL 5 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "A remote rash does not prove the absence of allergy, but its lack of severe features and the low cross-reactivity of third-generation cephalosporins support giving ceftriaxone.",
                "B": "Cephalosporins share the beta-lactam ring with penicillins.",
                "C": "Cross-reactivity with penicillins is highest with first-generation cephalosporins and lowest with third- and fourth-generation agents.",
                "E": "Bacterial meningitis with sepsis requires intravenous bactericidal therapy, not oral antibiotics."
              }
            },
            {
              "id": "sdl04_q21",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for empiric beta-lactam selection in a focused infection vignette using likely pathogen, infection site, severity, and resistance risk.",
              "batch": 2,
              "stem": "A 59-year-old woman has lobar pneumonia and then develops headache, confusion, and hypotension. Lumbar puncture is planned for suspected bacterial meningitis. Which of the following requirements must the empiric antimicrobial regimen meet because of the suspected site of infection?",
              "choices": {
                "A": "Achieve high concentrations in the urine and bladder wall",
                "B": "Achieve high concentrations within the lumen of the colon",
                "C": "Achieve bactericidal concentrations in bone and joint fluid",
                "D": "Achieve high concentrations on the surface of the skin",
                "E": "Achieve bactericidal concentrations across the blood-brain barrier"
              },
              "correct": "E",
              "explanation": "Community-acquired pneumonia plus meningitis requires a regimen that achieves bactericidal concentrations across the blood-brain barrier into inflamed meninges. High urinary concentrations do not address infection of the meninges. High concentrations in the colonic lumen do not address infection of the meninges. Concentrations in bone and joint fluid do not address infection of the meninges. Concentrations on the skin surface do not address infection of the meninges. Sources: Critical Care SDL 04 notes (likely pathogens and site of infection).",
              "boardPrep": "Step 1: antibiotics for meningitis must reach bactericidal levels in the cerebrospinal fluid. COMLEX: the site of infection determines whether an antibiotic must cross the blood-brain barrier.",
              "crossRef": "📎 SDL 5 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "High urinary concentrations do not address infection of the meninges.",
                "B": "High concentrations in the colonic lumen do not address infection of the meninges.",
                "C": "Concentrations in bone and joint fluid do not address infection of the meninges.",
                "D": "Concentrations on the skin surface do not address infection of the meninges."
              }
            },
            {
              "id": "sdl04_q22",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Relate renal or hepatic function, CNS penetration, allergy history, and concomitant medications to beta-lactam exposure, toxicity, and dose adjustment.",
              "batch": 2,
              "stem": "A 71-year-old man with a creatinine clearance of 18 mL/min (reference range: 90–140 mL/min) develops a seizure while receiving high-dose intravenous imipenem-cilastatin. Which of the following best explains his risk of this adverse effect?",
              "choices": {
                "A": "Cilastatin accumulation causing direct neuronal excitation",
                "B": "Biliary sludging causing secondary brain injury",
                "C": "A disulfiram-like reaction causing metabolic encephalopathy",
                "D": "Beta-lactam accumulation causing dose-related neurotoxicity",
                "E": "Drug-induced Clostridioides difficile infection causing delirium"
              },
              "correct": "D",
              "explanation": "In renal insufficiency, beta-lactam clearance falls and the drug can accumulate, causing dose-related neurotoxicity such as seizures. This risk is especially high with imipenem at doses above 2 g/day or in renal impairment. Cilastatin is co-administered to block renal dehydropeptidase I degradation of imipenem and is not the cause of the seizure. Biliary sludging is associated with ceftriaxone, not with imipenem neurotoxicity. Disulfiram-like reactions occur with cefotetan plus alcohol, not seizures from imipenem. Clostridioides difficile infection causes colitis, not the seizure seen with imipenem accumulation. Sources: Critical Care SDL 04 notes (renal function and neurotoxicity).",
              "boardPrep": "Step 1: imipenem can cause seizures, especially at high doses or when renal function is reduced. COMLEX: reduced kidney function raises beta-lactam levels and the risk of neurotoxicity.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Cilastatin is co-administered to block renal dehydropeptidase I degradation of imipenem and is not the cause of the seizure.",
                "B": "Biliary sludging is associated with ceftriaxone, not with imipenem neurotoxicity.",
                "C": "Disulfiram-like reactions occur with cefotetan plus alcohol, not seizures from imipenem.",
                "E": "Clostridioides difficile infection causes colitis, not the seizure seen with imipenem accumulation."
              }
            },
            {
              "id": "sdl04_q23",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Relate renal or hepatic function, CNS penetration, allergy history, and concomitant medications to beta-lactam exposure, toxicity, and dose adjustment.",
              "batch": 2,
              "stem": "A 24-year-old woman with a history of penicillin allergy needs a cephalosporin. Which of the following structural features determines cross-reactivity between penicillins and cephalosporins?",
              "choices": {
                "A": "Presence of the beta-lactam ring shared by the two drugs",
                "B": "Presence of the thiazolidine ring in the penicillin",
                "C": "Similarity of the R1 side chains of the two drugs",
                "D": "Presence of the dihydrothiazine ring in the cephalosporin",
                "E": "Similarity of the substitutions at the 3-position"
              },
              "correct": "C",
              "explanation": "Cross-reactivity between penicillins and cephalosporins is driven by R1 side-chain similarity rather than the beta-lactam ring itself. Cross-reactivity between penicillins and cephalosporins is driven by R1 side-chain similarity rather than the beta-lactam ring itself. The thiazolidine ring of penicillins does not determine cross-reactivity with cephalosporins. The dihydrothiazine ring of cephalosporins does not determine cross-reactivity with penicillins. Substitutions at the 3-position of cephalosporins govern pharmacokinetics, not cross-reactivity with penicillins. Sources: Critical Care SDL 04 notes (allergy history).",
              "boardPrep": "Step 1: penicillin-cephalosporin cross-reactivity depends on side-chain similarity.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Cross-reactivity between penicillins and cephalosporins is driven by R1 side-chain similarity rather than the beta-lactam ring itself.",
                "B": "The thiazolidine ring of penicillins does not determine cross-reactivity with cephalosporins.",
                "D": "The dihydrothiazine ring of cephalosporins does not determine cross-reactivity with penicillins.",
                "E": "Substitutions at the 3-position of cephalosporins govern pharmacokinetics, not cross-reactivity with penicillins."
              }
            },
            {
              "id": "sdl04_q24",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Relate renal or hepatic function, CNS penetration, allergy history, and concomitant medications to beta-lactam exposure, toxicity, and dose adjustment.",
              "batch": 2,
              "stem": "A 66-year-old man takes probenecid for gout and is started on a penicillin for an infection. Which of the following mechanisms explains the rise in his serum penicillin concentration?",
              "choices": {
                "A": "Inhibition of renal tubular dehydropeptidase I",
                "B": "Competition at proximal tubular organic acid transporters",
                "C": "Increased biliary excretion of the penicillin",
                "D": "Displacement of the penicillin from plasma albumin",
                "E": "Increased absorption of the penicillin from the gut"
              },
              "correct": "B",
              "explanation": "Probenecid competes with beta-lactams at proximal renal tubular organic acid transporters, slowing renal secretion and elevating serum concentrations of penicillins and cephalosporins. Renal tubular dehydropeptidase I degrades imipenem and is inhibited by cilastatin, not by probenecid. Probenecid slows renal secretion rather than increasing biliary excretion. Probenecid acts at renal tubular transporters, not by displacing penicillin from plasma albumin. Probenecid raises penicillin levels by slowing renal secretion, not by increasing absorption from the gut. Sources: Critical Care SDL 04 notes (concomitant medications).",
              "boardPrep": "Step 1: probenecid blocks tubular secretion of penicillins and raises their serum levels. COMLEX: a drug that shares the organic acid transporter can prolong the exposure to a renally secreted beta-lactam.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Renal tubular dehydropeptidase I degrades imipenem and is inhibited by cilastatin, not by probenecid.",
                "C": "Probenecid slows renal secretion rather than increasing biliary excretion.",
                "D": "Probenecid acts at renal tubular transporters, not by displacing penicillin from plasma albumin.",
                "E": "Probenecid raises penicillin levels by slowing renal secretion, not by increasing absorption from the gut."
              }
            },
            {
              "id": "sdl04_q25",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret culture and susceptibility results to explain targeted beta-lactam selection based on bacterial resistance mechanisms.",
              "batch": 2,
              "stem": "A 50-year-old woman has a wound infection, and culture grows Staphylococcus aureus carrying the mecA gene. Which of the following beta-lactams retains activity against this isolate?",
              "choices": {
                "A": "Cefazolin",
                "B": "Nafcillin",
                "C": "Ceftriaxone",
                "D": "Ceftaroline",
                "E": "Meropenem"
              },
              "correct": "D",
              "explanation": "MRSA, which carries the mecA gene and expresses PBP2a, is resistant to all standard beta-lactams, including penicillins, cephalosporins, and carbapenems, except ceftaroline, which binds PBP2a. Targeted therapy typically uses vancomycin, daptomycin, or linezolid. Cefazolin is a standard beta-lactam and is not active against MRSA. Nafcillin is a standard beta-lactam and is not active against MRSA. Ceftriaxone is a standard beta-lactam and is not active against MRSA. Meropenem is a standard beta-lactam and is not active against MRSA. Sources: Critical Care SDL 04 notes (MRSA).",
              "boardPrep": "Step 1: ceftaroline is the beta-lactam active against MRSA because it binds PBP2a. COMLEX: mecA-positive Staphylococcus aureus resists standard beta-lactams.",
              "crossRef": "📎 SDL 5 → Obj 5",
              "isHighYield": true,
              "whyNot": {
                "A": "Cefazolin is a standard beta-lactam and is not active against MRSA.",
                "B": "Nafcillin is a standard beta-lactam and is not active against MRSA.",
                "C": "Ceftriaxone is a standard beta-lactam and is not active against MRSA.",
                "E": "Meropenem is a standard beta-lactam and is not active against MRSA."
              }
            },
            {
              "id": "sdl04_q26",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret culture and susceptibility results to explain targeted beta-lactam selection based on bacterial resistance mechanisms.",
              "batch": 2,
              "stem": "An 82-year-old man has bacteremia caused by Enterobacter cloacae. The isolate is reported susceptible to ceftriaxone in vitro. Which of the following best explains why a third-generation cephalosporin should still be avoided?",
              "choices": {
                "A": "The isolate produces PBP2a, which has low affinity for third-generation cephalosporins",
                "B": "Therapy selects for AmpC hyperproduction and clinical failure",
                "C": "The isolate produces a metallo-beta-lactamase that hydrolyzes ceftriaxone",
                "D": "Ceftriaxone is excluded from Gram-negative bacteria by closed porin channels",
                "E": "Ceftriaxone is inactivated by the patient's biliary excretion"
              },
              "correct": "B",
              "explanation": "For inducible or constitutive AmpC producers such as Enterobacter, Citrobacter, and Serratia, third-generation cephalosporins should be avoided even if the isolate tests susceptible in vitro, because therapy selects for constitutive AmpC hyperproduction and clinical failure. Targeted choices include cefepime, which is stable to AmpC, or a carbapenem. PBP2a mediates methicillin resistance in MRSA, not AmpC resistance in Enterobacter. Metallo-beta-lactamase production is not the reason third-generation cephalosporins fail against Enterobacter. Porin entry does not explain why third-generation cephalosporins fail against AmpC-producing Enterobacter. Biliary excretion affects ceftriaxone clearance, not its activity against Enterobacter. Sources: Critical Care SDL 04 notes (AmpC producers).",
              "boardPrep": "Step 1: Enterobacter can develop AmpC-mediated resistance during third-generation cephalosporin therapy despite initial susceptibility. COMLEX: an in vitro susceptible result does not guarantee clinical success when the organism can hyperproduce AmpC.",
              "crossRef": "📎 SDL 5 → Obj 5",
              "isHighYield": true,
              "whyNot": {
                "A": "PBP2a mediates methicillin resistance in MRSA, not AmpC resistance in Enterobacter.",
                "C": "Metallo-beta-lactamase production is not the reason third-generation cephalosporins fail against Enterobacter.",
                "D": "Porin entry does not explain why third-generation cephalosporins fail against AmpC-producing Enterobacter.",
                "E": "Biliary excretion affects ceftriaxone clearance, not its activity against Enterobacter."
              }
            },
            {
              "id": "sdl04_q27",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Interpret culture and susceptibility results to explain targeted beta-lactam selection based on bacterial resistance mechanisms.",
              "batch": 2,
              "stem": "A 57-year-old woman has pyelonephritis with bacteremia. Blood cultures grow Escherichia coli that produces an extended-spectrum beta-lactamase. Which of the following is the drug class of choice for this serious infection?",
              "choices": {
                "A": "A carbapenem such as meropenem",
                "B": "Third-generation cephalosporins",
                "C": "Fourth-generation cephalosporins",
                "D": "Aminopenicillins",
                "E": "Natural penicillins"
              },
              "correct": "A",
              "explanation": "ESBL-producing Enterobacterales such as Escherichia coli and Klebsiella pneumoniae are resistant to penicillins, third-generation cephalosporins, and cefepime. Carbapenems such as meropenem and imipenem are the drugs of choice for serious ESBL infections. ESBL-producing Enterobacterales are resistant to third-generation cephalosporins. ESBL-producing Enterobacterales are resistant to cefepime, a fourth-generation cephalosporin. ESBL-producing Enterobacterales are resistant to penicillins, including aminopenicillins. ESBL-producing Enterobacterales are resistant to penicillins, including natural penicillins. Sources: Critical Care SDL 04 notes (ESBL-producing Enterobacterales).",
              "boardPrep": "Step 1: carbapenems are the drugs of choice for serious infections caused by ESBL-producing organisms. COMLEX: an ESBL-producing isolate rules out cephalosporins even when the illness began in the urinary tract.",
              "crossRef": "📎 SDL 5 → Obj 5",
              "isHighYield": true,
              "whyNot": {
                "B": "ESBL-producing Enterobacterales are resistant to third-generation cephalosporins.",
                "C": "ESBL-producing Enterobacterales are resistant to cefepime, a fourth-generation cephalosporin.",
                "D": "ESBL-producing Enterobacterales are resistant to penicillins, including aminopenicillins.",
                "E": "ESBL-producing Enterobacterales are resistant to penicillins, including natural penicillins."
              }
            },
            {
              "id": "sdl04_q28",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Explain how systemic infection may progress to sepsis and shock, and relate clinical and laboratory responses to the rationale for narrowing or changing antimicrobial therapy.",
              "batch": 2,
              "stem": "A 43-year-old man recovering from septic shock has culture results that allow his vancomycin and meropenem to be changed to match the identified organism. Which of the following forms of collateral damage is minimized by this de-escalation?",
              "choices": {
                "A": "Nephrotoxicity caused directly by the narrower targeted agent",
                "B": "Seizures caused directly by the narrower targeted agent",
                "C": "Drug antagonism between the agents in the empiric combination",
                "D": "Failure to cover the organism identified by the culture",
                "E": "Disruption of normal microbiota and selection of resistant organisms"
              },
              "correct": "E",
              "explanation": "De-escalation minimizes collateral damage, specifically disruption of normal microbiota, Clostridioides difficile colitis, and selection of multidrug-resistant organisms. It also reduces drug-specific toxicities, lowers healthcare costs, and avoids potential drug antagonism. De-escalation reduces drug-specific toxicities, but the collateral damage it minimizes is disruption of normal microbiota, Clostridioides difficile colitis, and selection of multidrug-resistant organisms. De-escalation reduces carbapenem-associated seizures as a drug-specific toxicity, whereas collateral damage refers to effects on microbiota and resistance. De-escalation avoids potential drug antagonism, but antagonism is not the collateral damage described for broad-spectrum therapy. De-escalation is based on confirmed susceptibility, so the targeted agent covers the identified organism. Sources: Critical Care SDL 04 notes (narrowing therapy).",
              "boardPrep": "Step 1: narrowing antibiotics limits disruption of normal flora, Clostridioides difficile infection, and selection of resistant organisms. COMLEX: de-escalation reduces harm from continued broad-spectrum therapy.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "De-escalation reduces drug-specific toxicities, but the collateral damage it minimizes is disruption of normal microbiota, Clostridioides difficile colitis, and selection of multidrug-resistant organisms.",
                "B": "De-escalation reduces carbapenem-associated seizures as a drug-specific toxicity, whereas collateral damage refers to effects on microbiota and resistance.",
                "C": "De-escalation avoids potential drug antagonism, but antagonism is not the collateral damage described for broad-spectrum therapy.",
                "D": "De-escalation is based on confirmed susceptibility, so the targeted agent covers the identified organism."
              }
            },
            {
              "id": "sdl04_q29",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Explain how systemic infection may progress to sepsis and shock, and relate clinical and laboratory responses to the rationale for narrowing or changing antimicrobial therapy.",
              "batch": 2,
              "stem": "A 69-year-old woman with sepsis was started on empiric ceftriaxone. Blood cultures now grow Escherichia coli that produces an extended-spectrum beta-lactamase and is resistant to ceftriaxone. Her fever persists. Which of the following is the appropriate change in therapy?",
              "choices": {
                "A": "Continue ceftriaxone until the fever resolves and cultures clear",
                "B": "Switch therapy to oral amoxicillin until susceptibility results return",
                "C": "Switch promptly to an active targeted agent based on susceptibility results",
                "D": "Stop antibiotics because resistance to ceftriaxone makes treatment futile",
                "E": "Add a second third-generation cephalosporin to the ceftriaxone regimen"
              },
              "correct": "C",
              "explanation": "If cultures isolate an organism resistant to the empiric regimen, such as ESBL-producing Escherichia coli or carbapenemase-producing CRE, therapy must be promptly switched to an active targeted agent based on susceptibility results. Continuing ceftriaxone is inappropriate because the isolate is resistant to it. Narrowing to oral amoxicillin is inappropriate because ESBL-producing Escherichia coli is resistant to penicillins. Resistance to the empiric regimen calls for a switch to an active agent, not stopping treatment. Adding another third-generation cephalosporin does not treat an isolate resistant to that class. Sources: Critical Care SDL 04 notes (changing or escalating therapy).",
              "boardPrep": "Step 1: an isolate resistant to the empiric antibiotic requires a prompt switch to an active agent. COMLEX: culture results showing resistance are a reason to escalate or change therapy rather than continue it.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Continuing ceftriaxone is inappropriate because the isolate is resistant to it.",
                "B": "Narrowing to oral amoxicillin is inappropriate because ESBL-producing Escherichia coli is resistant to penicillins.",
                "D": "Resistance to the empiric regimen calls for a switch to an active agent, not stopping treatment.",
                "E": "Adding another third-generation cephalosporin does not treat an isolate resistant to that class."
              }
            },
            {
              "id": "sdl04_q30",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Explain how systemic infection may progress to sepsis and shock, and relate clinical and laboratory responses to the rationale for narrowing or changing antimicrobial therapy.",
              "batch": 2,
              "stem": "A 35-year-old man with sepsis remains febrile and hemodynamically unstable after several days of empiric antibiotics, and final susceptibility results are still pending. Which of the following responses to his clinical course is most appropriate?",
              "choices": {
                "A": "Change therapy because persistent fever and instability can require escalation",
                "B": "Continue the current regimen unchanged until discharge from the hospital",
                "C": "Narrow therapy to a single oral agent while results are pending",
                "D": "Stop antibiotics and observe for spontaneous recovery of hemodynamic stability",
                "E": "Reduce the antibiotic doses to limit toxicity during the persistent illness"
              },
              "correct": "A",
              "explanation": "If fever and hemodynamic instability persist, therapy must be promptly changed. Continuing the current regimen unchanged is not appropriate when fever and hemodynamic instability persist. Narrowing therapy to a single oral agent is not appropriate while the patient remains febrile and unstable. Stopping antibiotics is not appropriate for a patient with persistent fever and hemodynamic instability. Reducing antibiotic doses does not address persistent fever and hemodynamic instability. Sources: Critical Care SDL 04 notes (changing or escalating therapy).",
              "boardPrep": "Step 1: persistent fever and instability during sepsis prompt reassessment and possible escalation of antibiotics. COMLEX: failure to improve clinically is a reason to change antimicrobial therapy.",
              "crossRef": "📎 SDL 3 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Continuing the current regimen unchanged is not appropriate when fever and hemodynamic instability persist.",
                "C": "Narrowing therapy to a single oral agent is not appropriate while the patient remains febrile and unstable.",
                "D": "Stopping antibiotics is not appropriate for a patient with persistent fever and hemodynamic instability.",
                "E": "Reducing antibiotic doses does not address persistent fever and hemodynamic instability."
              }
            }
          ]
        },
        {
          "sdlNumber": 5,
          "title": "SDL 5 — Infectious Disease - Tetracyclines, Macrolides, Clindamycin, and Oxazolidinones",
          "questions": [
            {
              "id": "sdl05_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify tetracyclines, macrolides, clindamycin, chloramphenicol, streptogramins, and oxazolidinones by ribosomal target, bacteriostatic or bactericidal activity, and antimicrobial spectrum.",
              "batch": 1,
              "stem": "A 24-year-old man is started on doxycycline. Which of the following ribosomal actions accounts for the antibacterial effect of the tetracyclines?",
              "choices": {
                "A": "Binding to the 50S subunit and inhibiting translocation of the peptide chain",
                "B": "Binding to the 50S subunit and inhibiting peptidyl transferase",
                "C": "Binding to the 30S subunit and blocking attachment of aminoacyl-tRNA",
                "D": "Binding to the 50S subunit and preventing 70S initiation complex formation",
                "E": "Binding to bacterial RNA polymerase and blocking messenger RNA synthesis"
              },
              "correct": "C",
              "explanation": "Tetracyclines bind reversibly to the 16S rRNA of the 30S ribosomal subunit, blocking attachment of incoming aminoacyl-tRNA to the acceptor site on the mRNA-ribosome complex. Tetracyclines are bacteriostatic. Inhibiting translocation of the peptide chain is not the action of the tetracyclines. Inhibiting peptidyl transferase is not the action of the tetracyclines. Preventing formation of the 70S initiation complex is not the action of the tetracyclines. Inhibiting bacterial RNA polymerase is the action of fidaxomicin, not of the tetracyclines. Sources: Critical Care SDL 05 notes (tetracyclines, ribosomal target).",
              "boardPrep": "Step 1: tetracyclines act on the 30S subunit and block aminoacyl-tRNA binding. COMLEX: most protein-synthesis inhibitors are bacteriostatic and rely on host defenses to clear the infection.",
              "crossRef": "📎 SDL 4 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Inhibiting translocation of the peptide chain is not the action of the tetracyclines.",
                "B": "Inhibiting peptidyl transferase is not the action of the tetracyclines.",
                "D": "Preventing formation of the 70S initiation complex is not the action of the tetracyclines.",
                "E": "Inhibiting bacterial RNA polymerase is the action of fidaxomicin, not of the tetracyclines."
              }
            },
            {
              "id": "sdl05_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify tetracyclines, macrolides, clindamycin, chloramphenicol, streptogramins, and oxazolidinones by ribosomal target, bacteriostatic or bactericidal activity, and antimicrobial spectrum.",
              "batch": 1,
              "stem": "A 37-year-old woman is treated with azithromycin. Which of the following describes the ribosomal target and action of the macrolides?",
              "choices": {
                "A": "Binding to the 30S subunit and blocking aminoacyl-tRNA attachment",
                "B": "Binding to the 30S subunit and inhibiting initiation of translation",
                "C": "Binding to the 50S subunit and preventing 70S initiation complex formation",
                "D": "Binding to the 50S subunit and inhibiting translocation",
                "E": "Binding to the 40S subunit and blocking messenger RNA decoding"
              },
              "correct": "D",
              "explanation": "Macrolides bind reversibly to the 50S ribosomal subunit, at a site identical or adjacent to clindamycin and chloramphenicol, inhibiting translocation and peptide bond formation. They are generally bacteriostatic, though they may be bactericidal at higher concentrations. Binding to the 30S subunit and blocking aminoacyl-tRNA attachment is not the action of the macrolides. Macrolides bind the 50S subunit, not the 30S subunit. Preventing formation of the 70S initiation complex is not the action of the macrolides. Bacterial ribosomes have 30S and 50S subunits, and macrolides do not act on the mammalian 40S subunit. Sources: Critical Care SDL 05 notes (macrolides, ribosomal target).",
              "boardPrep": "Step 1: macrolides bind the 50S subunit and block translocation. COMLEX: macrolides, clindamycin, and chloramphenicol act at identical or adjacent sites on the 50S subunit.",
              "crossRef": "📎 SDL 4 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Binding to the 30S subunit and blocking aminoacyl-tRNA attachment is not the action of the macrolides.",
                "B": "Macrolides bind the 50S subunit, not the 30S subunit.",
                "C": "Preventing formation of the 70S initiation complex is not the action of the macrolides.",
                "E": "Bacterial ribosomes have 30S and 50S subunits, and macrolides do not act on the mammalian 40S subunit."
              }
            },
            {
              "id": "sdl05_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify tetracyclines, macrolides, clindamycin, chloramphenicol, streptogramins, and oxazolidinones by ribosomal target, bacteriostatic or bactericidal activity, and antimicrobial spectrum.",
              "batch": 1,
              "stem": "A 46-year-old man receives linezolid. Which of the following best describes how oxazolidinones inhibit bacterial protein synthesis?",
              "choices": {
                "A": "Binding the 16S rRNA of the 30S subunit and blocking aminoacyl-tRNA attachment",
                "B": "Binding the macrolide site on the 50S subunit and inhibiting translocation",
                "C": "Binding the 50S subunit and inhibiting peptidyl transferase activity",
                "D": "Binding the 30S subunit and causing misreading of the genetic code",
                "E": "Binding the unique 23S rRNA site and preventing 70S initiation complex formation"
              },
              "correct": "E",
              "explanation": "Oxazolidinones bind to a unique site on the 23S rRNA of the 50S subunit, preventing formation of the functional 70S initiation complex. They are primarily bacteriostatic, though linezolid is bactericidal against streptococci. Binding the 16S rRNA of the 30S subunit is not the action of the oxazolidinones. Oxazolidinones bind a unique site on the 23S rRNA rather than the macrolide binding site. Inhibiting peptidyl transferase is not the action of the oxazolidinones. Causing misreading of the genetic code is not the mechanism of the oxazolidinones, which prevent formation of the 70S initiation complex. Sources: Critical Care SDL 05 notes (oxazolidinones, ribosomal target).",
              "boardPrep": "Step 1: linezolid binds a unique 23S rRNA site and blocks formation of the 70S initiation complex. COMLEX: because the oxazolidinone binding site is unique, resistance to other protein-synthesis inhibitors does not confer cross-resistance.",
              "crossRef": "📎 SDL 4 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Binding the 16S rRNA of the 30S subunit is not the action of the oxazolidinones.",
                "B": "Oxazolidinones bind a unique site on the 23S rRNA rather than the macrolide binding site.",
                "C": "Inhibiting peptidyl transferase is not the action of the oxazolidinones.",
                "D": "Causing misreading of the genetic code is not the mechanism of the oxazolidinones, which prevent formation of the 70S initiation complex."
              }
            },
            {
              "id": "sdl05_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate drug absorption, tissue distribution, elimination, and resistance mechanisms to the clinical use of protein-synthesis inhibitors.",
              "batch": 1,
              "stem": "A 29-year-old woman takes tetracycline with a glass of milk and an antacid. Which of the following explains why this reduces the absorption of tetracycline?",
              "choices": {
                "A": "Multivalent cations form nonabsorbable chelates with tetracycline",
                "B": "Milk and antacids raise gastric pH and degrade tetracycline",
                "C": "Calcium in milk induces hepatic enzymes that clear tetracycline",
                "D": "Antacids speed gastric emptying and shorten absorption time",
                "E": "Dairy proteins bind tetracycline in plasma and trap it in tissues"
              },
              "correct": "A",
              "explanation": "Multivalent cations (Ca2+, Mg2+, Fe2+, Al3+) in dairy, antacids, or iron supplements form nonabsorbable chelates with tetracyclines. Tetracycline and omadacycline must be taken on an empty stomach, whereas absorption of doxycycline and minocycline is unaffected by food or dairy. The reduced absorption comes from chelation by multivalent cations, not from degradation caused by a rise in gastric pH. Calcium in milk reduces tetracycline absorption by chelation in the gut, not by inducing hepatic enzymes. Antacids reduce tetracycline absorption by forming nonabsorbable chelates, not by speeding gastric emptying. Chelation occurs in the gut before absorption, not by binding of tetracycline to plasma proteins. Sources: Critical Care SDL 05 notes (tetracycline absorption).",
              "boardPrep": "Step 1: calcium, magnesium, iron, and aluminum chelate tetracyclines and reduce their absorption. COMLEX: tetracycline should be separated from dairy products, antacids, and iron supplements.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "The reduced absorption comes from chelation by multivalent cations, not from degradation caused by a rise in gastric pH.",
                "C": "Calcium in milk reduces tetracycline absorption by chelation in the gut, not by inducing hepatic enzymes.",
                "D": "Antacids reduce tetracycline absorption by forming nonabsorbable chelates, not by speeding gastric emptying.",
                "E": "Chelation occurs in the gut before absorption, not by binding of tetracycline to plasma proteins."
              }
            },
            {
              "id": "sdl05_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate drug absorption, tissue distribution, elimination, and resistance mechanisms to the clinical use of protein-synthesis inhibitors.",
              "batch": 1,
              "stem": "A 53-year-old man receives a 5-day course of azithromycin for community-acquired pneumonia. Which of the following pharmacokinetic properties of azithromycin supports once-daily dosing and a short course?",
              "choices": {
                "A": "A small volume of distribution and an elimination half-life of about 2 hours",
                "B": "A large volume of distribution and an elimination half-life of about 68 hours",
                "C": "Rapid renal excretion that keeps tissue levels below serum levels",
                "D": "High concentrations in the brain and cerebrospinal fluid",
                "E": "Conversion to an active metabolite that is cleared by the kidneys"
              },
              "correct": "B",
              "explanation": "Azithromycin exhibits a massive volume of distribution, with tissue levels 10- to 100-fold higher than serum, and an elimination half-life of about 68 hours, enabling once-daily dosing and short regimens such as 5 days for community-acquired pneumonia or a single 1-g dose for chlamydia. Azithromycin has a massive volume of distribution and a long half-life of about 68 hours, not a small volume of distribution and a short half-life. Azithromycin is excreted primarily in bile, and its tissue levels are 10- to 100-fold higher than serum levels. Macrolides distribute widely except into the brain and cerebrospinal fluid. An active metabolite cleared by the kidneys describes clarithromycin, not azithromycin. Sources: Critical Care SDL 05 notes (macrolide distribution).",
              "boardPrep": "Step 1: azithromycin concentrates in tissues and has a long half-life, which allows short courses. COMLEX: a long tissue half-life lets a drug keep acting after the last dose.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Azithromycin has a massive volume of distribution and a long half-life of about 68 hours, not a small volume of distribution and a short half-life.",
                "C": "Azithromycin is excreted primarily in bile, and its tissue levels are 10- to 100-fold higher than serum levels.",
                "D": "Macrolides distribute widely except into the brain and cerebrospinal fluid.",
                "E": "An active metabolite cleared by the kidneys describes clarithromycin, not azithromycin."
              }
            },
            {
              "id": "sdl05_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate drug absorption, tissue distribution, elimination, and resistance mechanisms to the clinical use of protein-synthesis inhibitors.",
              "batch": 1,
              "stem": "A 61-year-old woman has a staphylococcal infection, and the isolate is resistant to erythromycin because of 23S rRNA methylation. Which of the following patterns of cross-resistance is expected with macrolide-inducible or constitutive MLS-B resistance?",
              "choices": {
                "A": "Cross-resistance to linezolid and tedizolid",
                "B": "Cross-resistance to doxycycline and minocycline",
                "C": "Cross-resistance to vancomycin and daptomycin",
                "D": "Cross-resistance to clindamycin and streptogramin B",
                "E": "Cross-resistance to chloramphenicol through acetyltransferase"
              },
              "correct": "D",
              "explanation": "Macrolide resistance is driven by active efflux, esterase hydrolysis in Enterobacterales, and 23S rRNA methylation. Constitutive or macrolide-inducible MLS-B resistance confers cross-resistance to clindamycin and streptogramin B. Oxazolidinone resistance is due to 23S rRNA binding-site mutations, with no cross-resistance to other classes. Tetracycline resistance is mediated by efflux, ribosomal protection, and enzymatic inactivation, not by MLS-B methylation. Vancomycin and daptomycin are not affected by MLS-B methylation. Chloramphenicol resistance is not caused by MLS-B methylation. Sources: Critical Care SDL 05 notes (macrolide resistance).",
              "boardPrep": "Step 1: MLS-B methylation of 23S rRNA causes cross-resistance among macrolides, clindamycin, and streptogramin B. COMLEX: an erythromycin-resistant Gram-positive isolate may also resist clindamycin.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Oxazolidinone resistance is due to 23S rRNA binding-site mutations, with no cross-resistance to other classes.",
                "B": "Tetracycline resistance is mediated by efflux, ribosomal protection, and enzymatic inactivation, not by MLS-B methylation.",
                "C": "Vancomycin and daptomycin are not affected by MLS-B methylation.",
                "E": "Chloramphenicol resistance is not caused by MLS-B methylation."
              }
            },
            {
              "id": "sdl05_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain antibiotic selection for atypical pneumonia, tick-borne disease, chlamydial infection, anaerobic infection, MRSA, or vancomycin-resistant enterococcal infection using mechanisms and spectrum.",
              "batch": 1,
              "stem": "A 32-year-old man has a gradual onset of cough, and testing supports pneumonia caused by Mycoplasma pneumoniae. Which of the following best explains why a macrolide or doxycycline is preferred over a beta-lactam for this infection?",
              "choices": {
                "A": "Mycoplasma lacks a cell wall targeted by beta-lactams",
                "B": "Mycoplasma has a thick cell wall that excludes beta-lactams",
                "C": "Mycoplasma produces beta-lactamases that inactivate beta-lactams",
                "D": "Mycoplasma depends on cell wall synthesis that macrolides block",
                "E": "Mycoplasma has an outer membrane that doxycycline disrupts"
              },
              "correct": "A",
              "explanation": "In atypical pneumonia caused by Mycoplasma pneumoniae, Chlamydia pneumoniae, or Legionella pneumophila, beta-lactams are ineffective because these pathogens lack a cell wall (Mycoplasma) or replicate intracellularly (Chlamydia, Legionella). Azithromycin, clarithromycin, erythromycin, and doxycycline are preferred because they inhibit 50S or 30S protein synthesis and concentrate inside respiratory tissues and phagocytes. Mycoplasma lacks a cell wall, so it does not have a thick cell wall. Beta-lactams are ineffective against Mycoplasma because it lacks a cell wall, not because of beta-lactamases. Macrolides inhibit protein synthesis and do not act on cell wall synthesis. Doxycycline inhibits 30S protein synthesis rather than disrupting an outer membrane. Sources: Critical Care SDL 05 notes (atypical pneumonia).",
              "boardPrep": "Step 1: atypical pneumonia is treated with a macrolide or doxycycline, not a beta-lactam. COMLEX: an antibiotic must reach a target the pathogen actually has.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Mycoplasma lacks a cell wall, so it does not have a thick cell wall.",
                "C": "Beta-lactams are ineffective against Mycoplasma because it lacks a cell wall, not because of beta-lactamases.",
                "D": "Macrolides inhibit protein synthesis and do not act on cell wall synthesis.",
                "E": "Doxycycline inhibits 30S protein synthesis rather than disrupting an outer membrane."
              }
            },
            {
              "id": "sdl05_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain antibiotic selection for atypical pneumonia, tick-borne disease, chlamydial infection, anaerobic infection, MRSA, or vancomycin-resistant enterococcal infection using mechanisms and spectrum.",
              "batch": 1,
              "stem": "A 48-year-old woman develops fever, headache, and a rash that began on her wrists and ankles after a tick bite, and Rocky Mountain spotted fever is diagnosed. Which of the following is the first-line antibiotic for this patient?",
              "choices": {
                "A": "Clindamycin",
                "B": "Linezolid",
                "C": "Azithromycin",
                "D": "Quinupristin-dalfopristin",
                "E": "Doxycycline"
              },
              "correct": "E",
              "explanation": "Doxycycline is first-line for Rocky Mountain spotted fever (Rickettsia rickettsii) and early Lyme disease (Borrelia burgdorferi) because it inhibits 30S ribosomal translation in intracellular rickettsiae and spirochetes and has near-complete oral absorption. Clindamycin is used with other antiparasitic agents for babesiosis, not as first-line therapy for Rocky Mountain spotted fever. Linezolid is used for Gram-positive infections such as MRSA, not as first-line therapy for Rocky Mountain spotted fever. Azithromycin is an alternative for chlamydial infection, not the first-line drug for Rocky Mountain spotted fever. Quinupristin-dalfopristin is not first-line therapy for Rocky Mountain spotted fever. Sources: Critical Care SDL 05 notes (tick-borne disease).",
              "boardPrep": "Step 1: doxycycline is first-line for Rocky Mountain spotted fever, including in children. COMLEX: a tick-borne rickettsial illness is treated with doxycycline.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Clindamycin is used with other antiparasitic agents for babesiosis, not as first-line therapy for Rocky Mountain spotted fever.",
                "B": "Linezolid is used for Gram-positive infections such as MRSA, not as first-line therapy for Rocky Mountain spotted fever.",
                "C": "Azithromycin is an alternative for chlamydial infection, not the first-line drug for Rocky Mountain spotted fever.",
                "D": "Quinupristin-dalfopristin is not first-line therapy for Rocky Mountain spotted fever."
              }
            },
            {
              "id": "sdl05_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain antibiotic selection for atypical pneumonia, tick-borne disease, chlamydial infection, anaerobic infection, MRSA, or vancomycin-resistant enterococcal infection using mechanisms and spectrum.",
              "batch": 1,
              "stem": "A 21-year-old man has urethritis caused by Chlamydia trachomatis. Which of the following regimens is preferred for this infection?",
              "choices": {
                "A": "Clindamycin 300 mg orally 4 times a day for 1 week",
                "B": "Doxycycline 100 mg orally twice daily for 7 days",
                "C": "Linezolid 600 mg orally twice daily for 7 days",
                "D": "Chloramphenicol 500 mg orally 4 times a day for 1 week",
                "E": "Quinupristin-dalfopristin intravenously three times daily for 7 days"
              },
              "correct": "B",
              "explanation": "For chlamydial infection, doxycycline 100 mg orally twice daily for 7 days is preferred, and azithromycin as a single 1-g oral dose is an effective alternative, because both penetrate host cells to block intracellular bacterial protein synthesis. Clindamycin is used for anaerobic infections and susceptible MRSA skin infections, not as preferred therapy for chlamydial urethritis. Linezolid is used for Gram-positive infections such as MRSA and VRE, not for chlamydial urethritis. Chloramphenicol is not the preferred treatment for chlamydial urethritis. Quinupristin-dalfopristin is not preferred therapy for chlamydial urethritis. Sources: Critical Care SDL 05 notes (chlamydial infection).",
              "boardPrep": "Step 1: doxycycline for 7 days is preferred for chlamydial infection. COMLEX: drugs used for chlamydia must penetrate host cells to reach the organism.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Clindamycin is used for anaerobic infections and susceptible MRSA skin infections, not as preferred therapy for chlamydial urethritis.",
                "C": "Linezolid is used for Gram-positive infections such as MRSA and VRE, not for chlamydial urethritis.",
                "D": "Chloramphenicol is not the preferred treatment for chlamydial urethritis.",
                "E": "Quinupristin-dalfopristin is not preferred therapy for chlamydial urethritis."
              }
            },
            {
              "id": "sdl05_q10",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict contraindications, adverse effects, interactions, and dose considerations using pregnancy status, renal or hepatic function, and QT-prolongation risk.",
              "batch": 1,
              "stem": "A 27-year-old woman who is 20 weeks pregnant needs treatment for an infection that would usually be treated with doxycycline. Which of the following best explains why tetracyclines are contraindicated in pregnancy?",
              "choices": {
                "A": "They cause gray baby syndrome because the fetus glucuronidates drugs poorly",
                "B": "They prolong the fetal QT interval and cause torsades de pointes",
                "C": "They cause irreversible aplastic anemia in the developing fetus",
                "D": "They inhibit fetal monoamine oxidase and cause serotonin syndrome",
                "E": "They chelate calcium and deposit in fetal bones and teeth"
              },
              "correct": "E",
              "explanation": "Tetracyclines and tigecycline are contraindicated in pregnancy and young children because they cross the placenta, chelate calcium, and deposit in fetal bones and teeth, causing permanent tooth discoloration, enamel hypoplasia, and stunted bone growth. They also carry a risk of maternal hepatotoxicity at high doses. Gray baby syndrome is not the reason tetracyclines are contraindicated in pregnancy. QT prolongation is an effect of macrolides, not the reason tetracyclines are contraindicated in pregnancy. Aplastic anemia is an idiosyncratic effect of chloramphenicol, not the reason tetracyclines are contraindicated in pregnancy. Monoamine oxidase inhibition is not the reason tetracyclines are contraindicated in pregnancy. Sources: Critical Care SDL 05 notes (pregnancy status).",
              "boardPrep": "Step 1: tetracyclines discolor developing teeth and impair bone growth, so they are avoided in pregnancy and young children. COMLEX: a pregnant patient who needs doxycycline is usually switched to another class.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Gray baby syndrome is not the reason tetracyclines are contraindicated in pregnancy.",
                "B": "QT prolongation is an effect of macrolides, not the reason tetracyclines are contraindicated in pregnancy.",
                "C": "Aplastic anemia is an idiosyncratic effect of chloramphenicol, not the reason tetracyclines are contraindicated in pregnancy.",
                "D": "Monoamine oxidase inhibition is not the reason tetracyclines are contraindicated in pregnancy."
              }
            },
            {
              "id": "sdl05_q11",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict contraindications, adverse effects, interactions, and dose considerations using pregnancy status, renal or hepatic function, and QT-prolongation risk.",
              "batch": 1,
              "stem": "A 3-day-old neonate born at term develops vomiting, flaccidity, hypothermia, and a gray color after receiving chloramphenicol. Which of the following best explains this toxicity?",
              "choices": {
                "A": "Immature acetylation causes accumulation of an active chloramphenicol metabolite",
                "B": "Excess hepatic glucuronidation produces a toxic chloramphenicol metabolite",
                "C": "Immature glucuronidation and renal clearance cause chloramphenicol accumulation",
                "D": "Chelation of calcium deposits chloramphenicol in neonatal bones and teeth",
                "E": "Inhibition of neonatal monoamine oxidase causes cardiovascular collapse"
              },
              "correct": "C",
              "explanation": "Chloramphenicol is avoided near term and in breastfeeding mothers because neonates lack mature hepatic glucuronidation and renal clearance, leading to drug accumulation and gray baby syndrome, with vomiting, flaccidity, hypothermia, cyanosis or gray color, and cardiovascular collapse. Chloramphenicol is inactivated by hepatic glucuronidation, and neonates lack mature glucuronidation, so immature acetylation is not the cause. Neonates have reduced rather than excess glucuronidation, which leads to accumulation of chloramphenicol. Deposition in bones and teeth from calcium chelation is an effect of tetracyclines, not chloramphenicol. Monoamine oxidase inhibition is a property of linezolid, not chloramphenicol. Sources: Critical Care SDL 05 notes (chloramphenicol in neonates).",
              "boardPrep": "Step 1: neonates cannot adequately glucuronidate chloramphenicol, which can accumulate and cause gray baby syndrome. COMLEX: immature drug metabolism makes some antibiotics dangerous in newborns.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Chloramphenicol is inactivated by hepatic glucuronidation, and neonates lack mature glucuronidation, so immature acetylation is not the cause.",
                "B": "Neonates have reduced rather than excess glucuronidation, which leads to accumulation of chloramphenicol.",
                "D": "Deposition in bones and teeth from calcium chelation is an effect of tetracyclines, not chloramphenicol.",
                "E": "Monoamine oxidase inhibition is a property of linezolid, not chloramphenicol."
              }
            },
            {
              "id": "sdl05_q12",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict contraindications, adverse effects, interactions, and dose considerations using pregnancy status, renal or hepatic function, and QT-prolongation risk.",
              "batch": 1,
              "stem": "A 70-year-old man with a history of ventricular arrhythmia is prescribed clarithromycin. Which of the following cardiac effects of macrolides is the main concern in this patient?",
              "choices": {
                "A": "Sodium channel blockade that widens the QRS complex",
                "B": "Potassium channel blockade that prolongs the QTc interval",
                "C": "Calcium channel blockade that slows atrioventricular conduction",
                "D": "Beta-receptor blockade that slows the sinus node",
                "E": "Potassium channel opening that shortens the QT interval"
              },
              "correct": "B",
              "explanation": "Macrolides (erythromycin, clarithromycin, azithromycin) block cardiac potassium channels to prolong the QTc interval and predispose to torsades de pointes. They should be used cautiously in proarrhythmic states or with other QT-prolonging drugs. Macrolides block cardiac potassium channels, not sodium channels. Macrolides do not block calcium channels or slow atrioventricular conduction. Macrolides do not block beta receptors. Macrolides block potassium channels and prolong, rather than shorten, the QT interval. Sources: Critical Care SDL 05 notes (QT-prolongation risk).",
              "boardPrep": "Step 1: macrolides can prolong the QT interval and predispose to torsades de pointes. COMLEX: review the medication list for other QT-prolonging drugs before starting a macrolide.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Macrolides block cardiac potassium channels, not sodium channels.",
                "C": "Macrolides do not block calcium channels or slow atrioventricular conduction.",
                "D": "Macrolides do not block beta receptors.",
                "E": "Macrolides block potassium channels and prolong, rather than shorten, the QT interval."
              }
            },
            {
              "id": "sdl05_q13",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Interpret culture and susceptibility findings and explain the rationale for modifying therapy in response to resistance, toxicity, or inadequate clinical response.",
              "batch": 1,
              "stem": "A 56-year-old man has a skin infection caused by Staphylococcus aureus that is resistant to erythromycin. The isolate is reported susceptible to clindamycin. Which of the following best explains why clindamycin may still fail if the isolate carries a macrolide-inducible methylase?",
              "choices": {
                "A": "Constitutive resistant mutants can emerge during clindamycin therapy",
                "B": "Clindamycin induces its own inactivation by chloramphenicol acetyltransferase",
                "C": "Clindamycin is expelled by a staphylococcal efflux pump induced by the methylase",
                "D": "Clindamycin loses activity because of intrinsic outer membrane impermeability",
                "E": "Clindamycin is converted to an inactive form by ribosomal protection proteins"
              },
              "correct": "A",
              "explanation": "Gram-positive bacteria carrying a macrolide-inducible methylase can appear susceptible to clindamycin in vitro because nonmacrolides are poor inducers; however, constitutive resistant mutants can emerge during clindamycin therapy and cause treatment failure. Chloramphenicol acetyltransferase inactivates chloramphenicol, not clindamycin. Inducible methylase resistance acts by methylating the ribosomal binding site, not by an efflux pump. Outer membrane impermeability is a feature of Gram-negative bacteria, not Staphylococcus aureus. Ribosomal protection proteins mediate tetracycline resistance, not inducible clindamycin resistance. Sources: Critical Care SDL 05 notes (inducible MLS-B resistance).",
              "boardPrep": "Step 1: inducible MLS-B resistance can make an isolate look susceptible to clindamycin in vitro yet fail during treatment. COMLEX: an erythromycin-resistant, clindamycin-susceptible result needs care when the resistance is inducible.",
              "crossRef": "📎 SDL 4 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Chloramphenicol acetyltransferase inactivates chloramphenicol, not clindamycin.",
                "C": "Inducible methylase resistance acts by methylating the ribosomal binding site, not by an efflux pump.",
                "D": "Outer membrane impermeability is a feature of Gram-negative bacteria, not Staphylococcus aureus.",
                "E": "Ribosomal protection proteins mediate tetracycline resistance, not inducible clindamycin resistance."
              }
            },
            {
              "id": "sdl05_q14",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Interpret culture and susceptibility findings and explain the rationale for modifying therapy in response to resistance, toxicity, or inadequate clinical response.",
              "batch": 1,
              "stem": "A 65-year-old woman has an infection with a Staphylococcus aureus isolate that carries Tet(M) ribosomal protection. Which of the following tetracycline-class agents remains active against this isolate?",
              "choices": {
                "A": "Tetracycline",
                "B": "Doxycycline",
                "C": "Tigecycline",
                "D": "Minocycline",
                "E": "Demeclocycline"
              },
              "correct": "C",
              "explanation": "Tet(M) ribosomal protection confers resistance to tetracycline, doxycycline, and minocycline while sparing tigecycline, eravacycline, and omadacycline, which evade Tet(M) through bulky side-chain steric hindrance. By contrast, staphylococcal strains resistant to tetracycline via Tet(K) efflux may remain susceptible to doxycycline and minocycline. Tet(M) ribosomal protection confers resistance to tetracycline. Tet(M) ribosomal protection confers resistance to doxycycline. Tet(M) ribosomal protection confers resistance to minocycline. Demeclocycline is an older tetracycline and is not described as evading Tet(M) ribosomal protection. Sources: Critical Care SDL 05 notes (tetracycline resistance patterns).",
              "boardPrep": "Step 1: tigecycline and related newer agents evade Tet(M) ribosomal protection. COMLEX: the mechanism of tetracycline resistance determines whether doxycycline or a newer derivative can still work.",
              "crossRef": "📎 SDL 4 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Tet(M) ribosomal protection confers resistance to tetracycline.",
                "B": "Tet(M) ribosomal protection confers resistance to doxycycline.",
                "D": "Tet(M) ribosomal protection confers resistance to minocycline.",
                "E": "Demeclocycline is an older tetracycline and is not described as evading Tet(M) ribosomal protection."
              }
            },
            {
              "id": "sdl05_q15",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Interpret culture and susceptibility findings and explain the rationale for modifying therapy in response to resistance, toxicity, or inadequate clinical response.",
              "batch": 1,
              "stem": "A 74-year-old man has a bloodstream infection, and the culture grows Enterococcus faecalis. Which of the following best explains why quinupristin-dalfopristin is not an option for this isolate?",
              "choices": {
                "A": "Enterococcus faecalis acquires quinupristin-dalfopristin resistance after drug exposure",
                "B": "Enterococcus faecalis is susceptible to quinupristin-dalfopristin but the drug is poorly absorbed",
                "C": "Enterococcus faecalis is resistant to linezolid, which rules out streptogramins",
                "D": "Enterococcus faecalis is intrinsically resistant to quinupristin-dalfopristin",
                "E": "Enterococcus faecalis lacks ribosomes that streptogramins can bind"
              },
              "correct": "D",
              "explanation": "Isolates of Enterococcus faecalis are intrinsically resistant to quinupristin-dalfopristin, unlike vancomycin-resistant Enterococcus faecium. Quinupristin-dalfopristin is inactive against Enterococcus faecalis. Resistance of Enterococcus faecalis to quinupristin-dalfopristin is intrinsic, not acquired only after exposure. Quinupristin-dalfopristin is given intravenously, and Enterococcus faecalis is intrinsically resistant to it. Linezolid is active against enterococci, including vancomycin-resistant strains, and linezolid susceptibility does not determine streptogramin activity. Enterococcus faecalis has ribosomes; its intrinsic resistance is attributed to efflux. Sources: Critical Care SDL 05 notes (intrinsic resistance pitfalls).",
              "boardPrep": "Step 1: quinupristin-dalfopristin covers E. faecium but not E. faecalis. COMLEX: identifying the enterococcal species matters when a streptogramin is considered.",
              "crossRef": "📎 SDL 4 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Resistance of Enterococcus faecalis to quinupristin-dalfopristin is intrinsic, not acquired only after exposure.",
                "B": "Quinupristin-dalfopristin is given intravenously, and Enterococcus faecalis is intrinsically resistant to it.",
                "C": "Linezolid is active against enterococci, including vancomycin-resistant strains, and linezolid susceptibility does not determine streptogramin activity.",
                "E": "Enterococcus faecalis has ribosomes; its intrinsic resistance is attributed to efflux."
              }
            },
            {
              "id": "sdl05_q16",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify tetracyclines, macrolides, clindamycin, chloramphenicol, streptogramins, and oxazolidinones by ribosomal target, bacteriostatic or bactericidal activity, and antimicrobial spectrum.",
              "batch": 2,
              "stem": "A 58-year-old man in a resource-limited setting is treated with chloramphenicol for meningitis. Which of the following ribosomal actions accounts for the antibacterial effect of chloramphenicol?",
              "choices": {
                "A": "Inhibition of peptidyl transferase on the 50S subunit",
                "B": "Blockade of aminoacyl-tRNA attachment on the 30S subunit",
                "C": "Inhibition of translocation by binding the 30S subunit",
                "D": "Prevention of 70S initiation complex formation",
                "E": "Inhibition of bacterial RNA polymerase"
              },
              "correct": "A",
              "explanation": "Chloramphenicol binds reversibly to the 50S ribosomal subunit and inhibits peptidyl transferase, preventing peptide bond formation. It is primarily bacteriostatic, but bactericidal against H. influenzae, Neisseria meningitidis, and some strains of Bacteroides. Blocking aminoacyl-tRNA attachment on the 30S subunit is not the action of chloramphenicol. Chloramphenicol binds the 50S subunit, not the 30S subunit. Preventing formation of the 70S initiation complex is not the action of chloramphenicol. Inhibiting bacterial RNA polymerase is the action of fidaxomicin, not chloramphenicol. Sources: Critical Care SDL 05 notes (chloramphenicol, ribosomal target).",
              "boardPrep": "Step 1: chloramphenicol inhibits peptidyl transferase on the 50S subunit. COMLEX: chloramphenicol can be bactericidal against meningococci and Haemophilus influenzae.",
              "crossRef": "📎 SDL 4 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Blocking aminoacyl-tRNA attachment on the 30S subunit is not the action of chloramphenicol.",
                "C": "Chloramphenicol binds the 50S subunit, not the 30S subunit.",
                "D": "Preventing formation of the 70S initiation complex is not the action of chloramphenicol.",
                "E": "Inhibiting bacterial RNA polymerase is the action of fidaxomicin, not chloramphenicol."
              }
            },
            {
              "id": "sdl05_q17",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify tetracyclines, macrolides, clindamycin, chloramphenicol, streptogramins, and oxazolidinones by ribosomal target, bacteriostatic or bactericidal activity, and antimicrobial spectrum.",
              "batch": 2,
              "stem": "A 67-year-old woman with a severe vancomycin-resistant Enterococcus faecium infection receives quinupristin-dalfopristin. Which of the following describes the antibacterial activity of this streptogramin combination?",
              "choices": {
                "A": "Bacteriostatic against most susceptible organisms",
                "B": "Rapidly bactericidal against Enterococcus faecalis",
                "C": "Rapidly bactericidal against most susceptible organisms",
                "D": "Bactericidal against aerobic Gram-negative rods",
                "E": "Bacteriostatic against streptococci and bactericidal against enterococci"
              },
              "correct": "C",
              "explanation": "Quinupristin-dalfopristin, combined in a 30:70 ratio, shares the 50S ribosomal binding site of macrolides and clindamycin. It is rapidly bactericidal against most susceptible organisms, except Enterococcus faecium, which is killed slowly. Its spectrum includes MRSA, multidrug-resistant streptococci, penicillin-resistant S. pneumoniae, and vancomycin-resistant E. faecium. Quinupristin-dalfopristin is rapidly bactericidal, not bacteriostatic, against most susceptible organisms. Quinupristin-dalfopristin is not active against Enterococcus faecalis. The spectrum of quinupristin-dalfopristin is Gram-positive cocci, not aerobic Gram-negative rods. Quinupristin-dalfopristin is bactericidal against susceptible streptococci, and Enterococcus faecium is killed slowly. Sources: Critical Care SDL 05 notes (streptogramins).",
              "boardPrep": "Step 1: streptogramins are bactericidal against most susceptible Gram-positive cocci. COMLEX: quinupristin-dalfopristin kills Enterococcus faecium slowly.",
              "crossRef": "📎 SDL 4 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Quinupristin-dalfopristin is rapidly bactericidal, not bacteriostatic, against most susceptible organisms.",
                "B": "Quinupristin-dalfopristin is not active against Enterococcus faecalis.",
                "D": "The spectrum of quinupristin-dalfopristin is Gram-positive cocci, not aerobic Gram-negative rods.",
                "E": "Quinupristin-dalfopristin is bactericidal against susceptible streptococci, and Enterococcus faecium is killed slowly."
              }
            },
            {
              "id": "sdl05_q18",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Classify tetracyclines, macrolides, clindamycin, chloramphenicol, streptogramins, and oxazolidinones by ribosomal target, bacteriostatic or bactericidal activity, and antimicrobial spectrum.",
              "batch": 2,
              "stem": "A 43-year-old man with a lung abscess is treated with clindamycin. Which of the following describes the antimicrobial spectrum of clindamycin?",
              "choices": {
                "A": "Gram-positive cocci and aerobic Gram-negative rods",
                "B": "Gram-positive cocci and anaerobes",
                "C": "Enterococci and aerobic Gram-negative rods",
                "D": "Aerobic Gram-negative rods and atypical pathogens",
                "E": "Atypical pathogens and enterococci"
              },
              "correct": "B",
              "explanation": "Clindamycin covers Gram-positive cocci (streptococci, pneumococci, MSSA, and some community-acquired MRSA) and anaerobes, including Clostridium perfringens, Peptostreptococcus, and susceptible Bacteroides species. Enterococci and aerobic Gram-negative rods are resistant. Clindamycin covers anaerobes, and aerobic Gram-negative rods are resistant to it. Enterococci and aerobic Gram-negative rods are resistant to clindamycin, which does cover Gram-positive anaerobes. Atypical intracellular pathogens are covered by macrolides and tetracyclines, not by clindamycin. Clindamycin covers streptococci and staphylococci, while enterococci are resistant to it. Sources: Critical Care SDL 05 notes (clindamycin spectrum).",
              "boardPrep": "Step 1: clindamycin covers Gram-positive cocci and many anaerobes but not enterococci or aerobic Gram-negative rods. COMLEX: clindamycin is useful for infections involving Gram-positive anaerobes.",
              "crossRef": "📎 SDL 4 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Clindamycin covers anaerobes, and aerobic Gram-negative rods are resistant to it.",
                "C": "Enterococci and aerobic Gram-negative rods are resistant to clindamycin, which does cover Gram-positive anaerobes.",
                "D": "Atypical intracellular pathogens are covered by macrolides and tetracyclines, not by clindamycin.",
                "E": "Clindamycin covers streptococci and staphylococci, while enterococci are resistant to it."
              }
            },
            {
              "id": "sdl05_q19",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate drug absorption, tissue distribution, elimination, and resistance mechanisms to the clinical use of protein-synthesis inhibitors.",
              "batch": 2,
              "stem": "A 72-year-old man with an intra-abdominal infection is receiving tigecycline when blood cultures become positive. Which of the following pharmacokinetic properties best explains the low blood levels of tigecycline?",
              "choices": {
                "A": "A very small volume of distribution with high serum concentrations",
                "B": "Rapid renal clearance that keeps serum concentrations low",
                "C": "Poor tissue penetration with drug confined to the plasma",
                "D": "A very large volume of distribution with low serum concentrations",
                "E": "Extensive binding to plasma proteins that raises free serum levels"
              },
              "correct": "D",
              "explanation": "Tigecycline, eravacycline, and omadacycline have very large volumes of distribution with high tissue and intracellular concentrations but low serum levels. Tigecycline has a very large, not small, volume of distribution. Tigecycline undergoes nonrenal elimination, so rapid renal clearance does not explain its low serum levels. Tigecycline has high tissue and intracellular concentrations, not poor tissue penetration. Plasma protein binding does not raise free serum levels of tigecycline. Sources: Critical Care SDL 05 notes (glycylcycline distribution).",
              "boardPrep": "Step 1: tigecycline distributes widely into tissues and leaves low blood levels.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Tigecycline has a very large, not small, volume of distribution.",
                "B": "Tigecycline undergoes nonrenal elimination, so rapid renal clearance does not explain its low serum levels.",
                "C": "Tigecycline has high tissue and intracellular concentrations, not poor tissue penetration.",
                "E": "Plasma protein binding does not raise free serum levels of tigecycline."
              }
            },
            {
              "id": "sdl05_q20",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate drug absorption, tissue distribution, elimination, and resistance mechanisms to the clinical use of protein-synthesis inhibitors.",
              "batch": 2,
              "stem": "A 40-year-old woman has an infection caused by a Gram-negative rod that is resistant to chloramphenicol. Which of the following is the primary mechanism of chloramphenicol resistance?",
              "choices": {
                "A": "Plasmid-encoded chloramphenicol methylase that modifies the 23S rRNA binding site",
                "B": "Chromosomal tetracycline efflux pumps that expel chloramphenicol",
                "C": "Plasmid-encoded chloramphenicol acetyltransferase that inactivates the drug",
                "D": "Chloramphenicol ribosomal protection proteins of the tetracycline type",
                "E": "Chloramphenicol-induced mutation of the 16S rRNA of the 30S subunit"
              },
              "correct": "C",
              "explanation": "Chloramphenicol resistance is primarily caused by plasmid-encoded chloramphenicol acetyltransferase, which inactivates the drug, and by reduced permeability. Methylation of 23S rRNA is not the primary mechanism of chloramphenicol resistance. Tet(K) efflux pumps mediate tetracycline resistance in staphylococci, not chloramphenicol resistance. Tet(M) ribosomal protection mediates tetracycline resistance, not chloramphenicol resistance. Mutation of 16S rRNA is not the primary mechanism of chloramphenicol resistance. Sources: Critical Care SDL 05 notes (chloramphenicol resistance).",
              "boardPrep": "Step 1: chloramphenicol resistance is mainly due to enzymatic acetylation of the drug. COMLEX: plasmid-encoded enzymes can spread drug inactivation between bacteria.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Methylation of 23S rRNA is not the primary mechanism of chloramphenicol resistance.",
                "B": "Tet(K) efflux pumps mediate tetracycline resistance in staphylococci, not chloramphenicol resistance.",
                "D": "Tet(M) ribosomal protection mediates tetracycline resistance, not chloramphenicol resistance.",
                "E": "Mutation of 16S rRNA is not the primary mechanism of chloramphenicol resistance."
              }
            },
            {
              "id": "sdl05_q21",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate drug absorption, tissue distribution, elimination, and resistance mechanisms to the clinical use of protein-synthesis inhibitors.",
              "batch": 2,
              "stem": "A 50-year-old man with MRSA pneumonia is improving on intravenous linezolid and is ready to leave the hospital. Which of the following describes the oral bioavailability of linezolid?",
              "choices": {
                "A": "Oral bioavailability of about 35 percent",
                "B": "Oral bioavailability of 100 percent",
                "C": "Oral bioavailability of 60 to 70 percent",
                "D": "Enteric coating that protects the drug from gastric acid",
                "E": "Active transport into the blood that increases oral absorption"
              },
              "correct": "B",
              "explanation": "Linezolid has 100 percent oral bioavailability. Oral bioavailability of about 35 percent describes omadacycline, which requires a higher oral than intravenous dose. Oral bioavailability of 60 to 70 percent describes tetracycline, not linezolid. Linezolid does not need an enteric coating; its oral bioavailability is 100 percent. Linezolid absorption does not depend on active transport into the blood. Sources: Critical Care SDL 05 notes (oxazolidinone pharmacokinetics).",
              "boardPrep": "Step 1: linezolid is absorbed completely after oral dosing. COMLEX: oral bioavailability describes how much of an oral dose reaches the circulation.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Oral bioavailability of about 35 percent describes omadacycline, which requires a higher oral than intravenous dose.",
                "C": "Oral bioavailability of 60 to 70 percent describes tetracycline, not linezolid.",
                "D": "Linezolid does not need an enteric coating; its oral bioavailability is 100 percent.",
                "E": "Linezolid absorption does not depend on active transport into the blood."
              }
            },
            {
              "id": "sdl05_q22",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain antibiotic selection for atypical pneumonia, tick-borne disease, chlamydial infection, anaerobic infection, MRSA, or vancomycin-resistant enterococcal infection using mechanisms and spectrum.",
              "batch": 2,
              "stem": "A 55-year-old woman has a periodontal abscess, and Gram-positive anaerobes are suspected. Which of the following properties makes clindamycin useful for this abscess?",
              "choices": {
                "A": "It penetrates abscesses and inhibits 30S protein synthesis in anaerobes",
                "B": "It reaches high levels in brain tissue and kills anaerobes there",
                "C": "It penetrates abscesses and inhibits 50S protein synthesis in anaerobes",
                "D": "It inhibits cell wall synthesis in anaerobic Gram-negative rods",
                "E": "It is concentrated in abscesses by active renal tubular secretion"
              },
              "correct": "C",
              "explanation": "Clindamycin penetrates abscesses and inhibits 50S protein synthesis in Gram-positive anaerobes and susceptible Bacteroides fragilis, making it useful for lung and periodontal abscesses, gynecologic and pelvic infections, and penetrating abdominal wounds. Clindamycin inhibits 50S, not 30S, protein synthesis, and it is useful against anaerobes rather than aerobes in this setting. Clindamycin fails to achieve therapeutic levels in the brain and cerebrospinal fluid. Clindamycin inhibits protein synthesis, not cell wall synthesis, and aerobic Gram-negative rods are resistant to it. Clindamycin is useful because it penetrates abscesses, not because it is concentrated in the urine. Sources: Critical Care SDL 05 notes (anaerobic infection).",
              "boardPrep": "Step 1: clindamycin penetrates abscesses and covers many Gram-positive anaerobes. COMLEX: metronidazole is preferred for Bacteroides fragilis because of rising clindamycin resistance.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Clindamycin inhibits 50S, not 30S, protein synthesis, and it is useful against anaerobes rather than aerobes in this setting.",
                "B": "Clindamycin fails to achieve therapeutic levels in the brain and cerebrospinal fluid.",
                "D": "Clindamycin inhibits protein synthesis, not cell wall synthesis, and aerobic Gram-negative rods are resistant to it.",
                "E": "Clindamycin is useful because it penetrates abscesses, not because it is concentrated in the urine."
              }
            },
            {
              "id": "sdl05_q23",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain antibiotic selection for atypical pneumonia, tick-borne disease, chlamydial infection, anaerobic infection, MRSA, or vancomycin-resistant enterococcal infection using mechanisms and spectrum.",
              "batch": 2,
              "stem": "A 63-year-old man has MRSA pneumonia confirmed by culture. Which of the following best explains why linezolid is effective for this pneumonia?",
              "choices": {
                "A": "It inhibits 30S protein synthesis and covers aerobic Gram-negative rods",
                "B": "It inhibits 70S initiation complex formation and covers MRSA",
                "C": "It inhibits cell wall synthesis and covers MRSA",
                "D": "It inhibits bacterial RNA polymerase and covers MRSA",
                "E": "It disrupts the outer membrane of Gram-positive cocci"
              },
              "correct": "B",
              "explanation": "Linezolid inhibits 70S initiation complex formation and is effective for MRSA pneumonia and skin and soft tissue infections, though its bacteriostatic nature makes it unsuitable as first-line therapy for MRSA bacteremia. Linezolid acts on the 50S subunit to prevent 70S initiation complex formation, and its spectrum is restricted to Gram-positive organisms. Linezolid inhibits protein synthesis, not cell wall synthesis. Inhibiting bacterial RNA polymerase is the action of fidaxomicin, not linezolid. Linezolid inhibits protein synthesis rather than disrupting an outer membrane. Sources: Critical Care SDL 05 notes (MRSA infections).",
              "boardPrep": "Step 1: linezolid covers MRSA and can be used for MRSA pneumonia. COMLEX: a bacteriostatic drug may be a poor first choice for MRSA bacteremia.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Linezolid acts on the 50S subunit to prevent 70S initiation complex formation, and its spectrum is restricted to Gram-positive organisms.",
                "C": "Linezolid inhibits protein synthesis, not cell wall synthesis.",
                "D": "Inhibiting bacterial RNA polymerase is the action of fidaxomicin, not linezolid.",
                "E": "Linezolid inhibits protein synthesis rather than disrupting an outer membrane."
              }
            },
            {
              "id": "sdl05_q24",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain antibiotic selection for atypical pneumonia, tick-borne disease, chlamydial infection, anaerobic infection, MRSA, or vancomycin-resistant enterococcal infection using mechanisms and spectrum.",
              "batch": 2,
              "stem": "A 69-year-old woman has a severe infection caused by vancomycin-resistant Enterococcus faecium. Which of the following agents is reserved for severe infections caused by this organism?",
              "choices": {
                "A": "Clindamycin",
                "B": "Azithromycin",
                "C": "Chloramphenicol",
                "D": "Doxycycline",
                "E": "Quinupristin-dalfopristin"
              },
              "correct": "E",
              "explanation": "Quinupristin-dalfopristin is reserved for severe VRE Enterococcus faecium infections and is inactive against Enterococcus faecalis. Linezolid is an alternative to daptomycin for both E. faecalis and E. faecium, and tigecycline also retains activity against VRE. Enterococci are resistant to clindamycin. Azithromycin is used for atypical and respiratory pathogens, not for severe VRE infection. Chloramphenicol is not the agent reserved for severe vancomycin-resistant Enterococcus faecium infection. Doxycycline is not the agent reserved for severe vancomycin-resistant Enterococcus faecium infection. Sources: Critical Care SDL 05 notes (vancomycin-resistant enterococci).",
              "boardPrep": "Step 1: quinupristin-dalfopristin is reserved for severe VRE caused by E. faecium. COMLEX: linezolid covers vancomycin-resistant E. faecalis and E. faecium.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Enterococci are resistant to clindamycin.",
                "B": "Azithromycin is used for atypical and respiratory pathogens, not for severe VRE infection.",
                "C": "Chloramphenicol is not the agent reserved for severe vancomycin-resistant Enterococcus faecium infection.",
                "D": "Doxycycline is not the agent reserved for severe vancomycin-resistant Enterococcus faecium infection."
              }
            },
            {
              "id": "sdl05_q25",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict contraindications, adverse effects, interactions, and dose considerations using pregnancy status, renal or hepatic function, and QT-prolongation risk.",
              "batch": 2,
              "stem": "A 34-year-old woman taking sertraline, a selective serotonin reuptake inhibitor, is admitted with an MRSA skin infection. Which of the following best explains why linezolid should be avoided in this patient?",
              "choices": {
                "A": "Linezolid inhibits monoamine oxidase and can cause serotonin syndrome",
                "B": "Linezolid inhibits CYP3A4 and raises sertraline levels, risking serotonin toxicity",
                "C": "Linezolid blocks cardiac potassium channels and prolongs the QT interval",
                "D": "Linezolid induces hepatic enzymes and lowers sertraline levels",
                "E": "Linezolid chelates sertraline in the gut and reduces its absorption"
              },
              "correct": "A",
              "explanation": "Linezolid acts as a monoamine oxidase inhibitor and should be avoided with serotonergic agents such as SSRIs and tricyclic antidepressants because of the risk of serotonin syndrome. Linezolid is cleared by non-CYP oxidation, and the interaction with sertraline is caused by monoamine oxidase inhibition. QT prolongation is an effect of macrolides, not the interaction between linezolid and sertraline. Linezolid does not induce hepatic enzymes to lower sertraline levels. Chelation in the gut does not explain the interaction between linezolid and sertraline. Sources: Critical Care SDL 05 notes (serotonin syndrome).",
              "boardPrep": "Step 1: linezolid is an MAOI and should not be combined with SSRIs. COMLEX: check for serotonergic antidepressants before starting linezolid.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Linezolid is cleared by non-CYP oxidation, and the interaction with sertraline is caused by monoamine oxidase inhibition.",
                "C": "QT prolongation is an effect of macrolides, not the interaction between linezolid and sertraline.",
                "D": "Linezolid does not induce hepatic enzymes to lower sertraline levels.",
                "E": "Chelation in the gut does not explain the interaction between linezolid and sertraline."
              }
            },
            {
              "id": "sdl05_q26",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict contraindications, adverse effects, interactions, and dose considerations using pregnancy status, renal or hepatic function, and QT-prolongation risk.",
              "batch": 2,
              "stem": "A 77-year-old man has advanced renal impairment, with a creatinine clearance of 20 mL/min (reference range: 90–140 mL/min), and a macrolide is planned for pneumonia. Which of the following antibiotics requires dose reduction at this creatinine clearance?",
              "choices": {
                "A": "Azithromycin",
                "B": "Erythromycin",
                "C": "Fidaxomicin",
                "D": "Clindamycin",
                "E": "Clarithromycin"
              },
              "correct": "E",
              "explanation": "Clarithromycin is hepatically metabolized to an active 14-hydroxy metabolite and substantially excreted in urine, requiring renal adjustment when creatinine clearance is below 30 mL/min. Erythromycin and azithromycin are excreted primarily in bile and need no renal adjustment. Azithromycin is excreted primarily in bile and needs no renal adjustment. Erythromycin is excreted primarily in bile and needs no renal adjustment. Fidaxomicin is minimally absorbed and is not the antibiotic that requires renal dose reduction. Clindamycin is a lincosamide that requires no renal dose adjustment. Sources: Critical Care SDL 05 notes (renal function).",
              "boardPrep": "Step 1: clarithromycin needs a dose reduction when creatinine clearance is below 30 mL/min. COMLEX: among the macrolides, clarithromycin is the one adjusted for poor kidney function.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Azithromycin is excreted primarily in bile and needs no renal adjustment.",
                "B": "Erythromycin is excreted primarily in bile and needs no renal adjustment.",
                "C": "Fidaxomicin is minimally absorbed and is not the antibiotic that requires renal dose reduction.",
                "D": "Clindamycin is a lincosamide that requires no renal dose adjustment."
              }
            },
            {
              "id": "sdl05_q27",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict contraindications, adverse effects, interactions, and dose considerations using pregnancy status, renal or hepatic function, and QT-prolongation risk.",
              "batch": 2,
              "stem": "A 42-year-old woman starts minocycline for acne and soon develops vertigo. Which of the following adverse effects of minocycline best explains her symptom?",
              "choices": {
                "A": "Irreversible auditory nerve damage",
                "B": "Peripheral and optic neuropathy",
                "C": "Cerebellar toxicity from drug accumulation",
                "D": "Reversible vestibular toxicity",
                "E": "Orthostatic hypotension from vasodilation"
              },
              "correct": "D",
              "explanation": "Minocycline frequently causes reversible vestibular toxicity, which presents as vertigo. Minocycline causes vestibular toxicity, which is reversible, rather than irreversible auditory nerve damage. Peripheral and optic neuropathy are adverse effects of linezolid, not minocycline. Cerebellar toxicity from drug accumulation is not the adverse effect described for minocycline. Orthostatic hypotension from vasodilation is not the adverse effect described for minocycline. Sources: Critical Care SDL 05 notes (other class toxicities).",
              "boardPrep": "Step 1: minocycline can cause reversible vestibular toxicity with vertigo. COMLEX: dizziness after starting minocycline may be a vestibular adverse effect that resolves when the drug is stopped.",
              "crossRef": "📎 SDL 4 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Minocycline causes vestibular toxicity, which is reversible, rather than irreversible auditory nerve damage.",
                "B": "Peripheral and optic neuropathy are adverse effects of linezolid, not minocycline.",
                "C": "Cerebellar toxicity from drug accumulation is not the adverse effect described for minocycline.",
                "E": "Orthostatic hypotension from vasodilation is not the adverse effect described for minocycline."
              }
            },
            {
              "id": "sdl05_q28",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Interpret culture and susceptibility findings and explain the rationale for modifying therapy in response to resistance, toxicity, or inadequate clinical response.",
              "batch": 2,
              "stem": "A 60-year-old man with a complicated intra-abdominal infection is treated with tigecycline. On day 3 he develops bacteremia, and blood cultures grow the same organism. Which of the following is the most appropriate change in therapy?",
              "choices": {
                "A": "Switch to an agent with adequate bloodstream activity",
                "B": "Continue tigecycline because bacteremia does not change its suitability",
                "C": "Switch to a higher tigecycline dose because it is cleared rapidly by the kidneys",
                "D": "Add tetracycline because combining two tetracyclines raises plasma levels",
                "E": "Switch to oral tigecycline because oral dosing raises plasma concentrations"
              },
              "correct": "A",
              "explanation": "If a patient has bacteremia on tigecycline, switch agents because tigecycline is unsuitable for bloodstream infections and carries higher all-cause mortality. Tigecycline is unsuitable for bloodstream infections, so continuing it for bacteremia is not appropriate. Tigecycline undergoes nonrenal elimination, and increasing the dose does not make it suitable for bacteremia. Adding tetracycline does not make tigecycline suitable for bacteremia. Tigecycline is poorly absorbed orally and is given intravenously, so switching to oral dosing is not appropriate for bacteremia. Sources: Critical Care SDL 05 notes (resistance or inadequate clinical response).",
              "boardPrep": "Step 1: bacteremia during tigecycline therapy calls for a switch to another agent. COMLEX: breakthrough bacteremia is a reason to reassess the antibiotic.",
              "crossRef": "📎 SDL 4 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Tigecycline is unsuitable for bloodstream infections, so continuing it for bacteremia is not appropriate.",
                "C": "Tigecycline undergoes nonrenal elimination, and increasing the dose does not make it suitable for bacteremia.",
                "D": "Adding tetracycline does not make tigecycline suitable for bacteremia.",
                "E": "Tigecycline is poorly absorbed orally and is given intravenously, so switching to oral dosing is not appropriate for bacteremia."
              }
            },
            {
              "id": "sdl05_q29",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Interpret culture and susceptibility findings and explain the rationale for modifying therapy in response to resistance, toxicity, or inadequate clinical response.",
              "batch": 2,
              "stem": "A 47-year-old woman with pneumococcal pneumonia is receiving intravenous penicillin, and a colleague suggests adding tetracycline. Which of the following is the reason to avoid this combination?",
              "choices": {
                "A": "Pharmacodynamic synergy that causes excessive bacterial killing",
                "B": "Chelation of penicillin by tetracycline in the bloodstream",
                "C": "Induction of penicillin-binding protein mutations by tetracycline",
                "D": "Pharmacodynamic antagonism between a bacteriostatic and a bactericidal agent",
                "E": "Competition for renal tubular secretion that lowers penicillin levels"
              },
              "correct": "D",
              "explanation": "Combining a bacteriostatic agent such as tetracycline with a bactericidal cell-wall agent such as a penicillin or cephalosporin should be avoided when pharmacodynamic antagonism could reduce bacterial killing. The concern is antagonism that can reduce bacterial killing, not excessive killing from synergy. Chelation of penicillin by tetracycline in the bloodstream is not the reason to avoid this combination. Tetracycline does not induce penicillin-binding protein mutations. The concern with this combination is pharmacodynamic antagonism, not competition for renal tubular secretion. Sources: Critical Care SDL 05 notes (pharmacodynamic antagonism).",
              "boardPrep": "Step 1: a bacteriostatic tetracycline can antagonize a bactericidal beta-lactam. COMLEX: adding a bacteriostatic drug to a bactericidal cell-wall agent can reduce bacterial killing.",
              "crossRef": "📎 SDL 4 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "The concern is antagonism that can reduce bacterial killing, not excessive killing from synergy.",
                "B": "Chelation of penicillin by tetracycline in the bloodstream is not the reason to avoid this combination.",
                "C": "Tetracycline does not induce penicillin-binding protein mutations.",
                "E": "The concern with this combination is pharmacodynamic antagonism, not competition for renal tubular secretion."
              }
            },
            {
              "id": "sdl05_q30",
              "objective": 5,
              "objectiveLabel": "Objective 5 — Interpret culture and susceptibility findings and explain the rationale for modifying therapy in response to resistance, toxicity, or inadequate clinical response.",
              "batch": 2,
              "stem": "A 38-year-old man hospitalized with an MRSA skin infection is clinically stable on intravenous linezolid and is eating well. Which of the following supports switching him from intravenous to oral linezolid?",
              "choices": {
                "A": "Oral linezolid achieves much lower exposure than intravenous dosing",
                "B": "Oral linezolid is preferred because it has lower oral bioavailability",
                "C": "Oral linezolid is absorbed better when taken with dairy products",
                "D": "Oral linezolid requires a higher dose than intravenous linezolid",
                "E": "Oral linezolid achieves exposure equivalent to intravenous dosing"
              },
              "correct": "E",
              "explanation": "For clinically stable patients on agents such as doxycycline, clindamycin, or linezolid, transitioning from intravenous to oral therapy achieves equivalent exposure with lower cost and fewer catheter complications. Oral linezolid achieves exposure equivalent to, not much lower than, intravenous dosing. Low oral bioavailability is not the reason to switch to oral linezolid. Dairy products are not described as improving linezolid absorption. Linezolid is given at the same 600 mg every 12 hours orally or intravenously. Sources: Critical Care SDL 05 notes (IV-to-oral transition).",
              "boardPrep": "Step 1: stable patients on linezolid can switch from intravenous to oral therapy with equivalent exposure. COMLEX: stable patients can often complete therapy with an oral antibiotic.",
              "crossRef": "📎 SDL 4 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Oral linezolid achieves exposure equivalent to, not much lower than, intravenous dosing.",
                "B": "Low oral bioavailability is not the reason to switch to oral linezolid.",
                "C": "Dairy products are not described as improving linezolid absorption.",
                "D": "Linezolid is given at the same 600 mg every 12 hours orally or intravenously."
              }
            }
          ]
        },
        {
          "sdlNumber": 6,
          "title": "SDL 6 — Infectious Disease - Herpesvirus, Influenza, and HIV Antiviral Drugs",
          "questions": [
            {
              "id": "sdl06_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Contrast antiviral drug classes by the stage of viral replication they inhibit and their principal clinical indications.",
              "batch": 1,
              "stem": "A 28-year-old man with recurrent genital herpes is treated with acyclovir. Which of the following viral replication steps is inhibited by acyclovir?",
              "choices": {
                "A": "Viral attachment to the host cell surface receptor",
                "B": "Fusion of the viral envelope with the host plasma membrane",
                "C": "Release of new virions by viral neuraminidase",
                "D": "Integration of viral DNA into the host chromosome",
                "E": "Viral DNA synthesis by herpesvirus DNA polymerase"
              },
              "correct": "E",
              "explanation": "Acyclovir is a nucleoside analog that inhibits herpesvirus DNA polymerase, blocking viral nucleic acid synthesis. Acyclovir, valacyclovir, and famciclovir treat or suppress HSV-1, HSV-2, and VZV. Blocking viral attachment is not the step inhibited by acyclovir. Preventing fusion of the viral envelope with the host plasma membrane is not the step inhibited by acyclovir. Inhibiting viral neuraminidase blocks release of influenza virions, not herpesvirus DNA synthesis. Blocking integration of viral DNA into the host chromosome is not the step inhibited by acyclovir. Sources: Critical Care SDL 06 notes (herpesvirus DNA polymerase inhibitors).",
              "boardPrep": "Step 1: acyclovir inhibits herpesvirus DNA polymerase. COMLEX: antiviral drugs are virustatic and target active viral replication without eradicating latent virus.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Blocking viral attachment is not the step inhibited by acyclovir.",
                "B": "Preventing fusion of the viral envelope with the host plasma membrane is not the step inhibited by acyclovir.",
                "C": "Inhibiting viral neuraminidase blocks release of influenza virions, not herpesvirus DNA synthesis.",
                "D": "Blocking integration of viral DNA into the host chromosome is not the step inhibited by acyclovir."
              }
            },
            {
              "id": "sdl06_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Contrast antiviral drug classes by the stage of viral replication they inhibit and their principal clinical indications.",
              "batch": 1,
              "stem": "A 35-year-old woman with influenza is treated with oseltamivir. Which of the following best describes the action of oseltamivir?",
              "choices": {
                "A": "It blocks the influenza M2 proton channel and prevents uncoating",
                "B": "It inhibits the influenza PA endonuclease and blocks transcription",
                "C": "It inhibits viral RNA polymerase and blocks genome replication",
                "D": "It inhibits viral neuraminidase and blocks release of new virions",
                "E": "It blocks fusion of the viral envelope with the host membrane"
              },
              "correct": "D",
              "explanation": "Oseltamivir, zanamivir, and peramivir are influenza neuraminidase inhibitors. They mimic sialic acid to competitively inhibit viral neuraminidase, causing newly formed influenza A and B virions to clump at the infected cell surface and halting respiratory tract spread. Blocking the influenza M2 proton channel is not the action of oseltamivir. Inhibiting the influenza PA endonuclease is not the action of oseltamivir. Oseltamivir acts on neuraminidase, not on viral RNA polymerase. Oseltamivir does not block fusion of the viral envelope with the host membrane. Sources: Critical Care SDL 06 notes (viral release inhibitors).",
              "boardPrep": "Step 1: neuraminidase inhibitors block release of influenza A and B virions from infected cells. COMLEX: oseltamivir acts at the release step, late in influenza replication.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Blocking the influenza M2 proton channel is not the action of oseltamivir.",
                "B": "Inhibiting the influenza PA endonuclease is not the action of oseltamivir.",
                "C": "Oseltamivir acts on neuraminidase, not on viral RNA polymerase.",
                "E": "Oseltamivir does not block fusion of the viral envelope with the host membrane."
              }
            },
            {
              "id": "sdl06_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Contrast antiviral drug classes by the stage of viral replication they inhibit and their principal clinical indications.",
              "batch": 1,
              "stem": "A 44-year-old man with treatment-experienced HIV infection receives maraviroc as part of combination antiretroviral therapy. Which of the following steps of HIV entry is blocked by maraviroc?",
              "choices": {
                "A": "Binding of the virus to the host CCR5 co-receptor",
                "B": "Attachment of viral gp120 to the CD4 receptor",
                "C": "Fusion of the viral envelope mediated by gp41",
                "D": "Post-attachment binding of the virus to CD4",
                "E": "Uncoating of the viral RNA genome after entry"
              },
              "correct": "A",
              "explanation": "HIV entry inhibitors block sequential steps of viral entry into CD4+ cells: fostemsavir (gp120 attachment inhibitor), ibalizumab (CD4 post-attachment inhibitor), maraviroc (host CCR5 co-receptor antagonist for CCR5-tropic HIV-1), and enfuvirtide (gp41 fusion inhibitor). Attachment of viral gp120 is blocked by fostemsavir, not maraviroc. Fusion mediated by gp41 is blocked by enfuvirtide, not maraviroc. Post-attachment inhibition is not the step of HIV entry blocked by maraviroc. Maraviroc blocks a co-receptor step of viral entry, not uncoating after entry. Sources: Critical Care SDL 06 notes (attachment, entry, and fusion inhibitors).",
              "boardPrep": "Step 1: maraviroc blocks the host CCR5 co-receptor used by CCR5-tropic HIV-1. COMLEX: each HIV entry inhibitor blocks a different step of viral entry.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Attachment of viral gp120 is blocked by fostemsavir, not maraviroc.",
                "C": "Fusion mediated by gp41 is blocked by enfuvirtide, not maraviroc.",
                "D": "Post-attachment inhibition is not the step of HIV entry blocked by maraviroc.",
                "E": "Maraviroc blocks a co-receptor step of viral entry, not uncoating after entry."
              }
            },
            {
              "id": "sdl06_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate viral or host-cell enzyme activation, antiviral pharmacokinetics, and resistance mechanisms to drug selection for herpesvirus, influenza, HIV, hepatitis B, or hepatitis C infection.",
              "batch": 1,
              "stem": "A 31-year-old woman takes acyclovir for an outbreak of genital herpes. Which of the following enzymes catalyzes the first phosphorylation that selectively activates acyclovir in infected cells?",
              "choices": {
                "A": "Viral UL97 phosphotransferase",
                "B": "Host-cell thymidine kinase",
                "C": "Viral thymidine kinase",
                "D": "Viral reverse transcriptase",
                "E": "Host-cell DNA polymerase"
              },
              "correct": "C",
              "explanation": "Acyclovir, valacyclovir, famciclovir/penciclovir, and ganciclovir/valganciclovir require three phosphorylations to become active triphosphates. The critical first monophosphorylation is catalyzed selectively by viral thymidine kinase in HSV/VZV, which restricts activation largely to infected cells, or by viral UL97 phosphotransferase in CMV, followed by host-cell kinases to form the triphosphate. Viral UL97 phosphotransferase catalyzes the first phosphorylation of ganciclovir in CMV-infected cells, not of acyclovir in HSV-infected cells. Host-cell kinases carry out the later phosphorylations, but the selective first monophosphorylation of acyclovir is catalyzed by viral thymidine kinase. Viral reverse transcriptase is not the enzyme that activates acyclovir. Host-cell DNA polymerase does not activate acyclovir. Sources: Critical Care SDL 06 notes (herpesvirus activation and selectivity).",
              "boardPrep": "Step 1: acyclovir is activated first by viral thymidine kinase, which gives it selectivity for infected cells. COMLEX: drugs that need a viral kinase for activation lose activity when that kinase is deficient or altered.",
              "crossRef": "📎 SDL 5 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Viral UL97 phosphotransferase catalyzes the first phosphorylation of ganciclovir in CMV-infected cells, not of acyclovir in HSV-infected cells.",
                "B": "Host-cell kinases carry out the later phosphorylations, but the selective first monophosphorylation of acyclovir is catalyzed by viral thymidine kinase.",
                "D": "Viral reverse transcriptase is not the enzyme that activates acyclovir.",
                "E": "Host-cell DNA polymerase does not activate acyclovir."
              }
            },
            {
              "id": "sdl06_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate viral or host-cell enzyme activation, antiviral pharmacokinetics, and resistance mechanisms to drug selection for herpesvirus, influenza, HIV, hepatitis B, or hepatitis C infection.",
              "batch": 1,
              "stem": "A 49-year-old man is switched from oral acyclovir to oral valacyclovir for suppression of genital herpes. Which of the following pharmacokinetic differences explains the higher systemic exposure with valacyclovir?",
              "choices": {
                "A": "Valacyclovir is a prodrug with oral bioavailability of 54–70 percent",
                "B": "Valacyclovir is a prodrug with oral bioavailability of 15–20 percent",
                "C": "Valacyclovir has oral bioavailability similar to that of oral acyclovir",
                "D": "Valacyclovir avoids first-pass hydrolysis and remains a prodrug in plasma",
                "E": "Valacyclovir is cleared mainly by biliary excretion"
              },
              "correct": "A",
              "explanation": "Oral acyclovir has low bioavailability (15–20%), whereas the L-valyl ester prodrug valacyclovir (54–70% bioavailability) and famciclovir (70% bioavailability) yield much higher systemic exposure. Valacyclovir is hydrolyzed to acyclovir, and famciclovir is deacetylated and oxidized to penciclovir. Oral bioavailability of 15–20 percent is not the bioavailability of valacyclovir. Valacyclovir has much higher oral bioavailability than acyclovir, not similar bioavailability. Valacyclovir undergoes first-pass hydrolysis to acyclovir, which yields higher systemic exposure. Acyclovir is cleared renally by glomerular filtration and tubular secretion, and valacyclovir is converted to acyclovir. Sources: Critical Care SDL 06 notes (herpesvirus pharmacokinetics).",
              "boardPrep": "Step 1: valacyclovir is a prodrug that raises the oral bioavailability of acyclovir. COMLEX: a prodrug can improve oral exposure compared with the parent drug.",
              "crossRef": "📎 SDL 5 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Oral bioavailability of 15–20 percent is not the bioavailability of valacyclovir.",
                "C": "Valacyclovir has much higher oral bioavailability than acyclovir, not similar bioavailability.",
                "D": "Valacyclovir undergoes first-pass hydrolysis to acyclovir, which yields higher systemic exposure.",
                "E": "Acyclovir is cleared renally by glomerular filtration and tubular secretion, and valacyclovir is converted to acyclovir."
              }
            },
            {
              "id": "sdl06_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate viral or host-cell enzyme activation, antiviral pharmacokinetics, and resistance mechanisms to drug selection for herpesvirus, influenza, HIV, hepatitis B, or hepatitis C infection.",
              "batch": 1,
              "stem": "A 57-year-old man with HIV infection has mucocutaneous herpes that does not respond to acyclovir, and the isolate is resistant because of a viral enzyme deficiency. Which of the following antivirals is selected because it does not require viral kinase activation?",
              "choices": {
                "A": "Valacyclovir",
                "B": "Foscarnet",
                "C": "Famciclovir",
                "D": "Penciclovir",
                "E": "Ganciclovir"
              },
              "correct": "B",
              "explanation": "HSV/VZV resistance most commonly results from a deficient or altered viral kinase, which confers cross-resistance among acyclovir, valacyclovir, and famciclovir. Foscarnet is selected for acyclovir-resistant HSV because it requires no viral kinase and binds the pyrophosphate site directly. Cidofovir and foscarnet bypass viral kinase activation. Valacyclovir is converted to acyclovir and depends on the viral kinase that activates acyclovir, so it is cross-resistant with acyclovir. Famciclovir is converted to penciclovir and depends on the viral kinase that activates acyclovir, so it is cross-resistant with acyclovir. Penciclovir depends on the viral kinase that activates acyclovir, so it is not selected for this resistant isolate. Ganciclovir requires phosphorylation and is not the selected drug for acyclovir-resistant HSV. Sources: Critical Care SDL 06 notes (herpesvirus resistance and selection).",
              "boardPrep": "Step 1: foscarnet does not need viral kinase activation, so it works against acyclovir-resistant HSV. COMLEX: HSV that lacks the viral kinase needed to activate acyclovir is cross-resistant to acyclovir, valacyclovir, and famciclovir.",
              "crossRef": "📎 SDL 5 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Valacyclovir is converted to acyclovir and depends on the viral kinase that activates acyclovir, so it is cross-resistant with acyclovir.",
                "C": "Famciclovir is converted to penciclovir and depends on the viral kinase that activates acyclovir, so it is cross-resistant with acyclovir.",
                "D": "Penciclovir depends on the viral kinase that activates acyclovir, so it is not selected for this resistant isolate.",
                "E": "Ganciclovir requires phosphorylation and is not the selected drug for acyclovir-resistant HSV."
              }
            },
            {
              "id": "sdl06_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for antiviral treatment or prophylaxis using the viral syndrome, timing of presentation, illness severity, and host factors.",
              "batch": 1,
              "stem": "A 26-year-old woman developed fever, myalgia, and cough 30 hours ago, and influenza is confirmed. Which of the following timing considerations supports starting oseltamivir now?",
              "choices": {
                "A": "Antiviral therapy started within 48 hours of symptom onset shortens illness",
                "B": "Antiviral therapy started within 5 days of symptom onset shortens illness",
                "C": "Antiviral therapy started after 72 hours of symptoms shortens illness",
                "D": "Antiviral therapy works best after viral replication has peaked",
                "E": "Antiviral therapy is started after fever has resolved"
              },
              "correct": "A",
              "explanation": "Because antiviral drugs only inhibit active replication, initiating therapy early, before peak viral replication and irreversible tissue injury, maximizes benefit. In influenza, viral replication peaks 24–72 hours after symptom onset; therefore, oseltamivir, zanamivir, peramivir, and baloxavir should be started within 48 hours of symptom onset for the greatest benefit. Influenza antivirals should be started within 48 hours of symptom onset for the greatest benefit. Influenza antivirals work best when started within 48 hours of onset, so starting after 72 hours of uncomplicated illness gives less benefit. Antiviral benefit is greatest before peak viral replication, which in influenza occurs 24–72 hours after symptom onset. Influenza antiviral therapy is not delayed until fever has resolved. Sources: Critical Care SDL 06 notes (timing of presentation).",
              "boardPrep": "Step 1: influenza antivirals should be started within 48 hours of symptom onset. COMLEX: antiviral benefit depends on treating while the virus is actively replicating.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Influenza antivirals should be started within 48 hours of symptom onset for the greatest benefit.",
                "C": "Influenza antivirals work best when started within 48 hours of onset, so starting after 72 hours of uncomplicated illness gives less benefit.",
                "D": "Antiviral benefit is greatest before peak viral replication, which in influenza occurs 24–72 hours after symptom onset.",
                "E": "Influenza antiviral therapy is not delayed until fever has resolved."
              }
            },
            {
              "id": "sdl06_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for antiviral treatment or prophylaxis using the viral syndrome, timing of presentation, illness severity, and host factors.",
              "batch": 1,
              "stem": "A 62-year-old man has fever, confusion, and temporal lobe abnormalities on MRI, and herpes simplex encephalitis is diagnosed. Which of the following antiviral regimens is used for this severe syndrome?",
              "choices": {
                "A": "Oral acyclovir",
                "B": "Intravenous acyclovir",
                "C": "Topical trifluridine",
                "D": "Oral oseltamivir",
                "E": "Intravenous foscarnet"
              },
              "correct": "B",
              "explanation": "Severe or life-threatening syndromes require high-dose intravenous therapy with reliable CNS and tissue penetration, for example intravenous acyclovir (10 mg/kg every 8 hours for 14–21 days) for herpes encephalitis or neonatal HSV (20 mg/kg every 8 hours), rather than poorly bioavailable oral acyclovir. Oral acyclovir is poorly bioavailable and is not the regimen used for herpes encephalitis. Topical trifluridine is restricted to ophthalmic use for HSV keratitis. Oseltamivir treats influenza, not herpes simplex encephalitis. Foscarnet is not the regimen used for herpes simplex encephalitis. Sources: Critical Care SDL 06 notes (viral syndrome and illness severity).",
              "boardPrep": "Step 1: herpes encephalitis is treated with intravenous acyclovir. COMLEX: severe viral syndromes need a route that gives reliable tissue and CNS penetration.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Oral acyclovir is poorly bioavailable and is not the regimen used for herpes encephalitis.",
                "C": "Topical trifluridine is restricted to ophthalmic use for HSV keratitis.",
                "D": "Oseltamivir treats influenza, not herpes simplex encephalitis.",
                "E": "Foscarnet is not the regimen used for herpes simplex encephalitis."
              }
            },
            {
              "id": "sdl06_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for antiviral treatment or prophylaxis using the viral syndrome, timing of presentation, illness severity, and host factors.",
              "batch": 1,
              "stem": "A 51-year-old woman is recovering from a kidney transplant and is at risk for CMV disease. Which of the following is given as prophylaxis to prevent CMV disease in transplant recipients?",
              "choices": {
                "A": "Oseltamivir",
                "B": "Baloxavir",
                "C": "Valganciclovir",
                "D": "Docosanol",
                "E": "Maraviroc"
              },
              "correct": "C",
              "explanation": "Patients undergoing solid organ or bone marrow transplantation receive prophylactic valganciclovir (or letermovir) to prevent CMV disease, and acyclovir or valacyclovir to prevent HSV/VZV reactivation. Oseltamivir is not used for CMV prophylaxis. Baloxavir is not given as prophylaxis to prevent CMV disease. Docosanol is used topically for herpes infections, not for CMV prophylaxis. Maraviroc is an HIV entry inhibitor, not a CMV prophylactic drug. Sources: Critical Care SDL 06 notes (immunocompromised hosts and transplant recipients).",
              "boardPrep": "Step 1: transplant recipients receive valganciclovir prophylaxis to prevent CMV disease. COMLEX: prophylaxis in transplant recipients targets the viruses most likely to reactivate.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Oseltamivir is not used for CMV prophylaxis.",
                "B": "Baloxavir is not given as prophylaxis to prevent CMV disease.",
                "D": "Docosanol is used topically for herpes infections, not for CMV prophylaxis.",
                "E": "Maraviroc is an HIV entry inhibitor, not a CMV prophylactic drug."
              }
            },
            {
              "id": "sdl06_q10",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict clinically important toxicities, drug interactions, and dose-adjustment needs in renal or hepatic dysfunction during antiviral therapy.",
              "batch": 1,
              "stem": "A 66-year-old man receives high-dose intravenous acyclovir for severe herpesvirus infection, and his serum creatinine rises during treatment. Which of the following adverse effects of intravenous acyclovir best explains this finding?",
              "choices": {
                "A": "Proximal tubular Fanconi syndrome with bone mineral loss",
                "B": "Postrenal obstruction from ureteral stones",
                "C": "Hemolytic anemia from oxidative damage to red cells",
                "D": "Obstructive nephropathy from uric acid precipitation",
                "E": "Crystalline nephropathy from drug precipitation in the tubules"
              },
              "correct": "E",
              "explanation": "High-dose or rapidly infused intravenous acyclovir causes reversible crystalline nephropathy or interstitial nephritis, which is prevented by adequate hydration and slow infusion. Fanconi syndrome with bone mineral loss is not the adverse effect of intravenous acyclovir that explains this finding. Postrenal obstruction from ureteral stones is not the adverse effect of intravenous acyclovir that explains this finding. Hemolytic anemia does not explain the rising creatinine during intravenous acyclovir. Uric acid precipitation is not the cause of the creatinine rise during intravenous acyclovir. Sources: Critical Care SDL 06 notes (nephrotoxicity).",
              "boardPrep": "Step 1: intravenous acyclovir can cause crystalline nephropathy, which hydration and slow infusion help prevent. COMLEX: a rising creatinine during intravenous acyclovir suggests drug-induced kidney injury.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Fanconi syndrome with bone mineral loss is not the adverse effect of intravenous acyclovir that explains this finding.",
                "B": "Postrenal obstruction from ureteral stones is not the adverse effect of intravenous acyclovir that explains this finding.",
                "C": "Hemolytic anemia does not explain the rising creatinine during intravenous acyclovir.",
                "D": "Uric acid precipitation is not the cause of the creatinine rise during intravenous acyclovir."
              }
            },
            {
              "id": "sdl06_q11",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict clinically important toxicities, drug interactions, and dose-adjustment needs in renal or hepatic dysfunction during antiviral therapy.",
              "batch": 1,
              "stem": "A 59-year-old woman receiving intravenous ganciclovir for CMV retinitis develops falling blood counts. Which of the following adverse effects of ganciclovir best explains this finding?",
              "choices": {
                "A": "Crystalline nephropathy with a rising creatinine",
                "B": "Dose-limiting myelosuppression with neutropenia",
                "C": "Chelation of divalent cations with hypocalcemia",
                "D": "Hypersensitivity linked to HLA-B*5701",
                "E": "Hemolytic anemia with a falling hemoglobin"
              },
              "correct": "B",
              "explanation": "Ganciclovir/valganciclovir and cidofovir cause dose-limiting neutropenia and thrombocytopenia. Crystalline nephropathy is a kidney toxicity, not the cause of neutropenia from ganciclovir. Chelation of divalent cations with hypocalcemia does not explain falling blood counts from ganciclovir. Hypersensitivity linked to HLA-B*5701 is not the cause of falling blood counts from ganciclovir. Hemolytic anemia is not the dose-limiting myelosuppression that explains falling blood counts from ganciclovir. Sources: Critical Care SDL 06 notes (myelosuppression).",
              "boardPrep": "Step 1: ganciclovir causes dose-limiting neutropenia and thrombocytopenia. COMLEX: blood counts are monitored during ganciclovir therapy.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Crystalline nephropathy is a kidney toxicity, not the cause of neutropenia from ganciclovir.",
                "C": "Chelation of divalent cations with hypocalcemia does not explain falling blood counts from ganciclovir.",
                "D": "Hypersensitivity linked to HLA-B*5701 is not the cause of falling blood counts from ganciclovir.",
                "E": "Hemolytic anemia is not the dose-limiting myelosuppression that explains falling blood counts from ganciclovir."
              }
            },
            {
              "id": "sdl06_q12",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict clinically important toxicities, drug interactions, and dose-adjustment needs in renal or hepatic dysfunction during antiviral therapy.",
              "batch": 1,
              "stem": "A 38-year-old man starting antiretroviral therapy is being considered for an abacavir-containing regimen. Which of the following tests is required before abacavir is started?",
              "choices": {
                "A": "CCR5 tropism testing",
                "B": "NS5A variant testing",
                "C": "UL97 mutation testing",
                "D": "HLA-B*5701 screening",
                "E": "Neuraminidase resistance testing"
              },
              "correct": "D",
              "explanation": "Abacavir causes a potentially fatal hypersensitivity reaction, with fever, rash, and gastrointestinal or respiratory symptoms, strongly linked to HLA-B*5701. Patients should be screened before initiation and never rechallenged. CCR5 tropism testing does not assess abacavir hypersensitivity risk. NS5A resistance-associated variant testing guides hepatitis C treatment, not abacavir initiation. CMV UL97 mutation testing assesses ganciclovir resistance, not abacavir hypersensitivity risk. Influenza neuraminidase resistance testing assesses oseltamivir susceptibility, not abacavir hypersensitivity risk. Sources: Critical Care SDL 06 notes (abacavir hypersensitivity).",
              "boardPrep": "Step 1: screen for HLA-B*5701 before starting abacavir. COMLEX: a patient who has had an abacavir hypersensitivity reaction should never be rechallenged.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "CCR5 tropism testing does not assess abacavir hypersensitivity risk.",
                "B": "NS5A resistance-associated variant testing guides hepatitis C treatment, not abacavir initiation.",
                "C": "CMV UL97 mutation testing assesses ganciclovir resistance, not abacavir hypersensitivity risk.",
                "E": "Influenza neuraminidase resistance testing assesses oseltamivir susceptibility, not abacavir hypersensitivity risk."
              }
            },
            {
              "id": "sdl06_q13",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Contrast antiviral drug classes by the stage of viral replication they inhibit and their principal clinical indications.",
              "batch": 2,
              "stem": "A 41-year-old man newly diagnosed with HIV infection starts a regimen that includes dolutegravir. Which of the following best describes how this drug blocks HIV replication?",
              "choices": {
                "A": "It inhibits reverse transcriptase and terminates the growing DNA chain",
                "B": "It binds reverse transcriptase allosterically and blocks DNA synthesis",
                "C": "It inhibits cleavage of viral polyproteins and blocks virion maturation",
                "D": "It blocks the CCR5 co-receptor and prevents viral entry into CD4 cells",
                "E": "It chelates metal cations in integrase and blocks insertion of viral DNA"
              },
              "correct": "E",
              "explanation": "HIV integrase strand transfer inhibitors (dolutegravir, bictegravir, raltegravir, elvitegravir, cabotegravir) chelate divalent metal cations in the HIV integrase active site to block insertion of proviral DNA into host chromosomes. Dolutegravir and bictegravir are mainstays of initial HIV-1/HIV-2 ART. Inhibiting reverse transcriptase and terminating the DNA chain is not how this drug blocks HIV replication. Allosteric inhibition of reverse transcriptase is not how this drug blocks HIV replication. Inhibiting cleavage of viral polyproteins is not how this drug blocks HIV replication. Blocking the CCR5 co-receptor is not how this drug blocks HIV replication. Sources: Critical Care SDL 06 notes (integration inhibitors).",
              "boardPrep": "Step 1: integrase inhibitors block insertion of HIV DNA into the host chromosome. COMLEX: dolutegravir and bictegravir are common components of initial antiretroviral therapy.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Inhibiting reverse transcriptase and terminating the DNA chain is not how this drug blocks HIV replication.",
                "B": "Allosteric inhibition of reverse transcriptase is not how this drug blocks HIV replication.",
                "C": "Inhibiting cleavage of viral polyproteins is not how this drug blocks HIV replication.",
                "D": "Blocking the CCR5 co-receptor is not how this drug blocks HIV replication."
              }
            },
            {
              "id": "sdl06_q14",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Contrast antiviral drug classes by the stage of viral replication they inhibit and their principal clinical indications.",
              "batch": 2,
              "stem": "A 47-year-old woman with HIV infection takes darunavir boosted with ritonavir. Which of the following best describes the action of HIV protease inhibitors?",
              "choices": {
                "A": "They block cleavage of Gag-Pol polyproteins and prevent virion maturation",
                "B": "They block insertion of proviral DNA into host chromosomes",
                "C": "They terminate the viral DNA chain during reverse transcription",
                "D": "They block fusion of the viral envelope with the host cell membrane",
                "E": "They inhibit viral neuraminidase and prevent release of virions"
              },
              "correct": "A",
              "explanation": "HIV-1 protease inhibitors (darunavir, atazanavir, lopinavir, boosted with ritonavir or cobicistat) competitively inhibit HIV protease-mediated cleavage of Gag-Pol polyproteins, preventing virion maturation. Blocking insertion of proviral DNA into host chromosomes is not the action of protease inhibitors. Terminating the viral DNA chain during reverse transcription is not the action of protease inhibitors. Blocking fusion of the viral envelope is not the action of protease inhibitors. Inhibiting viral neuraminidase is not the action of HIV protease inhibitors. Sources: Critical Care SDL 06 notes (viral protease and maturation inhibitors).",
              "boardPrep": "Step 1: HIV protease inhibitors prevent maturation of new virions. COMLEX: protease inhibitors are often boosted with ritonavir or cobicistat.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Blocking insertion of proviral DNA into host chromosomes is not the action of protease inhibitors.",
                "C": "Terminating the viral DNA chain during reverse transcription is not the action of protease inhibitors.",
                "D": "Blocking fusion of the viral envelope is not the action of protease inhibitors.",
                "E": "Inhibiting viral neuraminidase is not the action of HIV protease inhibitors."
              }
            },
            {
              "id": "sdl06_q15",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Contrast antiviral drug classes by the stage of viral replication they inhibit and their principal clinical indications.",
              "batch": 2,
              "stem": "A 73-year-old man develops fever and cough during a nursing home influenza outbreak, and amantadine is mentioned as a drug once used for influenza. Which of the following best describes the action and antiviral spectrum of the adamantanes?",
              "choices": {
                "A": "They block the influenza A and B M2 proton channel and prevent uncoating",
                "B": "They block the influenza A M2 proton channel and prevent uncoating",
                "C": "They inhibit viral attachment to the host cell receptor",
                "D": "They inhibit the influenza PA endonuclease and block transcription",
                "E": "They block fusion of the influenza envelope with the host membrane"
              },
              "correct": "B",
              "explanation": "Adamantanes (amantadine, rimantadine) block the influenza A M2 proton ion channel to prevent viral RNA uncoating. They have no activity against influenza B and are no longer recommended in the United States due to widespread resistance. Adamantanes have no activity against influenza B. Inhibiting viral attachment is not the action of the adamantanes, which block uncoating. Inhibiting the influenza PA endonuclease is not the action of the adamantanes. Adamantanes block uncoating, not fusion of the viral envelope. Sources: Critical Care SDL 06 notes (uncoating inhibitors).",
              "boardPrep": "Step 1: adamantanes block uncoating of influenza A and have no activity against influenza B. COMLEX: widespread resistance means adamantanes are no longer recommended for influenza in the United States.",
              "crossRef": "📎 SDL 5 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Adamantanes have no activity against influenza B.",
                "C": "Inhibiting viral attachment is not the action of the adamantanes, which block uncoating.",
                "D": "Inhibiting the influenza PA endonuclease is not the action of the adamantanes.",
                "E": "Adamantanes block uncoating, not fusion of the viral envelope."
              }
            },
            {
              "id": "sdl06_q16",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate viral or host-cell enzyme activation, antiviral pharmacokinetics, and resistance mechanisms to drug selection for herpesvirus, influenza, HIV, hepatitis B, or hepatitis C infection.",
              "batch": 2,
              "stem": "A 36-year-old woman starts antiretroviral therapy that includes tenofovir and efavirenz. Which of the following differences in activation distinguishes NRTIs such as tenofovir from NNRTIs such as efavirenz?",
              "choices": {
                "A": "NRTIs require host-cell phosphorylation while NNRTIs act directly",
                "B": "NNRTIs require phosphorylation by host-cell kinases before they inhibit reverse transcriptase",
                "C": "Both NRTIs and NNRTIs require phosphorylation by a viral kinase",
                "D": "NRTIs require phosphorylation by viral thymidine kinase",
                "E": "NNRTIs require phosphorylation by viral UL97 phosphotransferase"
              },
              "correct": "A",
              "explanation": "NRTIs require intracellular host-cell phosphorylation to active triphosphates (or diphosphate for tenofovir), whereas NNRTIs, INSTIs, and PIs act directly without phosphorylation. NRTIs, not NNRTIs, require intracellular host-cell phosphorylation. NNRTIs act directly without phosphorylation, and NRTIs are activated by host-cell kinases rather than a viral kinase. The viral kinase that activates acyclovir in HSV-infected cells does not activate NRTIs. Viral UL97 phosphotransferase activates ganciclovir in CMV-infected cells, not NNRTIs. Sources: Critical Care SDL 06 notes (HIV activation and pharmacokinetics).",
              "boardPrep": "Step 1: NRTIs must be phosphorylated by host-cell enzymes, while NNRTIs act directly. COMLEX: tenofovir is activated to a diphosphate rather than a triphosphate.",
              "crossRef": "📎 SDL 5 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "NRTIs, not NNRTIs, require intracellular host-cell phosphorylation.",
                "C": "NNRTIs act directly without phosphorylation, and NRTIs are activated by host-cell kinases rather than a viral kinase.",
                "D": "The viral kinase that activates acyclovir in HSV-infected cells does not activate NRTIs.",
                "E": "Viral UL97 phosphotransferase activates ganciclovir in CMV-infected cells, not NNRTIs."
              }
            },
            {
              "id": "sdl06_q17",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate viral or host-cell enzyme activation, antiviral pharmacokinetics, and resistance mechanisms to drug selection for herpesvirus, influenza, HIV, hepatitis B, or hepatitis C infection.",
              "batch": 2,
              "stem": "A 54-year-old man with chronic hepatitis B was treated with lamivudine for several years, and his HBV DNA has risen because of lamivudine resistance. Which of the following agents remains active against lamivudine-resistant HBV and is preferred in this setting?",
              "choices": {
                "A": "Entecavir",
                "B": "Lamivudine",
                "C": "Interferon-alpha",
                "D": "Tenofovir",
                "E": "Sofosbuvir"
              },
              "correct": "D",
              "explanation": "Long-term lamivudine carries high resistance rates, up to 65% at 5 years, and cross-resistance with entecavir, so lamivudine is no longer recommended first-line. Entecavir fails more often in lamivudine-refractory disease, about 50% at 5 years. Tenofovir (TDF/TAF) shows virtually no clinical resistance over 8 years and remains active against lamivudine- and entecavir-resistant HBV, making it preferred in resistant or treatment-naive disease. Entecavir has cross-resistance with lamivudine and fails more often in lamivudine-refractory disease. Continuing lamivudine does not treat lamivudine-resistant HBV. Interferon-alpha is a host immunomodulator, not the agent described as preferred for lamivudine-resistant HBV. Sofosbuvir is an HCV NS5B inhibitor, not a treatment for lamivudine-resistant HBV. Sources: Critical Care SDL 06 notes (HBV activation and resistance).",
              "boardPrep": "Step 1: tenofovir remains active against lamivudine-resistant hepatitis B. COMLEX: entecavir is less reliable once lamivudine resistance has developed.",
              "crossRef": "📎 SDL 5 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Entecavir has cross-resistance with lamivudine and fails more often in lamivudine-refractory disease.",
                "B": "Continuing lamivudine does not treat lamivudine-resistant HBV.",
                "C": "Interferon-alpha is a host immunomodulator, not the agent described as preferred for lamivudine-resistant HBV.",
                "E": "Sofosbuvir is an HCV NS5B inhibitor, not a treatment for lamivudine-resistant HBV."
              }
            },
            {
              "id": "sdl06_q18",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate viral or host-cell enzyme activation, antiviral pharmacokinetics, and resistance mechanisms to drug selection for herpesvirus, influenza, HIV, hepatitis B, or hepatitis C infection.",
              "batch": 2,
              "stem": "A 43-year-old woman with treatment-experienced HIV infection is being considered for maraviroc. Which of the following test results is required before maraviroc is used?",
              "choices": {
                "A": "Tropism testing confirming CXCR4-tropic HIV-1",
                "B": "Tropism testing confirming CCR5-tropic HIV-1",
                "C": "HLA-B*5701 screening confirming a negative result",
                "D": "Genotype testing confirming HIV-2 infection",
                "E": "Resistance testing confirming susceptibility to enfuvirtide"
              },
              "correct": "B",
              "explanation": "Maraviroc requires tropism testing confirming CCR5-only HIV-1. Maraviroc is used for CCR5-tropic, not CXCR4-tropic, HIV-1. HLA-B*5701 screening does not determine whether maraviroc can be used. Maraviroc is used for CCR5-tropic HIV-1, and HIV-2 infection is not the requirement for its use. Susceptibility to enfuvirtide does not determine whether maraviroc can be used. Sources: Critical Care SDL 06 notes (maraviroc tropism testing).",
              "boardPrep": "Step 1: maraviroc is used when tropism testing confirms CCR5-only HIV-1. COMLEX: a co-receptor antagonist works when the virus uses that co-receptor.",
              "crossRef": "📎 SDL 5 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Maraviroc is used for CCR5-tropic, not CXCR4-tropic, HIV-1.",
                "C": "HLA-B*5701 screening does not determine whether maraviroc can be used.",
                "D": "Maraviroc is used for CCR5-tropic HIV-1, and HIV-2 infection is not the requirement for its use.",
                "E": "Susceptibility to enfuvirtide does not determine whether maraviroc can be used."
              }
            },
            {
              "id": "sdl06_q19",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for antiviral treatment or prophylaxis using the viral syndrome, timing of presentation, illness severity, and host factors.",
              "batch": 2,
              "stem": "A 30-year-old woman late in the third trimester has a history of recurrent genital herpes and is currently asymptomatic. Which of the following antiviral strategies reduces recurrent genital HSV at delivery?",
              "choices": {
                "A": "Acyclovir or valacyclovir suppression starting at 12 weeks' gestation",
                "B": "Valganciclovir prophylaxis starting at 36 weeks' gestation",
                "C": "Acyclovir or valacyclovir suppression starting at 36 weeks' gestation",
                "D": "Oseltamivir prophylaxis starting at 36 weeks' gestation",
                "E": "Topical docosanol applied at the onset of labor"
              },
              "correct": "C",
              "explanation": "Acyclovir or valacyclovir suppression starting at 36 weeks' gestation prevents recurrent genital HSV at delivery and reduces the need for cesarean section. Suppression to prevent recurrent genital HSV at delivery is started at 36 weeks' gestation, not at 12 weeks. Valganciclovir is not the drug used to prevent recurrent genital HSV at delivery. Oseltamivir does not prevent recurrent genital HSV at delivery. Topical docosanol is not the strategy described for preventing recurrent genital HSV at delivery. Sources: Critical Care SDL 06 notes (pregnancy and perinatal prevention).",
              "boardPrep": "Step 1: suppressive acyclovir or valacyclovir from 36 weeks reduces recurrent genital herpes at delivery. COMLEX: antiviral suppression late in pregnancy can reduce the need for cesarean delivery.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Suppression to prevent recurrent genital HSV at delivery is started at 36 weeks' gestation, not at 12 weeks.",
                "B": "Valganciclovir is not the drug used to prevent recurrent genital HSV at delivery.",
                "D": "Oseltamivir does not prevent recurrent genital HSV at delivery.",
                "E": "Topical docosanol is not the strategy described for preventing recurrent genital HSV at delivery."
              }
            },
            {
              "id": "sdl06_q20",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for antiviral treatment or prophylaxis using the viral syndrome, timing of presentation, illness severity, and host factors.",
              "batch": 2,
              "stem": "An 80-year-old unvaccinated nursing home resident was exposed to influenza during an outbreak. Which of the following is used for influenza post-exposure prophylaxis in this contact?",
              "choices": {
                "A": "Acyclovir",
                "B": "Valganciclovir",
                "C": "Remdesivir",
                "D": "Palivizumab",
                "E": "Oseltamivir"
              },
              "correct": "E",
              "explanation": "Oseltamivir (75 mg once daily) or baloxavir provides influenza post-exposure prophylaxis, for example for unvaccinated geriatric, immunocompromised, or healthcare worker contacts during outbreaks. Acyclovir is not used for influenza post-exposure prophylaxis. Valganciclovir is not used for influenza post-exposure prophylaxis. Remdesivir is not used for influenza post-exposure prophylaxis. Palivizumab is used to prevent RSV in premature infants and high-risk children, not for influenza post-exposure prophylaxis. Sources: Critical Care SDL 06 notes (pre- and post-exposure prophylaxis).",
              "boardPrep": "Step 1: oseltamivir or baloxavir can be used for influenza post-exposure prophylaxis. COMLEX: unvaccinated high-risk contacts during an influenza outbreak may receive antiviral prophylaxis.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Acyclovir is not used for influenza post-exposure prophylaxis.",
                "B": "Valganciclovir is not used for influenza post-exposure prophylaxis.",
                "C": "Remdesivir is not used for influenza post-exposure prophylaxis.",
                "D": "Palivizumab is used to prevent RSV in premature infants and high-risk children, not for influenza post-exposure prophylaxis."
              }
            },
            {
              "id": "sdl06_q21",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Explain the pharmacologic rationale for antiviral treatment or prophylaxis using the viral syndrome, timing of presentation, illness severity, and host factors.",
              "batch": 2,
              "stem": "A 25-year-old man without HIV infection is at high risk of acquiring HIV and asks about pre-exposure prophylaxis. Which of the following regimens provides HIV pre-exposure prophylaxis?",
              "choices": {
                "A": "Tenofovir disoproxil fumarate with emtricitabine",
                "B": "Zidovudine with lamivudine",
                "C": "Dolutegravir with ritonavir",
                "D": "Oseltamivir with baloxavir",
                "E": "Acyclovir with valacyclovir"
              },
              "correct": "A",
              "explanation": "Tenofovir disoproxil fumarate/emtricitabine or long-acting cabotegravir provides HIV pre-exposure prophylaxis in high-risk individuals. Tenofovir disoproxil fumarate/emtricitabine plus dolutegravir or raltegravir provides HIV post-exposure prophylaxis after needlestick or nonoccupational exposure. Zidovudine is used to prevent vertical transmission of HIV, not as the listed pre-exposure prophylaxis regimen. Dolutegravir is part of post-exposure prophylaxis with tenofovir and emtricitabine, not the listed pre-exposure regimen. Oseltamivir and baloxavir do not provide HIV pre-exposure prophylaxis. Acyclovir and valacyclovir do not provide HIV pre-exposure prophylaxis. Sources: Critical Care SDL 06 notes (pre- and post-exposure prophylaxis).",
              "boardPrep": "Step 1: tenofovir disoproxil fumarate with emtricitabine is used for HIV pre-exposure prophylaxis. COMLEX: post-exposure prophylaxis adds an integrase inhibitor to tenofovir and emtricitabine.",
              "crossRef": "📎 SDL 4 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Zidovudine is used to prevent vertical transmission of HIV, not as the listed pre-exposure prophylaxis regimen.",
                "C": "Dolutegravir is part of post-exposure prophylaxis with tenofovir and emtricitabine, not the listed pre-exposure regimen.",
                "D": "Oseltamivir and baloxavir do not provide HIV pre-exposure prophylaxis.",
                "E": "Acyclovir and valacyclovir do not provide HIV pre-exposure prophylaxis."
              }
            },
            {
              "id": "sdl06_q22",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict clinically important toxicities, drug interactions, and dose-adjustment needs in renal or hepatic dysfunction during antiviral therapy.",
              "batch": 2,
              "stem": "A 52-year-old woman taking dolutegravir takes a calcium-containing antacid at the same time as her dose. Which of the following best explains the interaction between these two drugs?",
              "choices": {
                "A": "Calcium induces CYP3A4 and speeds dolutegravir metabolism",
                "B": "Antacids raise gastric pH and increase dolutegravir absorption",
                "C": "Polyvalent cations bind dolutegravir and reduce its absorption",
                "D": "Calcium blocks renal secretion and lowers dolutegravir levels",
                "E": "Antacids increase dolutegravir binding to plasma proteins"
              },
              "correct": "C",
              "explanation": "Dolutegravir and some other oral antivirals chelate polyvalent cations (Ca2+, Mg2+, Al3+, Fe2+, Zn2+) in antacids, laxatives, dairy, or supplements, sharply reducing absorption. Integrase inhibitors should be separated from cations by at least 2–6 hours, and cations should be avoided with baloxavir. The interaction occurs in the gut through binding, not through CYP3A4 induction by calcium. The interaction reduces dolutegravir absorption; it does not increase it. The interaction reduces absorption in the gut, not renal secretion. Plasma protein binding does not explain the reduced absorption of dolutegravir taken with cations. Sources: Critical Care SDL 06 notes (chelation and gastric pH interactions).",
              "boardPrep": "Step 1: polyvalent cations reduce absorption of oral integrase inhibitors, so doses are separated. COMLEX: antacids, dairy, and mineral supplements can lower levels of dolutegravir.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "The interaction occurs in the gut through binding, not through CYP3A4 induction by calcium.",
                "B": "The interaction reduces dolutegravir absorption; it does not increase it.",
                "D": "The interaction reduces absorption in the gut, not renal secretion.",
                "E": "Plasma protein binding does not explain the reduced absorption of dolutegravir taken with cations."
              }
            },
            {
              "id": "sdl06_q23",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict clinically important toxicities, drug interactions, and dose-adjustment needs in renal or hepatic dysfunction during antiviral therapy.",
              "batch": 2,
              "stem": "A 46-year-old man starting dolutegravir has a small rise in serum creatinine, from 0.9 to 1.0 mg/dL (reference range: 0.6–1.1 mg/dL), with no other signs of kidney injury. Which of the following best explains this rise?",
              "choices": {
                "A": "Crystalline nephropathy with tubular obstruction",
                "B": "Proximal tubular toxicity with electrolyte wasting",
                "C": "Interstitial nephritis with urinary white cell casts",
                "D": "Inhibition of tubular creatinine secretion without a reduction in GFR",
                "E": "Reduced creatinine production from loss of muscle mass over several weeks"
              },
              "correct": "D",
              "explanation": "Dolutegravir, bictegravir, and cobicistat inhibit renal tubular creatinine secretion (OCT2/MATE1), raising serum creatinine by about 0.1–0.15 mg/dL without reducing true GFR. Crystalline nephropathy reflects true kidney injury, not the creatinine rise caused by dolutegravir. Proximal tubular toxicity does not explain the small creatinine rise caused by dolutegravir. Interstitial nephritis does not explain the small creatinine rise caused by dolutegravir. Dolutegravir raises serum creatinine by inhibiting its tubular secretion, not by reducing creatinine production. Sources: Critical Care SDL 06 notes (pseudo-renal elevation).",
              "boardPrep": "Step 1: dolutegravir can raise serum creatinine slightly without reducing true GFR. COMLEX: a small creatinine rise after starting dolutegravir does not by itself mean kidney injury.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Crystalline nephropathy reflects true kidney injury, not the creatinine rise caused by dolutegravir.",
                "B": "Proximal tubular toxicity does not explain the small creatinine rise caused by dolutegravir.",
                "C": "Interstitial nephritis does not explain the small creatinine rise caused by dolutegravir.",
                "E": "Dolutegravir raises serum creatinine by inhibiting its tubular secretion, not by reducing creatinine production."
              }
            },
            {
              "id": "sdl06_q24",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Predict clinically important toxicities, drug interactions, and dose-adjustment needs in renal or hepatic dysfunction during antiviral therapy.",
              "batch": 2,
              "stem": "A 64-year-old man with chronic hepatitis C has decompensated cirrhosis with ascites and jaundice. Which of the following classes of direct-acting antivirals is contraindicated in this patient?",
              "choices": {
                "A": "HCV NS5A replication complex inhibitors",
                "B": "HCV NS3/4A protease inhibitors",
                "C": "HCV NS5B polymerase inhibitors",
                "D": "HCV NS5B polymerase inhibitors combined with ribavirin",
                "E": "HCV NS5A inhibitors combined with ribavirin"
              },
              "correct": "B",
              "explanation": "HCV NS3/4A protease inhibitors (grazoprevir, glecaprevir, voxilaprevir) are contraindicated in decompensated cirrhosis or moderate-to-severe hepatic impairment because of markedly increased drug exposure and risk of liver decompensation. In contrast, lamivudine and sofosbuvir/ledipasvir or velpatasvir can be safely administered in decompensated liver disease without hepatic dose adjustment. Sofosbuvir/ledipasvir or velpatasvir can be safely administered in decompensated liver disease, so NS5A inhibitors are not the contraindicated class. Sofosbuvir can be safely administered in decompensated liver disease without hepatic dose adjustment. Sofosbuvir-based NS5B regimens can be administered in decompensated liver disease, so this class is not the contraindicated one. NS5A inhibitor regimens can be administered in decompensated liver disease, so this class is not the contraindicated one. Sources: Critical Care SDL 06 notes (hepatic impairment).",
              "boardPrep": "Step 1: HCV protease inhibitors are contraindicated in decompensated cirrhosis. COMLEX: the choice of hepatitis C regimen depends on whether cirrhosis is decompensated.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Sofosbuvir/ledipasvir or velpatasvir can be safely administered in decompensated liver disease, so NS5A inhibitors are not the contraindicated class.",
                "C": "Sofosbuvir can be safely administered in decompensated liver disease without hepatic dose adjustment.",
                "D": "Sofosbuvir-based NS5B regimens can be administered in decompensated liver disease, so this class is not the contraindicated one.",
                "E": "NS5A inhibitor regimens can be administered in decompensated liver disease, so this class is not the contraindicated one."
              }
            }
          ]
        },
        {
          "sdlNumber": 7,
          "title": "SDL 7 — Dermatology - Retinoids, Topical Corticosteroids, and Topical Antimicrobials",
          "questions": []
        },
        {
          "sdlNumber": 8,
          "title": "SDL 8 — Pulmonary - Beta2-Agonists, Antimuscarinics, and Methylxanthines",
          "questions": []
        },
        {
          "sdlNumber": 9,
          "title": "SDL 9 — Pulmonary - Inhaled Corticosteroids, Leukotriene Modifiers, and Biologics",
          "questions": []
        },
        {
          "sdlNumber": 10,
          "title": "SDL 10 — Endocrine - Growth Hormone, Somatostatin, Dopamine Agonists, and ADH Drugs",
          "questions": []
        },
        {
          "sdlNumber": 11,
          "title": "SDL 11 — Endocrine - Thyroid Pharmacotherapy: Propylthiouracil, Methimazole, and Levothyroxine",
          "questions": []
        },
        {
          "sdlNumber": 12,
          "title": "SDL 12 — Endocrine: Corticosteroids and Adrenal Antagonists",
          "questions": []
        }
      ]
    },
    {
      "examNumber": 2,
      "sdls": [
        {
          "sdlNumber": 13,
          "title": "SDL 13 — Infectious Disease - Antiprotozoal Drugs",
          "questions": []
        },
        {
          "sdlNumber": 14,
          "title": "SDL 14 — Infectious Disease - Antimycobacterial Drugs: Tuberculosis",
          "questions": []
        },
        {
          "sdlNumber": 15,
          "title": "SDL 15 — Infectious Disease - Antifungal Drugs: Amphotericin B, Azoles, and Echinocandins",
          "questions": []
        },
        {
          "sdlNumber": 16,
          "title": "SDL 16 — Ortho - Drugs Affecting Bone Metabolism: Bisphosphonates, Denosumab, Teriparatide, and SERMs",
          "questions": []
        },
        {
          "sdlNumber": 17,
          "title": "SDL 17 — Immunology - Immunosuppressants: Calcineurin Inhibitors, Antimetabolites, and Biologics",
          "questions": []
        },
        {
          "sdlNumber": 18,
          "title": "SDL 18 — Hematology and Oncology - Anticancer Drugs: Antimetabolites, Alkylating Agents, Platinum Drugs, and Kinase Inhibitors",
          "questions": []
        },
        {
          "sdlNumber": 19,
          "title": "SDL 19 — Neurology - Drugs for Neurodegenerative Diseases: Alzheimer's Disease Pharmacotherapy, Acetylcholinesterase Inhibitors and Memantine",
          "questions": []
        },
        {
          "sdlNumber": 20,
          "title": "SDL 20 — Neurology - Headaches & Migraines: Triptans, CGRP Agents, and Migraine Prevention",
          "questions": []
        },
        {
          "sdlNumber": 21,
          "title": "SDL 21 — Neurology - Antiseizure Medications: Benzodiazepines, Barbiturates, and Rescue Agents",
          "questions": []
        },
        {
          "sdlNumber": 22,
          "title": "SDL 22 — Gastrointestinal Pharmacology: H2 Blockers, PPIs, and Antiemetic Agents",
          "questions": []
        },
        {
          "sdlNumber": 23,
          "title": "SDL 23 — Gonadal Hormones: SERMs, Aromatase Inhibitors, GnRH Analogs, and Antiandrogens",
          "questions": []
        },
        {
          "sdlNumber": 24,
          "title": "SDL 24 — Perioperative Care - IV Anesthetics, Inhaled Anesthetics, Dantrolene, and Neuromuscular Blockers",
          "questions": []
        }
      ]
    }
  ]
};
