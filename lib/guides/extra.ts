// Extra depth for each guide: Dr. Gupta's approach, myths and facts, and further questions.
// Merged into the guides in ./index.ts. Same copy rules: plain English, no dashes, no outcome claims.

export type Extra = {
  approach: string[];
  myths: { m: string; f: string }[];
  faqs?: { q: string; a: string }[];
};

export const extras: Record<string, Extra> = {
  "infertility-treatment-in-delhi": {
    approach: [
      "Dr. Gupta begins with the simplest explanation that fits your results, not the most advanced treatment available. Many couples need only accurate timing, treatment of a thyroid problem, or help with ovulation. When more is needed, each step is explained with what it involves, how long to try it, and when it is sensible to move on.",
      "She also pays attention to the strain that trying for a baby can bring. Appointments are planned around work where possible, partners are included in every conversation, and questions between visits can be sent on WhatsApp.",
    ],
    myths: [
      { m: "Infertility is usually the woman's problem.", f: "Not true. A cause is found in the male partner in a large share of couples, and sometimes in both. That is why a semen analysis is one of the first tests." },
      { m: "If you relax, you will get pregnant.", f: "Stress is hard on couples, but it is rarely the cause. Telling someone to relax can delay tests that could find a treatable problem." },
      { m: "IVF is the only real treatment.", f: "Most couples are helped by simpler steps such as timing, ovulation tablets, treating thyroid or PCOS, keyhole surgery or IUI. IVF is one option among many." },
      { m: "Regular periods mean fertility is fine.", f: "Regular periods are a good sign of ovulation, but tubes, sperm and the womb also matter. Tests look at all of them." },
    ],
    faqs: [
      { q: "Does age really matter so much?", a: "Yes, for women especially. Egg numbers and quality fall gradually through the thirties and faster after about 37. This is why women aged 35 or over are advised to seek help sooner." },
      { q: "Should we stop work or travel during treatment?", a: "Usually not. Most fertility treatment fits around normal life. Dr. Gupta will tell you if a particular step needs you to be available on certain days." },
    ],
  },
  "preconceptional-counselling": {
    approach: [
      "Dr. Gupta treats a planning visit as the first antenatal visit, just earlier. She looks at your whole health, not only your pelvis, and writes a simple list of what to do and when, so you are not left with vague advice.",
      "For women with long term conditions, she coordinates with your physician or specialist so that everyone agrees on medicines and targets before pregnancy begins. If anything needs time to settle, she will tell you honestly how long to wait.",
    ],
    myths: [
      { m: "Folic acid only matters once you are pregnant.", f: "It matters most in the first weeks, often before you know you are pregnant. Starting before conception gives the best protection." },
      { m: "A check-up is only for women with health problems.", f: "Low iron, missing rubella immunity and thyroid changes are common and often silent. A simple check helps everyone." },
      { m: "You should stop all medicines before trying.", f: "Stopping some medicines suddenly is dangerous. Many are safe, and others can be switched. Always ask before stopping anything." },
      { m: "Men do not need to prepare.", f: "Smoking, heavy drinking, some medicines and being very overweight can affect sperm. Healthy habits help both partners." },
    ],
    faqs: [
      { q: "Can I have vaccines while trying to conceive?", a: "Some vaccines, such as rubella and chickenpox, should be given at least a month before pregnancy. Others, such as tetanus and influenza, are safe during pregnancy. Dr. Gupta will plan the timing with you." },
    ],
  },
  "antenatal-checkup-care": {
    approach: [
      "Dr. Gupta sees you herself at your antenatal visits, so you are not repeating your story to someone new each time. She explains every scan and test before it is done, and the result afterwards, in plain words.",
      "Her aim is a calm, well informed pregnancy. Tests are chosen because they are useful for you, not added by habit. If anything needs closer watching, she tells you why, what the plan is, and what to look out for at home.",
    ],
    myths: [
      { m: "You should eat for two.", f: "Your energy needs rise only a little, mainly in the last months. Eating well matters more than eating more." },
      { m: "Exercise is risky in pregnancy.", f: "For most women, regular walking, pregnancy yoga or swimming is safe and helpful. Ask if you have a condition that needs care." },
      { m: "More scans are always better.", f: "Scans are safe, but each one should answer a question. A healthy pregnancy usually needs only a few well timed scans." },
      { m: "A small amount of bleeding is always normal.", f: "Light spotting can happen, but any bleeding in pregnancy should be reported so it can be checked." },
    ],
    faqs: [
      { q: "What should I eat during pregnancy?", a: "A varied diet with vegetables, fruit, pulses, dairy, whole grains and protein. Avoid raw or undercooked meat and eggs, unpasteurised milk, and alcohol. Limit tea and coffee." },
    ],
  },
  "high-risk-pregnancy-specialist-in-dwarka": {
    approach: [
      "Dr. Gupta's approach to a high-risk pregnancy is to plan early and explain clearly. You will know which condition is being watched, which numbers matter, how often you need to come in, and exactly what should make you call.",
      "She works closely with physicians, endocrinologists and paediatricians at Venkateshwar Hospital, so that decisions about medicines, timing of birth and care of your baby are made together and shared with you.",
    ],
    myths: [
      { m: "High risk means you will need a caesarean.", f: "Many women with high-risk pregnancies have vaginal births. The way of birth depends on your situation, and is decided with you." },
      { m: "Medicines in pregnancy always harm the baby.", f: "Untreated high blood pressure or sugar can be more harmful than the carefully chosen medicines used to control them." },
      { m: "If you feel well, your blood pressure is fine.", f: "Pre-eclampsia can start without symptoms. Regular checks are the only reliable way to catch it early." },
      { m: "Twins always come very early.", f: "Twins do often arrive earlier than single babies, but many reach late pregnancy with close monitoring." },
    ],
  },
  "painless-delivery-doctor-in-dwarka-dr-dharna-gupta": {
    approach: [
      "Dr. Gupta believes pain relief in labour is a woman's choice, made with good information and without judgement. She discusses the options early, so you are not deciding for the first time in the middle of strong contractions.",
      "During labour, she works with the anaesthesia team so that your epidural is timed well and your progress and your baby's wellbeing are checked throughout.",
    ],
    myths: [
      { m: "An epidural causes lifelong back pain.", f: "Research shows epidurals do not cause long term backache. Back pain after pregnancy is common for other reasons." },
      { m: "An epidural means you will need a caesarean.", f: "Current evidence shows epidurals do not raise the chance of a caesarean or an assisted birth." },
      { m: "You cannot push with an epidural.", f: "Low dose epidurals usually let you feel pressure and push well, with guidance from the team." },
      { m: "It is too late once labour is advanced.", f: "Often it is still possible. Only very close to birth may there not be enough time." },
    ],
    faqs: [
      { q: "Does an epidural affect breastfeeding?", a: "No. Very little of the medicine reaches the baby, and breastfeeding can start straight after birth." },
    ],
  },
  "postnatal-care": {
    approach: [
      "Dr. Gupta sees the postnatal visit as an appointment for the mother. She asks about sleep, feeding, pain, bladder, mood and relationships, not only about stitches and bleeding.",
      "If you had high blood pressure or gestational diabetes in pregnancy, she plans the checks you need afterwards, and explains what it means for your long term health and future pregnancies.",
    ],
    myths: [
      { m: "Feeling low after a baby means you are a bad mother.", f: "Low mood after birth is very common and has nothing to do with how much you love your baby. It is treatable, and asking for help is a strength." },
      { m: "You cannot get pregnant until your periods return.", f: "Ovulation can happen before your first period, so pregnancy is possible. Use contraception if you do not want to conceive." },
      { m: "Leaking urine after birth is permanent.", f: "Most women improve with pelvic floor exercises. If it does not settle, further help is available." },
      { m: "You must stay in bed for 40 days.", f: "Rest matters, but gentle walking from the first days helps healing and lowers the risk of clots." },
    ],
  },
  "care-of-pregnancy-loss": {
    approach: [
      "Dr. Gupta gives time to explain what has happened and why, as far as it can be known. She does not rush decisions, and she respects your preferences about treatment and about who is with you.",
      "When you are ready, she offers a follow-up conversation about tests, timing and support for a future pregnancy, including an early scan for reassurance.",
    ],
    myths: [
      { m: "Lifting, exercise or stress caused my miscarriage.", f: "Everyday activity, work and normal stress do not cause miscarriage. Most early losses are due to chance problems in the pregnancy itself." },
      { m: "You must wait months before trying again.", f: "After an early miscarriage there is usually no medical need to wait once bleeding has settled. Wait until you both feel ready." },
      { m: "One miscarriage means something is wrong with you.", f: "A single miscarriage is common and usually does not point to any problem. Tests are offered after repeated losses." },
      { m: "A procedure is always needed afterwards.", f: "Many miscarriages complete naturally or with tablets. A procedure is one choice among three." },
    ],
  },
  "pcos-management": {
    approach: [
      "Dr. Gupta treats PCOS as a long term partnership. She starts with what bothers you most, whether that is irregular periods, skin, weight or wanting a baby, and builds a plan that fits your daily life.",
      "She avoids crash diets and fear. Small, sustainable changes, the right medicines and regular checks are what make the difference over years.",
    ],
    myths: [
      { m: "PCOS means you cannot have children.", f: "Many women with PCOS conceive naturally or with simple treatment. PCOS makes ovulation less regular, not impossible." },
      { m: "Only overweight women get PCOS.", f: "Women of any weight can have PCOS. Lifestyle still matters, but the condition is not caused only by weight." },
      { m: "The cysts need to be removed.", f: "The small follicles are not true cysts and do not need surgery. Treatment focuses on hormones and ovulation." },
      { m: "The pill causes PCOS.", f: "The pill does not cause PCOS. It is one of the treatments used to regulate periods and improve skin." },
    ],
    faqs: [
      { q: "Should I follow a special PCOS diet?", a: "There is no single PCOS diet. Regular meals with plenty of vegetables, protein and whole grains, and fewer sugary foods and drinks, help most women. What matters most is a pattern you can keep." },
    ],
  },
  "laparoscopic-surgery-delhi": {
    approach: [
      "Dr. Gupta offers surgery only when it is the right step, and always explains the options without surgery first. When an operation is needed, she plans it carefully from your scans, so you know what she expects to do and why.",
      "After surgery, she shows you photographs from the operation where helpful, explains the findings and any sample results, and plans your follow-up and future care.",
    ],
    myths: [
      { m: "Keyhole surgery is minor surgery.", f: "The cuts are small, but the operation inside can be major. Recovery depends on what was done, not only on the size of the scars." },
      { m: "Open surgery is safer for big problems.", f: "Many large operations, including hysterectomy, are done safely by keyhole surgery. Occasionally open surgery is the better choice, and Dr. Gupta will say so." },
    ],
  },
  "hysteroscopic-surgery-delhi": {
    approach: [
      "Dr. Gupta often combines looking and treating in one sitting, so a polyp or small fibroid found during a hysteroscopy is removed at the same time. This saves you a second procedure.",
      "She discusses whether local or general anaesthesia suits you, and respects your choice. If a procedure under local anaesthetic becomes uncomfortable, it can be stopped at any time.",
    ],
    myths: [
      { m: "A hysteroscopy needs a cut on the tummy.", f: "No. The thin camera passes through the vagina and cervix. There are no cuts or stitches on the skin." },
      { m: "Polyps are always cancer.", f: "Most polyps are harmless. They are removed and checked to be sure, especially after menopause." },
      { m: "You need days off work.", f: "Most women return to normal activities within one or two days." },
      { m: "It will affect future pregnancies.", f: "A hysteroscopy is often done to improve the chance of pregnancy, for example by removing polyps or a septum." },
    ],
    faqs: [
      { q: "Do I need to arrange someone to take me home?", a: "If you have a general anaesthetic or sedation, yes. You should not drive for 24 hours, and an adult should stay with you that evening. After a procedure under local anaesthetic, most women can travel home on their own." },
      { q: "Will I have a sample taken?", a: "Often yes. A small piece of the lining or any polyp removed is sent to the laboratory, and the result is discussed at your follow-up visit." },
    ],
  },
  "robotic-surgery-delhi": {
    approach: [
      "Dr. Gupta's view is that the right operation matters more than the tool. She uses robotic assistance when it gives a real advantage, such as in deep endometriosis or a difficult hysterectomy, and recommends standard keyhole surgery when it is just as good.",
      "She explains the costs of each option openly, because robotic surgery is usually more expensive, and makes sure you choose with full information.",
      "Before any robotic operation, you will meet the team, understand what happens in the theatre, and know who to contact afterwards. The care before and after surgery is the same careful plan as for any keyhole operation.",
    ],
    myths: [
      { m: "The robot operates on its own.", f: "The robot has no independence. Every movement is made by the surgeon at the console, and the operation stops if the surgeon lets go." },
      { m: "Robotic surgery is always better.", f: "For many common operations, results are similar to standard keyhole surgery. It helps most in complex cases." },
      { m: "Robotic surgery is experimental.", f: "Robot-assisted surgery has been used in gynaecology for many years and is well established in hospitals around the world." },
      { m: "Recovery is instant.", f: "Recovery is quicker than open surgery, but a major operation still needs weeks of healing." },
    ],
    faqs: [
      { q: "Will I have more pain than after standard keyhole surgery?", a: "Pain is usually similar. Most women need regular pain relief for the first few days, then only occasionally. Walking early and moving gently help the gas and soreness settle." },
      { q: "What should I ask before choosing robotic surgery?", a: "Ask why robotic assistance is recommended for your operation, what the alternatives are, how long you are likely to stay in hospital, what the total cost will be, and who will look after you after the operation." },
      { q: "Is the surgeon in the room?", a: "Yes. The console is in the same operating theatre, and an assistant surgeon and nurses stay beside you throughout." },
      { q: "Can any operation be done robotically?", a: "Not every operation needs or suits robotic assistance. It is chosen for complex keyhole operations where it offers a clear advantage." },
    ],
  },
  "family-planning-services": {
    approach: [
      "Dr. Gupta's role is to help you choose, not to choose for you. She asks what matters most to you, explains how each method works in real life, and checks your health so every option you consider is safe.",
      "She fits IUDs at the clinic, with pain relief offered, and sees you again to check that you are comfortable and happy with your choice.",
    ],
    myths: [
      { m: "IUDs cause infertility.", f: "IUDs do not cause infertility. Fertility returns quickly after removal." },
      { m: "The pill makes you gain a lot of weight.", f: "Large studies have not shown that the pill causes significant weight gain for most women." },
      { m: "IUDs are only for women who have had children.", f: "IUDs can be used by women who have not had children, and are among the most effective methods." },
      { m: "You need a break from the pill every few years.", f: "There is no need for breaks. You can use the pill for as long as it suits you and remains safe." },
    ],
    faqs: [
      { q: "Can my husband have a vasectomy instead of me having sterilisation?", a: "Yes. Vasectomy is a simpler, quicker procedure with fewer risks. It should be considered permanent, and other contraception is needed until a test confirms it has worked." },
    ],
  },
  "womens-health-specialist-in-dwarka-delhi": {
    approach: [
      "Dr. Gupta takes menopause symptoms seriously. She listens to how symptoms are affecting your sleep, work and relationships, and offers treatment that matches what you want, whether that is HRT, non hormonal options, or simply clear information.",
      "She looks beyond symptoms to your long term health, including bones, heart, weight and screening, and reviews your plan each year as your needs change.",
    ],
    myths: [
      { m: "Menopause symptoms just have to be endured.", f: "Symptoms are common but treatable. Many women feel much better with the right help." },
      { m: "HRT always causes breast cancer.", f: "Combined HRT is linked with a small increase in breast cancer risk with longer use. For most women under 60, the benefits outweigh this risk. Your own risk is discussed with you." },
      { m: "You cannot get pregnant in perimenopause.", f: "Pregnancy is still possible until periods have stopped for a year or more. Contraception is advised until then." },
      { m: "Natural remedies are always safer.", f: "Some herbal products have unknown strength and can interact with medicines. Ask before taking them." },
    ],
  },
  "preventive-healthcare": {
    approach: [
      "Dr. Gupta makes screening simple and comfortable. She explains each step before it happens, uses a small speculum, and goes at your pace. If you have had a difficult examination before, please tell her.",
      "She keeps track of when your next test is due and sends a reminder, so screening becomes a routine rather than something you have to remember.",
      "If a result is abnormal, she explains what it means in plain words and arranges the next step quickly, which is usually a repeat test or a closer look called colposcopy.",
    ],
    myths: [
      { m: "I have no symptoms, so I do not need screening.", f: "Screening is for women without symptoms. Early cell changes cause no symptoms, which is exactly why they need to be looked for." },
      { m: "HPV means someone was unfaithful.", f: "HPV is very common and can stay silent for years. A positive test says nothing about recent relationships." },
      { m: "The vaccine is only for girls who are sexually active.", f: "The vaccine works best before any sexual contact, which is why it is given from age 9." },
      { m: "After the HPV vaccine, screening is not needed.", f: "The vaccine protects against most, but not all, high risk types. Regular screening is still advised." },
    ],
    faqs: [
      { q: "Do I still need screening after a hysterectomy?", a: "It depends on why the hysterectomy was done and whether the cervix was removed. If the cervix was removed for a non cancer reason and past tests were normal, screening usually stops. Ask Dr. Gupta to check your records." },
      { q: "Can I have a Pap smear during my period?", a: "It is better to book a day when you are not bleeding, as blood can make the sample harder to read." },
      { q: "What is a colposcopy?", a: "A closer look at the cervix with a magnifying instrument, used when screening shows changes. It feels similar to a smear test and takes a few minutes longer." },
    ],
  },
};
