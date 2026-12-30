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
          "questions": [
            {
              "id": "sdl07_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate the mechanisms and therapeutic roles of topical retinoids, topical corticosteroids, and common topical antimicrobials.",
              "batch": 1,
              "stem": "A 22-year-old woman with mild comedonal acne starts topical tretinoin. Which of the following best describes how topical retinoids act?",
              "choices": {
                "A": "They bind intracellular corticosteroid receptors in epidermal cells",
                "B": "They block bacterial folate synthesis in the pilosebaceous unit",
                "C": "They bind intracellular retinoid receptors and normalize keratinocyte differentiation",
                "D": "They bind the 50S ribosomal subunit and inhibit bacterial protein synthesis",
                "E": "They inhibit DNA gyrase and topoisomerase IV in Gram-positive cocci"
              },
              "correct": "C",
              "explanation": "Retinoids are vitamin A derivatives that bind intracellular retinoid receptors to regulate gene expression. They normalize keratinocyte differentiation, reduce keratinocyte hyperproliferation and epidermal cell cohesion, and accelerate epidermal cell turnover, which gives them strong comedolytic activity. Binding intracellular corticosteroid receptors is not how topical retinoids act. Blocking bacterial folate synthesis is not how topical retinoids act. Binding the 50S ribosomal subunit is not how topical retinoids act. Inhibiting DNA gyrase and topoisomerase IV is not how topical retinoids act. Sources: Critical Care SDL 07 notes (topical retinoids, mechanism).",
              "boardPrep": "Step 1: topical retinoids act through intracellular retinoid receptors to normalize keratinocyte differentiation. COMLEX: retinoids expel open comedones and convert closed comedones into open ones.",
              "crossRef": "📎 SDL 6 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Binding intracellular corticosteroid receptors is not how topical retinoids act.",
                "B": "Blocking bacterial folate synthesis is not how topical retinoids act.",
                "D": "Binding the 50S ribosomal subunit is not how topical retinoids act.",
                "E": "Inhibiting DNA gyrase and topoisomerase IV is not how topical retinoids act."
              }
            },
            {
              "id": "sdl07_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate the mechanisms and therapeutic roles of topical retinoids, topical corticosteroids, and common topical antimicrobials.",
              "batch": 1,
              "stem": "A 29-year-old man with plaque psoriasis is prescribed a topical corticosteroid. Which of the following best describes the action of topical corticosteroids?",
              "choices": {
                "A": "They bind retinoid receptors and accelerate epidermal cell turnover",
                "B": "They inhibit bacterial dihydrofolate reductase",
                "C": "They inhibit dephosphorylation of the lipid carrier used in cell wall synthesis",
                "D": "They inhibit calcineurin and block activation of T cells",
                "E": "They suppress inflammatory cytokines and inhibit leukocyte migration into tissue"
              },
              "correct": "E",
              "explanation": "Upon binding intracellular corticosteroid receptors, topical corticosteroids suppress inflammatory cytokine and chemokine production and inhibit leukocyte adhesion and extravasation into tissue. This produces anti-inflammatory, immunosuppressive, vasoconstrictive, and antimitotic effects on the epidermis. Binding retinoid receptors and accelerating epidermal cell turnover is not how topical corticosteroids act. Inhibiting bacterial dihydrofolate reductase is not how topical corticosteroids act. Inhibiting dephosphorylation of the cell wall lipid carrier is not how topical corticosteroids act. Inhibiting calcineurin and blocking T-cell activation is not how topical corticosteroids act. Sources: Critical Care SDL 07 notes (topical corticosteroids, mechanism).",
              "boardPrep": "Step 1: topical corticosteroids suppress inflammatory cytokines and leukocyte migration into skin. COMLEX: topical corticosteroids are a mainstay for plaque psoriasis, atopic dermatitis, and other inflammatory dermatoses.",
              "crossRef": "📎 SDL 6 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Binding retinoid receptors and accelerating epidermal cell turnover is not how topical corticosteroids act.",
                "B": "Inhibiting bacterial dihydrofolate reductase is not how topical corticosteroids act.",
                "C": "Inhibiting dephosphorylation of the cell wall lipid carrier is not how topical corticosteroids act.",
                "D": "Inhibiting calcineurin and blocking T-cell activation is not how topical corticosteroids act."
              }
            },
            {
              "id": "sdl07_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate the mechanisms and therapeutic roles of topical retinoids, topical corticosteroids, and common topical antimicrobials.",
              "batch": 1,
              "stem": "A 34-year-old woman uses benzoyl peroxide for acne vulgaris. Which of the following best describes how benzoyl peroxide acts against Cutibacterium acnes?",
              "choices": {
                "A": "It binds the 50S ribosomal subunit and inhibits bacterial protein synthesis",
                "B": "It inhibits bacterial DNA gyrase and is bacteriostatic against anaerobes",
                "C": "It blocks fungal ergosterol synthesis in the follicular epithelium",
                "D": "Its oxidizing activity is directly bactericidal without inducing bacterial resistance",
                "E": "It chelates bacterial iron and prevents follicular colonization"
              },
              "correct": "D",
              "explanation": "Benzoyl peroxide penetrates follicular openings and converts to benzoic acid. Its oxidizing activity is directly bactericidal against Cutibacterium acnes without inducing bacterial resistance, and it provides mild comedolytic and anti-inflammatory effects. Binding the 50S ribosomal subunit is not how benzoyl peroxide acts against Cutibacterium acnes. Benzoyl peroxide acts by oxidizing activity, not by inhibiting DNA gyrase. Benzoyl peroxide acts on Cutibacterium acnes, not by blocking fungal ergosterol synthesis. Benzoyl peroxide kills bacteria by oxidizing activity, not by chelating iron. Sources: Critical Care SDL 07 notes (benzoyl peroxide).",
              "boardPrep": "Step 1: benzoyl peroxide is bactericidal against Cutibacterium acnes and does not induce resistance. COMLEX: benzoyl peroxide is often combined with a topical antibiotic to limit resistance.",
              "crossRef": "📎 SDL 6 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Binding the 50S ribosomal subunit is not how benzoyl peroxide acts against Cutibacterium acnes.",
                "B": "Benzoyl peroxide acts by oxidizing activity, not by inhibiting DNA gyrase.",
                "C": "Benzoyl peroxide acts on Cutibacterium acnes, not by blocking fungal ergosterol synthesis.",
                "E": "Benzoyl peroxide kills bacteria by oxidizing activity, not by chelating iron."
              }
            },
            {
              "id": "sdl07_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for treating acne or inflammatory dermatoses using disease severity and medication safety.",
              "batch": 1,
              "stem": "A 19-year-old man has mild to moderate acne vulgaris and asks why combination topical therapy is preferred. Which of the following best explains the preference for combination topical therapy over monotherapy?",
              "choices": {
                "A": "It targets multiple pathogenic mechanisms and limits bacterial resistance",
                "B": "A single topical antibiotic covers the four acne drivers",
                "C": "Topical antibiotic monotherapy prevents resistant organisms",
                "D": "Clinical improvement is optimal after 1 week of therapy",
                "E": "Treatment acts on follicular keratinization as its single target"
              },
              "correct": "A",
              "explanation": "For mild to moderate acne, combination topical therapy targeting multiple pathogenic mechanisms is preferred over monotherapy because it improves efficacy, reduces side effects, and limits bacterial resistance. Examples include pairing benzoyl peroxide with clindamycin or adapalene. A single topical antibiotic does not cover every acne driver, which is why combination therapy is preferred. Topical antibiotic monotherapy promotes resistant organisms, which is one reason combination therapy is preferred. Optimal clinical improvement typically requires 8 to 12 weeks of therapy, not 1 week. Acne treatment addresses sebum production, bacterial growth, and inflammation as well as follicular keratinization. Sources: Critical Care SDL 07 notes (mild to moderate acne).",
              "boardPrep": "Step 1: combination topical therapy for acne targets several pathogenic steps and limits resistance. COMLEX: acne is driven by sebum, abnormal keratinization, Cutibacterium acnes, and inflammation.",
              "crossRef": "📎 SDL 6 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "A single topical antibiotic does not cover every acne driver, which is why combination therapy is preferred.",
                "C": "Topical antibiotic monotherapy promotes resistant organisms, which is one reason combination therapy is preferred.",
                "D": "Optimal clinical improvement typically requires 8 to 12 weeks of therapy, not 1 week.",
                "E": "Acne treatment addresses sebum production, bacterial growth, and inflammation as well as follicular keratinization."
              }
            },
            {
              "id": "sdl07_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for treating acne or inflammatory dermatoses using disease severity and medication safety.",
              "batch": 1,
              "stem": "A 45-year-old woman has mild atopic dermatitis on the face and in skin folds. Which of the following corticosteroid choices matches this site and severity?",
              "choices": {
                "A": "A very-high-potency topical corticosteroid",
                "B": "A high-potency topical corticosteroid under occlusion",
                "C": "A low-potency topical corticosteroid",
                "D": "An oral corticosteroid continued after the rash clears",
                "E": "A high-potency topical corticosteroid applied to the eyelids"
              },
              "correct": "C",
              "explanation": "A low-potency topical corticosteroid matches this patient's mild atopic dermatitis. A very-high-potency topical corticosteroid is too potent for this patient's mild disease. A high-potency topical corticosteroid under occlusion is too potent for this patient's mild disease. An oral corticosteroid continued after the rash clears is unnecessary for this patient. A high-potency topical corticosteroid applied to the eyelids is too potent for this patient's mild disease. Sources: Critical Care SDL 07 notes (matching potency to anatomic site).",
              "boardPrep": "Step 1: a low-potency topical corticosteroid matches this patient's mild atopic dermatitis.",
              "crossRef": "📎 SDL 6 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "A very-high-potency topical corticosteroid is too potent for this patient's mild disease.",
                "B": "A high-potency topical corticosteroid under occlusion is too potent for this patient's mild disease.",
                "D": "An oral corticosteroid continued after the rash clears is unnecessary for this patient.",
                "E": "A high-potency topical corticosteroid applied to the eyelids is too potent for this patient's mild disease."
              }
            },
            {
              "id": "sdl07_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for treating acne or inflammatory dermatoses using disease severity and medication safety.",
              "batch": 1,
              "stem": "A 27-year-old man has severe nodular acne that has not responded to standard therapy. Which of the following is reserved for this presentation?",
              "choices": {
                "A": "Over-the-counter salicylic acid",
                "B": "Oral isotretinoin",
                "C": "Topical adapalene",
                "D": "Topical benzoyl peroxide",
                "E": "Topical metronidazole"
              },
              "correct": "B",
              "explanation": "Oral isotretinoin is reserved strictly for severe nodular or cystic acne recalcitrant to standard therapy because of its systemic toxicities. It inhibits sebaceous gland size and function. Salicylic acid is an over-the-counter option for mild comedonal acne, not severe nodular acne. Topical adapalene is a first-line agent for mild to moderate acne, not the drug reserved for severe nodular acne. Benzoyl peroxide is used in topical acne regimens, not reserved for severe nodular acne that has failed standard therapy. Topical metronidazole is used for papulopustular rosacea, not severe nodular acne. Sources: Critical Care SDL 07 notes (moderate to severe inflammatory or recalcitrant nodular acne).",
              "boardPrep": "Step 1: oral isotretinoin is reserved for severe recalcitrant nodular or cystic acne. COMLEX: isotretinoin has systemic toxicities.",
              "crossRef": "📎 SDL 6 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Salicylic acid is an over-the-counter option for mild comedonal acne, not severe nodular acne.",
                "C": "Topical adapalene is a first-line agent for mild to moderate acne, not the drug reserved for severe nodular acne.",
                "D": "Benzoyl peroxide is used in topical acne regimens, not reserved for severe nodular acne that has failed standard therapy.",
                "E": "Topical metronidazole is used for papulopustular rosacea, not severe nodular acne."
              }
            },
            {
              "id": "sdl07_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict local and systemic adverse effects, including retinoid teratogenicity and corticosteroid-related skin changes.",
              "batch": 1,
              "stem": "A 24-year-old woman is being considered for oral isotretinoin. Which of the following adverse effects is the critical systemic risk of this drug?",
              "choices": {
                "A": "Hypothalamic-pituitary-adrenal axis suppression",
                "B": "Cushingoid body habitus with facial rounding",
                "C": "Growth retardation in a young child",
                "D": "Severe birth defects from teratogenicity",
                "E": "Clostridioides difficile colitis"
              },
              "correct": "D",
              "explanation": "Retinoic acids regulate mammalian embryogenesis, and excessive systemic exposure causes severe birth defects. Patients of childbearing potential must participate in the mandatory iPLEDGE REMS program. Hypothalamic-pituitary-adrenal axis suppression is not the critical systemic risk of oral isotretinoin. A cushingoid body habitus is not the critical systemic risk of oral isotretinoin. Growth retardation is not the critical systemic risk of oral isotretinoin. Clostridioides difficile colitis is not the critical systemic risk of oral isotretinoin. Sources: Critical Care SDL 07 notes (retinoid teratogenicity).",
              "boardPrep": "Step 1: teratogenicity is the critical systemic risk of oral isotretinoin. COMLEX: isotretinoin requires contraception and pregnancy testing through iPLEDGE.",
              "crossRef": "📎 SDL 6 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Hypothalamic-pituitary-adrenal axis suppression is not the critical systemic risk of oral isotretinoin.",
                "B": "A cushingoid body habitus is not the critical systemic risk of oral isotretinoin.",
                "C": "Growth retardation is not the critical systemic risk of oral isotretinoin.",
                "E": "Clostridioides difficile colitis is not the critical systemic risk of oral isotretinoin."
              }
            },
            {
              "id": "sdl07_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict local and systemic adverse effects, including retinoid teratogenicity and corticosteroid-related skin changes.",
              "batch": 1,
              "stem": "A 58-year-old man has used a potent topical anti-inflammatory cream on the forearms for many months. The treated skin is depressed, shiny, and wrinkled, with telangiectases and purpura. Which of the following adverse effects explains these skin changes?",
              "choices": {
                "A": "Photosensitivity from a topical retinoid",
                "B": "Skin atrophy from prolonged corticosteroid use",
                "C": "Hypopigmentation of the treated skin",
                "D": "Hypertrichosis limited to untreated skin",
                "E": "Allergic contact dermatitis from neomycin"
              },
              "correct": "B",
              "explanation": "Prolonged or potent topical corticosteroid use causes skin atrophy, seen as depressed, shiny, wrinkled cigarette-paper skin with telangiectases, purpura, and ecchymosis. Other local effects include striae, corticoid rosacea, perioral dermatitis, steroid acne, and hypopigmentation. Photosensitivity does not explain depressed, shiny, wrinkled skin with telangiectases and purpura. Hypopigmentation does not produce depressed, shiny, wrinkled skin with telangiectases and purpura. Hypertrichosis can occur with topical corticosteroids, but it does not explain depressed, shiny, wrinkled skin with telangiectases. Allergic contact dermatitis from neomycin does not explain these skin changes. Sources: Critical Care SDL 07 notes (topical corticosteroid local skin changes).",
              "boardPrep": "Step 1: prolonged potent topical corticosteroids cause skin atrophy. COMLEX: atrophic corticosteroid skin is depressed, shiny, and wrinkled, with telangiectases and purpura.",
              "crossRef": "📎 SDL 6 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Photosensitivity does not explain depressed, shiny, wrinkled skin with telangiectases and purpura.",
                "C": "Hypopigmentation does not produce depressed, shiny, wrinkled skin with telangiectases and purpura.",
                "D": "Hypertrichosis can occur with topical corticosteroids, but it does not explain depressed, shiny, wrinkled skin with telangiectases.",
                "E": "Allergic contact dermatitis from neomycin does not explain these skin changes."
              }
            },
            {
              "id": "sdl07_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict local and systemic adverse effects, including retinoid teratogenicity and corticosteroid-related skin changes.",
              "batch": 1,
              "stem": "A 33-year-old woman using benzoyl peroxide notices that her pillowcases and towels have lost their color. Which of the following adverse effects of benzoyl peroxide explains this?",
              "choices": {
                "A": "Bleaching of fabrics and hair",
                "B": "Steroid acne at the application site",
                "C": "Hypertriglyceridemia with risk of pancreatitis",
                "D": "Bloody diarrhea from Clostridioides difficile",
                "E": "Hypothalamic-pituitary-adrenal axis suppression"
              },
              "correct": "A",
              "explanation": "Benzoyl peroxide causes dryness, irritation, rare contact sensitization in about 1 percent of users, and bleaching of hair, clothing, and bedding. Steroid acne does not explain the loss of color in this patient's pillowcases and towels. Hypertriglyceridemia does not explain the loss of color in this patient's pillowcases and towels. Bloody diarrhea from Clostridioides difficile does not explain the loss of color in this patient's pillowcases and towels. Hypothalamic-pituitary-adrenal axis suppression does not explain the loss of color in this patient's pillowcases and towels. Sources: Critical Care SDL 07 notes (topical antimicrobial local effects).",
              "boardPrep": "Step 1: benzoyl peroxide can bleach hair, clothing, and bedding. COMLEX: local irritation from benzoyl peroxide is common, and contact sensitization is rare.",
              "crossRef": "📎 SDL 6 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Steroid acne does not explain the loss of color in this patient's pillowcases and towels.",
                "C": "Hypertriglyceridemia does not explain the loss of color in this patient's pillowcases and towels.",
                "D": "Bloody diarrhea from Clostridioides difficile does not explain the loss of color in this patient's pillowcases and towels.",
                "E": "Hypothalamic-pituitary-adrenal axis suppression does not explain the loss of color in this patient's pillowcases and towels."
              }
            },
            {
              "id": "sdl07_q10",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Apply patient-specific contraindications to identify a safer dermatologic medication in a focused vignette.",
              "batch": 1,
              "stem": "A 26-year-old woman who is pregnant has acne vulgaris. Which of the following is a safer selection for her acne?",
              "choices": {
                "A": "Tazarotene",
                "B": "Oral isotretinoin",
                "C": "Oral doxycycline",
                "D": "Tretinoin",
                "E": "Azelaic acid"
              },
              "correct": "E",
              "explanation": "Topical azelaic acid, which also helps post-inflammatory hyperpigmentation, is a safer selection for this patient's acne. Tazarotene is contraindicated because of teratogenicity in this patient. Oral isotretinoin is contraindicated in this patient. Oral doxycycline is avoided in this patient. Tretinoin should be avoided in this patient. Sources: Critical Care SDL 07 notes (pregnant patient with acne).",
              "boardPrep": "Step 1: topical azelaic acid is a safer acne choice for this patient.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Tazarotene is contraindicated because of teratogenicity in this patient.",
                "B": "Oral isotretinoin is contraindicated in this patient.",
                "C": "Oral doxycycline is avoided in this patient.",
                "D": "Tretinoin should be avoided in this patient."
              }
            },
            {
              "id": "sdl07_q11",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Apply patient-specific contraindications to identify a safer dermatologic medication in a focused vignette.",
              "batch": 1,
              "stem": "A 4-year-old child has moderate atopic dermatitis on the face and flexural creases. Which of the following is a safer selection for this child?",
              "choices": {
                "A": "Clobetasol propionate under an occlusive dressing",
                "B": "A short course of low-potency hydrocortisone",
                "C": "Halobetasol propionate applied to the face",
                "D": "Augmented betamethasone dipropionate on the eyelids",
                "E": "A very-high-potency corticosteroid continued after clearance"
              },
              "correct": "B",
              "explanation": "A safer selection is a short course of hydrocortisone. Clobetasol propionate under occlusion carries high risks of facial skin atrophy, corticoid rosacea, HPA-axis suppression, and growth retardation for this child. Halobetasol propionate carries high risks for this child. Augmented betamethasone dipropionate carries high risks for this child. A very-high-potency corticosteroid continued after clearance carries high risks for this child. Sources: Critical Care SDL 07 notes (pediatric atopic dermatitis).",
              "boardPrep": "Step 1: a short course of low-potency hydrocortisone is a safer selection for this child. COMLEX: children need lower total corticosteroid exposure because of systemic toxicity and growth risk.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Clobetasol propionate under occlusion carries high risks of facial skin atrophy, corticoid rosacea, HPA-axis suppression, and growth retardation for this child.",
                "C": "Halobetasol propionate carries high risks for this child.",
                "D": "Augmented betamethasone dipropionate carries high risks for this child.",
                "E": "A very-high-potency corticosteroid continued after clearance carries high risks for this child."
              }
            },
            {
              "id": "sdl07_q12",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Apply patient-specific contraindications to identify a safer dermatologic medication in a focused vignette.",
              "batch": 1,
              "stem": "A 41-year-old man applied an over-the-counter triple antibiotic ointment to a superficial crusted lesion and developed worsening erythema, pruritus, and vesicles. Which of the following is a safer topical switch?",
              "choices": {
                "A": "Mupirocin",
                "B": "Neomycin",
                "C": "Triple antibiotic ointment",
                "D": "Neomycin-polymyxin B ointment",
                "E": "Bacitracin"
              },
              "correct": "A",
              "explanation": "Neomycin and bacitracin frequently cause allergic contact dermatitis. After a reaction to triple antibiotic ointment, a safer switch is topical mupirocin or ozenoxacin. Neomycin is a common cause of allergic contact dermatitis and is an offending agent in this reaction. Another course of the triple antibiotic ointment would continue exposure to the offending agents. Neomycin-polymyxin B ointment still contains neomycin and would continue exposure to an offending agent. Bacitracin is a common cause of allergic contact dermatitis and would continue exposure to an offending agent. Sources: Critical Care SDL 07 notes (contact dermatitis to wound ointment).",
              "boardPrep": "Step 1: after contact dermatitis from triple antibiotic ointment, switch to mupirocin or ozenoxacin. COMLEX: neomycin and bacitracin are common causes of allergic contact dermatitis.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "Neomycin is a common cause of allergic contact dermatitis and is an offending agent in this reaction.",
                "C": "Another course of the triple antibiotic ointment would continue exposure to the offending agents.",
                "D": "Neomycin-polymyxin B ointment still contains neomycin and would continue exposure to an offending agent.",
                "E": "Bacitracin is a common cause of allergic contact dermatitis and would continue exposure to an offending agent."
              }
            },
            {
              "id": "sdl07_q13",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate the mechanisms and therapeutic roles of topical retinoids, topical corticosteroids, and common topical antimicrobials.",
              "batch": 2,
              "stem": "A 31-year-old man has honey-crusted lesions around the nose, and impetigo is diagnosed. Topical mupirocin is prescribed. Which of the following best describes the action and coverage of mupirocin?",
              "choices": {
                "A": "It inhibits bacterial dihydrofolate reductase and covers Pseudomonas aeruginosa",
                "B": "It inhibits DNA gyrase and covers Gram-negative rods",
                "C": "It inhibits bacterial protein synthesis and covers Staphylococcus aureus and MRSA",
                "D": "It inhibits cell wall lipid-carrier dephosphorylation and covers anaerobes",
                "E": "It binds fungal ergosterol and covers dermatophytes"
              },
              "correct": "C",
              "explanation": "Mupirocin is a protein synthesis inhibitor active against Staphylococcus aureus, including MRSA, and group A beta-hemolytic streptococci. It is also used intranasally for MRSA decolonization. Inhibiting bacterial dihydrofolate reductase and covering Pseudomonas aeruginosa is not the action and coverage of mupirocin. Inhibiting DNA gyrase and covering Gram-negative rods is not the action and coverage of mupirocin. Inhibiting cell wall lipid-carrier dephosphorylation is not the action of mupirocin. Mupirocin is an antibacterial protein synthesis inhibitor, not an antifungal. Sources: Critical Care SDL 07 notes (gram-positive topical agents).",
              "boardPrep": "Step 1: mupirocin inhibits protein synthesis and covers Staphylococcus aureus, including MRSA, and group A streptococci. COMLEX: intranasal mupirocin is used for MRSA decolonization.",
              "crossRef": "📎 SDL 6 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Inhibiting bacterial dihydrofolate reductase and covering Pseudomonas aeruginosa is not the action and coverage of mupirocin.",
                "B": "Inhibiting DNA gyrase and covering Gram-negative rods is not the action and coverage of mupirocin.",
                "D": "Inhibiting cell wall lipid-carrier dephosphorylation is not the action of mupirocin.",
                "E": "Mupirocin is an antibacterial protein synthesis inhibitor, not an antifungal."
              }
            },
            {
              "id": "sdl07_q14",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate the mechanisms and therapeutic roles of topical retinoids, topical corticosteroids, and common topical antimicrobials.",
              "batch": 2,
              "stem": "A 67-year-old woman applies a double antibiotic ointment containing bacitracin and polymyxin B to a minor skin abrasion. Which of the following best describes the action of polymyxin B?",
              "choices": {
                "A": "It inhibits protein synthesis in Staphylococcus aureus",
                "B": "It inhibits DNA gyrase A and topoisomerase IV",
                "C": "It inhibits dephosphorylation of a cell wall lipid carrier",
                "D": "It disrupts Gram-negative cell membranes",
                "E": "It blocks bacterial folate synthesis in the skin"
              },
              "correct": "D",
              "explanation": "Polymyxin B disrupts Gram-negative cell membranes. Double ointments with bacitracin and polymyxin B, and triple ointments with neomycin, bacitracin, and polymyxin B, are used for minor skin trauma. Inhibiting protein synthesis in Staphylococcus aureus is not the action of polymyxin B. Inhibiting DNA gyrase A and topoisomerase IV is not the action of polymyxin B. Inhibiting dephosphorylation of a cell wall lipid carrier is not the action of polymyxin B. Blocking bacterial folate synthesis is not the action of polymyxin B. Sources: Critical Care SDL 07 notes (gram-negative and combination agents).",
              "boardPrep": "Step 1: polymyxin B disrupts Gram-negative cell membranes. COMLEX: double and triple antibiotic ointments are used for minor skin trauma.",
              "crossRef": "📎 SDL 6 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Inhibiting protein synthesis in Staphylococcus aureus is not the action of polymyxin B.",
                "B": "Inhibiting DNA gyrase A and topoisomerase IV is not the action of polymyxin B.",
                "C": "Inhibiting dephosphorylation of a cell wall lipid carrier is not the action of polymyxin B.",
                "E": "Blocking bacterial folate synthesis is not the action of polymyxin B."
              }
            },
            {
              "id": "sdl07_q15",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate the mechanisms and therapeutic roles of topical retinoids, topical corticosteroids, and common topical antimicrobials.",
              "batch": 2,
              "stem": "A 52-year-old man has papulopustular rosacea and is prescribed topical ivermectin. Which of the following best describes the action of ivermectin in rosacea?",
              "choices": {
                "A": "It blocks bacterial folate synthesis in the skin",
                "B": "It is anti-inflammatory and lethal to Demodex mites",
                "C": "It inhibits Cutibacterium acnes protein synthesis and lightens pigmentation",
                "D": "It inhibits bacterial dihydrofolate reductase",
                "E": "It suppresses sebum production by shrinking sebaceous glands"
              },
              "correct": "B",
              "explanation": "Topical metronidazole, which acts through anti-inflammatory and immunosuppressive effects, and ivermectin, which is anti-inflammatory and lethal to Demodex mites, are used for papulopustular rosacea. Blocking bacterial folate synthesis is not how ivermectin acts in rosacea. Inhibiting Cutibacterium acnes protein synthesis and lightening hyperpigmentation is not how ivermectin acts in rosacea. Inhibiting bacterial dihydrofolate reductase is not how ivermectin acts in rosacea. Suppressing sebum production by shrinking sebaceous glands is not how ivermectin acts in rosacea. Sources: Critical Care SDL 07 notes (rosacea agents).",
              "boardPrep": "Step 1: ivermectin is anti-inflammatory and lethal to Demodex mites in rosacea. COMLEX: topical metronidazole and ivermectin are used for papulopustular rosacea.",
              "crossRef": "📎 SDL 6 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Blocking bacterial folate synthesis is not how ivermectin acts in rosacea.",
                "C": "Inhibiting Cutibacterium acnes protein synthesis and lightening hyperpigmentation is not how ivermectin acts in rosacea.",
                "D": "Inhibiting bacterial dihydrofolate reductase is not how ivermectin acts in rosacea.",
                "E": "Suppressing sebum production by shrinking sebaceous glands is not how ivermectin acts in rosacea."
              }
            },
            {
              "id": "sdl07_q16",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for treating acne or inflammatory dermatoses using disease severity and medication safety.",
              "batch": 2,
              "stem": "An 18-year-old woman with mild to moderate acne is prescribed adapalene as part of a two-drug topical regimen that also includes benzoyl peroxide. Which of the following properties of adapalene supports this pairing?",
              "choices": {
                "A": "Adapalene is photochemically stable with benzoyl peroxide",
                "B": "Adapalene is inactivated when both are applied together",
                "C": "Adapalene is an oral retinoid reserved for severe nodular acne",
                "D": "Adapalene increases systemic absorption of benzoyl peroxide",
                "E": "Adapalene is a keratolytic beta-hydroxy acid sold over the counter"
              },
              "correct": "A",
              "explanation": "One example of a two-drug topical acne regimen is pairing benzoyl peroxide with adapalene, which is photochemically stable with benzoyl peroxide. Adapalene is photochemically stable with benzoyl peroxide, so the combination is usable. Adapalene is a topical retinoid used for mild to moderate acne, not an oral retinoid. Adapalene is photochemically stable with benzoyl peroxide; it does not act by increasing benzoyl peroxide absorption. Salicylic acid is the keratolytic beta-hydroxy acid sold over the counter, not adapalene. Sources: Critical Care SDL 07 notes (mild to moderate acne).",
              "boardPrep": "Step 1: adapalene can be paired with benzoyl peroxide because it is photochemically stable with it. COMLEX: adapalene can be used in a two-drug topical acne regimen with benzoyl peroxide.",
              "crossRef": "📎 SDL 6 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Adapalene is photochemically stable with benzoyl peroxide, so the combination is usable.",
                "C": "Adapalene is a topical retinoid used for mild to moderate acne, not an oral retinoid.",
                "D": "Adapalene is photochemically stable with benzoyl peroxide; it does not act by increasing benzoyl peroxide absorption.",
                "E": "Salicylic acid is the keratolytic beta-hydroxy acid sold over the counter, not adapalene."
              }
            },
            {
              "id": "sdl07_q17",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for treating acne or inflammatory dermatoses using disease severity and medication safety.",
              "batch": 2,
              "stem": "A 39-year-old woman has atopic dermatitis on the eyelids and face that has needed repeated topical corticosteroid courses. A steroid-sparing topical is planned to avoid long-term corticosteroid toxicity. Which of the following is a steroid-sparing topical option for this site?",
              "choices": {
                "A": "Clobetasol propionate ointment",
                "B": "Tacrolimus ointment",
                "C": "Halobetasol propionate cream",
                "D": "Augmented betamethasone dipropionate ointment",
                "E": "Fluocinonide cream under occlusion"
              },
              "correct": "B",
              "explanation": "To avoid long-term corticosteroid toxicity on sensitive sites or in children, nonsteroidal topicals are used. These include topical calcineurin inhibitors such as tacrolimus ointment and pimecrolimus cream, and the topical PDE4 inhibitor crisaborole for mild-to-moderate atopic dermatitis. Clobetasol is a very-high-potency corticosteroid, not a steroid-sparing agent. Halobetasol is a very-high-potency corticosteroid, not a steroid-sparing agent. Augmented betamethasone dipropionate is a very-high-potency corticosteroid, not a steroid-sparing agent. Fluocinonide is a high-potency corticosteroid, and occlusion increases absorption on sensitive skin. Sources: Critical Care SDL 07 notes (steroid-sparing therapy).",
              "boardPrep": "Step 1: topical calcineurin inhibitors are steroid-sparing options for atopic dermatitis on sensitive sites. COMLEX: calcineurin inhibitors carry a black box warning about long-term animal tumorigenicity and should not be used with occlusion.",
              "crossRef": "📎 SDL 6 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Clobetasol is a very-high-potency corticosteroid, not a steroid-sparing agent.",
                "C": "Halobetasol is a very-high-potency corticosteroid, not a steroid-sparing agent.",
                "D": "Augmented betamethasone dipropionate is a very-high-potency corticosteroid, not a steroid-sparing agent.",
                "E": "Fluocinonide is a high-potency corticosteroid, and occlusion increases absorption on sensitive skin."
              }
            },
            {
              "id": "sdl07_q18",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for treating acne or inflammatory dermatoses using disease severity and medication safety.",
              "batch": 2,
              "stem": "A 61-year-old man with plaque psoriasis on the elbows has cleared after a course of a high-potency topical corticosteroid. Which of the following is the next step in topical corticosteroid management?",
              "choices": {
                "A": "Continued high-potency corticosteroid maintenance",
                "B": "An occlusive dressing for maintenance",
                "C": "A switch to a very-high-potency corticosteroid for maintenance",
                "D": "Continued high-potency corticosteroid use on nearby skin for maintenance",
                "E": "Reduce the potency of maintenance therapy"
              },
              "correct": "E",
              "explanation": "High- or very-high-potency corticosteroids are reserved for thick, hyperkeratotic areas such as stubborn psoriatic plaques. Once remission is achieved, therapy should be stepped down. Once remission is achieved, therapy should be stepped down, not continued at high potency for maintenance. Occlusion increases absorption and is not the maintenance step after clearance. Maintenance after remission uses a lower potency, not a very-high-potency corticosteroid. Continuing the high-potency corticosteroid on nearby skin is not the next step after the elbow plaques have cleared. Sources: Critical Care SDL 07 notes (matching potency to anatomic site and disease severity).",
              "boardPrep": "Step 1: after remission, step down the potency of maintenance therapy. COMLEX: potency is matched to site and severity, then reduced once the disease is controlled.",
              "crossRef": "📎 SDL 6 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Once remission is achieved, therapy should be stepped down, not continued at high potency for maintenance.",
                "B": "Occlusion increases absorption and is not the maintenance step after clearance.",
                "C": "Maintenance after remission uses a lower potency, not a very-high-potency corticosteroid.",
                "D": "Continuing the high-potency corticosteroid on nearby skin is not the next step after the elbow plaques have cleared."
              }
            },
            {
              "id": "sdl07_q19",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict local and systemic adverse effects, including retinoid teratogenicity and corticosteroid-related skin changes.",
              "batch": 2,
              "stem": "A 23-year-old woman taking oral acitretin for pustular psoriasis drinks alcohol. Which of the following explains why alcohol is dangerous with acitretin?",
              "choices": {
                "A": "Alcohol converts acitretin into etretinate that persists in fat for years",
                "B": "Alcohol slows the elimination of unchanged acitretin",
                "C": "Alcohol raises plasma acitretin by inhibiting its metabolism",
                "D": "Alcohol increases conversion of acitretin into a water-soluble metabolite",
                "E": "Alcohol displaces acitretin from plasma protein binding sites"
              },
              "correct": "A",
              "explanation": "Alcohol converts acitretin into etretinate, which persists in subcutaneous fat for years. Women taking acitretin must avoid pregnancy and blood donation for at least 3 years after discontinuation and strictly avoid ethanol during and for 2 months after therapy. The danger of alcohol with acitretin is conversion to etretinate, which persists in fat for years, not slower elimination of unchanged acitretin. Alcohol converts acitretin into etretinate, which persists in subcutaneous fat for years; the danger is not a rise in plasma acitretin from inhibited metabolism. Conversion of acitretin into a water-soluble metabolite is not the interaction that makes alcohol dangerous with acitretin. The interaction is metabolic conversion to etretinate, not displacement of acitretin from plasma proteins. Sources: Critical Care SDL 07 notes (acitretin teratogenicity).",
              "boardPrep": "Step 1: alcohol converts acitretin to etretinate, which persists in fat for years. COMLEX: pregnancy is avoided for at least 3 years after acitretin is stopped.",
              "crossRef": "📎 SDL 6 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "The danger of alcohol with acitretin is conversion to etretinate, which persists in fat for years, not slower elimination of unchanged acitretin.",
                "C": "Alcohol converts acitretin into etretinate, which persists in subcutaneous fat for years; the danger is not a rise in plasma acitretin from inhibited metabolism.",
                "D": "Conversion of acitretin into a water-soluble metabolite is not the interaction that makes alcohol dangerous with acitretin.",
                "E": "The interaction is metabolic conversion to etretinate, not displacement of acitretin from plasma proteins."
              }
            },
            {
              "id": "sdl07_q20",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict local and systemic adverse effects, including retinoid teratogenicity and corticosteroid-related skin changes.",
              "batch": 2,
              "stem": "A 48-year-old man applies a potent topical anti-inflammatory agent over a large area under occlusion for several weeks. He develops central weight gain, facial rounding, and easy bruising. Which of the following adverse effects explains this presentation?",
              "choices": {
                "A": "Hypervitaminosis A-like mucocutaneous dryness",
                "B": "Pseudotumor cerebri with raised intracranial pressure",
                "C": "Iatrogenic Cushing syndrome",
                "D": "Hepatotoxicity with elevated transaminases",
                "E": "Propylene glycol toxicity in a pediatric patient"
              },
              "correct": "C",
              "explanation": "Extensive, prolonged application of topical corticosteroids, especially high-potency agents or use under occlusion, can suppress the hypothalamic-pituitary-adrenal axis and cause iatrogenic Cushing syndrome. Children require much lower total exposure to develop systemic toxicity and are at particular risk for growth retardation. Hypervitaminosis A-like mucocutaneous dryness does not explain central weight gain, facial rounding, and easy bruising. Pseudotumor cerebri does not explain central weight gain, facial rounding, and easy bruising. Hepatotoxicity does not explain central weight gain, facial rounding, and easy bruising. Propylene glycol toxicity does not explain central weight gain, facial rounding, and easy bruising. Sources: Critical Care SDL 07 notes (topical corticosteroid systemic effects).",
              "boardPrep": "Step 1: extensive high-potency topical corticosteroids, especially under occlusion, can cause iatrogenic Cushing syndrome. COMLEX: systemic absorption can also suppress the HPA axis.",
              "crossRef": "📎 SDL 6 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Hypervitaminosis A-like mucocutaneous dryness does not explain central weight gain, facial rounding, and easy bruising.",
                "B": "Pseudotumor cerebri does not explain central weight gain, facial rounding, and easy bruising.",
                "D": "Hepatotoxicity does not explain central weight gain, facial rounding, and easy bruising.",
                "E": "Propylene glycol toxicity does not explain central weight gain, facial rounding, and easy bruising."
              }
            },
            {
              "id": "sdl07_q21",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict local and systemic adverse effects, including retinoid teratogenicity and corticosteroid-related skin changes.",
              "batch": 2,
              "stem": "A 70-year-old woman using topical clindamycin for acne develops bloody diarrhea, and Clostridioides difficile colitis is diagnosed. Which of the following explains how a topical antibiotic could cause this?",
              "choices": {
                "A": "Residual clindamycin was ingested from the hands and reached the colon",
                "B": "Topical clindamycin changed the skin flora, and those organisms colonized the colon",
                "C": "Topical clindamycin reached the colon by local spread through the abdominal wall",
                "D": "Topical clindamycin reaches the systemic circulation after application",
                "E": "Topical clindamycin damaged the colonic mucosa by direct contact with the skin"
              },
              "correct": "D",
              "explanation": "Approximately 10 percent of topical clindamycin is absorbed, with rare reports of bloody diarrhea and Clostridioides difficile pseudomembranous colitis. Ingestion of residual clindamycin from the hands is not how topical clindamycin causes this colitis. A change in skin flora with colonization of the colon does not explain colitis caused by topical clindamycin. Local spread through the abdominal wall is not how topical clindamycin causes this colitis. Direct contact with the skin does not damage the colonic mucosa and does not explain this colitis. Sources: Critical Care SDL 07 notes (topical antimicrobial systemic effects).",
              "boardPrep": "Step 1: topical clindamycin is partly absorbed and has rarely been linked to Clostridioides difficile colitis. COMLEX: a topical antibiotic can still have a systemic adverse effect.",
              "crossRef": "📎 SDL 6 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Ingestion of residual clindamycin from the hands is not how topical clindamycin causes this colitis.",
                "B": "A change in skin flora with colonization of the colon does not explain colitis caused by topical clindamycin.",
                "C": "Local spread through the abdominal wall is not how topical clindamycin causes this colitis.",
                "E": "Direct contact with the skin does not damage the colonic mucosa and does not explain this colitis."
              }
            },
            {
              "id": "sdl07_q22",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Apply patient-specific contraindications to identify a safer dermatologic medication in a focused vignette.",
              "batch": 2,
              "stem": "A 55-year-old man with severe plaque psoriasis has alcohol use disorder and elevated transaminases. Systemic therapy is needed. Which of the following is a safer systemic selection?",
              "choices": {
                "A": "Acitretin",
                "B": "Methotrexate",
                "C": "Oral isotretinoin",
                "D": "High-dose oral corticosteroid",
                "E": "Apremilast"
              },
              "correct": "E",
              "explanation": "In a patient with chronic alcohol use or elevated transaminases who needs systemic therapy for severe psoriasis, acitretin and methotrexate are contraindicated. Acitretin is strictly contraindicated with ethanol, and it causes hepatotoxicity. The primary long-term risk of methotrexate is liver damage. Safer selections are apremilast or targeted biologics after appropriate infectious screening. Acitretin is contraindicated with alcohol use, and acitretin causes hepatotoxicity. Methotrexate has liver damage as its primary long-term risk and requires periodic liver tests. Oral isotretinoin is not a safer systemic selection for severe psoriasis. The safer systemic selections listed for this patient are apremilast or targeted biologics, not an oral corticosteroid. Sources: Critical Care SDL 07 notes (liver disease or alcohol use and severe psoriasis).",
              "boardPrep": "Step 1: apremilast or a targeted biologic is safer than acitretin or methotrexate when liver disease or alcohol use is present. COMLEX: check liver risk before choosing systemic psoriasis therapy.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "Acitretin is contraindicated with alcohol use, and acitretin causes hepatotoxicity.",
                "B": "Methotrexate has liver damage as its primary long-term risk and requires periodic liver tests.",
                "C": "Oral isotretinoin is not a safer systemic selection for severe psoriasis.",
                "D": "The safer systemic selections listed for this patient are apremilast or targeted biologics, not an oral corticosteroid."
              }
            },
            {
              "id": "sdl07_q23",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Apply patient-specific contraindications to identify a safer dermatologic medication in a focused vignette.",
              "batch": 2,
              "stem": "A 37-year-old woman with severe psoriasis plans to become pregnant within the next 3 years. Which of the following is a safer option than acitretin for her psoriasis?",
              "choices": {
                "A": "Oral methotrexate",
                "B": "Topical calcipotriene",
                "C": "Oral isotretinoin",
                "D": "Topical tazarotene over a large body area",
                "E": "Oral doxycycline"
              },
              "correct": "B",
              "explanation": "Topical calcipotriene is a safer option for this patient's psoriasis. This choice is not a safer option for this patient's psoriasis. This choice is not suitable for treating this patient's psoriasis. This choice is not an appropriate treatment for this patient. This choice would not be appropriate for this patient's psoriasis. Sources: Critical Care SDL 07 notes (psoriasis and planned pregnancy).",
              "boardPrep": "Step 1: topical calcipotriene is a safer option for this patient's psoriasis.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "A": "This choice is not a safer option for this patient's psoriasis.",
                "C": "This choice is not suitable for treating this patient's psoriasis.",
                "D": "This choice is not an appropriate treatment for this patient.",
                "E": "This choice would not be appropriate for this patient's psoriasis."
              }
            },
            {
              "id": "sdl07_q24",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Apply patient-specific contraindications to identify a safer dermatologic medication in a focused vignette.",
              "batch": 2,
              "stem": "A 42-year-old woman who is pregnant has plaque psoriasis on the trunk. Which of the following is a safer selection?",
              "choices": {
                "A": "Topical calcitriol",
                "B": "Oral acitretin",
                "C": "Topical tazarotene",
                "D": "Clobetasol propionate under occlusion",
                "E": "Oral methotrexate"
              },
              "correct": "A",
              "explanation": "Topical calcitriol is a safer selection for this patient. This choice is not a safer selection for this patient. This choice is not an appropriate treatment for this patient. Clobetasol propionate under occlusion is not a safer selection for this patient. This choice is not suitable for this patient's psoriasis. Sources: Critical Care SDL 07 notes (psoriasis and pregnancy).",
              "boardPrep": "Step 1: topical calcitriol is a safer selection for this patient.",
              "crossRef": "📎 SDL 5 → Obj 4",
              "isHighYield": true,
              "whyNot": {
                "B": "This choice is not a safer selection for this patient.",
                "C": "This choice is not an appropriate treatment for this patient.",
                "D": "Clobetasol propionate under occlusion is not a safer selection for this patient.",
                "E": "This choice is not suitable for this patient's psoriasis."
              }
            }
          ]
        },
        {
          "sdlNumber": 8,
          "title": "SDL 8 — Pulmonary - Beta2-Agonists, Antimuscarinics, and Methylxanthines",
          "questions": [
            {
              "id": "sdl08_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare short- and long-acting beta2-agonists, muscarinic antagonists, and methylxanthines by receptor target, onset, duration, therapeutic role, and major adverse effects.",
              "batch": 1,
              "stem": "A 24-year-old man with asthma uses inhaled albuterol for wheezing. Which of the following best describes the receptor action of short-acting beta2-agonists?",
              "choices": {
                "A": "They block M3 muscarinic receptors and reduce acetylcholine signaling",
                "B": "They inhibit phosphodiesterase and prevent cAMP breakdown",
                "C": "They activate Gs-coupled beta2 receptors and raise intracellular cAMP",
                "D": "They activate Gi-coupled beta2 receptors and lower intracellular cAMP",
                "E": "They activate leukotriene receptors on airway smooth muscle"
              },
              "correct": "C",
              "explanation": "Short-acting beta2-agonists selectively activate beta2-adrenergic receptors on airway smooth muscle. These are Gs protein-coupled receptors that stimulate adenylyl cyclase and raise intracellular cAMP, which relaxes bronchial smooth muscle. Blocking M3 muscarinic receptors is not the receptor action of these beta2-agonists. Inhibiting phosphodiesterase is not the receptor action of these beta2-agonists. Beta2 receptors are not Gi-coupled, and these agonists do not lower cAMP. Activating leukotriene receptors is not the receptor action of these beta2-agonists. Sources: Critical Care SDL 08 notes (SABA receptor target and mechanism).",
              "boardPrep": "Step 1: beta2-agonists raise cAMP through Gs-coupled receptors and relax airway smooth muscle. COMLEX: elevated cAMP also inhibits mast cell mediator release and enhances mucociliary transport.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Blocking M3 muscarinic receptors is not the receptor action of these beta2-agonists.",
                "B": "Inhibiting phosphodiesterase is not the receptor action of these beta2-agonists.",
                "D": "Beta2 receptors are not Gi-coupled, and these agonists do not lower cAMP.",
                "E": "Activating leukotriene receptors is not the receptor action of these beta2-agonists."
              }
            },
            {
              "id": "sdl08_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare short- and long-acting beta2-agonists, muscarinic antagonists, and methylxanthines by receptor target, onset, duration, therapeutic role, and major adverse effects.",
              "batch": 1,
              "stem": "A 37-year-old woman with COPD uses inhaled tiotropium once daily. Which of the following best describes the receptor target of tiotropium?",
              "choices": {
                "A": "Activation of beta2-adrenergic receptors",
                "B": "Inhibition of phosphodiesterase in bronchial muscle",
                "C": "Antagonism of adenosine receptors",
                "D": "Blockade of histamine H1 receptors",
                "E": "Competitive antagonism at M3 muscarinic receptors"
              },
              "correct": "E",
              "explanation": "Muscarinic antagonists act as competitive antagonists at postganglionic muscarinic receptors, preferentially M3 receptors, on airway smooth muscle and submucosal glands. Activating beta2-adrenergic receptors is not the receptor target of tiotropium. Inhibiting phosphodiesterase is not the receptor target of tiotropium. Antagonism of adenosine receptors is not the receptor target of tiotropium. Muscarinic antagonists block acetylcholine at muscarinic receptors, not histamine at H1 receptors. Sources: Critical Care SDL 08 notes (muscarinic antagonists, receptor target).",
              "boardPrep": "Step 1: muscarinic antagonists block M3 receptors and reduce vagal bronchoconstriction. COMLEX: muscarinic antagonists also reduce vagally mediated mucus secretion.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Activating beta2-adrenergic receptors is not the receptor target of tiotropium.",
                "B": "Inhibiting phosphodiesterase is not the receptor target of tiotropium.",
                "C": "Antagonism of adenosine receptors is not the receptor target of tiotropium.",
                "D": "Muscarinic antagonists block acetylcholine at muscarinic receptors, not histamine at H1 receptors."
              }
            },
            {
              "id": "sdl08_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare short- and long-acting beta2-agonists, muscarinic antagonists, and methylxanthines by receptor target, onset, duration, therapeutic role, and major adverse effects.",
              "batch": 1,
              "stem": "A 58-year-old man with refractory COPD takes oral theophylline as add-on therapy. Which of the following best describes a proposed mechanism of theophylline?",
              "choices": {
                "A": "Nonselective phosphodiesterase inhibition that prevents cAMP breakdown",
                "B": "Selective activation of beta2-adrenergic receptors in the bronchi",
                "C": "Inhibition of acetylcholine release from airway nerves",
                "D": "Stimulation of presynaptic M2 autoreceptors on cholinergic nerves",
                "E": "Direct opening of potassium channels in bronchial muscle"
              },
              "correct": "A",
              "explanation": "Theophylline acts through multiple proposed mechanisms, including nonselective inhibition of phosphodiesterase, which prevents cAMP and cGMP breakdown. PDE3 inhibition contributes to airway smooth muscle relaxation, and PDE4 inhibition contributes to anti-inflammatory effects. Selective activation of beta2-adrenergic receptors is not a proposed mechanism of theophylline. Inhibition of acetylcholine release from airway nerves is not a proposed mechanism of theophylline. Theophylline does not stimulate presynaptic M2 autoreceptors. Theophylline is not described as opening airway potassium channels. Sources: Critical Care SDL 08 notes (methylxanthines, mechanism).",
              "boardPrep": "Step 1: theophylline inhibits phosphodiesterase and prevents breakdown of cAMP. COMLEX: theophylline also antagonizes adenosine receptors.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Selective activation of beta2-adrenergic receptors is not a proposed mechanism of theophylline.",
                "C": "Inhibition of acetylcholine release from airway nerves is not a proposed mechanism of theophylline.",
                "D": "Theophylline does not stimulate presynaptic M2 autoreceptors.",
                "E": "Theophylline is not described as opening airway potassium channels."
              }
            },
            {
              "id": "sdl08_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate airway smooth muscle tone, airflow obstruction, and respiratory findings in asthma or COPD to the pharmacologic rationale for bronchodilator selection.",
              "batch": 1,
              "stem": "A 19-year-old woman with asthma has sudden wheezing and chest tightness. Which of the following bronchodilators is required to reverse this acute bronchospasm quickly?",
              "choices": {
                "A": "Inhaled salmeterol by dry powder inhaler",
                "B": "An inhaled short-acting beta2-agonist",
                "C": "Oral extended-release theophylline",
                "D": "Inhaled tiotropium by dry powder inhaler",
                "E": "Oral roflumilast tablets"
              },
              "correct": "B",
              "explanation": "Because acute asthma symptoms are driven by rapid smooth muscle constriction from mast cell mediators and vagal reflexes, a rapid-onset inhaled short-acting beta2-agonist such as albuterol, or an inhaled corticosteroid with formoterol, is required to reverse bronchospasm. This is a maintenance option, not the quick-relief choice this question asks for. Oral theophylline is reserved for refractory disease and is not rescue therapy for this patient. Tiotropium is a once-daily maintenance inhaler, not rescue therapy for this patient. Roflumilast is a COPD maintenance drug, not a treatment for this patient's asthma. Sources: Critical Care SDL 08 notes (asthma, rationale for bronchodilator selection).",
              "boardPrep": "Step 1: acute bronchospasm is reversed with a rapid-onset inhaled short-acting beta2-agonist. COMLEX: short-acting beta2-agonists are rescue therapy in asthma and in all stages of COPD.",
              "crossRef": "📎 SDL 3 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "This is a maintenance option, not the quick-relief choice this question asks for.",
                "C": "Oral theophylline is reserved for refractory disease and is not rescue therapy for this patient.",
                "D": "Tiotropium is a once-daily maintenance inhaler, not rescue therapy for this patient.",
                "E": "Roflumilast is a COPD maintenance drug, not a treatment for this patient's asthma."
              }
            },
            {
              "id": "sdl08_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate airway smooth muscle tone, airflow obstruction, and respiratory findings in asthma or COPD to the pharmacologic rationale for bronchodilator selection.",
              "batch": 1,
              "stem": "A 46-year-old man has persistent asthma symptoms despite an inhaled corticosteroid. Which of the following describes how a long-acting beta2-agonist is used in asthma?",
              "choices": {
                "A": "As scheduled monotherapy without an inhaled corticosteroid",
                "B": "As the preferred rescue inhaler in place of a short-acting beta2-agonist",
                "C": "As add-on therapy reserved for severe COPD with chronic bronchitis",
                "D": "As adjunctive controller therapy combined with an inhaled corticosteroid",
                "E": "As oral therapy used when inhaled bronchodilators are insufficient"
              },
              "correct": "D",
              "explanation": "In asthma, long-acting beta2-agonists are used strictly as adjunctive controller therapy in combination with an inhaled corticosteroid. Monotherapy is contraindicated because it masks underlying bronchial inflammation and increases the risk of asthma-related death. Long-acting beta2-agonist monotherapy is contraindicated in asthma because it masks bronchial inflammation and increases the risk of asthma-related death. In asthma a LABA is not used alone as a rescue inhaler. Add-on therapy reserved for severe COPD with chronic bronchitis is not how a long-acting beta2-agonist is used in asthma. Oral therapy is not how an inhaled long-acting beta2-agonist is used in asthma. Sources: Critical Care SDL 08 notes (LABA therapeutic role).",
              "boardPrep": "Step 1: in asthma, a long-acting beta2-agonist is added to an inhaled corticosteroid and is not used alone. COMLEX: an inhaled corticosteroid is the controller foundation in persistent asthma.",
              "crossRef": "📎 SDL 3 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Long-acting beta2-agonist monotherapy is contraindicated in asthma because it masks bronchial inflammation and increases the risk of asthma-related death.",
                "B": "In asthma a LABA is not used alone as a rescue inhaler.",
                "C": "Add-on therapy reserved for severe COPD with chronic bronchitis is not how a long-acting beta2-agonist is used in asthma.",
                "E": "Oral therapy is not how an inhaled long-acting beta2-agonist is used in asthma."
              }
            },
            {
              "id": "sdl08_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate airway smooth muscle tone, airflow obstruction, and respiratory findings in asthma or COPD to the pharmacologic rationale for bronchodilator selection.",
              "batch": 1,
              "stem": "A 66-year-old man with COPD has progressive airflow obstruction and chronic cough. Which of the following explains why inhaled muscarinic antagonists are a foundation of maintenance therapy for him?",
              "choices": {
                "A": "Baseline vagal cholinergic tone is a major reversible cause of airway constriction in COPD",
                "B": "COPD is driven mainly by reversible eosinophilic airway inflammation",
                "C": "Muscarinic antagonists treat the underlying mucosal inflammation of COPD",
                "D": "Muscarinic antagonists are more effective than beta2-agonists for acute asthma rescue",
                "E": "COPD bronchoconstriction is driven mainly by beta2-receptor downregulation"
              },
              "correct": "A",
              "explanation": "In COPD, baseline resting vagal cholinergic tone is a major reversible determinant of airway smooth muscle constriction and mucus secretion. Because this tone is fully targetable without inducing cardiac beta1 stimulation or tolerance, inhaled muscarinic antagonists and long-acting beta2-agonists are the foundation of maintenance therapy. Eosinophilic Type 2 airway inflammation characterizes asthma, not the dominant mechanism in COPD. Bronchodilators do not treat underlying mucosal inflammation. In asthma, the baseline effect of antimuscarinics is no greater than that of beta2-agonists. Beta2-receptor downregulation can follow frequent beta2-agonist use and is not the reason muscarinic antagonists are used in COPD. Sources: Critical Care SDL 08 notes (COPD, rationale for bronchodilator selection).",
              "boardPrep": "Step 1: high resting vagal tone makes muscarinic antagonists a maintenance foundation in COPD. COMLEX: COPD obstruction is largely irreversible, but vagal tone is a reversible target.",
              "crossRef": "📎 SDL 3 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Eosinophilic Type 2 airway inflammation characterizes asthma, not the dominant mechanism in COPD.",
                "C": "Bronchodilators do not treat underlying mucosal inflammation.",
                "D": "In asthma, the baseline effect of antimuscarinics is no greater than that of beta2-agonists.",
                "E": "Beta2-receptor downregulation can follow frequent beta2-agonist use and is not the reason muscarinic antagonists are used in COPD."
              }
            },
            {
              "id": "sdl08_q07",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare short- and long-acting beta2-agonists, muscarinic antagonists, and methylxanthines by receptor target, onset, duration, therapeutic role, and major adverse effects.",
              "batch": 2,
              "stem": "A 62-year-old woman with COPD is prescribed inhaled salmeterol for maintenance. She asks whether she can use it when wheezing starts suddenly. Which of the following onset features of salmeterol answers her question?",
              "choices": {
                "A": "Salmeterol has a delayed onset and is not used for acute rescue",
                "B": "Salmeterol has an onset of 1 to 5 minutes and is used for acute rescue",
                "C": "Salmeterol acts within minutes and lasts 3 to 6 hours",
                "D": "Salmeterol is given orally and has a slower onset than inhaled drugs",
                "E": "Salmeterol reaches its peak effect within 15 minutes"
              },
              "correct": "A",
              "explanation": "Salmeterol has a delayed onset and cannot be used for acute rescue. Traditional long-acting beta2-agonists provide bronchodilation for at least 12 hours. Formoterol, in contrast, has both a rapid onset and a 12-hour duration. Salmeterol does not have an onset of 1 to 5 minutes and is not used for acute rescue. Salmeterol does not act within minutes or last only 3 to 6 hours. Salmeterol is an inhaled long-acting beta2-agonist, not an oral drug. Salmeterol has a delayed onset, so it does not reach its peak effect within 15 minutes. Sources: Critical Care SDL 08 notes (LABA onset and duration).",
              "boardPrep": "Step 1: salmeterol has a delayed onset and is not an acute rescue drug. COMLEX: formoterol differs from salmeterol by having a rapid onset.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Salmeterol does not have an onset of 1 to 5 minutes and is not used for acute rescue.",
                "C": "Salmeterol does not act within minutes or last only 3 to 6 hours.",
                "D": "Salmeterol is an inhaled long-acting beta2-agonist, not an oral drug.",
                "E": "Salmeterol has a delayed onset, so it does not reach its peak effect within 15 minutes."
              }
            },
            {
              "id": "sdl08_q08",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare short- and long-acting beta2-agonists, muscarinic antagonists, and methylxanthines by receptor target, onset, duration, therapeutic role, and major adverse effects.",
              "batch": 2,
              "stem": "A 71-year-old man with COPD uses inhaled ipratropium. Which of the following properties of inhaled muscarinic antagonists limits their systemic anticholinergic effects?",
              "choices": {
                "A": "They are highly lipophilic and stored in airway membranes",
                "B": "They are rapidly metabolized by CYP1A2 in the liver",
                "C": "They cross the blood-brain barrier and are cleared centrally",
                "D": "They are permanently charged and poorly absorbed",
                "E": "They are bound to plasma proteins and kept out of tissues"
              },
              "correct": "D",
              "explanation": "Because inhaled muscarinic antagonists are permanently charged quaternary ammonium compounds, they have poor systemic absorption and do not cross the blood-brain barrier. Systemic anticholinergic toxicity is therefore minimal. Lipophilic membrane retention is not the property that limits systemic effects of inhaled muscarinic antagonists. Rapid CYP1A2 metabolism is not the property that limits systemic effects of inhaled muscarinic antagonists. Inhaled muscarinic antagonists do not cross the blood-brain barrier. Poor systemic absorption, not plasma protein binding, limits systemic effects of inhaled muscarinic antagonists. Sources: Critical Care SDL 08 notes (muscarinic antagonists, onset and duration).",
              "boardPrep": "Step 1: inhaled muscarinic antagonists are charged and poorly absorbed, so systemic effects are limited. COMLEX: dry mouth is the most common adverse effect of inhaled muscarinic antagonists.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Lipophilic membrane retention is not the property that limits systemic effects of inhaled muscarinic antagonists.",
                "B": "Rapid CYP1A2 metabolism is not the property that limits systemic effects of inhaled muscarinic antagonists.",
                "C": "Inhaled muscarinic antagonists do not cross the blood-brain barrier.",
                "E": "Poor systemic absorption, not plasma protein binding, limits systemic effects of inhaled muscarinic antagonists."
              }
            },
            {
              "id": "sdl08_q09",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare short- and long-acting beta2-agonists, muscarinic antagonists, and methylxanthines by receptor target, onset, duration, therapeutic role, and major adverse effects.",
              "batch": 2,
              "stem": "A 54-year-old woman taking theophylline starts a macrolide antibiotic for pneumonia. Which of the following interactions is expected?",
              "choices": {
                "A": "The macrolide lowers theophylline levels and reduces its effect",
                "B": "Theophylline raises macrolide levels and increases antibiotic toxicity",
                "C": "The macrolide blocks theophylline absorption in the gut",
                "D": "Theophylline induces macrolide metabolism and shortens its effect",
                "E": "The macrolide raises theophylline levels toward the toxic range"
              },
              "correct": "E",
              "explanation": "Theophylline is a CYP1A2 and CYP3A4 substrate, and inhibitors such as macrolide and fluoroquinolone antibiotics raise theophylline levels to toxic ranges. Theophylline has a narrow therapeutic index that requires serum concentration monitoring. Macrolides inhibit theophylline metabolism and raise, rather than lower, theophylline levels. The interaction raises theophylline levels, not macrolide levels. The interaction is metabolic inhibition, not blocked gut absorption. Theophylline is a CYP1A2 and CYP3A4 substrate, not an inducer of macrolide metabolism. Sources: Critical Care SDL 08 notes (methylxanthines, adverse effects).",
              "boardPrep": "Step 1: macrolides can raise theophylline levels into the toxic range. COMLEX: theophylline toxicity can cause arrhythmias and seizures.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Macrolides inhibit theophylline metabolism and raise, rather than lower, theophylline levels.",
                "B": "The interaction raises theophylline levels, not macrolide levels.",
                "C": "The interaction is metabolic inhibition, not blocked gut absorption.",
                "D": "Theophylline is a CYP1A2 and CYP3A4 substrate, not an inducer of macrolide metabolism."
              }
            },
            {
              "id": "sdl08_q10",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate airway smooth muscle tone, airflow obstruction, and respiratory findings in asthma or COPD to the pharmacologic rationale for bronchodilator selection.",
              "batch": 2,
              "stem": "A 28-year-old man arrives in the emergency department with a severe asthma exacerbation and marked airflow obstruction. He is receiving nebulized albuterol. Which of the following additions provides additive bronchodilation and reduces hospitalizations?",
              "choices": {
                "A": "Adding oral theophylline",
                "B": "Adding inhaled salmeterol",
                "C": "Adding inhaled ipratropium",
                "D": "Adding oral roflumilast",
                "E": "Adding inhaled tiotropium"
              },
              "correct": "C",
              "explanation": "In severe acute asthma exacerbations presenting to emergency care with marked airflow obstruction, adding ipratropium to a short-acting beta2-agonist provides additive bronchodilation and reduces hospitalization rates. Oral theophylline is add-on therapy for refractory disease, not the adjunct described for severe acute asthma. Salmeterol is a maintenance bronchodilator, not the adjunct described for severe acute asthma. Roflumilast is used to reduce exacerbations in severe COPD with chronic bronchitis, not severe acute asthma. Tiotropium is an add-on maintenance option, not the adjunct described for severe acute asthma. Sources: Critical Care SDL 08 notes (asthma, severe acute exacerbations).",
              "boardPrep": "Step 1: in severe acute asthma, adding ipratropium to a short-acting beta2-agonist reduces hospitalizations.",
              "crossRef": "📎 SDL 3 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Oral theophylline is add-on therapy for refractory disease, not the adjunct described for severe acute asthma.",
                "B": "Salmeterol is a maintenance bronchodilator, not the adjunct described for severe acute asthma.",
                "D": "Roflumilast is used to reduce exacerbations in severe COPD with chronic bronchitis, not severe acute asthma.",
                "E": "Tiotropium is an add-on maintenance option, not the adjunct described for severe acute asthma."
              }
            },
            {
              "id": "sdl08_q11",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate airway smooth muscle tone, airflow obstruction, and respiratory findings in asthma or COPD to the pharmacologic rationale for bronchodilator selection.",
              "batch": 2,
              "stem": "A 69-year-old woman with COPD has ongoing breathlessness despite one maintenance inhaler. Which of the following regimens is used next?",
              "choices": {
                "A": "Two long-acting beta2-agonists given together on a fixed schedule",
                "B": "A long-acting muscarinic antagonist plus a long-acting beta2-agonist",
                "C": "Two long-acting muscarinic antagonists given together on a fixed schedule",
                "D": "An as-needed rescue inhaler plus oral theophylline",
                "E": "An inhaled corticosteroid plus oral roflumilast added for exacerbations"
              },
              "correct": "B",
              "explanation": "For persistent dyspnea or an inadequate response to a single long-acting agent, combining a long-acting muscarinic antagonist with a long-acting beta2-agonist uses both pathways at once. Two long-acting beta2-agonists act on the same pathway and do not add muscarinic blockade. Two long-acting muscarinic antagonists act on the same pathway and do not add beta2-driven relaxation. This combination is not the pairing described for persistent dyspnea on a single long-acting agent. Inhaled corticosteroids are less effective in COPD, and this pairing is not the combination described for persistent dyspnea. Sources: Critical Care SDL 08 notes (COPD, combination bronchodilators).",
              "boardPrep": "Step 1: combining a long-acting muscarinic antagonist with a long-acting beta2-agonist targets both pathways of airway tone. COMLEX: the combination targets both pathways of airway tone.",
              "crossRef": "📎 SDL 3 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Two long-acting beta2-agonists act on the same pathway and do not add muscarinic blockade.",
                "C": "Two long-acting muscarinic antagonists act on the same pathway and do not add beta2-driven relaxation.",
                "D": "This combination is not the pairing described for persistent dyspnea on a single long-acting agent.",
                "E": "Inhaled corticosteroids are less effective in COPD, and this pairing is not the combination described for persistent dyspnea."
              }
            },
            {
              "id": "sdl08_q12",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Relate airway smooth muscle tone, airflow obstruction, and respiratory findings in asthma or COPD to the pharmacologic rationale for bronchodilator selection.",
              "batch": 2,
              "stem": "A 64-year-old man with newly diagnosed COPD has minimal symptoms and a low risk of exacerbations. Which of the following bronchodilator plans fits this presentation?",
              "choices": {
                "A": "An as-needed short-acting bronchodilator",
                "B": "A scheduled long-acting bronchodilator as the rescue plan",
                "C": "Oral theophylline as initial maintenance therapy",
                "D": "Oral roflumilast as initial therapy",
                "E": "A long-acting muscarinic antagonist plus an inhaled corticosteroid"
              },
              "correct": "A",
              "explanation": "Patients with COPD who have minimal symptoms and low exacerbation risk, Group A, can be managed with an as-needed short-acting bronchodilator, either a short-acting beta2-agonist or a short-acting muscarinic antagonist. A scheduled long-acting agent is not the plan described for minimal symptoms and low exacerbation risk. Theophylline is reserved as add-on therapy in refractory disease, not initial therapy for minimal symptoms. Roflumilast is added in severe chronic bronchitis with exacerbations, not used as initial therapy for minimal symptoms. Inhaled corticosteroids are reserved as an adjunct in COPD with recurrent exacerbations, hospitalizations, elevated eosinophils, or asthma overlap. Sources: Critical Care SDL 08 notes (COPD, Group A).",
              "boardPrep": "Step 1: COPD with minimal symptoms and low exacerbation risk can be managed with an as-needed short-acting bronchodilator.",
              "crossRef": "📎 SDL 3 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "A scheduled long-acting agent is not the plan described for minimal symptoms and low exacerbation risk.",
                "C": "Theophylline is reserved as add-on therapy in refractory disease, not initial therapy for minimal symptoms.",
                "D": "Roflumilast is added in severe chronic bronchitis with exacerbations, not used as initial therapy for minimal symptoms.",
                "E": "Inhaled corticosteroids are reserved as an adjunct in COPD with recurrent exacerbations, hospitalizations, elevated eosinophils, or asthma overlap."
              }
            }
          ]
        },
        {
          "sdlNumber": 9,
          "title": "SDL 9 — Pulmonary - Inhaled Corticosteroids, Leukotriene Modifiers, and Biologics",
          "questions": [
            {
              "id": "sdl09_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Categorize inhaled corticosteroids, leukotriene modifiers, mast-cell stabilizers, and biologic agents by molecular target and role in controlling airway inflammation.",
              "batch": 1,
              "stem": "A 26-year-old woman with persistent asthma starts inhaled fluticasone. Which of the following best describes the molecular target of fluticasone?",
              "choices": {
                "A": "CysLT1 receptors on airway smooth muscle and inflammatory cells",
                "B": "5-Lipoxygenase, the enzyme that converts arachidonic acid to leukotrienes",
                "C": "Delayed chloride channels that regulate mast cell degranulation",
                "D": "Intracellular glucocorticoid receptors that alter gene transcription",
                "E": "Circulating free IgE before it attaches to mast cell receptors"
              },
              "correct": "D",
              "explanation": "Glucocorticoids diffuse across cell membranes and bind intracellular glucocorticoid receptors. The steroid-receptor complex moves to the nucleus and binds glucocorticoid response elements in DNA, altering gene transcription. CysLT1 receptors are not the molecular target of inhaled corticosteroids. 5-Lipoxygenase is not the molecular target of inhaled corticosteroids. Delayed chloride channels are not the molecular target of inhaled corticosteroids. Circulating free IgE is not the molecular target of inhaled corticosteroids. Sources: Critical Care SDL 09 notes (inhaled corticosteroids, molecular target).",
              "boardPrep": "Step 1: inhaled corticosteroids act through intracellular glucocorticoid receptors to change gene transcription. COMLEX: corticosteroids increase anti-inflammatory proteins and repress pro-inflammatory cytokines.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "CysLT1 receptors are not the molecular target of inhaled corticosteroids.",
                "B": "5-Lipoxygenase is not the molecular target of inhaled corticosteroids.",
                "C": "Delayed chloride channels are not the molecular target of inhaled corticosteroids.",
                "E": "Circulating free IgE is not the molecular target of inhaled corticosteroids."
              }
            },
            {
              "id": "sdl09_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Categorize inhaled corticosteroids, leukotriene modifiers, mast-cell stabilizers, and biologic agents by molecular target and role in controlling airway inflammation.",
              "batch": 1,
              "stem": "A 34-year-old man with mild persistent asthma takes montelukast. Which of the following best describes the molecular target of montelukast?",
              "choices": {
                "A": "Intracellular glucocorticoid receptors in airway cells",
                "B": "The CysLT1 receptor for cysteinyl leukotrienes",
                "C": "The enzyme 5-lipoxygenase in inflammatory cells",
                "D": "Delayed chloride channels in mast cell membranes",
                "E": "The IL-5 receptor on circulating eosinophils"
              },
              "correct": "B",
              "explanation": "Leukotriene receptor antagonists such as montelukast and zafirlukast selectively and competitively antagonize the cysteinyl leukotriene type-1 receptor on airway smooth muscle and inflammatory cells, blocking the actions of LTC4, LTD4, and LTE4. Intracellular glucocorticoid receptors are not the molecular target of montelukast. 5-Lipoxygenase is not the molecular target of montelukast. Delayed chloride channels are not the molecular target of montelukast. The IL-5 receptor is not the molecular target of montelukast. Sources: Critical Care SDL 09 notes (leukotriene receptor antagonists).",
              "boardPrep": "Step 1: montelukast blocks the CysLT1 receptor. COMLEX: leukotriene receptor antagonists block the effects of the cysteinyl leukotrienes.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Intracellular glucocorticoid receptors are not the molecular target of montelukast.",
                "C": "5-Lipoxygenase is not the molecular target of montelukast.",
                "D": "Delayed chloride channels are not the molecular target of montelukast.",
                "E": "The IL-5 receptor is not the molecular target of montelukast."
              }
            },
            {
              "id": "sdl09_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Categorize inhaled corticosteroids, leukotriene modifiers, mast-cell stabilizers, and biologic agents by molecular target and role in controlling airway inflammation.",
              "batch": 1,
              "stem": "A 9-year-old boy uses nebulized cromolyn before exercise. Which of the following best describes how cromolyn acts?",
              "choices": {
                "A": "It alters delayed chloride channels and inhibits mast cell degranulation",
                "B": "It binds intracellular glucocorticoid receptors and alters gene transcription",
                "C": "It blocks the CysLT1 receptor on airway smooth muscle",
                "D": "It inhibits 5-lipoxygenase and reduces leukotriene synthesis",
                "E": "It binds circulating free IgE and prevents mast cell sensitization"
              },
              "correct": "A",
              "explanation": "Mast-cell stabilizers such as cromolyn sodium alter the function of delayed chloride channels in cell membranes to inhibit mast cell degranulation and inflammatory cell activation. Used prophylactically, cromolyn prevents antigen-stimulated release of histamine, leukotrienes, and platelet-activating factor. Binding intracellular glucocorticoid receptors is not how cromolyn acts. Blocking the CysLT1 receptor is not how cromolyn acts. Inhibiting 5-lipoxygenase is not how cromolyn acts. Binding circulating free IgE is not how cromolyn acts. Sources: Critical Care SDL 09 notes (mast-cell stabilizers).",
              "boardPrep": "Step 1: cromolyn acts on delayed chloride channels to inhibit mast cell degranulation. COMLEX: cromolyn is used prophylactically and does not treat an acute asthma attack.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Binding intracellular glucocorticoid receptors is not how cromolyn acts.",
                "C": "Blocking the CysLT1 receptor is not how cromolyn acts.",
                "D": "Inhibiting 5-lipoxygenase is not how cromolyn acts.",
                "E": "Binding circulating free IgE is not how cromolyn acts."
              }
            },
            {
              "id": "sdl09_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for controller selection in asthma using symptom frequency, exacerbation history, reliever use, and inflammatory phenotype.",
              "batch": 1,
              "stem": "A 22-year-old woman has asthma symptoms less than twice a month. Which of the following is the preferred controller approach for her infrequent symptoms?",
              "choices": {
                "A": "High-dose maintenance ICS-LABA taken daily",
                "B": "LABA monotherapy taken on a daily schedule",
                "C": "A short burst of oral prednisone after each episode",
                "D": "Biologic add-on therapy directed at eosinophils",
                "E": "Low-dose ICS-formoterol taken as needed"
              },
              "correct": "E",
              "explanation": "For infrequent symptoms, less than twice a month, preferred therapy is low-dose ICS-formoterol as needed. Pairing an inhaled corticosteroid with the rapid-onset long-acting beta2-agonist formoterol provides immediate bronchodilation while delivering anti-inflammatory protection during flares. High-dose maintenance ICS-LABA is used for severe persistent symptoms, not infrequent symptoms. LABA monotherapy is contraindicated in asthma. A systemic corticosteroid burst is not the preferred approach for infrequent symptoms. Biologic therapy is add-on treatment for severe asthma, not infrequent symptoms. Sources: Critical Care SDL 09 notes (infrequent symptoms).",
              "boardPrep": "Step 1: infrequent asthma symptoms are treated with low-dose ICS-formoterol as needed. COMLEX: all patients with asthma should have access to an ICS-containing controller.",
              "crossRef": "📎 SDL 8 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "High-dose maintenance ICS-LABA is used for severe persistent symptoms, not infrequent symptoms.",
                "B": "LABA monotherapy is contraindicated in asthma.",
                "C": "A systemic corticosteroid burst is not the preferred approach for infrequent symptoms.",
                "D": "Biologic therapy is add-on treatment for severe asthma, not infrequent symptoms."
              }
            },
            {
              "id": "sdl09_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for controller selection in asthma using symptom frequency, exacerbation history, reliever use, and inflammatory phenotype.",
              "batch": 1,
              "stem": "A 41-year-old man has moderate persistent asthma symptoms on most days of the week. Which of the following controller strategies is preferred for moderate persistent symptoms?",
              "choices": {
                "A": "A doubled inhaled corticosteroid dose without a LABA",
                "B": "LABA monotherapy without an inhaled corticosteroid",
                "C": "Maintenance ICS-formoterol plus ICS-formoterol as needed",
                "D": "As-needed SABA without an inhaled corticosteroid",
                "E": "A biologic agent as initial controller therapy"
              },
              "correct": "C",
              "explanation": "For moderate persistent symptoms, preferred therapy is single maintenance and reliever therapy using low-dose maintenance ICS-formoterol plus low-dose ICS-formoterol as needed. Adding a LABA to an inhaled corticosteroid improves asthma control more effectively than doubling the inhaled corticosteroid dose. LABA monotherapy is contraindicated in asthma because it leaves airway inflammation unchecked. Patients using SABA relievers more than occasionally need an inhaled corticosteroid controller, not SABA alone. Biologic agents are add-on therapy for severe uncontrolled asthma, not initial therapy for moderate persistent symptoms. Sources: Critical Care SDL 09 notes (moderate persistent symptoms).",
              "boardPrep": "Step 1: moderate persistent asthma is treated with maintenance and as-needed ICS-formoterol. COMLEX: adding a LABA controls asthma better than doubling the inhaled corticosteroid dose.",
              "crossRef": "📎 SDL 8 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Adding a LABA to an inhaled corticosteroid improves asthma control more effectively than doubling the inhaled corticosteroid dose.",
                "B": "LABA monotherapy is contraindicated in asthma because it leaves airway inflammation unchecked.",
                "D": "Patients using SABA relievers more than occasionally need an inhaled corticosteroid controller, not SABA alone.",
                "E": "Biologic agents are add-on therapy for severe uncontrolled asthma, not initial therapy for moderate persistent symptoms."
              }
            },
            {
              "id": "sdl09_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for controller selection in asthma using symptom frequency, exacerbation history, reliever use, and inflammatory phenotype.",
              "batch": 1,
              "stem": "A 55-year-old woman has an acute severe asthma exacerbation that does not respond to inhaled bronchodilators. Which of the following is used to resolve the severe airway inflammation?",
              "choices": {
                "A": "A step down to a lower inhaled corticosteroid dose",
                "B": "A short burst of systemic corticosteroids",
                "C": "Cromolyn started during the acute attack",
                "D": "LABA monotherapy added during the attack",
                "E": "Montelukast as the treatment for the acute attack"
              },
              "correct": "B",
              "explanation": "Acute severe exacerbations unresponsive to inhaled bronchodilators require a short 5- to 10-day burst of systemic corticosteroids, such as oral prednisone or intravenous methylprednisolone, to resolve severe airway inflammation. Stepping down is considered after sustained control, not during an acute severe exacerbation. Cromolyn has no role in treating acute asthma attacks. LABA monotherapy is contraindicated in asthma. Montelukast is a controller alternative, not the treatment described for an acute severe exacerbation. Sources: Critical Care SDL 09 notes (exacerbation history).",
              "boardPrep": "Step 1: an acute severe asthma exacerbation that does not respond to bronchodilators is treated with a short systemic corticosteroid burst. COMLEX: systemic corticosteroids treat severe airway inflammation during an exacerbation.",
              "crossRef": "📎 SDL 8 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Stepping down is considered after sustained control, not during an acute severe exacerbation.",
                "C": "Cromolyn has no role in treating acute asthma attacks.",
                "D": "LABA monotherapy is contraindicated in asthma.",
                "E": "Montelukast is a controller alternative, not the treatment described for an acute severe exacerbation."
              }
            },
            {
              "id": "sdl09_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects and explain how inhaler technique, adherence, and clinical response affect controller effectiveness and safety.",
              "batch": 1,
              "stem": "A 48-year-old man using an inhaled corticosteroid develops white plaques in the mouth. Which of the following adverse effects of inhaled corticosteroids explains this finding?",
              "choices": {
                "A": "Hepatotoxicity requiring liver enzyme monitoring",
                "B": "Neuropsychiatric events such as agitation and nightmares",
                "C": "Anaphylaxis after administration of the inhaled dose",
                "D": "Oropharyngeal candidiasis from local immunosuppression",
                "E": "Dysphonia from direct effects on the vocal cords"
              },
              "correct": "D",
              "explanation": "Local oropharyngeal deposition of inhaled corticosteroids causes oropharyngeal candidiasis through local immunosuppression that disrupts normal oral flora. It also causes dysphonia from direct effects on the vocal cords. Hepatotoxicity is not the adverse effect of inhaled corticosteroids that explains these plaques. Neuropsychiatric events are not the adverse effect of inhaled corticosteroids that explains these plaques. Anaphylaxis is not the adverse effect of inhaled corticosteroids that explains these plaques. Dysphonia is a local adverse effect of inhaled corticosteroids, but it causes hoarseness rather than white plaques. Sources: Critical Care SDL 09 notes (inhaled corticosteroid adverse effects).",
              "boardPrep": "Step 1: inhaled corticosteroids can cause oropharyngeal candidiasis. COMLEX: rinsing the mouth after inhalation helps prevent candidiasis.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Hepatotoxicity is not the adverse effect of inhaled corticosteroids that explains these plaques.",
                "B": "Neuropsychiatric events are not the adverse effect of inhaled corticosteroids that explains these plaques.",
                "C": "Anaphylaxis is not the adverse effect of inhaled corticosteroids that explains these plaques.",
                "E": "Dysphonia is a local adverse effect of inhaled corticosteroids, but it causes hoarseness rather than white plaques."
              }
            },
            {
              "id": "sdl09_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects and explain how inhaler technique, adherence, and clinical response affect controller effectiveness and safety.",
              "batch": 1,
              "stem": "A 17-year-old girl is prescribed montelukast for asthma and allergic rhinitis. Which of the following adverse effects carries an FDA boxed warning for montelukast?",
              "choices": {
                "A": "Serious neuropsychiatric events such as suicidality",
                "B": "Hepatotoxicity requiring liver enzyme monitoring",
                "C": "Oropharyngeal candidiasis from local immunosuppression",
                "D": "Anaphylaxis requiring observation after each dose",
                "E": "Peripheral eosinophilia after starting therapy"
              },
              "correct": "A",
              "explanation": "Montelukast carries an FDA boxed warning for serious neuropsychiatric events, including agitation, aggression, depression, nightmares or behavioral changes in children, and suicidality. Hepatotoxicity is not the adverse effect that carries a boxed warning for montelukast. Oropharyngeal candidiasis is not the adverse effect that carries a boxed warning for montelukast. Anaphylaxis is not the adverse effect that carries a boxed warning for montelukast. Peripheral eosinophilia is not the adverse effect that carries a boxed warning for montelukast. Sources: Critical Care SDL 09 notes (leukotriene modifier adverse effects).",
              "boardPrep": "Step 1: montelukast has a boxed warning for serious neuropsychiatric events. COMLEX: mood and behavior changes during montelukast therapy should prompt review of the drug.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Hepatotoxicity is not the adverse effect that carries a boxed warning for montelukast.",
                "C": "Oropharyngeal candidiasis is not the adverse effect that carries a boxed warning for montelukast.",
                "D": "Anaphylaxis is not the adverse effect that carries a boxed warning for montelukast.",
                "E": "Peripheral eosinophilia is not the adverse effect that carries a boxed warning for montelukast."
              }
            },
            {
              "id": "sdl09_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects and explain how inhaler technique, adherence, and clinical response affect controller effectiveness and safety.",
              "batch": 1,
              "stem": "A 63-year-old woman uses a dry powder inhaler for her asthma controller. Which of the following inhalation techniques is required for a dry powder inhaler?",
              "choices": {
                "A": "Inhale slowly and deeply while dispersing the powder",
                "B": "Exhale into the device before inhaling the dose",
                "C": "Inhale quickly and deeply to disperse the dose",
                "D": "Hold the breath for less than 1 second after inhaling",
                "E": "Inhale through the nose to reduce throat deposition"
              },
              "correct": "C",
              "explanation": "Dry powder inhalers require the opposite inspiratory flow from metered-dose inhalers. Patients must inhale quickly and deeply to disperse the powder into the lungs. A slow, deep inhalation while actuating the device is the technique for a metered-dose inhaler, not a dry powder inhaler. Patients exhale fully before inhaling, not into the device. Metered-dose inhaler users hold the breath for at least 5 seconds, and a very short hold is not the dry powder technique. Controller inhalers are inhaled through the mouth, not the nose. Sources: Critical Care SDL 09 notes (inhaler technique).",
              "boardPrep": "Step 1: a dry powder inhaler requires a quick, deep inhalation. COMLEX: metered-dose inhalers instead require a slow, deep inhalation.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "A slow, deep inhalation while actuating the device is the technique for a metered-dose inhaler, not a dry powder inhaler.",
                "B": "Patients exhale fully before inhaling, not into the device.",
                "D": "Metered-dose inhaler users hold the breath for at least 5 seconds, and a very short hold is not the dry powder technique.",
                "E": "Controller inhalers are inhaled through the mouth, not the nose."
              }
            },
            {
              "id": "sdl09_q10",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Categorize inhaled corticosteroids, leukotriene modifiers, mast-cell stabilizers, and biologic agents by molecular target and role in controlling airway inflammation.",
              "batch": 2,
              "stem": "A 31-year-old woman with severe asthma starts omalizumab. Which of the following best describes the molecular target of omalizumab?",
              "choices": {
                "A": "IL-5, which it neutralizes to deplete eosinophils",
                "B": "The IL-4 receptor alpha chain shared by IL-4 and IL-13",
                "C": "Circulating free IgE before it binds mast cell receptors",
                "D": "Thymic stromal lymphopoietin released by airway epithelium",
                "E": "Intracellular glucocorticoid receptors in airway cells"
              },
              "correct": "C",
              "explanation": "Omalizumab is a humanized IgG1 antibody against IgE. It binds the receptor-binding portion of circulating free IgE, preventing IgE from attaching to high-affinity receptors on mast cells, basophils, and dendritic cells, without cross-linking already-bound IgE. Neutralizing IL-5 is not the molecular target of omalizumab. Binding the IL-4 receptor alpha chain is not the molecular target of omalizumab. Inhibiting thymic stromal lymphopoietin is not the molecular target of omalizumab. Binding intracellular glucocorticoid receptors is not the molecular target of omalizumab. Sources: Critical Care SDL 09 notes (omalizumab).",
              "boardPrep": "Step 1: omalizumab binds circulating free IgE. COMLEX: omalizumab prevents IgE from attaching to receptors on mast cells, basophils, and dendritic cells.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Neutralizing IL-5 is not the molecular target of omalizumab.",
                "B": "Binding the IL-4 receptor alpha chain is not the molecular target of omalizumab.",
                "D": "Inhibiting thymic stromal lymphopoietin is not the molecular target of omalizumab.",
                "E": "Binding intracellular glucocorticoid receptors is not the molecular target of omalizumab."
              }
            },
            {
              "id": "sdl09_q11",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Categorize inhaled corticosteroids, leukotriene modifiers, mast-cell stabilizers, and biologic agents by molecular target and role in controlling airway inflammation.",
              "batch": 2,
              "stem": "A 52-year-old man with severe asthma starts mepolizumab as add-on maintenance therapy. Which of the following best describes how mepolizumab controls airway inflammation?",
              "choices": {
                "A": "It binds circulating free IgE and prevents receptor attachment",
                "B": "It blocks the IL-4 receptor alpha chain and Type 2 signaling",
                "C": "It inhibits thymic stromal lymphopoietin from airway epithelium",
                "D": "It blocks the CysLT1 receptor on airway smooth muscle",
                "E": "It neutralizes IL-5 and depletes circulating and airway eosinophils"
              },
              "correct": "E",
              "explanation": "Mepolizumab neutralizes IL-5 and depletes circulating and airway tissue eosinophils. Binding circulating free IgE is not how mepolizumab controls airway inflammation. Blocking the IL-4 receptor alpha chain is not how mepolizumab controls airway inflammation. Inhibiting thymic stromal lymphopoietin is not how mepolizumab controls airway inflammation. Blocking the CysLT1 receptor is not how mepolizumab controls airway inflammation. Sources: Critical Care SDL 09 notes (anti-IL-5 biologics).",
              "boardPrep": "Step 1: mepolizumab neutralizes IL-5 and depletes eosinophils. COMLEX: mepolizumab is used as add-on maintenance therapy for severe asthma.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Binding circulating free IgE is not how mepolizumab controls airway inflammation.",
                "B": "Blocking the IL-4 receptor alpha chain is not how mepolizumab controls airway inflammation.",
                "C": "Inhibiting thymic stromal lymphopoietin is not how mepolizumab controls airway inflammation.",
                "D": "Blocking the CysLT1 receptor is not how mepolizumab controls airway inflammation."
              }
            },
            {
              "id": "sdl09_q12",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Categorize inhaled corticosteroids, leukotriene modifiers, mast-cell stabilizers, and biologic agents by molecular target and role in controlling airway inflammation.",
              "batch": 2,
              "stem": "A 28-year-old man comes to an outpatient allergy clinic because of 5 months of daily coughing and shortness of breath at night. He has chronic nasal congestion and eczema, and he continues to use his albuterol inhaler most days despite taking a high-dose inhaled fluticasone and salmeterol combination. He reports no recent fever or change in sputum. His temperature is 36.6°C, pulse is 76/min, respirations are 16/min, blood pressure is 118/74 mm Hg, and oxygen saturation is 98% on room air. Nasal polyps are seen on examination, and the lungs have mild bilateral wheezing. The physician plans to prescribe an additional biologic. Which of the following agents blocks signaling by both IL-4 and IL-13 through the shared IL-4Rα?",
              "choices": {
                "A": "Mepolizumab",
                "B": "Dupilumab",
                "C": "Benralizumab",
                "D": "Tezepelumab",
                "E": "Reslizumab"
              },
              "correct": "B",
              "explanation": "The physician is choosing an agent that blocks IL-4 and IL-13 signaling for this patient. Dupilumab binds the IL-4 receptor alpha chain shared by IL-4 and IL-13 and blocks downstream Type 2 inflammatory signaling. Mepolizumab does not act on the shared IL-4Rα to control this patient's asthma. Benralizumab does not block both IL-4 and IL-13 signaling in this patient. Tezepelumab does not directly block both IL-4 and IL-13 signaling in this patient. Reslizumab does not block both IL-4 and IL-13 signaling in this patient. Sources: Critical Care SDL 09 notes (dupilumab).",
              "boardPrep": "Step 1: dupilumab blocks signaling by both IL-4 and IL-13. COMLEX: blocking the shared receptor stops downstream Type 2 signaling.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Mepolizumab does not act on the shared IL-4Rα to control this patient's asthma.",
                "C": "Benralizumab does not block both IL-4 and IL-13 signaling in this patient.",
                "D": "Tezepelumab does not directly block both IL-4 and IL-13 signaling in this patient.",
                "E": "Reslizumab does not block both IL-4 and IL-13 signaling in this patient."
              }
            },
            {
              "id": "sdl09_q13",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for controller selection in asthma using symptom frequency, exacerbation history, reliever use, and inflammatory phenotype.",
              "batch": 2,
              "stem": "A 57-year-old woman has severe asthma that remains uncontrolled on ICS-LABA, without elevated eosinophils or IgE. Which of the following is effective without biomarker restrictions?",
              "choices": {
                "A": "Omalizumab",
                "B": "Mepolizumab",
                "C": "Benralizumab",
                "D": "Tezepelumab",
                "E": "Dupilumab"
              },
              "correct": "D",
              "explanation": "In severe uncontrolled asthma lacking elevated eosinophils or IgE, tezepelumab is effective without biomarker restrictions. Omalizumab is not the biologic described as effective without biomarker restrictions. Mepolizumab is not the biologic described as effective without biomarker restrictions. Benralizumab is not the biologic described as effective without biomarker restrictions. Dupilumab is not the biologic described as effective without biomarker restrictions. Sources: Critical Care SDL 09 notes (T2-low phenotype).",
              "boardPrep": "Step 1: tezepelumab is effective in severe asthma without elevated eosinophils or IgE. COMLEX: tezepelumab does not require eosinophil or IgE biomarkers.",
              "crossRef": "📎 SDL 8 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Omalizumab is not the biologic described as effective without biomarker restrictions.",
                "B": "Mepolizumab is not the biologic described as effective without biomarker restrictions.",
                "C": "Benralizumab is not the biologic described as effective without biomarker restrictions.",
                "E": "Dupilumab is not the biologic described as effective without biomarker restrictions."
              }
            },
            {
              "id": "sdl09_q14",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for controller selection in asthma using symptom frequency, exacerbation history, reliever use, and inflammatory phenotype.",
              "batch": 2,
              "stem": "A 49-year-old man comes to a pulmonary clinic because of three asthma exacerbations during the past 8 months. He takes a high-dose inhaled fluticasone and salmeterol combination every day, and his inhaler technique is correct. He has frequent daytime symptoms between exacerbations. Today he feels at his usual baseline and has no fever or purulent sputum. His temperature is 36.7°C, pulse is 78/min, respirations are 17/min, blood pressure is 126/78 mm Hg, and oxygen saturation is 97% on room air. Examination shows mild expiratory wheezes without crackles. The physician selects an oral maintenance drug that reduces exacerbations equally in eosinophilic and non-eosinophilic asthma. Which of the following drugs should the physician prescribe?",
              "choices": {
                "A": "Daily montelukast",
                "B": "Extended-release zileuton",
                "C": "Low-dose azithromycin",
                "D": "Twice-daily zafirlukast",
                "E": "Long-term prednisone"
              },
              "correct": "C",
              "explanation": "Low-dose azithromycin is an add-on for patients whose asthma remains uncontrolled on an inhaled corticosteroid and a long-acting beta2-agonist. It reduces exacerbations equally in eosinophilic and non-eosinophilic asthma. Daily montelukast does not meet this patient's need for an add-on that works equally well in both asthma phenotypes. Extended-release zileuton would not give this patient the equal exacerbation benefit across both asthma phenotypes that the physician wants. Twice-daily zafirlukast is not an add-on that reduces exacerbations equally across both asthma phenotypes, as requested for this patient. Long-term prednisone would unnecessarily expose this patient to systemic corticosteroid toxicity. Sources: Critical Care SDL 09 notes (T2-low phenotype).",
              "boardPrep": "Step 1: low-dose azithromycin reduces exacerbations in both eosinophilic and non-eosinophilic asthma.",
              "crossRef": "📎 SDL 8 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Daily montelukast does not meet this patient's need for an add-on that works equally well in both asthma phenotypes.",
                "B": "Extended-release zileuton would not give this patient the equal exacerbation benefit across both asthma phenotypes that the physician wants.",
                "D": "Twice-daily zafirlukast is not an add-on that reduces exacerbations equally across both asthma phenotypes, as requested for this patient.",
                "E": "Long-term prednisone would unnecessarily expose this patient to systemic corticosteroid toxicity."
              }
            },
            {
              "id": "sdl09_q15",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for controller selection in asthma using symptom frequency, exacerbation history, reliever use, and inflammatory phenotype.",
              "batch": 2,
              "stem": "A 61-year-old woman comes to a pulmonary clinic because of chest tightness and dyspnea on stairs for 4 months. She takes a medium-dose inhaled budesonide and formoterol combination every day and demonstrates correct inhaler technique. She has never smoked and has not had a recent exacerbation. Her temperature is 36.6°C, pulse is 72/min, respirations are 18/min, blood pressure is 130/82 mm Hg, and oxygen saturation is 96% on room air. The expiratory phase is prolonged on lung examination. Spirometry shows airflow obstruction with an FEV1 of 64% of predicted, similar to the value measured 3 months ago. The physician plans to add a maintenance bronchodilator for her persistent airflow obstruction. Which of the following is the most appropriate addition?",
              "choices": {
                "A": "Inhaled tiotropium",
                "B": "Inhaled salmeterol",
                "C": "Inhaled vilanterol",
                "D": "Scheduled inhaled albuterol",
                "E": "Scheduled inhaled levalbuterol"
              },
              "correct": "A",
              "explanation": "This patient has persistent airflow obstruction despite taking her inhaled corticosteroid and long-acting beta2-agonist correctly every day. Adding tiotropium, a long-acting muscarinic antagonist, provides additional bronchodilation. Inhaled salmeterol would duplicate the long-acting beta2-agonist this patient already takes. Inhaled vilanterol belongs to the same drug class as the long-acting beta2-agonist already in this patient's regimen. Scheduled inhaled albuterol would provide brief bronchodilation, which would not control this patient's persistent airflow obstruction throughout the day. Scheduled inhaled levalbuterol would not give this patient sustained bronchodilation for her persistent airflow obstruction. Sources: Critical Care SDL 09 notes (symptom frequency and reliever use).",
              "boardPrep": "Step 1: tiotropium can be added to inhaled controller therapy for persistent airflow obstruction in asthma.",
              "crossRef": "📎 SDL 8 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Inhaled salmeterol would duplicate the long-acting beta2-agonist this patient already takes.",
                "C": "Inhaled vilanterol belongs to the same drug class as the long-acting beta2-agonist already in this patient's regimen.",
                "D": "Scheduled inhaled albuterol would provide brief bronchodilation, which would not control this patient's persistent airflow obstruction throughout the day.",
                "E": "Scheduled inhaled levalbuterol would not give this patient sustained bronchodilation for her persistent airflow obstruction."
              }
            },
            {
              "id": "sdl09_q16",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects and explain how inhaler technique, adherence, and clinical response affect controller effectiveness and safety.",
              "batch": 2,
              "stem": "A 46-year-old man comes to an outpatient clinic to begin add-on therapy for asthma. He has had recurrent wheezing and nocturnal cough for 4 months despite using an inhaled corticosteroid and a long-acting beta2-agonist as directed. His temperature is 36.7°C, pulse is 74/min, respirations are 15/min, blood pressure is 128/80 mm Hg, and oxygen saturation is 98% on room air. Lung examination shows mild expiratory wheezing. Which of the following biologics calls for observation of this patient after each dose because of the risk of anaphylaxis?",
              "choices": {
                "A": "Benralizumab",
                "B": "Dupilumab",
                "C": "Reslizumab",
                "D": "Tezepelumab",
                "E": "Mepolizumab"
              },
              "correct": "C",
              "explanation": "Reslizumab carries a small risk of anaphylaxis, so this patient requires observation after administration. Although benralizumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient. Although dupilumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient. Although tezepelumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient. Although mepolizumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient. Sources: Critical Care SDL 09 notes (biologic adverse effects).",
              "boardPrep": "Step 1: reslizumab requires observation after administration for anaphylaxis.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Although benralizumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient.",
                "B": "Although dupilumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient.",
                "D": "Although tezepelumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient.",
                "E": "Although mepolizumab can very rarely cause anaphylaxis, observation after each dose is specifically recommended for reslizumab in this patient."
              }
            },
            {
              "id": "sdl09_q17",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects and explain how inhaler technique, adherence, and clinical response affect controller effectiveness and safety.",
              "batch": 2,
              "stem": "A 36-year-old woman has poorly controlled asthma despite a prescribed inhaled corticosteroid. Which of the following should be checked first before stepping up therapy?",
              "choices": {
                "A": "Whether symptoms have been stable long enough to step down therapy",
                "B": "Whether the patient takes the inhaler consistently and correctly",
                "C": "Whether lung function has returned to the patient's personal best",
                "D": "Whether fractional exhaled nitric oxide supports adding a biologic",
                "E": "Whether a written asthma action plan has been reviewed"
              },
              "correct": "B",
              "explanation": "An inadequate clinical response warrants checking adherence and inhaler technique first, before stepping up therapy such as adding a LABA or biologic. A T2-low phenotype can also explain poor responsiveness to inhaled corticosteroids. Stepping down is considered after sustained stability, not when control is inadequate. Lung function helps guide therapy adjustments, but it is not the first check before stepping up therapy. Biomarkers guide biologic selection in severe asthma, but they are not the first check before stepping up therapy. A written action plan supports self-management, but reviewing it is not the first check before stepping up therapy. Sources: Critical Care SDL 09 notes (clinical response).",
              "boardPrep": "Step 1: check adherence and inhaler technique before stepping up asthma therapy. COMLEX: poor technique lowers the amount of drug that reaches the airways.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Stepping down is considered after sustained stability, not when control is inadequate.",
                "C": "Lung function helps guide therapy adjustments, but it is not the first check before stepping up therapy.",
                "D": "Biomarkers guide biologic selection in severe asthma, but they are not the first check before stepping up therapy.",
                "E": "A written action plan supports self-management, but reviewing it is not the first check before stepping up therapy."
              }
            },
            {
              "id": "sdl09_q18",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects and explain how inhaler technique, adherence, and clinical response affect controller effectiveness and safety.",
              "batch": 2,
              "stem": "A 58-year-old man is about to start mepolizumab. Which of the following preventive measures is recommended before this therapy?",
              "choices": {
                "A": "Liver enzyme monitoring before and during therapy",
                "B": "Bone density screening before starting mepolizumab",
                "C": "Avoiding therapy if baseline eosinophils exceed 1500 per microliter",
                "D": "Zoster vaccination before the first dose of therapy",
                "E": "Slow taper of the inhaled corticosteroid before starting"
              },
              "correct": "D",
              "explanation": "Mepolizumab is associated with herpes zoster reactivation, so zoster vaccination should be considered before starting therapy in adults aged 50 or older. Liver enzyme monitoring is not the preventive measure recommended before this therapy. Bone density screening is not the preventive measure recommended before this therapy. Avoiding initiation when baseline eosinophils exceed 1500 per microliter is not the preventive measure recommended before this therapy. A slow taper applies when moving from chronic oral corticosteroids to inhaled corticosteroids, not before mepolizumab. Sources: Critical Care SDL 09 notes (biologic adverse effects).",
              "boardPrep": "Step 1: consider zoster vaccination before mepolizumab in adults 50 or older. COMLEX: mepolizumab is linked to herpes zoster reactivation.",
              "crossRef": "📎 SDL 8 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Liver enzyme monitoring is not the preventive measure recommended before this therapy.",
                "B": "Bone density screening is not the preventive measure recommended before this therapy.",
                "C": "Avoiding initiation when baseline eosinophils exceed 1500 per microliter is not the preventive measure recommended before this therapy.",
                "E": "A slow taper applies when moving from chronic oral corticosteroids to inhaled corticosteroids, not before mepolizumab."
              }
            }
          ]
        },
        {
          "sdlNumber": 10,
          "title": "SDL 10 — Endocrine - Growth Hormone, Somatostatin, Dopamine Agonists, and ADH Drugs",
          "questions": [
            {
              "id": "sdl10_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare growth hormone, somatostatin analogs, dopamine agonists, vasopressin analogs, and GnRH agents by hormone target, receptor mechanism, and expected physiologic effect.",
              "batch": 1,
              "stem": "A 9-year-old boy with short stature receives recombinant human growth hormone. Which of the following best describes the receptor mechanism of growth hormone?",
              "choices": {
                "A": "It activates Gi-coupled receptors and lowers intracellular cAMP",
                "B": "It activates Gs-coupled receptors and raises intracellular cAMP",
                "C": "It dimerizes cytokine receptors and activates JAK/STAT signaling",
                "D": "It activates Gq-coupled receptors and raises intracellular calcium",
                "E": "It binds intracellular receptors that move to the nucleus"
              },
              "correct": "C",
              "explanation": "Growth hormone binds two distinct sites on cell-surface cytokine receptors of the JAK/STAT superfamily. Binding induces receptor dimerization, activating receptor-associated Janus kinases to phosphorylate the receptor and STAT proteins, which dimerize and translocate to the nucleus to regulate gene transcription. Lowering intracellular cAMP through Gi-coupled receptors is not the mechanism of growth hormone. Raising intracellular cAMP through Gs-coupled receptors is not the mechanism of growth hormone. Raising intracellular calcium through Gq-coupled receptors is not the mechanism of growth hormone. Growth hormone binds cell-surface receptors, not intracellular receptors. Sources: Critical Care SDL 10 notes (growth hormone, receptor mechanism).",
              "boardPrep": "Step 1: growth hormone signals through cytokine receptors and the JAK/STAT pathway. COMLEX: growth hormone acts directly on peripheral tissues and indirectly through IGF-1.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Lowering intracellular cAMP through Gi-coupled receptors is not the mechanism of growth hormone.",
                "B": "Raising intracellular cAMP through Gs-coupled receptors is not the mechanism of growth hormone.",
                "D": "Raising intracellular calcium through Gq-coupled receptors is not the mechanism of growth hormone.",
                "E": "Growth hormone binds cell-surface receptors, not intracellular receptors."
              }
            },
            {
              "id": "sdl10_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare growth hormone, somatostatin analogs, dopamine agonists, vasopressin analogs, and GnRH agents by hormone target, receptor mechanism, and expected physiologic effect.",
              "batch": 1,
              "stem": "A 48-year-old woman receives octreotide. Which of the following best describes the receptor mechanism of somatostatin analogs?",
              "choices": {
                "A": "They activate Gi-coupled receptors and lower intracellular cAMP",
                "B": "They dimerize cytokine receptors and activate JAK/STAT signaling",
                "C": "They activate Gs-coupled receptors and raise intracellular cAMP",
                "D": "They activate Gq-coupled receptors and raise intracellular calcium",
                "E": "They bind nuclear receptors and change gene transcription directly"
              },
              "correct": "A",
              "explanation": "Somatostatin analogs bind plasma-membrane somatostatin G protein-coupled receptors linked to inhibitory Gi proteins, inhibiting adenylyl cyclase and lowering intracellular cAMP. Dimerizing cytokine receptors and activating JAK/STAT signaling is not the mechanism of somatostatin analogs. Somatostatin analogs lower, rather than raise, intracellular cAMP. Somatostatin analogs act through Gi-coupled receptors, not Gq-coupled receptors. Somatostatin analogs bind plasma-membrane receptors, not nuclear receptors. Sources: Critical Care SDL 10 notes (somatostatin analogs, receptor mechanism).",
              "boardPrep": "Step 1: somatostatin analogs act through Gi-coupled receptors and lower cAMP.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Dimerizing cytokine receptors and activating JAK/STAT signaling is not the mechanism of somatostatin analogs.",
                "C": "Somatostatin analogs lower, rather than raise, intracellular cAMP.",
                "D": "Somatostatin analogs act through Gi-coupled receptors, not Gq-coupled receptors.",
                "E": "Somatostatin analogs bind plasma-membrane receptors, not nuclear receptors."
              }
            },
            {
              "id": "sdl10_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare growth hormone, somatostatin analogs, dopamine agonists, vasopressin analogs, and GnRH agents by hormone target, receptor mechanism, and expected physiologic effect.",
              "batch": 1,
              "stem": "A 32-year-old woman with hyperprolactinemia takes cabergoline. Which of the following best describes the receptor mechanism of dopamine agonists?",
              "choices": {
                "A": "They block D2 receptors and raise prolactin secretion",
                "B": "They activate D2 receptors and increase potassium conductance",
                "C": "They activate Gs-coupled receptors and raise intracellular cAMP",
                "D": "They dimerize cytokine receptors and activate JAK/STAT signaling",
                "E": "They bind intracellular receptors and change gene transcription"
              },
              "correct": "B",
              "explanation": "Cabergoline and bromocriptine are ergot derivatives that activate Gi-coupled dopamine D2 receptors. This inhibits adenylyl cyclase and increases potassium conductance. Dopamine agonists activate, rather than block, D2 receptors, and they inhibit prolactin secretion. Dopamine agonists lower, rather than raise, intracellular cAMP. Dimerizing cytokine receptors is not the mechanism of dopamine agonists. Binding intracellular receptors is not the mechanism of dopamine agonists. Sources: Critical Care SDL 10 notes (dopamine agonists, receptor mechanism).",
              "boardPrep": "Step 1: dopamine agonists activate D2 receptors and lower cAMP. COMLEX: dopamine agonists potently inhibit prolactin secretion.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Dopamine agonists activate, rather than block, D2 receptors, and they inhibit prolactin secretion.",
                "C": "Dopamine agonists lower, rather than raise, intracellular cAMP.",
                "D": "Dimerizing cytokine receptors is not the mechanism of dopamine agonists.",
                "E": "Binding intracellular receptors is not the mechanism of dopamine agonists."
              }
            },
            {
              "id": "sdl10_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for therapy in acromegaly, growth hormone deficiency, central diabetes insipidus, or gonadotropin-dependent disorders using hormone and fluid-balance findings.",
              "batch": 1,
              "stem": "A 45-year-old man has acromegaly from a pituitary adenoma, with persistently elevated IGF-1. Surgery is not an option. Which of the following is the first-line drug class used to inhibit GH release and normalize IGF-1?",
              "choices": {
                "A": "Growth hormone preparations",
                "B": "Dopamine agonists",
                "C": "Vasopressin analogs",
                "D": "Somatostatin analogs",
                "E": "Recombinant IGF-1 preparations"
              },
              "correct": "D",
              "explanation": "When surgery or radiotherapy is suboptimal or contraindicated, somatostatin analogs such as octreotide, lanreotide, and pasireotide bind pituitary somatostatin receptors, inhibit GH release, normalize IGF-1, and may shrink GH-secreting adenomas. Growth hormone preparations would add to the excess GH in acromegaly. Dopamine agonists reduce GH release modestly and are not the first-line drug class for this patient. Vasopressin analogs do not inhibit GH release or normalize IGF-1 in acromegaly. Recombinant IGF-1 preparations do not inhibit GH release or normalize IGF-1 in acromegaly. Sources: Critical Care SDL 10 notes (acromegaly).",
              "boardPrep": "Step 1: somatostatin analogs inhibit GH release and normalize IGF-1 in acromegaly. COMLEX: acromegaly is driven by excess GH and persistently elevated IGF-1.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Growth hormone preparations would add to the excess GH in acromegaly.",
                "B": "Dopamine agonists reduce GH release modestly and are not the first-line drug class for this patient.",
                "C": "Vasopressin analogs do not inhibit GH release or normalize IGF-1 in acromegaly.",
                "E": "Recombinant IGF-1 preparations do not inhibit GH release or normalize IGF-1 in acromegaly."
              }
            },
            {
              "id": "sdl10_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for therapy in acromegaly, growth hormone deficiency, central diabetes insipidus, or gonadotropin-dependent disorders using hormone and fluid-balance findings.",
              "batch": 1,
              "stem": "A 7-year-old girl has subnormal height velocity and a blunted GH response on stimulation testing. Her epiphyseal plates are open. Which of the following replaces endogenous GH and restores IGF-1 production?",
              "choices": {
                "A": "Octreotide",
                "B": "Pegvisomant",
                "C": "Desmopressin",
                "D": "Leuprolide",
                "E": "Somatropin"
              },
              "correct": "E",
              "explanation": "Somatropin, or weekly long-acting somapacitan or lonapegsomatropin, replaces endogenous GH to restore hepatic and epiphyseal IGF-1 production. This normalizes linear growth if started before epiphyseal plate fusion, increases bone and muscle mass, and reduces adiposity. Octreotide does not replace GH in this patient. Pegvisomant does not replace GH in this patient. Desmopressin does not replace GH or restore IGF-1 production. Leuprolide does not replace GH in this patient. Sources: Critical Care SDL 10 notes (growth hormone deficiency).",
              "boardPrep": "Step 1: somatropin replaces GH in GH deficiency. COMLEX: GH replacement normalizes linear growth when started before epiphyseal closure.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Octreotide does not replace GH in this patient.",
                "B": "Pegvisomant does not replace GH in this patient.",
                "C": "Desmopressin does not replace GH or restore IGF-1 production.",
                "D": "Leuprolide does not replace GH in this patient."
              }
            },
            {
              "id": "sdl10_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for therapy in acromegaly, growth hormone deficiency, central diabetes insipidus, or gonadotropin-dependent disorders using hormone and fluid-balance findings.",
              "batch": 1,
              "stem": "A 39-year-old man develops polyuria with dilute urine, polydipsia, and hypernatremia after pituitary surgery. The collecting duct remains responsive to exogenous hormone. Which of the following is the treatment of choice?",
              "choices": {
                "A": "Desmopressin",
                "B": "Somatropin",
                "C": "Octreotide",
                "D": "Vasopressin",
                "E": "Leuprolide"
              },
              "correct": "A",
              "explanation": "Desmopressin is the treatment of choice for central diabetes insipidus. It restores water permeability, increases urine osmolality, and resolves polyuria, polydipsia, and hypernatremia. Somatropin does not restore collecting duct water reabsorption. Octreotide does not treat central diabetes insipidus. Vasopressin has prominent V1a-mediated vasoconstriction and is not the treatment of choice for this patient. Leuprolide does not treat central diabetes insipidus. Sources: Critical Care SDL 10 notes (central diabetes insipidus).",
              "boardPrep": "Step 1: desmopressin is the treatment of choice for central diabetes insipidus. COMLEX: central diabetes insipidus reflects loss of vasopressin secretion, and the collecting duct still responds to exogenous hormone.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Somatropin does not restore collecting duct water reabsorption.",
                "C": "Octreotide does not treat central diabetes insipidus.",
                "D": "Vasopressin has prominent V1a-mediated vasoconstriction and is not the treatment of choice for this patient.",
                "E": "Leuprolide does not treat central diabetes insipidus."
              }
            },
            {
              "id": "sdl10_q07",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare growth hormone, somatostatin analogs, dopamine agonists, vasopressin analogs, and GnRH agents by hormone target, receptor mechanism, and expected physiologic effect.",
              "batch": 2,
              "stem": "A 56-year-old woman is treated for central diabetes insipidus, and her urine volume falls while urine osmolality rises. Which of the following receptor actions explains this effect?",
              "choices": {
                "A": "V1a receptor activation raises calcium and constricts vascular smooth muscle",
                "B": "Gi-coupled receptor activation lowers cAMP in pituitary cells",
                "C": "V2 receptor activation raises cAMP and inserts aquaporin-2 channels",
                "D": "Nuclear receptors move to the nucleus and change gene transcription",
                "E": "Cytokine receptor dimerization activates JAK/STAT signaling"
              },
              "correct": "C",
              "explanation": "V2 receptors on renal collecting tubules couple to Gs to activate adenylyl cyclase and raise cAMP, promoting translocation of aquaporin-2 water channels into the apical membrane. V2 stimulation increases collecting duct water permeability, reducing urine volume and raising urine osmolality. V1a-mediated vasoconstriction does not explain this patient's fall in urine volume. Lowering cAMP in pituitary cells does not explain increased collecting duct water reabsorption. Nuclear receptor signaling does not explain the antidiuretic effect. JAK/STAT signaling does not explain insertion of aquaporin-2 channels. Sources: Critical Care SDL 10 notes (vasopressin analogs, receptor mechanism).",
              "boardPrep": "Step 1: V2 receptor activation inserts aquaporin-2 channels and increases water reabsorption.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "V1a-mediated vasoconstriction does not explain this patient's fall in urine volume.",
                "B": "Lowering cAMP in pituitary cells does not explain increased collecting duct water reabsorption.",
                "D": "Nuclear receptor signaling does not explain the antidiuretic effect.",
                "E": "JAK/STAT signaling does not explain insertion of aquaporin-2 channels."
              }
            },
            {
              "id": "sdl10_q08",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare growth hormone, somatostatin analogs, dopamine agonists, vasopressin analogs, and GnRH agents by hormone target, receptor mechanism, and expected physiologic effect.",
              "batch": 2,
              "stem": "A 67-year-old man starts depot leuprolide for advanced prostate cancer. Which of the following describes the effect of continuous GnRH agonist administration?",
              "choices": {
                "A": "An initial hormone flare followed by suppression of LH and FSH",
                "B": "Immediate suppression of LH and FSH without an initial hormone flare",
                "C": "Sustained stimulation of LH and FSH throughout treatment",
                "D": "Direct blockade of androgen receptors in prostate tissue",
                "E": "Stimulation of GH secretion from pituitary somatotrophs"
              },
              "correct": "A",
              "explanation": "Continuous or depot GnRH agonists produce a biphasic response. An initial 7- to 10-day agonist flare transiently raises LH, FSH, testosterone, and estrogen. This is followed by GnRH receptor downregulation that suppresses LH and FSH, inducing hypogonadotropic hypogonadism. Continuous GnRH agonists do not suppress LH and FSH immediately, because the initial flare comes first. Continuous GnRH agonists suppress LH and FSH after the initial flare, rather than stimulating them throughout treatment. Continuous GnRH agonists act on pituitary gonadotrophs, not directly on androgen receptors. Continuous GnRH agonists act on gonadotrophs, not somatotrophs. Sources: Critical Care SDL 10 notes (GnRH agents).",
              "boardPrep": "Step 1: continuous GnRH agonists cause a flare, then suppress LH and FSH. COMLEX: the flare can worsen symptoms in metastatic prostate cancer.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Continuous GnRH agonists do not suppress LH and FSH immediately, because the initial flare comes first.",
                "C": "Continuous GnRH agonists suppress LH and FSH after the initial flare, rather than stimulating them throughout treatment.",
                "D": "Continuous GnRH agonists act on pituitary gonadotrophs, not directly on androgen receptors.",
                "E": "Continuous GnRH agonists act on gonadotrophs, not somatotrophs."
              }
            },
            {
              "id": "sdl10_q09",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Compare growth hormone, somatostatin analogs, dopamine agonists, vasopressin analogs, and GnRH agents by hormone target, receptor mechanism, and expected physiologic effect.",
              "batch": 2,
              "stem": "A 71-year-old man with metastatic prostate cancer starts degarelix. Which of the following describes the effect of this drug?",
              "choices": {
                "A": "It causes an initial hormone flare before suppressing LH and FSH",
                "B": "It blocks GnRH receptors and suppresses LH and FSH immediately",
                "C": "It stimulates LH and FSH when given in pulses",
                "D": "It increases testosterone by stimulating pituitary gonadotrophs",
                "E": "It blocks androgen receptors without changing LH secretion"
              },
              "correct": "B",
              "explanation": "GnRH receptor antagonists competitively block pituitary GnRH receptors to immediately suppress LH and FSH release and lower gonadal steroids without an initial hormone flare. A GnRH receptor antagonist does not cause an initial hormone flare. This drug does not stimulate LH and FSH, whether given in pulses or continuously. GnRH antagonists lower, rather than increase, testosterone. GnRH antagonists block pituitary GnRH receptors and reduce LH secretion. Sources: Critical Care SDL 10 notes (GnRH antagonists).",
              "boardPrep": "Step 1: GnRH antagonists suppress LH and FSH without a flare. COMLEX: degarelix is a GnRH antagonist used in prostate cancer.",
              "crossRef": "📎 SDL 3 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "A GnRH receptor antagonist does not cause an initial hormone flare.",
                "C": "This drug does not stimulate LH and FSH, whether given in pulses or continuously.",
                "D": "GnRH antagonists lower, rather than increase, testosterone.",
                "E": "GnRH antagonists block pituitary GnRH receptors and reduce LH secretion."
              }
            },
            {
              "id": "sdl10_q10",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for therapy in acromegaly, growth hormone deficiency, central diabetes insipidus, or gonadotropin-dependent disorders using hormone and fluid-balance findings.",
              "batch": 2,
              "stem": "A 50-year-old woman with acromegaly still has elevated IGF-1 despite first-line medical therapy. Which of the following agents normalizes IGF-1 by blocking GH receptor signaling?",
              "choices": {
                "A": "Somatropin",
                "B": "Mecasermin",
                "C": "Cabergoline",
                "D": "Pegvisomant",
                "E": "Desmopressin"
              },
              "correct": "D",
              "explanation": "Pegvisomant, a pegylated GH receptor antagonist, allows GH receptor dimerization without the conformational change needed for signal transduction. It normalizes IGF-1 in up to 97 percent of patients. Because it does not suppress pituitary GH secretion, yearly pituitary MRI monitors for adenoma growth. Somatropin does not block GH receptor signaling in this patient. Mecasermin does not block GH receptor signaling in this patient. Cabergoline suppresses GH release modestly and does not block the GH receptor. Desmopressin acts on vasopressin receptors and does not block the GH receptor. Sources: Critical Care SDL 10 notes (acromegaly, pegvisomant).",
              "boardPrep": "Step 1: pegvisomant blocks GH receptor signaling and normalizes IGF-1. COMLEX: pegvisomant does not suppress pituitary GH secretion.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Somatropin does not block GH receptor signaling in this patient.",
                "B": "Mecasermin does not block GH receptor signaling in this patient.",
                "C": "Cabergoline suppresses GH release modestly and does not block the GH receptor.",
                "E": "Desmopressin acts on vasopressin receptors and does not block the GH receptor."
              }
            },
            {
              "id": "sdl10_q11",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for therapy in acromegaly, growth hormone deficiency, central diabetes insipidus, or gonadotropin-dependent disorders using hormone and fluid-balance findings.",
              "batch": 2,
              "stem": "A 6-year-old boy has severe growth failure from GH receptor mutations, so GH cannot signal. Which of the following bypasses the defective GH receptor and directly stimulates growth?",
              "choices": {
                "A": "Mecasermin",
                "B": "Somatropin",
                "C": "Octreotide",
                "D": "Pegvisomant",
                "E": "Somapacitan"
              },
              "correct": "A",
              "explanation": "In patients with severe GH resistance caused by GH receptor or post-receptor mutations or neutralizing antibodies, mecasermin, recombinant IGF-1, bypasses the defective GH receptor to directly stimulate growth. Somatropin does not bypass this patient's defective GH receptor. Octreotide does not stimulate growth. Pegvisomant does not stimulate growth in this patient. Somapacitan is a long-acting GH and requires a functioning GH receptor. Sources: Critical Care SDL 10 notes (growth hormone deficiency, GH resistance).",
              "boardPrep": "Step 1: mecasermin bypasses a defective GH receptor. COMLEX: severe GH resistance is treated with recombinant IGF-1.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Somatropin does not bypass this patient's defective GH receptor.",
                "C": "Octreotide does not stimulate growth.",
                "D": "Pegvisomant does not stimulate growth in this patient.",
                "E": "Somapacitan is a long-acting GH and requires a functioning GH receptor."
              }
            },
            {
              "id": "sdl10_q12",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the pharmacologic rationale for therapy in acromegaly, growth hormone deficiency, central diabetes insipidus, or gonadotropin-dependent disorders using hormone and fluid-balance findings.",
              "batch": 2,
              "stem": "A 74-year-old man with metastatic prostate cancer is about to start a continuous GnRH agonist. Which of the following is co-administered initially?",
              "choices": {
                "A": "A dopamine receptor agonist",
                "B": "A long-acting somatostatin analog",
                "C": "A selective vasopressin analog",
                "D": "A pulsatile GnRH receptor agonist",
                "E": "An androgen receptor antagonist"
              },
              "correct": "E",
              "explanation": "In metastatic prostate cancer, an androgen receptor antagonist such as flutamide, bicalutamide, or nilutamide is co-administered initially to prevent bone pain, spinal cord compression, or urinary obstruction. A dopamine receptor agonist is not co-administered initially with this therapy. A long-acting somatostatin analog is not co-administered initially with this therapy. A selective vasopressin analog is not co-administered initially with this therapy. A pulsatile GnRH receptor agonist is not co-administered initially with this therapy. Sources: Critical Care SDL 10 notes (gonadotropin-dependent disorders).",
              "boardPrep": "Step 1: an androgen receptor antagonist is given initially with a continuous GnRH agonist in metastatic prostate cancer.",
              "crossRef": "📎 SDL 23 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "A dopamine receptor agonist is not co-administered initially with this therapy.",
                "B": "A long-acting somatostatin analog is not co-administered initially with this therapy.",
                "C": "A selective vasopressin analog is not co-administered initially with this therapy.",
                "D": "A pulsatile GnRH receptor agonist is not co-administered initially with this therapy."
              }
            }
          ]
        },
        {
          "sdlNumber": 11,
          "title": "SDL 11 — Endocrine - Thyroid Pharmacotherapy: Propylthiouracil, Methimazole, and Levothyroxine",
          "questions": [
            {
              "id": "sdl11_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze how thyroid hormone replacement, thionamides, iodide, and radioactive iodine alter thyroid hormone synthesis, release, conversion, or physiologic replacement.",
              "batch": 1,
              "stem": "A 45-year-old woman takes levothyroxine once daily. Which of the following best describes how levothyroxine provides thyroid hormone replacement?",
              "choices": {
                "A": "It supplies synthetic T4 that is converted to T3 in target cells",
                "B": "It supplies synthetic T3 that binds nuclear receptors within hours",
                "C": "It supplies a 4:1 mixture of T4 and T3 from animal thyroid glands",
                "D": "It stimulates the thyroid gland to synthesize more endogenous T4",
                "E": "It blocks peripheral conversion of T4 to inactive reverse T3"
              },
              "correct": "A",
              "explanation": "Levothyroxine is synthetic T4 and provides physiologic replacement for endogenous T4. It provides stable, uniform hormone levels with a 7-day half-life that permits once-daily dosing and gradual intracellular conversion to T3. Inside target cells, 5'-deiodinase converts T4 to T3, and T3 binds nuclear thyroid receptors. Levothyroxine supplies T4, not preformed T3, and its onset is gradual rather than within hours. Levothyroxine is synthetic T4 alone, not a T4 and T3 mixture from animal glands. Levothyroxine replaces hormone that the gland no longer makes; it does not stimulate glandular synthesis. Levothyroxine is converted to active T3 and does not act by blocking conversion to reverse T3. Sources: Critical Care SDL 11 notes (levothyroxine, physiologic replacement).",
              "boardPrep": "Step 1: levothyroxine is synthetic T4, given once daily, and is converted to T3 in target cells. COMLEX: T3 binds nuclear thyroid receptors to regulate gene transcription and basal metabolic rate.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "B": "Levothyroxine supplies T4, not preformed T3, and its onset is gradual rather than within hours.",
                "C": "Levothyroxine is synthetic T4 alone, not a T4 and T3 mixture from animal glands.",
                "D": "Levothyroxine replaces hormone that the gland no longer makes; it does not stimulate glandular synthesis.",
                "E": "Levothyroxine is converted to active T3 and does not act by blocking conversion to reverse T3."
              }
            },
            {
              "id": "sdl11_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze how thyroid hormone replacement, thionamides, iodide, and radioactive iodine alter thyroid hormone synthesis, release, conversion, or physiologic replacement.",
              "batch": 1,
              "stem": "A 38-year-old man with Graves disease starts a thioamide. Which of the following best describes the action of thioamides in the thyroid gland?",
              "choices": {
                "A": "They block iodide uptake by the sodium/iodide symporter",
                "B": "They destroy stored thyroid hormone already present in colloid",
                "C": "They damage thyroid follicular cells through oxidative injury",
                "D": "They stimulate proteolysis of thyroglobulin and speed hormone release",
                "E": "They inhibit thyroid peroxidase and block organification and coupling"
              },
              "correct": "E",
              "explanation": "Thioamides concentrate inside the thyroid gland and inhibit thyroid peroxidase-catalyzed reactions. This blocks iodide organification, meaning oxidation of iodide and iodination of tyrosines, and blocks coupling of MIT and DIT into T4 and T3. They do not block iodide uptake by the sodium/iodide symporter and have no effect on hormone already stored in colloid, so improvement is delayed 3 to 4 weeks until preformed stores are depleted. Thioamides do not block iodide uptake by the sodium/iodide symporter. Thioamides have no effect on thyroid hormone already synthesized and stored in colloid thyroglobulin. Thioamides do not damage thyroid follicular cells through oxidative injury. Thioamides do not stimulate proteolysis of thyroglobulin or speed hormone release. Sources: Critical Care SDL 11 notes (thioamides, mechanism).",
              "boardPrep": "Step 1: thioamides inhibit thyroid peroxidase and block organification and coupling. COMLEX: clinical improvement is delayed 3 to 4 weeks because stored hormone is unaffected.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Thioamides do not block iodide uptake by the sodium/iodide symporter.",
                "B": "Thioamides have no effect on thyroid hormone already synthesized and stored in colloid thyroglobulin.",
                "C": "Thioamides do not damage thyroid follicular cells through oxidative injury.",
                "D": "Thioamides do not stimulate proteolysis of thyroglobulin or speed hormone release."
              }
            },
            {
              "id": "sdl11_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze how thyroid hormone replacement, thionamides, iodide, and radioactive iodine alter thyroid hormone synthesis, release, conversion, or physiologic replacement.",
              "batch": 1,
              "stem": "A 29-year-old woman takes propylthiouracil. Which of the following additional actions does propylthiouracil have?",
              "choices": {
                "A": "It stimulates peripheral 5'-deiodinase and raises conversion of T4 to T3",
                "B": "It blocks the sodium/iodide symporter in thyroid follicular cells",
                "C": "It releases stored T4 and T3 from thyroglobulin in the colloid",
                "D": "It inhibits peripheral 5'-deiodinase and lowers conversion of T4 to T3",
                "E": "It binds nuclear thyroid receptors and blocks T3-mediated transcription"
              },
              "correct": "D",
              "explanation": "Propylthiouracil, unlike methimazole, also inhibits peripheral 5'-deiodinase. This blocks the extrathyroidal conversion of T4 to the more active T3. T3 is 3 to 4 times more potent than T4, and roughly 80 percent of circulating T3 is produced peripherally from T4. Propylthiouracil inhibits, rather than stimulates, peripheral 5'-deiodinase. Propylthiouracil does not block the sodium/iodide symporter. Propylthiouracil does not release stored hormone from thyroglobulin. Propylthiouracil does not bind nuclear thyroid receptors. Sources: Critical Care SDL 11 notes (propylthiouracil, peripheral conversion).",
              "boardPrep": "Step 1: propylthiouracil inhibits peripheral 5'-deiodinase and lowers T4-to-T3 conversion. COMLEX: roughly 80 percent of circulating T3 is produced peripherally from T4.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Propylthiouracil inhibits, rather than stimulates, peripheral 5'-deiodinase.",
                "B": "Propylthiouracil does not block the sodium/iodide symporter.",
                "C": "Propylthiouracil does not release stored hormone from thyroglobulin.",
                "E": "Propylthiouracil does not bind nuclear thyroid receptors."
              }
            },
            {
              "id": "sdl11_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret thyroid-function tests and clinical findings to explain pharmacologic selection for hypothyroidism, Graves disease, or thyrotoxicosis.",
              "batch": 1,
              "stem": "A 52-year-old woman has fatigue, cold intolerance, and weight gain. Her TSH is 14.2 mIU/L (reference range 0.4–4.0 mIU/L) and free T4 is 0.5 ng/dL (reference range 0.8–1.8 ng/dL). Which of the following is the drug of choice for routine replacement?",
              "choices": {
                "A": "Levothyroxine",
                "B": "Liothyronine",
                "C": "Liotrix",
                "D": "Desiccated thyroid",
                "E": "Methimazole"
              },
              "correct": "A",
              "explanation": "Primary hypothyroidism produces an elevated TSH and low free T4, with bradycardia, cold intolerance, weight gain, fatigue, and mental slowing. Levothyroxine is the drug of choice for routine replacement. It is titrated every 6 to 8 weeks, when steady state is reached, to normalize TSH toward a target of 0.5 to 2.5 mIU/L and resolve symptoms. Liothyronine is not the drug of choice for routine replacement. Liotrix is a fixed T4/T3 combination; levothyroxine is preferred over combination products for initial therapy. Desiccated thyroid is not recommended for initial therapy because of variable potency and protein antigenicity. Methimazole lowers thyroid hormone production and would worsen hypothyroidism. Sources: Critical Care SDL 11 notes (hypothyroidism, routine replacement).",
              "boardPrep": "Step 1: levothyroxine is the drug of choice for routine replacement in hypothyroidism. COMLEX: titrate every 6 to 8 weeks to normalize TSH.",
              "crossRef": "📎 SDL 12 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "Liothyronine is not the drug of choice for routine replacement.",
                "C": "Liotrix is a fixed T4/T3 combination; levothyroxine is preferred over combination products for initial therapy.",
                "D": "Desiccated thyroid is not recommended for initial therapy because of variable potency and protein antigenicity.",
                "E": "Methimazole lowers thyroid hormone production and would worsen hypothyroidism."
              }
            },
            {
              "id": "sdl11_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret thyroid-function tests and clinical findings to explain pharmacologic selection for hypothyroidism, Graves disease, or thyrotoxicosis.",
              "batch": 1,
              "stem": "A 34-year-old woman who is not pregnant has Graves disease with a suppressed TSH of 0.01 mIU/L (reference range 0.4–4.0 mIU/L) and an elevated free T4 of 3.1 ng/dL (reference range 0.8–1.8 ng/dL). Which of the following is the preferred first-line antithyroid drug?",
              "choices": {
                "A": "Propylthiouracil",
                "B": "Methimazole",
                "C": "Potassium iodide",
                "D": "Liothyronine",
                "E": "Levothyroxine"
              },
              "correct": "B",
              "explanation": "Graves disease is driven by TSH-receptor-stimulating autoantibodies that cause autonomous hormone overproduction, suppressing TSH and raising free T4 and T3. Methimazole is preferred over propylthiouracil in most patients because it is roughly 10 times more potent, allows once-daily dosing because of prolonged intrathyroidal residence, and carries a lower risk of severe hepatotoxicity. Propylthiouracil is not the preferred first-line antithyroid drug in most patients. Potassium iodide acts for only a few days before the gland escapes blockade, so it is reserved for short-term therapy. Liothyronine adds active thyroid hormone and would worsen hyperthyroidism. Levothyroxine adds thyroid hormone and would worsen hyperthyroidism. Sources: Critical Care SDL 11 notes (Graves disease, first-line antithyroid drug).",
              "boardPrep": "Step 1: methimazole is the preferred first-line antithyroid drug for Graves disease in most patients. COMLEX: methimazole is more potent than propylthiouracil and can be dosed once daily.",
              "crossRef": "📎 SDL 12 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Propylthiouracil is not the preferred first-line antithyroid drug in most patients.",
                "C": "Potassium iodide acts for only a few days before the gland escapes blockade, so it is reserved for short-term therapy.",
                "D": "Liothyronine adds active thyroid hormone and would worsen hyperthyroidism.",
                "E": "Levothyroxine adds thyroid hormone and would worsen hyperthyroidism."
              }
            },
            {
              "id": "sdl11_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret thyroid-function tests and clinical findings to explain pharmacologic selection for hypothyroidism, Graves disease, or thyrotoxicosis.",
              "batch": 1,
              "stem": "A 41-year-old man with untreated Graves disease has fever, severe tachycardia, and agitation, and thyroid storm is diagnosed. Which of the following is preferred to block new thyroid hormone synthesis in this emergency?",
              "choices": {
                "A": "Methimazole",
                "B": "Potassium iodide",
                "C": "Propylthiouracil",
                "D": "Propranolol",
                "E": "Levothyroxine"
              },
              "correct": "C",
              "explanation": "Thyroid storm is a life-threatening exacerbation of thyrotoxicosis with hyperthermia, severe tachycardia, chest pain, and agitation, and it requires simultaneous multi-step blockade. For this patient, high-dose propylthiouracil loading followed by frequent maintenance dosing is the preferred way to block new hormone synthesis in thyroid storm. Methimazole is not the agent preferred in thyroid storm. Potassium iodide is given after the thioamide in thyroid storm, not as the preferred agent. Propranolol would not block new thyroid hormone synthesis in this patient with thyroid storm. Levothyroxine adds thyroid hormone and is not used to treat thyroid storm. Sources: Critical Care SDL 11 notes (thyroid storm).",
              "boardPrep": "Step 1: propylthiouracil is the preferred thioamide in thyroid storm. COMLEX: thyroid storm care also includes beta-blockade, iodide given after the thioamide, and hydrocortisone.",
              "crossRef": "📎 SDL 12 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Methimazole is not the agent preferred in thyroid storm.",
                "B": "Potassium iodide is given after the thioamide in thyroid storm, not as the preferred agent.",
                "D": "Propranolol would not block new thyroid hormone synthesis in this patient with thyroid storm.",
                "E": "Levothyroxine adds thyroid hormone and is not used to treat thyroid storm."
              }
            },
            {
              "id": "sdl11_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects, contraindications, and interactions using pregnancy status, cardiac comorbidity, and risks such as agranulocytosis or hepatotoxicity.",
              "batch": 1,
              "stem": "A 27-year-old woman who is 8 weeks pregnant has newly diagnosed Graves disease and needs antithyroid treatment. Which of the following is recommended during the first trimester?",
              "choices": {
                "A": "Methimazole",
                "B": "Radioactive iodine",
                "C": "Potassium iodide",
                "D": "Propylthiouracil",
                "E": "Liothyronine"
              },
              "correct": "D",
              "explanation": "Both thioamides cross the placenta and can cause fetal hypothyroidism. Propylthiouracil is recommended during the first trimester because it is more strongly protein-bound, which means less placental transfer, and because it avoids methimazole-associated congenital malformations. Because of maternal hepatotoxicity risk, therapy is switched to methimazole for the second and third trimesters. Propylthiouracil should be kept below 300 mg/day to protect fetal thyroid function. Methimazole is associated with congenital malformations and is avoided in the first trimester. Radioactive iodine crosses the placenta and destroys the fetal thyroid, so it is strictly contraindicated in pregnancy. Potassium iodide is used short term and is not the recommended first-trimester antithyroid agent. Liothyronine replaces thyroid hormone and does not treat hyperthyroidism. Sources: Critical Care SDL 11 notes (thioamides in pregnancy).",
              "boardPrep": "Step 1: propylthiouracil is recommended for hyperthyroidism in the first trimester of pregnancy. COMLEX: switch to methimazole in the second and third trimesters.",
              "crossRef": "📎 SDL 12 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Methimazole is associated with congenital malformations and is avoided in the first trimester.",
                "B": "Radioactive iodine crosses the placenta and destroys the fetal thyroid, so it is strictly contraindicated in pregnancy.",
                "C": "Potassium iodide is used short term and is not the recommended first-trimester antithyroid agent.",
                "E": "Liothyronine replaces thyroid hormone and does not treat hyperthyroidism."
              }
            },
            {
              "id": "sdl11_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects, contraindications, and interactions using pregnancy status, cardiac comorbidity, and risks such as agranulocytosis or hepatotoxicity.",
              "batch": 1,
              "stem": "A 63-year-old woman taking methimazole for 6 weeks develops fever and a sore throat, and her granulocyte count is 300 cells/mm3 (reference range 1,500–8,000 cells/mm3). Which of the following is the immediate next step for the methimazole?",
              "choices": {
                "A": "Continue methimazole at a lower dose",
                "B": "Discontinue methimazole immediately",
                "C": "Switch from methimazole to propylthiouracil",
                "D": "Hold methimazole for a few days and then restart it",
                "E": "Add a broad-spectrum antibiotic and continue methimazole"
              },
              "correct": "B",
              "explanation": "Agranulocytosis, a granulocyte count below 500 cells/mm3, occurs in 0.1 to 0.5 percent of patients taking thioamides. It occurs most often within the first 90 days, in older patients, and with methimazole doses above 40 mg/day. Management requires immediate drug discontinuation, broad-spectrum antibiotics for infection, and G-CSF if needed. Cross-sensitivity between propylthiouracil and methimazole is approximately 50 percent, so switching to the other thioamide after a severe reaction should be avoided. Agranulocytosis requires stopping the thioamide, not continuing it at a lower dose. Cross-sensitivity between the thioamides is about 50 percent, so switching to propylthiouracil should be avoided. Holding methimazole briefly and restarting it does not remove the cause of the agranulocytosis. Adding an antibiotic does not make it safe to continue methimazole during agranulocytosis. Sources: Critical Care SDL 11 notes (agranulocytosis).",
              "boardPrep": "Step 1: thioamide-induced agranulocytosis requires immediate drug discontinuation. COMLEX: do not switch to the other thioamide, because cross-sensitivity is about 50 percent.",
              "crossRef": "📎 SDL 12 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Agranulocytosis requires stopping the thioamide, not continuing it at a lower dose.",
                "C": "Cross-sensitivity between the thioamides is about 50 percent, so switching to propylthiouracil should be avoided.",
                "D": "Holding methimazole briefly and restarting it does not remove the cause of the agranulocytosis.",
                "E": "Adding an antibiotic does not make it safe to continue methimazole during agranulocytosis."
              }
            },
            {
              "id": "sdl11_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects, contraindications, and interactions using pregnancy status, cardiac comorbidity, and risks such as agranulocytosis or hepatotoxicity.",
              "batch": 1,
              "stem": "A 58-year-old man takes levothyroxine and wants to start calcium carbonate. How should the calcium be timed relative to levothyroxine?",
              "choices": {
                "A": "Take calcium together with levothyroxine at the same time",
                "B": "Take calcium 30 minutes after levothyroxine with breakfast",
                "C": "Separate calcium from levothyroxine by at least 4 hours",
                "D": "Take calcium 1 hour before levothyroxine with coffee",
                "E": "Take levothyroxine with a high-fiber meal and calcium"
              },
              "correct": "C",
              "explanation": "Calcium carbonate, ferrous sulfate, aluminum hydroxide, proton pump inhibitors, sucralfate, bile acid sequestrants, soy, coffee, and fiber reduce oral T4 absorption. Levothyroxine should be taken on an empty stomach, 30 to 60 minutes before meals or at bedtime, and separated by at least 4 hours from calcium or iron. Calcium reduces levothyroxine absorption, so the two should not be taken together. Thirty minutes is too short a separation, and food with breakfast also reduces absorption. One hour is too short a separation, and coffee reduces levothyroxine absorption. Fiber reduces levothyroxine absorption, and calcium taken with it adds to the reduction. Sources: Critical Care SDL 11 notes (impaired levothyroxine absorption).",
              "boardPrep": "Step 1: separate calcium or iron from levothyroxine by at least 4 hours. COMLEX: take levothyroxine on an empty stomach.",
              "crossRef": "📎 SDL 12 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Calcium reduces levothyroxine absorption, so the two should not be taken together.",
                "B": "Thirty minutes is too short a separation, and food with breakfast also reduces absorption.",
                "D": "One hour is too short a separation, and coffee reduces levothyroxine absorption.",
                "E": "Fiber reduces levothyroxine absorption, and calcium taken with it adds to the reduction."
              }
            },
            {
              "id": "sdl11_q10",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze how thyroid hormone replacement, thionamides, iodide, and radioactive iodine alter thyroid hormone synthesis, release, conversion, or physiologic replacement.",
              "batch": 2,
              "stem": "A 49-year-old woman with a large hyperplastic goiter from Graves disease receives saturated solution of potassium iodide for 10 days before thyroidectomy. Besides transiently inhibiting organification, which of the following effects of iodide is most important for this use?",
              "choices": {
                "A": "It blocks iodide uptake through the sodium/iodide symporter for several weeks",
                "B": "It damages thyroid follicular cells through oxidative injury",
                "C": "It blocks proteolysis and release of preformed T4 and T3 from thyroglobulin",
                "D": "It suppresses hormone synthesis and release for several weeks without escape",
                "E": "It increases the vascularity and fragility of the hyperplastic gland"
              },
              "correct": "C",
              "explanation": "At pharmacologic concentrations, iodide acutely inhibits iodide organification, the Wolff-Chaikoff effect, and, more importantly, blocks the proteolysis and release of preformed T4 and T3 from thyroglobulin. Iodide also reduces the size, vascularity, and fragility of a hyperplastic thyroid gland. The blockade is transient, and synthesis and release escape after several days, so iodides are reserved for short-term therapy, with symptom improvement within 2 to 7 days. Iodide does not block the sodium/iodide symporter, and its effect lasts days rather than weeks. Iodide does not damage thyroid follicular cells through oxidative injury. The iodide blockade is transient, and synthesis and release escape after several days. Iodide reduces, rather than increases, the size, vascularity, and fragility of a hyperplastic gland. Sources: Critical Care SDL 11 notes (iodides).",
              "boardPrep": "Step 1: pharmacologic iodide blocks release of preformed thyroid hormone and reduces gland vascularity. COMLEX: iodide is given before thyroidectomy to decrease gland vascularity.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Iodide does not block the sodium/iodide symporter, and its effect lasts days rather than weeks.",
                "B": "Iodide does not damage thyroid follicular cells through oxidative injury.",
                "D": "The iodide blockade is transient, and synthesis and release escape after several days.",
                "E": "Iodide reduces, rather than increases, the size, vascularity, and fragility of a hyperplastic gland."
              }
            },
            {
              "id": "sdl11_q11",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze how thyroid hormone replacement, thionamides, iodide, and radioactive iodine alter thyroid hormone synthesis, release, conversion, or physiologic replacement.",
              "batch": 2,
              "stem": "A 55-year-old man with Graves disease receives oral radioactive iodine (I-131). Which of the following best describes how I-131 acts on the thyroid?",
              "choices": {
                "A": "It inhibits thyroid peroxidase and blocks coupling of iodotyrosines",
                "B": "It is trapped by follicular cells and destroys thyroid tissue with beta particles",
                "C": "It blocks release of preformed hormone and acts within 2 to 7 days",
                "D": "It emits gamma rays that destroy surrounding extrathyroidal tissues",
                "E": "It blocks peripheral conversion of T4 to T3 in extrathyroidal tissues"
              },
              "correct": "B",
              "explanation": "Oral I-131 is actively transported and concentrated by thyroid follicular cells identically to stable iodide. Once trapped, it emits beta particles that selectively destroy thyroid parenchyma without harming surrounding extrathyroidal tissues. This leads to gland shrinkage and a euthyroid or hypothyroid state over 6 to 12 weeks. I-131 does not act by inhibiting thyroid peroxidase. I-131 does not act by blocking hormone release, and its effect develops over 6 to 12 weeks. I-131 emits beta particles that act on the thyroid without harming surrounding extrathyroidal tissues. I-131 acts within the thyroid gland, not by blocking peripheral T4-to-T3 conversion. Sources: Critical Care SDL 11 notes (radioactive iodine).",
              "boardPrep": "Step 1: I-131 is trapped by follicular cells and destroys thyroid parenchyma with beta particles. COMLEX: the effect develops over 6 to 12 weeks.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "I-131 does not act by inhibiting thyroid peroxidase.",
                "C": "I-131 does not act by blocking hormone release, and its effect develops over 6 to 12 weeks.",
                "D": "I-131 emits beta particles that act on the thyroid without harming surrounding extrathyroidal tissues.",
                "E": "I-131 acts within the thyroid gland, not by blocking peripheral T4-to-T3 conversion."
              }
            },
            {
              "id": "sdl11_q12",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Analyze how thyroid hormone replacement, thionamides, iodide, and radioactive iodine alter thyroid hormone synthesis, release, conversion, or physiologic replacement.",
              "batch": 2,
              "stem": "A 72-year-old woman receives liothyronine. Which of the following best describes the properties of liothyronine?",
              "choices": {
                "A": "It supplies T4 with a 7-day half-life and gradual conversion to T3",
                "B": "It supplies a 4:1 T4:T3 mixture recommended for initial replacement",
                "C": "It inhibits thyroid peroxidase and lowers thyroid hormone synthesis",
                "D": "It supplies T3 directly and activates nuclear receptors rapidly",
                "E": "It blocks nuclear thyroid receptors and lowers metabolic rate"
              },
              "correct": "D",
              "explanation": "Liothyronine is synthetic T3. It directly supplies the active hormone, but its 24-hour half-life, multiple daily doses, and sharp peak T3 elevations limit its use. Liothyronine supplies T3, not T4, and has a 24-hour half-life rather than a 7-day half-life. Liothyronine is T3 alone, and T4:T3 mixtures are not recommended for initial replacement. Liothyronine adds thyroid hormone and does not inhibit thyroid peroxidase. Liothyronine activates, rather than blocks, nuclear thyroid receptors. Sources: Critical Care SDL 11 notes (liothyronine).",
              "boardPrep": "Step 1: liothyronine supplies T3 directly. COMLEX: liothyronine has a 24-hour half-life and produces sharp peak T3 elevations.",
              "crossRef": "📎 SDL 12 → Obj 1",
              "isHighYield": true,
              "whyNot": {
                "A": "Liothyronine supplies T3, not T4, and has a 24-hour half-life rather than a 7-day half-life.",
                "B": "Liothyronine is T3 alone, and T4:T3 mixtures are not recommended for initial replacement.",
                "C": "Liothyronine adds thyroid hormone and does not inhibit thyroid peroxidase.",
                "E": "Liothyronine activates, rather than blocks, nuclear thyroid receptors."
              }
            },
            {
              "id": "sdl11_q13",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret thyroid-function tests and clinical findings to explain pharmacologic selection for hypothyroidism, Graves disease, or thyrotoxicosis.",
              "batch": 2,
              "stem": "A 76-year-old man with longstanding hypothyroidism is found hypothermic and difficult to arouse, and myxedema coma is diagnosed. Which of the following is the most appropriate treatment for this emergency?",
              "choices": {
                "A": "Levothyroxine tablets",
                "B": "Methimazole",
                "C": "Propylthiouracil",
                "D": "Desiccated thyroid",
                "E": "Liothyronine"
              },
              "correct": "E",
              "explanation": "Myxedema coma is severe, decompensated hypothyroidism with hypothermia, organ slowing, and altered mental status, and it is a medical emergency. It is managed with liothyronine or intravenous thyroid hormone. Levothyroxine tablets are not used as emergency treatment for this patient's myxedema coma. Methimazole lowers thyroid hormone production and is not used in myxedema coma. Propylthiouracil lowers thyroid hormone production and is not used in myxedema coma. Desiccated thyroid is not recommended for initial therapy and is not the emergency treatment for myxedema coma. Sources: Critical Care SDL 11 notes (myxedema coma).",
              "boardPrep": "Step 1: myxedema coma is treated with liothyronine or intravenous thyroid hormone.",
              "crossRef": "📎 SDL 12 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Levothyroxine tablets are not used as emergency treatment for this patient's myxedema coma.",
                "B": "Methimazole lowers thyroid hormone production and is not used in myxedema coma.",
                "C": "Propylthiouracil lowers thyroid hormone production and is not used in myxedema coma.",
                "D": "Desiccated thyroid is not recommended for initial therapy and is not the emergency treatment for myxedema coma."
              }
            },
            {
              "id": "sdl11_q14",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret thyroid-function tests and clinical findings to explain pharmacologic selection for hypothyroidism, Graves disease, or thyrotoxicosis.",
              "batch": 2,
              "stem": "A 31-year-old woman has a tender thyroid after a viral illness. Her TSH is 0.05 mIU/L (reference range 0.4–4.0 mIU/L) and free T4 is 2.4 ng/dL (reference range 0.8–1.8 ng/dL), and subacute thyroiditis is diagnosed. Why are thioamides not useful in this condition?",
              "choices": {
                "A": "The excess hormone is released from damaged follicles",
                "B": "The gland synthesizes excess new hormone deep in the colloid",
                "C": "Thioamides are inactivated by the viral infection of the gland",
                "D": "Thioamides stimulate release of stored hormone from the colloid",
                "E": "The gland takes up too little iodide for thioamides to be concentrated"
              },
              "correct": "A",
              "explanation": "Subacute thyroiditis is caused by viral, autoimmune, or drug-induced follicular destruction, which causes transient release of preformed hormone rather than increased synthesis. Because new hormone synthesis is not elevated, thioamides are ineffective. Management is supportive, with propranolol for tachycardia and aspirin or NSAIDs, or corticosteroids in severe cases, for pain and inflammation. In subacute thyroiditis, new hormone synthesis is not elevated. Thioamides fail here because of the disease mechanism, not because the virus inactivates them. Thioamides do not stimulate release of stored hormone. Thioamides are ineffective because synthesis is not increased, not because of low iodide uptake. Sources: Critical Care SDL 11 notes (subacute thyroiditis).",
              "boardPrep": "Step 1: thioamides are ineffective in subacute thyroiditis because hormone is released, not newly synthesized. COMLEX: treatment is supportive with propranolol and anti-inflammatory drugs.",
              "crossRef": "📎 SDL 12 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "B": "In subacute thyroiditis, new hormone synthesis is not elevated.",
                "C": "Thioamides fail here because of the disease mechanism, not because the virus inactivates them.",
                "D": "Thioamides do not stimulate release of stored hormone.",
                "E": "Thioamides are ineffective because synthesis is not increased, not because of low iodide uptake."
              }
            },
            {
              "id": "sdl11_q15",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Interpret thyroid-function tests and clinical findings to explain pharmacologic selection for hypothyroidism, Graves disease, or thyrotoxicosis.",
              "batch": 2,
              "stem": "A 68-year-old man with Graves disease and coronary artery disease is scheduled for radioactive iodine. Which of the following should be done before I-131 is given?",
              "choices": {
                "A": "Give I-131 first and start methimazole afterward if symptoms worsen",
                "B": "Start levothyroxine to protect the myocardium before giving I-131",
                "C": "Give propylthiouracil and continue it through the day of I-131",
                "D": "Give methimazole to reach a euthyroid state and a beta-blocker for heart rate",
                "E": "Give saturated solution of potassium iodide on the morning of I-131"
              },
              "correct": "D",
              "explanation": "Radioactive iodine is preferred for most adults over 21 years of age. In elderly patients, severe thyrotoxicosis, or underlying heart disease, patients are first rendered euthyroid with methimazole, which is stopped 2 to 3 days before I-131 to allow uptake, then restarted 3 to 5 days later and tapered. Patients with underlying heart disease should be stabilized with methimazole and beta-blockers before I-131 to prevent radiation-induced thyroiditis from precipitating cardiac decompensation. Patients with heart disease are stabilized before I-131, not treated after symptoms worsen. Levothyroxine increases myocardial oxygen demand and is not used to prepare a hyperthyroid patient for I-131. This patient should stop antithyroid medication 2 to 3 days before I-131 to allow uptake. Iodide given at the time of I-131 would compete with I-131 uptake. Sources: Critical Care SDL 11 notes (definitive ablation, cardiac comorbidity).",
              "boardPrep": "Step 1: older patients and those with heart disease are made euthyroid with methimazole and given beta-blockers before I-131. COMLEX: about 80 percent of patients need lifelong levothyroxine after I-131.",
              "crossRef": "📎 SDL 12 → Obj 2",
              "isHighYield": true,
              "whyNot": {
                "A": "Patients with heart disease are stabilized before I-131, not treated after symptoms worsen.",
                "B": "Levothyroxine increases myocardial oxygen demand and is not used to prepare a hyperthyroid patient for I-131.",
                "C": "This patient should stop antithyroid medication 2 to 3 days before I-131 to allow uptake.",
                "E": "Iodide given at the time of I-131 would compete with I-131 uptake."
              }
            },
            {
              "id": "sdl11_q16",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects, contraindications, and interactions using pregnancy status, cardiac comorbidity, and risks such as agranulocytosis or hepatotoxicity.",
              "batch": 2,
              "stem": "A 30-year-old woman who is breastfeeding has Graves disease, and definitive therapy is being planned. Why is radioactive iodine contraindicated while she is nursing?",
              "choices": {
                "A": "Radioiodine passes into breast milk and can suppress the infant's thyroid",
                "B": "Radioiodine is excreted in urine and does not enter breast milk",
                "C": "Radioiodine stops milk production in the nursing mother",
                "D": "Radioiodine worsens maternal Graves disease during lactation",
                "E": "Lactation reduces thyroid uptake of radioiodine"
              },
              "correct": "A",
              "explanation": "Radioactive iodine is contraindicated in nursing mothers because radioiodine passes into breast milk and causes infant thyroid suppression and up to a 10-fold increased risk of thyroid cancer. It is also strictly contraindicated in pregnancy because it crosses the placenta and destroys the fetal thyroid. Radioiodine is not confined to urine; it passes into breast milk. Stopping milk production is not the reason radioiodine is contraindicated during nursing. Worsening maternal Graves disease is not the reason radioiodine is contraindicated during nursing. Reduced thyroid uptake is not the reason radioiodine is contraindicated during nursing. Sources: Critical Care SDL 11 notes (radioactive iodine, lactation).",
              "boardPrep": "Step 1: radioactive iodine is contraindicated during lactation because it passes into breast milk. COMLEX: radioiodine can suppress the infant thyroid.",
              "crossRef": "📎 SDL 12 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "B": "Radioiodine is not confined to urine; it passes into breast milk.",
                "C": "Stopping milk production is not the reason radioiodine is contraindicated during nursing.",
                "D": "Worsening maternal Graves disease is not the reason radioiodine is contraindicated during nursing.",
                "E": "Reduced thyroid uptake is not the reason radioiodine is contraindicated during nursing."
              }
            },
            {
              "id": "sdl11_q17",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects, contraindications, and interactions using pregnancy status, cardiac comorbidity, and risks such as agranulocytosis or hepatotoxicity.",
              "batch": 2,
              "stem": "A 74-year-old woman with coronary artery disease needs thyroid hormone replacement. How should levothyroxine be started?",
              "choices": {
                "A": "Start the full replacement dose and recheck TSH in 6 to 8 weeks",
                "B": "Start liothyronine at a high dose for rapid correction",
                "C": "Start 12.5 to 25 mcg/day and increase slowly every 2 weeks",
                "D": "Start levothyroxine and increase the dose every 2 days",
                "E": "Start full thyroid correction before any planned revascularization"
              },
              "correct": "C",
              "explanation": "Thyroid hormones increase heart rate, myocardial oxygen demand, and arrhythmia risk. In elderly patients or those with coronary artery disease, hypothyroidism protects the ischemic myocardium from excessive metabolic demand. Levothyroxine must be initiated at 12.5 to 25 mcg/day and increased slowly every 2 weeks, and liothyronine should be used cautiously because of peak-T3 cardiotoxicity. If angina or arrhythmias occur, the dose must be reduced or stopped immediately, and if coronary revascularization is indicated, surgery should precede thyroid correction. A full starting dose can raise myocardial oxygen demand too quickly in coronary artery disease. Liothyronine should be used cautiously because of peak-T3 cardiotoxicity. The dose is increased every 2 weeks, not every 2 days. Starting full thyroid correction before planned revascularization would sharply increase myocardial oxygen demand in this patient with coronary artery disease. Sources: Critical Care SDL 11 notes (levothyroxine, cardiac comorbidity).",
              "boardPrep": "Step 1: in older adults or patients with coronary artery disease, start levothyroxine at 12.5 to 25 mcg/day and increase slowly. COMLEX: revascularization, if indicated, comes before thyroid correction.",
              "crossRef": "📎 SDL 12 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "A full starting dose can raise myocardial oxygen demand too quickly in coronary artery disease.",
                "B": "Liothyronine should be used cautiously because of peak-T3 cardiotoxicity.",
                "D": "The dose is increased every 2 weeks, not every 2 days.",
                "E": "Starting full thyroid correction before planned revascularization would sharply increase myocardial oxygen demand in this patient with coronary artery disease."
              }
            },
            {
              "id": "sdl11_q18",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict adverse effects, contraindications, and interactions using pregnancy status, cardiac comorbidity, and risks such as agranulocytosis or hepatotoxicity.",
              "batch": 2,
              "stem": "A 60-year-old man taking a stable dose of levothyroxine starts rifampin for tuberculosis. What change in his levothyroxine requirement is expected?",
              "choices": {
                "A": "A decreased levothyroxine dose requirement",
                "B": "An increased levothyroxine dose requirement",
                "C": "No change in the levothyroxine dose requirement",
                "D": "An increased requirement caused by reduced gut absorption",
                "E": "A decreased requirement caused by slower T4 clearance"
              },
              "correct": "B",
              "explanation": "Hepatic CYP450 enzyme inducers, including phenytoin, carbamazepine, phenobarbital, primidone, and rifampin, accelerate T4 and T3 metabolism and increase levothyroxine dose requirements. Rifampin speeds, rather than slows, thyroid hormone metabolism, so the dose requirement rises. Rifampin does not leave the levothyroxine dose requirement unchanged. Rifampin raises the dose requirement by accelerating clearance, not by reducing gut absorption. Rifampin accelerates, rather than slows, T4 clearance. Sources: Critical Care SDL 11 notes (accelerated thyroid hormone clearance).",
              "boardPrep": "Step 1: CYP450 inducers such as rifampin increase levothyroxine dose requirements. COMLEX: enzyme inducers accelerate thyroid hormone clearance.",
              "crossRef": "📎 SDL 12 → Obj 3",
              "isHighYield": true,
              "whyNot": {
                "A": "Rifampin speeds, rather than slows, thyroid hormone metabolism, so the dose requirement rises.",
                "C": "Rifampin does not leave the levothyroxine dose requirement unchanged.",
                "D": "Rifampin raises the dose requirement by accelerating clearance, not by reducing gut absorption.",
                "E": "Rifampin accelerates, rather than slows, T4 clearance."
              }
            }
          ]
        },
        {
          "sdlNumber": 12,
          "title": "SDL 12 — Endocrine: Corticosteroids and Adrenal Antagonists",
          "questions": [
            {
              "id": "sdl12_q01",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate glucocorticoid and mineralocorticoid actions by receptor-mediated physiologic effects.",
              "batch": 1,
              "stem": "A 40-year-old woman starts prednisone for an inflammatory condition. Which of the following best describes how glucocorticoids act at the cellular level?",
              "choices": {
                "A": "They bind cell-surface receptors that open ligand-gated ion channels within seconds",
                "B": "They bind Gs-coupled membrane receptors and raise intracellular cAMP",
                "C": "They bind intracellular receptors that move to the nucleus and regulate gene transcription",
                "D": "They bind receptor tyrosine kinases and activate phosphorylation cascades",
                "E": "They bind DNA directly without a receptor protein"
              },
              "correct": "C",
              "explanation": "Glucocorticoids are lipophilic steroid hormones that diffuse across cell membranes to bind specific intracellular cytoplasmic glucocorticoid receptors. Ligand binding releases stabilizing chaperone proteins such as hsp90, allowing the hormone-receptor complex to dimerize, recruit coactivators or corepressors, and translocate to the nucleus to bind DNA response elements and regulate gene transcription over hours to days. Glucocorticoids diffuse into the cell and bind cytoplasmic receptors, not cell-surface ion channels. Glucocorticoid receptors are intracellular, not Gs-coupled membrane receptors. Glucocorticoids do not act through receptor tyrosine kinases. Glucocorticoids act through a receptor protein that then binds DNA response elements. Sources: Critical Care SDL 12 notes (receptor mechanism).",
              "boardPrep": "Step 1: glucocorticoids bind intracellular receptors that regulate gene transcription in the nucleus. COMLEX: genomic glucocorticoid effects develop over hours to days.",
              "crossRef": "📎 SDL 11 → Obj 1 — endocrine comparison: adrenal steroids and thyroid hormone replacement",
              "isHighYield": true,
              "whyNot": {
                "A": "Glucocorticoids diffuse into the cell and bind cytoplasmic receptors, not cell-surface ion channels.",
                "B": "Glucocorticoid receptors are intracellular, not Gs-coupled membrane receptors.",
                "D": "Glucocorticoids do not act through receptor tyrosine kinases.",
                "E": "Glucocorticoids act through a receptor protein that then binds DNA response elements."
              }
            },
            {
              "id": "sdl12_q02",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate glucocorticoid and mineralocorticoid actions by receptor-mediated physiologic effects.",
              "batch": 1,
              "stem": "A 55-year-old man has excess aldosterone activity. Which of the following best describes the mineralocorticoid effect on renal principal cells?",
              "choices": {
                "A": "Increased ENaC and Na+/K+-ATPase, with sodium retention and potassium loss",
                "B": "Decreased expression of ENaC, with sodium loss and potassium retention",
                "C": "Increased expression of ENaC, with sodium excretion and potassium reabsorption",
                "D": "Inhibition of Na+/K+-ATPase, with loss of sodium and water",
                "E": "Blockade of aquaporins, with excretion of free water"
              },
              "correct": "A",
              "explanation": "In principal cells of the renal distal convoluted tubule and cortical collecting tubule, mineralocorticoid receptor activation increases expression of epithelial sodium channels (ENaC) and Na+/K+-ATPase. This drives reabsorption of sodium, bicarbonate, and water loosely coupled to urinary excretion of potassium and hydrogen ions. Mineralocorticoid receptor activation increases, rather than decreases, ENaC expression. Mineralocorticoid receptor activation drives sodium reabsorption and potassium excretion. Mineralocorticoid receptor activation increases Na+/K+-ATPase expression. Mineralocorticoid action is on sodium channels and pumps, not aquaporin blockade. Sources: Critical Care SDL 12 notes (mineralocorticoid effects).",
              "boardPrep": "Step 1: aldosterone increases ENaC and Na+/K+-ATPase, so sodium is reabsorbed and potassium is excreted.",
              "crossRef": "📎 SDL 11 → Obj 1 — endocrine comparison: adrenal steroids and thyroid hormone replacement",
              "isHighYield": true,
              "whyNot": {
                "B": "Mineralocorticoid receptor activation increases, rather than decreases, ENaC expression.",
                "C": "Mineralocorticoid receptor activation drives sodium reabsorption and potassium excretion.",
                "D": "Mineralocorticoid receptor activation increases Na+/K+-ATPase expression.",
                "E": "Mineralocorticoid action is on sodium channels and pumps, not aquaporin blockade."
              }
            },
            {
              "id": "sdl12_q03",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate glucocorticoid and mineralocorticoid actions by receptor-mediated physiologic effects.",
              "batch": 1,
              "stem": "A 33-year-old woman has normal cortisol levels that do not activate renal mineralocorticoid receptors. Which of the following explains why physiologic cortisol does not overwhelm renal mineralocorticoid signaling?",
              "choices": {
                "A": "Renal mineralocorticoid receptors bind cortisol with much lower affinity than aldosterone",
                "B": "Renal epithelial 11-beta-hydroxysteroid dehydrogenase type 2 converts cortisol to cortisone",
                "C": "Cortisol is converted to aldosterone before it reaches the kidney",
                "D": "Renal epithelial cells lack mineralocorticoid receptors",
                "E": "Cortisol is bound to albumin and stays outside renal epithelial cells"
              },
              "correct": "B",
              "explanation": "Mineralocorticoid receptors bind aldosterone and cortisol with equal affinity. Renal and colonic epithelial cells express 11-beta-hydroxysteroid dehydrogenase type 2, which converts cortisol into cortisone, which has minimal mineralocorticoid receptor affinity. This keeps physiologic cortisol levels from overwhelming renal mineralocorticoid signaling. Mineralocorticoid receptors bind aldosterone and cortisol with equal affinity. Cortisol is converted to cortisone, not to aldosterone, in renal epithelial cells. Renal epithelial cells express mineralocorticoid receptors. Cortisol does enter renal epithelial cells. Sources: Critical Care SDL 12 notes (receptor distribution and tissue specificity).",
              "boardPrep": "Step 1: renal 11-beta-hydroxysteroid dehydrogenase type 2 converts cortisol to cortisone. COMLEX: cortisone has minimal mineralocorticoid receptor affinity.",
              "crossRef": "📎 SDL 11 → Obj 1 — endocrine comparison: adrenal steroids and thyroid hormone replacement",
              "isHighYield": true,
              "whyNot": {
                "A": "Mineralocorticoid receptors bind aldosterone and cortisol with equal affinity.",
                "C": "Cortisol is converted to cortisone, not to aldosterone, in renal epithelial cells.",
                "D": "Renal epithelial cells express mineralocorticoid receptors.",
                "E": "Cortisol does enter renal epithelial cells."
              }
            },
            {
              "id": "sdl12_q04",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the mechanisms of corticosteroids in adrenal insufficiency, refractory septic shock, and inflammatory disease, and of steroid synthesis inhibitors in cortisol excess.",
              "batch": 1,
              "stem": "A 46-year-old man with primary adrenal insufficiency has fatigue, salt craving, hypotension, hyponatremia, and hyperkalemia. Which of the following replacement regimens is appropriate?",
              "choices": {
                "A": "Dexamethasone as the glucocorticoid replacement",
                "B": "Fludrocortisone as the mineralocorticoid replacement",
                "C": "Hydrocortisone plus fludrocortisone",
                "D": "Ketoconazole plus metyrapone",
                "E": "Mifepristone plus hydrocortisone"
              },
              "correct": "C",
              "explanation": "Chronic primary adrenal insufficiency is caused by destruction of the adrenal cortex, with combined deficiency of cortisol and aldosterone. Lifelong replacement requires hydrocortisone, typically 20 to 30 mg/day, often split two-thirds in the morning and one-third in the afternoon to mimic diurnal cortisol secretion. It is paired with fludrocortisone, 0.05 to 0.2 mg/day, to maintain intravascular volume and electrolyte balance. Dexamethasone by itself leaves this patient's salt craving, hyponatremia, and hyperkalemia uncorrected. At usual doses, fludrocortisone replaces mineralocorticoid activity but does not provide adequate glucocorticoid replacement. Ketoconazole and metyrapone lower cortisol synthesis and would worsen adrenal insufficiency. Mifepristone blocks glucocorticoid receptors and would worsen adrenal insufficiency. Sources: Critical Care SDL 12 notes (chronic primary adrenal insufficiency).",
              "boardPrep": "Step 1: primary adrenal insufficiency is replaced with hydrocortisone plus fludrocortisone. COMLEX: primary insufficiency lacks both cortisol and aldosterone.",
              "crossRef": "📎 SDL 11 → Obj 2 — endocrine comparison: selecting adrenal and thyroid hormone therapy",
              "isHighYield": true,
              "whyNot": {
                "A": "Dexamethasone by itself leaves this patient's salt craving, hyponatremia, and hyperkalemia uncorrected.",
                "B": "At usual doses, fludrocortisone replaces mineralocorticoid activity but does not provide adequate glucocorticoid replacement.",
                "D": "Ketoconazole and metyrapone lower cortisol synthesis and would worsen adrenal insufficiency.",
                "E": "Mifepristone blocks glucocorticoid receptors and would worsen adrenal insufficiency."
              }
            },
            {
              "id": "sdl12_q05",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the mechanisms of corticosteroids in adrenal insufficiency, refractory septic shock, and inflammatory disease, and of steroid synthesis inhibitors in cortisol excess.",
              "batch": 1,
              "stem": "A 61-year-old woman has secondary adrenal insufficiency from pituitary ACTH deficiency. Which of the following replacement regimens is required?",
              "choices": {
                "A": "Mineralocorticoid replacement with fludrocortisone",
                "B": "Glucocorticoid plus mineralocorticoid replacement",
                "C": "Metyrapone to stimulate ACTH release",
                "D": "Ketoconazole to reduce cortisol synthesis",
                "E": "Glucocorticoid replacement with hydrocortisone"
              },
              "correct": "E",
              "explanation": "Secondary or tertiary adrenal insufficiency, from pituitary ACTH or hypothalamic CRH deficiency, preserves aldosterone regulation via angiotensin II. It requires glucocorticoid replacement with hydrocortisone. Aldosterone regulation is preserved in secondary insufficiency, so mineralocorticoid replacement is not required. Secondary insufficiency requires glucocorticoid replacement, and aldosterone regulation is preserved. Metyrapone inhibits cortisol synthesis and does not replace glucocorticoid activity. Ketoconazole lowers cortisol synthesis and would worsen adrenal insufficiency. Sources: Critical Care SDL 12 notes (secondary adrenal insufficiency).",
              "boardPrep": "Step 1: secondary adrenal insufficiency is treated with glucocorticoid replacement using hydrocortisone. COMLEX: aldosterone regulation by angiotensin II is preserved when the problem is pituitary or hypothalamic.",
              "crossRef": "📎 SDL 11 → Obj 2 — endocrine comparison: selecting adrenal and thyroid hormone therapy",
              "isHighYield": true,
              "whyNot": {
                "A": "Aldosterone regulation is preserved in secondary insufficiency, so mineralocorticoid replacement is not required.",
                "B": "Secondary insufficiency requires glucocorticoid replacement, and aldosterone regulation is preserved.",
                "C": "Metyrapone inhibits cortisol synthesis and does not replace glucocorticoid activity.",
                "D": "Ketoconazole lowers cortisol synthesis and would worsen adrenal insufficiency."
              }
            },
            {
              "id": "sdl12_q06",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the mechanisms of corticosteroids in adrenal insufficiency, refractory septic shock, and inflammatory disease, and of steroid synthesis inhibitors in cortisol excess.",
              "batch": 1,
              "stem": "A 70-year-old man in septic shock remains hypotensive despite fluids and vasopressors. Which of the following best explains the benefit of glucocorticoids in shock?",
              "choices": {
                "A": "They increase nitric oxide synthase transcription and dilate resistance vessels",
                "B": "They restore vascular smooth muscle responsiveness to catecholamines",
                "C": "They increase proinflammatory cytokine production and raise vascular tone",
                "D": "They block catecholamine receptors on vascular smooth muscle",
                "E": "They reduce intravascular volume by increasing renal sodium excretion"
              },
              "correct": "B",
              "explanation": "Glucocorticoids are indicated in shock primarily because of their permissive effect on vascular smooth muscle. In the absence of adequate cortisol, vascular smooth muscle responsiveness to catecholamines is blunted, and glucocorticoids restore it. Glucocorticoids also suppress proinflammatory cytokine production, such as TNF-alpha and IL-1, and inhibit gene transcription of nitric oxide synthase, helping counter excessive inflammatory vasodilation. Glucocorticoids inhibit, rather than increase, gene transcription of nitric oxide synthase. Glucocorticoids suppress, rather than increase, proinflammatory cytokine production. Glucocorticoids restore responsiveness to catecholamines and do not block catecholamine receptors. Glucocorticoids do not restore blood pressure by increasing renal sodium excretion. Sources: Critical Care SDL 12 notes (refractory septic shock).",
              "boardPrep": "Step 1: glucocorticoids restore vascular responsiveness to catecholamines in shock. COMLEX: physiologic cortisol is required for vascular smooth muscle responsiveness to catecholamines.",
              "crossRef": "📎 SDL 11 → Obj 2 — endocrine comparison: selecting adrenal and thyroid hormone therapy",
              "isHighYield": true,
              "whyNot": {
                "A": "Glucocorticoids inhibit, rather than increase, gene transcription of nitric oxide synthase.",
                "C": "Glucocorticoids suppress, rather than increase, proinflammatory cytokine production.",
                "D": "Glucocorticoids restore responsiveness to catecholamines and do not block catecholamine receptors.",
                "E": "Glucocorticoids do not restore blood pressure by increasing renal sodium excretion."
              }
            },
            {
              "id": "sdl12_q07",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict complications of chronic systemic corticosteroid exposure and abrupt withdrawal, including adrenal suppression and hemodynamic instability.",
              "batch": 1,
              "stem": "A 50-year-old woman has taken prednisone at a dose equivalent to more than 100 mg of hydrocortisone daily for 6 weeks. She has moon facies, a buffalo hump, and purple striae. Which of the following complications does this presentation represent?",
              "choices": {
                "A": "Glaucoma and elevated intraocular pressure during therapy",
                "B": "Primary adrenal insufficiency from adrenal destruction",
                "C": "Steroid-induced diabetes mellitus during ongoing therapy",
                "D": "Peptic ulceration of the stomach or duodenal mucosa",
                "E": "Cushing syndrome from exogenous glucocorticoid therapy"
              },
              "correct": "E",
              "explanation": "Adverse effects of systemic glucocorticoids are strongly dose- and duration-dependent. Daily doses equivalent to 100 mg of hydrocortisone or more for longer than 2 weeks produce, in most patients, iatrogenic Cushing syndrome. Metabolic and cushingoid changes include centripetal fat redistribution such as moon facies, buffalo hump, and supraclavicular and visceral fat, along with purple striae, skin thinning, and easy bruising. Glaucoma does not produce moon facies, a buffalo hump, and purple striae. Primary adrenal insufficiency causes weight loss and hypotension, not cushingoid fat redistribution. Steroid-induced diabetes mellitus does not produce moon facies, a buffalo hump, and purple striae. Peptic ulceration does not produce moon facies, a buffalo hump, and purple striae. Sources: Critical Care SDL 12 notes (chronic systemic corticosteroid exposure).",
              "boardPrep": "Step 1: prolonged high-dose systemic glucocorticoids produce iatrogenic Cushing syndrome. COMLEX: cushingoid changes include moon facies, buffalo hump, and purple striae.",
              "crossRef": "📎 SDL 7 → Obj 3 — corticosteroid skin effects",
              "isHighYield": true,
              "whyNot": {
                "A": "Glaucoma does not produce moon facies, a buffalo hump, and purple striae.",
                "B": "Primary adrenal insufficiency causes weight loss and hypotension, not cushingoid fat redistribution.",
                "C": "Steroid-induced diabetes mellitus does not produce moon facies, a buffalo hump, and purple striae.",
                "D": "Peptic ulceration does not produce moon facies, a buffalo hump, and purple striae."
              }
            },
            {
              "id": "sdl12_q08",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict complications of chronic systemic corticosteroid exposure and abrupt withdrawal, including adrenal suppression and hemodynamic instability.",
              "batch": 1,
              "stem": "A 67-year-old man has taken daily systemic glucocorticoids for 3 years. Which of the following is the most common long-term complication of this therapy?",
              "choices": {
                "A": "Acute pancreatitis",
                "B": "Posterior subcapsular cataract",
                "C": "Aseptic necrosis of the hip",
                "D": "Osteoporosis",
                "E": "Peptic ulceration"
              },
              "correct": "D",
              "explanation": "Osteoporosis is the most common long-term complication of systemic glucocorticoid therapy. It is driven by reduced intestinal calcium absorption, increased renal calcium excretion, osteoblast inhibition, and decreased sex hormones. Acute pancreatitis is a rare complication of systemic glucocorticoids. Posterior subcapsular cataract is an ocular complication, but it is not the most common long-term complication. Aseptic necrosis of the hip is a musculoskeletal complication, but it is not the most common long-term complication. Peptic ulceration is a gastrointestinal complication, but it is not the most common long-term complication. Sources: Critical Care SDL 12 notes (musculoskeletal complications).",
              "boardPrep": "Step 1: osteoporosis is the most common long-term complication of systemic glucocorticoids. COMLEX: glucocorticoids reduce calcium absorption, increase renal calcium loss, and inhibit osteoblasts.",
              "crossRef": "📎 SDL 7 → Obj 3 — corticosteroid skin effects",
              "isHighYield": true,
              "whyNot": {
                "A": "Acute pancreatitis is a rare complication of systemic glucocorticoids.",
                "B": "Posterior subcapsular cataract is an ocular complication, but it is not the most common long-term complication.",
                "C": "Aseptic necrosis of the hip is a musculoskeletal complication, but it is not the most common long-term complication.",
                "E": "Peptic ulceration is a gastrointestinal complication, but it is not the most common long-term complication."
              }
            },
            {
              "id": "sdl12_q09",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict complications of chronic systemic corticosteroid exposure and abrupt withdrawal, including adrenal suppression and hemodynamic instability.",
              "batch": 1,
              "stem": "A 44-year-old woman stops long-term prednisone abruptly. She develops vomiting, fever, postural hypotension, and hypoglycemia. Which of the following explains this presentation?",
              "choices": {
                "A": "The atrophied adrenal cortex cannot mount a cortisol response",
                "B": "The adrenal cortex overproduces cortisol after the drug is stopped",
                "C": "The pituitary increases ACTH enough to cause cortisol excess",
                "D": "The drug withdrawal increases mineralocorticoid receptor sensitivity",
                "E": "The liver accelerates clearance of endogenous cortisol"
              },
              "correct": "A",
              "explanation": "Systemic corticosteroid therapy exceeding 2 weeks suppresses hypothalamic CRH and pituitary ACTH via negative feedback, resulting in adrenal cortical atrophy. Abrupt discontinuation, or failure to increase doses during acute physiologic stress, leaves the atrophied adrenal cortex unable to mount a cortisol response, precipitating potentially fatal acute adrenal insufficiency. Patients develop nausea, vomiting, fever, dehydration, postural hypotension, circulatory shock, and hypoglycemia. Abrupt discontinuation leaves cortisol deficient, not excessive. After prolonged therapy the suppressed axis cannot raise cortisol, and the presentation is cortisol deficiency. The presentation reflects cortisol deficiency, not increased mineralocorticoid receptor sensitivity. The presentation is caused by an inability to produce cortisol, not by faster cortisol clearance. Sources: Critical Care SDL 12 notes (HPA-axis suppression and abrupt withdrawal).",
              "boardPrep": "Step 1: abrupt withdrawal after prolonged corticosteroids can cause acute adrenal crisis. COMLEX: the atrophied adrenal cortex cannot mount a cortisol response.",
              "crossRef": "📎 SDL 7 → Obj 3 — corticosteroid skin effects",
              "isHighYield": true,
              "whyNot": {
                "B": "Abrupt discontinuation leaves cortisol deficient, not excessive.",
                "C": "After prolonged therapy the suppressed axis cannot raise cortisol, and the presentation is cortisol deficiency.",
                "D": "The presentation reflects cortisol deficiency, not increased mineralocorticoid receptor sensitivity.",
                "E": "The presentation is caused by an inability to produce cortisol, not by faster cortisol clearance."
              }
            },
            {
              "id": "sdl12_q10",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Relate patient-specific risk factors to the rationale for prophylaxis, monitoring, and dose adjustment during corticosteroid therapy.",
              "batch": 1,
              "stem": "A 66-year-old postmenopausal woman is starting long-term systemic glucocorticoid therapy. Which of the following measures reduces her risk of fracture?",
              "choices": {
                "A": "Fludrocortisone therapy started with the glucocorticoid",
                "B": "Doubling the daily dose of the systemic glucocorticoid",
                "C": "Ketoconazole added to the glucocorticoid regimen",
                "D": "Calcium and vitamin D plus a bisphosphonate",
                "E": "Mifepristone added to the glucocorticoid regimen"
              },
              "correct": "D",
              "explanation": "For patients at risk of osteoporosis, including postmenopausal women, older adults, and those on chronic therapy, provide calcium and vitamin D supplementation, encourage adequate dietary protein, monitor bone mineral density with DEXA, and initiate bisphosphonates such as alendronate, risedronate, or zoledronic acid to counter osteoclast-mediated bone loss and fracture risk. Starting fludrocortisone does not reduce her risk of fracture. Doubling the glucocorticoid dose does not reduce her risk of fracture. Adding ketoconazole does not reduce her risk of fracture. Adding mifepristone does not reduce her risk of fracture. Sources: Critical Care SDL 12 notes (osteoporosis risk).",
              "boardPrep": "Step 1: patients at risk of glucocorticoid-induced osteoporosis receive calcium, vitamin D, and a bisphosphonate. COMLEX: monitor bone mineral density with DEXA during chronic therapy.",
              "crossRef": "📎 SDL 11 → Obj 3 — endocrine comparison: adrenal and thyroid therapy risks and monitoring",
              "isHighYield": true,
              "whyNot": {
                "A": "Starting fludrocortisone does not reduce her risk of fracture.",
                "B": "Doubling the glucocorticoid dose does not reduce her risk of fracture.",
                "C": "Adding ketoconazole does not reduce her risk of fracture.",
                "E": "Adding mifepristone does not reduce her risk of fracture."
              }
            },
            {
              "id": "sdl12_q11",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Relate patient-specific risk factors to the rationale for prophylaxis, monitoring, and dose adjustment during corticosteroid therapy.",
              "batch": 1,
              "stem": "A 29-year-old woman who is pregnant needs systemic glucocorticoid therapy for maternal disease. Which of the following is preferred?",
              "choices": {
                "A": "Betamethasone",
                "B": "Prednisone",
                "C": "Dexamethasone",
                "D": "Hydrocortisone",
                "E": "Fludrocortisone"
              },
              "correct": "B",
              "explanation": "When systemic glucocorticoid therapy is needed for maternal disease, prednisone is preferred because it is a prodrug not activated by the fetal liver. Placental enzymes convert active maternal prednisolone back to inactive prednisone, limiting fetal exposure. Fluorinated agents such as betamethasone or dexamethasone cross the placenta and are used deliberately when fetal lung maturation is required in preterm labor. Betamethasone is fluorinated and crosses the placenta, and it is used deliberately for fetal lung maturation. Dexamethasone is fluorinated and crosses the placenta, and it is used deliberately for fetal lung maturation. Hydrocortisone is not the glucocorticoid preferred for maternal disease in pregnancy. Fludrocortisone is a mineralocorticoid and is not used as systemic glucocorticoid therapy for maternal disease. Sources: Critical Care SDL 12 notes (pregnancy).",
              "boardPrep": "Step 1: prednisone is preferred when systemic glucocorticoid therapy is needed for maternal disease in pregnancy. COMLEX: the placenta converts prednisolone back to inactive prednisone.",
              "crossRef": "📎 SDL 11 → Obj 3 — endocrine comparison: adrenal and thyroid therapy risks and monitoring",
              "isHighYield": true,
              "whyNot": {
                "A": "Betamethasone is fluorinated and crosses the placenta, and it is used deliberately for fetal lung maturation.",
                "C": "Dexamethasone is fluorinated and crosses the placenta, and it is used deliberately for fetal lung maturation.",
                "D": "Hydrocortisone is not the glucocorticoid preferred for maternal disease in pregnancy.",
                "E": "Fludrocortisone is a mineralocorticoid and is not used as systemic glucocorticoid therapy for maternal disease."
              }
            },
            {
              "id": "sdl12_q12",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Relate patient-specific risk factors to the rationale for prophylaxis, monitoring, and dose adjustment during corticosteroid therapy.",
              "batch": 1,
              "stem": "A 72-year-old man with heart failure needs systemic glucocorticoid therapy. Which of the following choices reduces the risk of fluid retention?",
              "choices": {
                "A": "Dexamethasone",
                "B": "Hydrocortisone",
                "C": "Cortisone",
                "D": "Fludrocortisone",
                "E": "Aldosterone"
              },
              "correct": "A",
              "explanation": "In patients with heart disease, hypertension, renal disease, liver disease, or hypoproteinemia, even modest sodium retention can precipitate edema or heart failure. Dexamethasone has virtually no salt-retaining potency, so it reduces the risk of fluid retention in this patient. Hydrocortisone does not reduce the risk of fluid retention in this patient with heart failure. Cortisone does not reduce the risk of fluid retention in this patient with heart failure. Fludrocortisone does not reduce the risk of fluid retention in this patient with heart failure. Aldosterone does not reduce the risk of fluid retention in this patient with heart failure. Sources: Critical Care SDL 12 notes (heart failure and sodium retention).",
              "boardPrep": "Step 1: in heart failure, choose a glucocorticoid with virtually no salt-retaining potency, such as dexamethasone.",
              "crossRef": "📎 SDL 11 → Obj 3 — endocrine comparison: adrenal and thyroid therapy risks and monitoring",
              "isHighYield": true,
              "whyNot": {
                "B": "Hydrocortisone does not reduce the risk of fluid retention in this patient with heart failure.",
                "C": "Cortisone does not reduce the risk of fluid retention in this patient with heart failure.",
                "D": "Fludrocortisone does not reduce the risk of fluid retention in this patient with heart failure.",
                "E": "Aldosterone does not reduce the risk of fluid retention in this patient with heart failure."
              }
            },
            {
              "id": "sdl12_q13",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate glucocorticoid and mineralocorticoid actions by receptor-mediated physiologic effects.",
              "batch": 2,
              "stem": "A 48-year-old man on long-term dexamethasone develops hyperglycemia and muscle wasting. Which of the following glucocorticoid effects on intermediary metabolism explains these findings?",
              "choices": {
                "A": "Inhibition of hepatic gluconeogenesis and stimulation of muscle protein synthesis",
                "B": "Stimulation of insulin release and increased glucose uptake into muscle",
                "C": "Inhibition of lipolysis and prevention of fat redistribution",
                "D": "Increased intestinal calcium absorption and stimulation of osteoblasts",
                "E": "Stimulation of hepatic gluconeogenesis and skeletal muscle protein catabolism"
              },
              "correct": "E",
              "explanation": "Glucocorticoids stimulate hepatic gluconeogenesis by inducing phosphoenolpyruvate carboxykinase and glucose-6-phosphatase, and they stimulate glycogen synthesis. They promote skeletal muscle protein catabolism, releasing amino acids and creating a negative nitrogen balance, and they stimulate lipolysis and fat redistribution. Glucocorticoids stimulate, rather than inhibit, hepatic gluconeogenesis and promote muscle protein catabolism. Increasing insulin release and glucose uptake would not explain this patient's hyperglycemia. Glucocorticoids stimulate lipolysis and cause fat redistribution. Glucocorticoids antagonize vitamin D-mediated intestinal calcium absorption and inhibit osteoblasts. Sources: Critical Care SDL 12 notes (glucocorticoid intermediary metabolism).",
              "boardPrep": "Step 1: glucocorticoids stimulate hepatic gluconeogenesis and muscle protein breakdown.",
              "crossRef": "📎 SDL 11 → Obj 1 — endocrine comparison: adrenal steroids and thyroid hormone replacement",
              "isHighYield": true,
              "whyNot": {
                "A": "Glucocorticoids stimulate, rather than inhibit, hepatic gluconeogenesis and promote muscle protein catabolism.",
                "B": "Increasing insulin release and glucose uptake would not explain this patient's hyperglycemia.",
                "C": "Glucocorticoids stimulate lipolysis and cause fat redistribution.",
                "D": "Glucocorticoids antagonize vitamin D-mediated intestinal calcium absorption and inhibit osteoblasts."
              }
            },
            {
              "id": "sdl12_q14",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate glucocorticoid and mineralocorticoid actions by receptor-mediated physiologic effects.",
              "batch": 2,
              "stem": "A 36-year-old woman receives a systemic glucocorticoid, and her circulating neutrophil count rises while lymphocytes, eosinophils, and monocytes fall. Which of the following explains the rise in circulating neutrophils?",
              "choices": {
                "A": "Stimulation of neutrophil adhesion to endothelium in inflamed tissue",
                "B": "Increased release of histamine from mast cells and basophils",
                "C": "Inhibition of leukocyte adhesion and extravasation into inflamed tissue",
                "D": "Increased production of prostaglandins and leukotrienes",
                "E": "Stimulation of lymphocyte proliferation in lymphoid tissue"
              },
              "correct": "C",
              "explanation": "Glucocorticoids inhibit leukocyte adhesion and extravasation into inflamed tissue. This causes a transient rise in circulating neutrophils alongside reductions in circulating lymphocytes, monocytes, eosinophils, and basophils. Chronic use induces lymphoid tissue involution. Glucocorticoids inhibit, rather than stimulate, leukocyte adhesion and extravasation. Increasing histamine release does not explain the rise in circulating neutrophils. Increasing prostaglandin and leukotriene production does not explain the rise in circulating neutrophils. Glucocorticoids reduce circulating lymphocytes and cause lymphoid tissue involution with chronic use. Sources: Critical Care SDL 12 notes (anti-inflammatory and immunosuppressive actions).",
              "boardPrep": "Step 1: glucocorticoids raise circulating neutrophils by blocking their exit into tissue. COMLEX: circulating lymphocytes, monocytes, eosinophils, and basophils fall.",
              "crossRef": "📎 SDL 11 → Obj 1 — endocrine comparison: adrenal steroids and thyroid hormone replacement",
              "isHighYield": true,
              "whyNot": {
                "A": "Glucocorticoids inhibit, rather than stimulate, leukocyte adhesion and extravasation.",
                "B": "Increasing histamine release does not explain the rise in circulating neutrophils.",
                "D": "Increasing prostaglandin and leukotriene production does not explain the rise in circulating neutrophils.",
                "E": "Glucocorticoids reduce circulating lymphocytes and cause lymphoid tissue involution with chronic use."
              }
            },
            {
              "id": "sdl12_q15",
              "objective": 1,
              "objectiveLabel": "Objective 1 — Differentiate glucocorticoid and mineralocorticoid actions by receptor-mediated physiologic effects.",
              "batch": 2,
              "stem": "A 25-year-old man receives a glucocorticoid, and pituitary ACTH falls within minutes. Which of the following best describes this effect?",
              "choices": {
                "A": "A rapid nongenomic effect mediated by putative membrane-associated receptors",
                "B": "Increased clearance of circulating ACTH from the blood by the liver",
                "C": "A mineralocorticoid receptor effect in renal principal cells",
                "D": "Inhibition of adrenal cortisol synthesis developing over several hours",
                "E": "Stimulation of hypothalamic CRH release"
              },
              "correct": "A",
              "explanation": "Glucocorticoids mediate rapid nongenomic effects, such as fast negative feedback on pituitary ACTH within minutes, via putative membrane-associated receptors. Increased clearance of circulating ACTH does not explain this pituitary response to a glucocorticoid. The rapid fall in ACTH is a pituitary feedback effect, not a renal mineralocorticoid effect. Inhibiting adrenal cortisol synthesis does not explain a fall in pituitary ACTH within minutes. Glucocorticoids suppress, rather than stimulate, hypothalamic CRH. Sources: Critical Care SDL 12 notes (nongenomic effects).",
              "boardPrep": "Step 1: rapid glucocorticoid feedback on ACTH is a nongenomic effect. COMLEX: nongenomic effects occur within minutes through putative membrane-associated receptors.",
              "crossRef": "📎 SDL 11 → Obj 1 — endocrine comparison: adrenal steroids and thyroid hormone replacement",
              "isHighYield": true,
              "whyNot": {
                "B": "Increased clearance of circulating ACTH does not explain this pituitary response to a glucocorticoid.",
                "C": "The rapid fall in ACTH is a pituitary feedback effect, not a renal mineralocorticoid effect.",
                "D": "Inhibiting adrenal cortisol synthesis does not explain a fall in pituitary ACTH within minutes.",
                "E": "Glucocorticoids suppress, rather than stimulate, hypothalamic CRH."
              }
            },
            {
              "id": "sdl12_q16",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the mechanisms of corticosteroids in adrenal insufficiency, refractory septic shock, and inflammatory disease, and of steroid synthesis inhibitors in cortisol excess.",
              "batch": 2,
              "stem": "A 57-year-old woman with known adrenal insufficiency develops pneumonia and then circulatory shock. Which of the following is the immediate steroid treatment?",
              "choices": {
                "A": "Her usual oral fludrocortisone dose",
                "B": "Parenteral stress-dose hydrocortisone with fluids",
                "C": "Oral hydrocortisone at the usual daily dose",
                "D": "Oral dexamethasone starting at the next morning dose",
                "E": "Oral prednisone on an alternate-day schedule"
              },
              "correct": "B",
              "explanation": "In adrenal insufficiency, minor infectious, traumatic, or surgical stressors can precipitate circulatory shock and death. Immediate parenteral stress-dose hydrocortisone alongside electrolyte and fluid resuscitation restores vascular tone, blood glucose, and intravascular volume. Continuing her usual oral fludrocortisone does not treat this patient's circulatory shock. Oral maintenance hydrocortisone does not provide the immediate stress dose needed in circulatory shock. Oral maintenance dexamethasone does not provide the immediate stress dose needed in circulatory shock. Alternate-day oral prednisone does not provide the immediate stress dose needed in circulatory shock. Sources: Critical Care SDL 12 notes (acute adrenal insufficiency).",
              "boardPrep": "Step 1: acute adrenal crisis is treated with immediate parenteral stress-dose hydrocortisone plus fluid and electrolyte resuscitation. COMLEX: stressors can precipitate shock in adrenal insufficiency.",
              "crossRef": "📎 SDL 11 → Obj 2 — endocrine comparison: selecting adrenal and thyroid hormone therapy",
              "isHighYield": true,
              "whyNot": {
                "A": "Continuing her usual oral fludrocortisone does not treat this patient's circulatory shock.",
                "C": "Oral maintenance hydrocortisone does not provide the immediate stress dose needed in circulatory shock.",
                "D": "Oral maintenance dexamethasone does not provide the immediate stress dose needed in circulatory shock.",
                "E": "Alternate-day oral prednisone does not provide the immediate stress dose needed in circulatory shock."
              }
            },
            {
              "id": "sdl12_q17",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the mechanisms of corticosteroids in adrenal insufficiency, refractory septic shock, and inflammatory disease, and of steroid synthesis inhibitors in cortisol excess.",
              "batch": 2,
              "stem": "A 39-year-old man with rheumatoid arthritis starts pharmacologic-dose prednisone. Which of the following best describes how glucocorticoids suppress inflammation?",
              "choices": {
                "A": "They bind the mineralocorticoid receptor and increase sodium reabsorption",
                "B": "They activate phospholipase A2 and increase prostaglandin synthesis",
                "C": "They increase transcription of proinflammatory cytokines and chemokines",
                "D": "They bind the glucocorticoid receptor and inhibit NF-kappaB signaling",
                "E": "They destabilize mast cell membranes and increase histamine release"
              },
              "correct": "D",
              "explanation": "In inflammatory and autoimmune disease, pharmacologic doses of glucocorticoids suppress both acute vascular exudation and chronic cell-mediated immunity. By binding the glucocorticoid receptor and inhibiting NF-kappaB, they downregulate inflammatory cytokines and chemokines, block phospholipase A2 and COX-2-mediated eicosanoid production, and stabilize mast cells and basophils. The anti-inflammatory effect is mediated by the glucocorticoid receptor, not by mineralocorticoid receptor sodium handling. Glucocorticoids block, rather than activate, phospholipase A2 and reduce prostaglandin synthesis. Increasing proinflammatory cytokines and chemokines would promote, not suppress, inflammation in this patient. Glucocorticoids stabilize, rather than destabilize, mast cell membranes. Sources: Critical Care SDL 12 notes (inflammatory and autoimmune disease).",
              "boardPrep": "Step 1: glucocorticoids inhibit NF-kappaB and downregulate inflammatory cytokines. COMLEX: glucocorticoids also block phospholipase A2 and COX-2-mediated eicosanoid production.",
              "crossRef": "📎 SDL 11 → Obj 2 — endocrine comparison: selecting adrenal and thyroid hormone therapy",
              "isHighYield": true,
              "whyNot": {
                "A": "The anti-inflammatory effect is mediated by the glucocorticoid receptor, not by mineralocorticoid receptor sodium handling.",
                "B": "Glucocorticoids block, rather than activate, phospholipase A2 and reduce prostaglandin synthesis.",
                "C": "Increasing proinflammatory cytokines and chemokines would promote, not suppress, inflammation in this patient.",
                "E": "Glucocorticoids stabilize, rather than destabilize, mast cell membranes."
              }
            },
            {
              "id": "sdl12_q18",
              "objective": 2,
              "objectiveLabel": "Objective 2 — Explain the mechanisms of corticosteroids in adrenal insufficiency, refractory septic shock, and inflammatory disease, and of steroid synthesis inhibitors in cortisol excess.",
              "batch": 2,
              "stem": "A 43-year-old woman with Cushing syndrome is pregnant, and surgery is not yet feasible. Which of the following adrenal synthesis inhibitors can be used?",
              "choices": {
                "A": "Ketoconazole",
                "B": "Mitotane",
                "C": "Mifepristone",
                "D": "Aminoglutethimide",
                "E": "Metyrapone"
              },
              "correct": "E",
              "explanation": "Metyrapone selectively inhibits 11-beta-hydroxylase (P450c11), blocking conversion of 11-deoxycortisol to cortisol. It is the adrenal synthesis inhibitor usable in pregnant women with Cushing syndrome, though precursor diversion into 11-deoxycorticosterone and androgens can cause salt and water retention and hirsutism. Ketoconazole is not an adrenal synthesis inhibitor used in pregnancy. Mitotane is not an adrenal synthesis inhibitor used in pregnancy. Mifepristone is a glucocorticoid receptor antagonist and is not an adrenal synthesis inhibitor used in pregnancy. Aminoglutethimide is not an adrenal synthesis inhibitor used in pregnancy. Sources: Critical Care SDL 12 notes (metyrapone).",
              "boardPrep": "Step 1: metyrapone inhibits 11-beta-hydroxylase and can be used for Cushing syndrome in pregnancy. COMLEX: precursor diversion can cause salt retention and hirsutism.",
              "crossRef": "📎 SDL 11 → Obj 2 — endocrine comparison: selecting adrenal and thyroid hormone therapy",
              "isHighYield": true,
              "whyNot": {
                "A": "Ketoconazole is not an adrenal synthesis inhibitor used in pregnancy.",
                "B": "Mitotane is not an adrenal synthesis inhibitor used in pregnancy.",
                "C": "Mifepristone is a glucocorticoid receptor antagonist and is not an adrenal synthesis inhibitor used in pregnancy.",
                "D": "Aminoglutethimide is not an adrenal synthesis inhibitor used in pregnancy."
              }
            },
            {
              "id": "sdl12_q19",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict complications of chronic systemic corticosteroid exposure and abrupt withdrawal, including adrenal suppression and hemodynamic instability.",
              "batch": 2,
              "stem": "A 53-year-old man stops prednisone after 4 months of daily therapy. How long can recovery of normal HPA-axis responsiveness take?",
              "choices": {
                "A": "2 to 12 days",
                "B": "2 to 12 months",
                "C": "2 to 12 hours",
                "D": "2 to 12 weeks, accelerated by exogenous ACTH",
                "E": "Under 1 week"
              },
              "correct": "B",
              "explanation": "After prolonged corticosteroid therapy is stopped, recovery of normal HPA-axis responsiveness takes 2 to 12 months, and plasma cortisol may take an additional 6 to 9 months to normalize. Exogenous ACTH does not accelerate recovery. Recovery takes months, not days. Recovery takes months, not hours. Recovery takes 2 to 12 months, and exogenous ACTH does not accelerate recovery. HPA-axis recovery in this patient takes months, not under 1 week. Sources: Critical Care SDL 12 notes (adrenal suppression).",
              "boardPrep": "Step 1: HPA-axis recovery after prolonged corticosteroids takes 2 to 12 months. COMLEX: exogenous ACTH does not accelerate recovery.",
              "crossRef": "📎 SDL 7 → Obj 3 — corticosteroid skin effects",
              "isHighYield": true,
              "whyNot": {
                "A": "Recovery takes months, not days.",
                "C": "Recovery takes months, not hours.",
                "D": "Recovery takes 2 to 12 months, and exogenous ACTH does not accelerate recovery.",
                "E": "HPA-axis recovery in this patient takes months, not under 1 week."
              }
            },
            {
              "id": "sdl12_q20",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict complications of chronic systemic corticosteroid exposure and abrupt withdrawal, including adrenal suppression and hemodynamic instability.",
              "batch": 2,
              "stem": "A 59-year-old woman on chronic prednisone develops anorexia, nausea, weight loss, lethargy, myalgia, and postural hypotension while the dose is being tapered slowly. Which of the following best describes this presentation?",
              "choices": {
                "A": "Glucocorticoid withdrawal syndrome",
                "B": "Aseptic necrosis of the femoral head",
                "C": "Steroid-induced diabetes mellitus",
                "D": "Posterior subcapsular cataract formation",
                "E": "Proximal myopathy from long-acting glucocorticoid use"
              },
              "correct": "A",
              "explanation": "Even during slow tapering, patients may experience rebound flare of their underlying inflammatory disease or glucocorticoid withdrawal syndrome. Withdrawal syndrome includes anorexia, nausea, weight loss, lethargy, myalgia or arthralgia, and postural hypotension. Aseptic necrosis causes joint pain, not this presentation. Steroid-induced diabetes causes hyperglycemia, not this cluster of withdrawal symptoms. Posterior subcapsular cataract is an ocular complication, not this systemic presentation. Proximal myopathy causes muscle weakness, not anorexia, nausea, weight loss, and postural hypotension. Sources: Critical Care SDL 12 notes (withdrawal).",
              "boardPrep": "Step 1: glucocorticoid withdrawal syndrome can occur even during slow tapering. COMLEX: symptoms include anorexia, nausea, weight loss, lethargy, myalgia, and postural hypotension.",
              "crossRef": "📎 SDL 7 → Obj 3 — corticosteroid skin effects",
              "isHighYield": true,
              "whyNot": {
                "B": "Aseptic necrosis causes joint pain, not this presentation.",
                "C": "Steroid-induced diabetes causes hyperglycemia, not this cluster of withdrawal symptoms.",
                "D": "Posterior subcapsular cataract is an ocular complication, not this systemic presentation.",
                "E": "Proximal myopathy causes muscle weakness, not anorexia, nausea, weight loss, and postural hypotension."
              }
            },
            {
              "id": "sdl12_q21",
              "objective": 3,
              "objectiveLabel": "Objective 3 — Predict complications of chronic systemic corticosteroid exposure and abrupt withdrawal, including adrenal suppression and hemodynamic instability.",
              "batch": 2,
              "stem": "A 64-year-old man has taken high doses of a systemic corticosteroid for several months. He develops peripheral edema, hypertension, and hypokalemic hypochloremic alkalosis. Which of the following explains these findings?",
              "choices": {
                "A": "Glucocorticoid withdrawal causing sodium loss and hyperkalemia",
                "B": "Suppression of aldosterone causing urinary sodium loss",
                "C": "Mineralocorticoid activity causing sodium and water retention",
                "D": "Osteoblast inhibition causing fluid retention",
                "E": "Reduced gastric acid secretion causing metabolic alkalosis"
              },
              "correct": "C",
              "explanation": "The corticosteroid this patient received has mineralocorticoid activity, which causes sodium and water retention, peripheral edema, hypertension, and hypokalemic hypochloremic alkalosis. Glucocorticoid withdrawal does not explain this patient's edema and hypertension during ongoing therapy. Suppression of aldosterone would cause sodium loss, which does not explain this patient's edema and hypertension. Osteoblast inhibition contributes to bone loss, not fluid retention. Glucocorticoids stimulate, rather than reduce, gastric acid secretion. Sources: Critical Care SDL 12 notes (mineralocorticoid adverse effects).",
              "boardPrep": "Step 1: the agent this patient received has mineralocorticoid activity, which can cause edema, hypertension, and hypokalemic alkalosis.",
              "crossRef": "📎 SDL 7 → Obj 3 — corticosteroid skin effects",
              "isHighYield": true,
              "whyNot": {
                "A": "Glucocorticoid withdrawal does not explain this patient's edema and hypertension during ongoing therapy.",
                "B": "Suppression of aldosterone would cause sodium loss, which does not explain this patient's edema and hypertension.",
                "D": "Osteoblast inhibition contributes to bone loss, not fluid retention.",
                "E": "Glucocorticoids stimulate, rather than reduce, gastric acid secretion."
              }
            },
            {
              "id": "sdl12_q22",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Relate patient-specific risk factors to the rationale for prophylaxis, monitoring, and dose adjustment during corticosteroid therapy.",
              "batch": 2,
              "stem": "A 62-year-old woman with HPA-axis suppression from chronic prednisone develops a minor febrile illness. Which of the following stress-dose adjustments is appropriate?",
              "choices": {
                "A": "Double the glucocorticoid dose for 24 to 48 hours",
                "B": "Halve the glucocorticoid dose for 24 to 48 hours",
                "C": "Stop the glucocorticoid until the illness resolves",
                "D": "Increase the dose tenfold for 7 to 10 days",
                "E": "Switch to alternate-day dosing during the illness"
              },
              "correct": "A",
              "explanation": "Patients with HPA-axis suppression require stress-dose supplementation. The dose is doubled for 24 to 48 hours for minor illness or stress, and increased up to tenfold for 48 to 72 hours for major surgery or trauma. Minor illness calls for an increased, not a halved, dose. Stopping the glucocorticoid during illness can precipitate adrenal crisis. A tenfold increase is used for major surgery or trauma, and for 48 to 72 hours. Alternate-day dosing is a strategy for stable chronic conditions, not for stress during illness. Sources: Critical Care SDL 12 notes (stress-dose supplementation).",
              "boardPrep": "Step 1: minor illness in a patient with HPA-axis suppression calls for doubling the glucocorticoid dose for 24 to 48 hours. COMLEX: major surgery or trauma calls for up to a tenfold increase for 48 to 72 hours.",
              "crossRef": "📎 SDL 11 → Obj 3 — endocrine comparison: adrenal and thyroid therapy risks and monitoring",
              "isHighYield": true,
              "whyNot": {
                "B": "Minor illness calls for an increased, not a halved, dose.",
                "C": "Stopping the glucocorticoid during illness can precipitate adrenal crisis.",
                "D": "A tenfold increase is used for major surgery or trauma, and for 48 to 72 hours.",
                "E": "Alternate-day dosing is a strategy for stable chronic conditions, not for stress during illness."
              }
            },
            {
              "id": "sdl12_q23",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Relate patient-specific risk factors to the rationale for prophylaxis, monitoring, and dose adjustment during corticosteroid therapy.",
              "batch": 2,
              "stem": "A 75-year-old man in the ICU is critically ill, at high risk for stress-related mucosal bleeding, and receiving corticosteroids. He can take enteral medications. Which of the following prophylactic measures is appropriate?",
              "choices": {
                "A": "An oral antacid as needed",
                "B": "An oral proton pump inhibitor",
                "C": "An oral prokinetic agent",
                "D": "An oral stool softener",
                "E": "An oral antiemetic agent"
              },
              "correct": "B",
              "explanation": "Corticosteroids should be used cautiously in patients with prior peptic ulcer disease, with monitoring for GI bleeding. In critically ill patients at high risk for stress-related mucosal bleeding, administer antisecretory prophylaxis with an oral PPI, or an IV PPI or continuous-infusion H2 antagonist if the patient cannot take enteral medications. An as-needed antacid is not the prophylactic measure for this critically ill patient. A prokinetic agent does not prevent stress-related mucosal bleeding. A stool softener does not prevent stress-related mucosal bleeding. An antiemetic does not prevent stress-related mucosal bleeding. Sources: Critical Care SDL 12 notes (peptic ulcer risk and critical illness).",
              "boardPrep": "Step 1: critically ill patients at high risk for stress-related mucosal bleeding receive an oral PPI when they can take enteral medications. COMLEX: use an IV PPI or continuous H2 antagonist if enteral medications are not possible.",
              "crossRef": "📎 SDL 11 → Obj 3 — endocrine comparison: adrenal and thyroid therapy risks and monitoring",
              "isHighYield": true,
              "whyNot": {
                "A": "An as-needed antacid is not the prophylactic measure for this critically ill patient.",
                "C": "A prokinetic agent does not prevent stress-related mucosal bleeding.",
                "D": "A stool softener does not prevent stress-related mucosal bleeding.",
                "E": "An antiemetic does not prevent stress-related mucosal bleeding."
              }
            },
            {
              "id": "sdl12_q24",
              "objective": 4,
              "objectiveLabel": "Objective 4 — Relate patient-specific risk factors to the rationale for prophylaxis, monitoring, and dose adjustment during corticosteroid therapy.",
              "batch": 2,
              "stem": "A 58-year-old woman with type 2 diabetes starts systemic glucocorticoid therapy. Which of the following adjustments is appropriate?",
              "choices": {
                "A": "Reduce antidiabetic therapy and recheck hemoglobin A1c in three months",
                "B": "Continue antidiabetic therapy and recheck glucose after three months",
                "C": "Add fludrocortisone and continue the current antidiabetic therapy",
                "D": "Monitor blood glucose closely and escalate antidiabetic therapy as needed",
                "E": "Switch to alternate-day dosing and stop monitoring blood glucose"
              },
              "correct": "D",
              "explanation": "In patients with diabetes mellitus or prediabetes, monitor blood glucose and urine glucose closely, anticipate corticosteroid-induced insulin resistance, and proactively escalate antidiabetic therapy, often with insulin. Reducing antidiabetic therapy and waiting three months leaves this patient's rising glucose unmanaged. Waiting three months delays detection of worsening glucose control in this patient. Adding fludrocortisone does not manage this patient's glucose control. Alternate-day dosing does not make it safe to stop glucose monitoring in this patient. Sources: Critical Care SDL 12 notes (diabetes mellitus).",
              "boardPrep": "Step 1: monitor glucose closely and escalate antidiabetic therapy during glucocorticoid therapy in diabetes. COMLEX: glucocorticoids cause insulin resistance.",
              "crossRef": "📎 SDL 11 → Obj 3 — endocrine comparison: adrenal and thyroid therapy risks and monitoring",
              "isHighYield": true,
              "whyNot": {
                "A": "Reducing antidiabetic therapy and waiting three months leaves this patient's rising glucose unmanaged.",
                "B": "Waiting three months delays detection of worsening glucose control in this patient.",
                "C": "Adding fludrocortisone does not manage this patient's glucose control.",
                "E": "Alternate-day dosing does not make it safe to stop glucose monitoring in this patient."
              }
            }
          ]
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
