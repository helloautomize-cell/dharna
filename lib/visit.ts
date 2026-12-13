// First visit + Visit us page content. Plain English, no em/en dashes, NMC-safe (no superlatives, no fear).

/* ================= FIRST VISIT ================= */

export const checklist = [
  { group: "Papers to bring", icon: "notes", items: [
    { k: "reports", t: "Old reports and blood tests", s: "Even if they are years old. Patterns over time help." },
    { k: "scans", t: "Ultrasound and other scan reports", s: "Bring the films or CDs if you have them." },
    { k: "rx", t: "Prescriptions and the medicines you take", s: "A photo of each strip on your phone is enough." },
    { k: "discharge", t: "Discharge summaries from any operation", s: "Including caesarean sections." },
  ] },
  { group: "Things to note down", icon: "calendar", items: [
    { k: "lmp", t: "The date your last period started", s: "And how long your cycles usually are." },
    { k: "symptoms", t: "What is bothering you, in your own words", s: "When it started, what makes it better or worse." },
    { k: "questions", t: "Your questions, written down", s: "It is easy to forget them in the room." },
    { k: "family", t: "Family health history", s: "Diabetes, blood pressure, thyroid, cancers, early menopause." },
  ] },
  { group: "On the day", icon: "clock", items: [
    { k: "early", t: "Arrive 10 minutes early", s: "Time to register and settle in." },
    { k: "clothes", t: "Wear something comfortable", s: "A top and bottom is easier than a dress for an examination." },
    { k: "someone", t: "Bring someone if you like", s: "Your husband, mother, sister or a friend." },
    { k: "bladder", t: "Ask if you need a full bladder", s: "Only for some scans. The clinic will tell you when you book." },
  ] },
] as const;

export const reasons = [
  { h: "Periods that changed", p: "Heavier, more painful, irregular, or bleeding between periods.", href: "/services/pcos-management/", icon: "cycle", tint: "rose" },
  { h: "Planning a baby", p: "A check-up before you try, or trying for a year without success.", href: "/services/preconceptional-counselling/", icon: "seed", tint: "teal" },
  { h: "A positive test", p: "Your first pregnancy visit, ideally before 10 weeks.", href: "/services/antenatal-checkup-care/", icon: "bump", tint: "sand" },
  { h: "Hot flushes, poor sleep", p: "Changes in your 40s and 50s that affect daily life.", href: "/services/womens-health-specialist-in-dwarka-delhi/", icon: "moon", tint: "sand" },
  { h: "Told you need an operation", p: "A second opinion on fibroids, cysts or hysterectomy.", href: "/services/laparoscopic-surgery-delhi/", icon: "scope", tint: "teal" },
  { h: "A routine check", p: "Pap smear, HPV vaccine or a yearly women's health check.", href: "/services/preventive-healthcare/", icon: "shield", tint: "rose" },
] as const;

export const steps = [
  { k: "arrive", h: "Arrive", accent: "and settle in.", p: "Women Care Clinic is on the first floor of Manish Global Mall in Sector 22, Dwarka. The front desk will take your name, age and phone number and open your file. There is a seating area where your family can wait.", img: "/images/clinic-reception-desk.jpg", alt: "The reception desk at Women Care Clinic" },
  { k: "talk", h: "Talk", accent: "before anything else.", p: "Dr. Gupta starts by listening. She will ask about your periods, past pregnancies, operations, medicines and family history, then about what brought you in. Take your time. Nothing you say is too small or too embarrassing.", img: "/images/clinic-consult-room.jpg", alt: "The consultation room at Women Care Clinic" },
  { k: "examine", h: "An examination,", accent: "only if needed.", p: "Many first visits need no internal examination at all. If one would help, she explains why and what it involves, and it happens only with your consent. You can ask her to stop at any time.", img: "/images/clinic-exam-room.jpg", alt: "The examination room at Women Care Clinic" },
  { k: "tests", h: "Tests,", accent: "when they add something.", p: "You may be asked for an ultrasound, blood tests or a Pap smear. She will tell you what each test looks for and how the result would change your plan. If a test would not change anything, she will say so.", img: "", alt: "" },
  { k: "plan", h: "A plan", accent: "you understand.", p: "You leave knowing what is likely going on, what the options are, and what happens next. She often draws a quick sketch to explain. If you are unsure, you can take time to think and talk it over at home.", img: "/images/dr-portrait-desk.jpg", alt: "Dr. Dharna Gupta at her clinic desk" },
] as const;

export const examTabs = [
  { k: "abdomen", h: "Tummy check", p: "She gently presses on your lower tummy to feel for tenderness or swelling. You lie on the couch with your clothes loosened. It takes a minute and does not hurt." },
  { k: "speculum", h: "Speculum", p: "A smooth instrument that opens the vagina slightly so the cervix can be seen, for example for a Pap smear. It can feel cold or a little uncomfortable, but should not be painful. Tell her if it is." },
  { k: "internal", h: "Internal check", p: "With a gloved, lubricated finger, she feels the size and position of the womb and ovaries. This helps with pain, bleeding and lumps. It takes less than a minute." },
  { k: "ultrasound", h: "Ultrasound", p: "A scan of the womb and ovaries. Sometimes done over the tummy, sometimes with a slim probe in the vagina, which often gives a clearer picture. Both are safe and painless for most women." },
] as const;

export const examPromises = [
  "It happens only with your consent, and you can say no.",
  "You can ask to stop at any point, and she will.",
  "You can have a family member or a female staff member with you.",
  "You will be covered with a sheet, and only what is needed is uncovered.",
  "Having your period is not usually a reason to cancel. Ask the clinic.",
  "Never had sex? She will adjust the examination, and often a tummy scan is enough.",
] as const;

export const questionBank: Record<string, string[]> = {
  "Periods": ["What do you think is causing this?", "Which tests do I need, and why?", "Is this something to treat now, or to watch?", "What are my options, with and without medicines?", "Will this affect my chances of pregnancy later?"],
  "Pregnancy": ["How often will I see you, and where will I deliver?", "Which tests and scans are due, and what do they check?", "Is my pregnancy considered higher risk?", "Which symptoms mean I should call you straight away?", "What pain relief options will I have in labour?"],
  "Fertility": ["Which tests do we both need first?", "How long should we keep trying before treatment?", "What can we change in daily life that helps?", "If we need treatment, what are the steps?", "What does each step involve, and what does it cost?"],
  "Menopause": ["Are my symptoms from perimenopause?", "Is hormone therapy suitable for me?", "What are the benefits and risks in my case?", "Which checks do I need for bones and heart?", "What can I try that is not a medicine?"],
  "Surgery": ["Is an operation the only option?", "What happens if I wait?", "Which approach would you suggest, and why?", "How long is recovery, and when can I go back to work?", "What are the risks for me specifically?"],
};

export const visitTypes = [
  { k: "pregnancy", label: "Pregnancy", h: "Your first pregnancy visit", items: ["Your positive test result, or the date of the test", "The first day of your last period", "Any medicines you take, including thyroid or sugar tablets", "Reports from earlier pregnancies, if any"], note: "If you are bleeding or in pain, do not wait for an appointment. Go to Venkateshwar Hospital emergency." },
  { k: "fertility", label: "Fertility", h: "Trying for a baby", items: ["Come together if you can. Both partners matter", "Any earlier tests for either of you, including semen analysis", "A note of your cycle dates for the last three months", "Reports of earlier treatments like ovulation tablets or IUI"], note: "Testing both partners early saves months." },
  { k: "periods", label: "Periods and PCOS", h: "Period problems or PCOS", items: ["A period diary or app record for the last few months", "Previous ultrasound and hormone reports", "A list of medicines or pills you have tried", "Your weight and any recent changes"], note: "Pictures of a bad period day can help explain heavy bleeding." },
  { k: "menopause", label: "Menopause", h: "Midlife and menopause", items: ["Your symptoms, and how they affect sleep, work and mood", "Your last mammogram, Pap smear and bone scan, if done", "Your blood pressure, sugar and cholesterol reports", "Family history of breast cancer, clots or heart disease"], note: "Many women wait years. You do not have to." },
  { k: "surgery", label: "Second opinion", h: "Before an operation", items: ["All scan reports, with the dates", "The surgeon's advice in writing, if you have it", "Previous operation notes and discharge summaries", "Your questions about recovery and work"], note: "Bring a family member. Decisions are easier together." },
  { k: "teen", label: "Teen's first visit", h: "A daughter's first visit", items: ["Her period dates and any pain or heavy days", "School or sports concerns linked to periods", "Any skin, hair or weight changes", "Questions she may want to ask privately"], note: "A parent is welcome, and she can also have a few minutes alone with the doctor." },
] as const;

export const afterVisit = [
  { icon: "notes", h: "Your prescription and plan", p: "Written clearly, with the reason for each medicine." },
  { icon: "whatsapp", h: "Reports by WhatsApp", p: "Send test results to the clinic number. She will tell you if they need a visit." },
  { icon: "calendar", h: "A follow-up date", p: "Only if you need one. Some problems are sorted in a single visit." },
  { icon: "phone", h: "A number to call", p: "For questions after the visit, call or message the clinic." },
] as const;

export const firstVisitFaqs = [
  { q: "How long does a first visit take?", a: "Plan for about half an hour with the doctor, plus a little time at reception. Visits that need a scan or tests may take longer." },
  { q: "Do I need a referral?", a: "No. You can book directly by WhatsApp or by calling the clinic." },
  { q: "Can I come during my period?", a: "Usually yes. For most visits it does not matter. If you are booking for a Pap smear, the clinic may suggest a day after your period ends." },
  { q: "Can my husband or mother come in with me?", a: "Yes. You are welcome to bring someone. If you would like a few minutes alone with the doctor, just say so." },
  { q: "What if I feel shy or nervous?", a: "That is very common. Tell Dr. Gupta. She will explain each step first, and nothing happens without your agreement." },
  { q: "How much is the consultation fee?", a: "The consultation fee is currently ₹900. Tests and scans are charged separately. The clinic confirms the amount when you book." },
  { q: "Can I book a first visit for my daughter?", a: "Yes. A first visit for a teenager is usually just a conversation about periods, skin or weight, with no internal examination. A parent is welcome, and she can have some time alone with the doctor too." },
  { q: "Can I get a second opinion?", a: "Yes. Bring all your reports and scans, and the advice you have been given. Dr. Gupta will go through them with you and explain the options." },
  { q: "What if it is an emergency?", a: "Heavy bleeding, severe pain, fainting, or in pregnancy fits or reduced baby movements need urgent care. Call 108 or 112, or go to the emergency department of Venkateshwar Hospital, Sector 18A, Dwarka." },
];

/* ================= VISIT US ================= */

export const routes = [
  { k: "metro", label: "By metro", icon: "path", h: "Dwarka Sector 8 or Sector 21", p: "The nearest stations are Dwarka Sector 8 on the Blue Line and Dwarka Sector 21 on the Blue and Orange (Airport) lines, each about a 10 to 15 minute walk. An e-rickshaw from either station is a short ride. Ask for Manish Global Mall, Sector 22.", tips: ["From Janakpuri or Uttam Nagar: Blue Line to Dwarka Sector 8", "From Palam: Magenta Line to Janakpuri West, then Blue Line", "From the airport side: Orange Line to Dwarka Sector 21", "From Najafgarh: Grey Line to Dwarka, then Blue Line"] },
  { k: "car", label: "By car", icon: "pin", h: "Drive to Manish Global Mall", p: "Use Google Maps directions to Manish Global Mall, Sector 22, Dwarka. The mall is opposite Mount Carmel School. From Gurugram, the Dwarka Expressway side is usually a straightforward approach.", tips: ["Set your maps to Women Care Clinic, Dr. Dharna Gupta", "Landmark: opposite Mount Carmel School", "Covered visitor parking is available at the mall"] },
  { k: "cab", label: "Cab or auto", icon: "phone", h: "Tell the driver", p: "Ask for Manish Global Mall, Sector 22, Dwarka, opposite Mount Carmel School. Most drivers in Dwarka know the mall. You will be dropped close to the entrance.", tips: ["Share the clinic location from Google Maps with your driver", "Ask to be dropped at the main mall entrance", "The clinic is on the first floor, shop F-10"] },
] as const;

export const wayfinding = [
  { h: "Arrive at the mall", p: "Manish Global Mall, Sector 22, opposite Mount Carmel School.", img: "", need: "Manish Global Mall from the road", spec: "Landscape 3:2, daytime, main entrance visible" },
  { h: "Go to the first floor", p: "Take the lift or the stairs up one floor.", img: "", need: "Mall lift lobby or staircase", spec: "Portrait 4:5, showing the lift doors and floor sign" },
  { h: "Walk along the corridor", p: "Follow the first floor corridor to shop F-10.", img: "/images/mall-corridor.jpg", alt: "The first floor corridor of Manish Global Mall" },
  { h: "Look for our sign", p: "The Women Care Clinic sign hangs outside the door.", img: "/images/clinic-signboard.jpg", alt: "The Women Care Clinic signboard" },
  { h: "Come in", p: "The front desk will welcome you and open your file.", img: "/images/clinic-entrance.jpg", alt: "The entrance of Women Care Clinic" },
] as const;

export const inside = [
  { img: "/images/clinic-waiting.jpg", alt: "The waiting area at Women Care Clinic", cap: "Waiting area" },
  { img: "/images/clinic-consult-room.jpg", alt: "The consultation room", cap: "Consultation room" },
  { img: "/images/clinic-exam-room.jpg", alt: "The examination room", cap: "Examination room" },
  { img: "/images/clinic-reception-logo.jpg", alt: "The reception wall with the clinic logo", cap: "Reception" },
] as const;

export const hospitalDoes = ["Robot-assisted, laparoscopic and hysteroscopic surgery", "Deliveries and labour pain relief", "High-risk pregnancy care and monitoring", "Emergency care, day and night", "In-patient stays after surgery"] as const;

export const access = [
  { icon: "hands", h: "Step-free access", p: "The mall has a wheelchair-accessible entrance and lifts to the first floor." },
  { icon: "chat", h: "Languages", p: "Consultations in Hindi and English." },
  { icon: "hands", h: "Family welcome", p: "Bring someone with you. There is space to wait." },
  { icon: "shield", h: "Privacy", p: "Consultations happen behind closed doors, one patient at a time." },
] as const;

export const reasonsForMsg = ["First consultation", "Pregnancy visit", "Follow-up", "Reports to share", "Second opinion", "Something else"] as const;

export const visitFaqs = [
  { q: "Where exactly is the clinic?", a: "Shop F-10, First Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi 110077, opposite Mount Carmel School." },
  { q: "What are the clinic hours?", a: "Monday to Saturday, 6:30 pm to 8:30 pm. Sunday 11:30 am to 12:30 pm, by appointment only." },
  { q: "What are the hospital OPD hours?", a: "At Venkateshwar Hospital, Dr. Gupta is listed for walk-in OPD on Tuesday, 9 am to 4 pm. Hospital appointments are listed Monday to Saturday. Call the hospital before you go." },
  { q: "Do I need an appointment?", a: "Booking ahead is best, so you are not kept waiting. Message on WhatsApp or call the clinic to book." },
  { q: "Which metro station is nearest?", a: "Dwarka Sector 8 (Blue Line) and Dwarka Sector 21 (Blue and Orange lines) are both within a short walk or e-rickshaw ride." },
  { q: "Where does Dr. Gupta operate and deliver babies?", a: "At Venkateshwar Hospital, Sector 18A, Dwarka, where she is Associate Director of Obstetrics and Gynaecology." },
  { q: "Can I send my reports before the visit?", a: "Yes. Send them on WhatsApp to the clinic number. Bring the originals on the day too." },
];

export const glossary = [
  { t: "LMP", d: "Last menstrual period. The first day of your last period. Used to date a pregnancy and plan tests." },
  { t: "Pap smear", d: "A few cells gently brushed from the cervix and checked for early changes that could, years later, turn into cancer." },
  { t: "HPV test", d: "Looks for the virus that causes most cervical cancers. Often done from the same sample as a Pap smear." },
  { t: "TVS", d: "Transvaginal scan. An ultrasound with a slim probe placed in the vagina. It gives a clearer picture of the womb and ovaries." },
  { t: "Hormone tests", d: "Blood tests such as thyroid, prolactin, AMH or FSH. Some are best done on certain days of your cycle." },
  { t: "CBC", d: "Complete blood count. Checks for anaemia, which is common with heavy periods and in pregnancy." },
  { t: "Follow-up", d: "A shorter visit to review reports or see how a treatment is working. Not every problem needs one." },
  { t: "Referral", d: "A note to another doctor, such as a physician or radiologist, when part of your care needs their input." },
] as const;

export const areas = [
  { k: "dwarka", name: "Dwarka sectors", p: "From most Dwarka sectors, the clinic is a short auto or e-rickshaw ride. Ask for Manish Global Mall, Sector 22, opposite Mount Carmel School. From sectors along the Blue Line, the metro to Dwarka Sector 8 or Sector 21 is often quicker in evening traffic." },
  { k: "palam", name: "Palam", p: "Take the Magenta Line from Palam to Janakpuri West, change to the Blue Line towards Dwarka Sector 21, and get off at Dwarka Sector 8. By road, the drive along Palam Dabri Road and into Dwarka is usually straightforward outside peak hours." },
  { k: "dabri", name: "Dabri", p: "From Dabri Mor Janakpuri South station, take the Magenta Line to Janakpuri West, change to the Blue Line towards Dwarka Sector 21, and get off at Dwarka Sector 8. By road, come along Palam Dabri Road and continue into Dwarka towards Sector 22." },
  { k: "sagarpur", name: "Sagarpur", p: "Dashrath Puri station is often the most convenient metro for Sagarpur. Take the Magenta Line to Janakpuri West, change to the Blue Line towards Dwarka Sector 21, and get off at Dwarka Sector 8. A cab or auto directly to Manish Global Mall is also simple." },
  { k: "mahavir", name: "Mahavir Enclave", p: "Dashrath Puri and Palam are useful nearby metro stations, depending on which side of Mahavir Enclave you start from. Take the Magenta Line to Janakpuri West, then the Blue Line to Dwarka Sector 8. By road, Palam Dabri Marg connects towards Dwarka." },
  { k: "uttam", name: "Uttam Nagar", p: "Uttam Nagar East and West are on the Blue Line. Ride towards Dwarka Sector 21 and get off at Dwarka Sector 8. By road, follow Najafgarh Road and turn into Dwarka towards Sector 22." },
  { k: "janakpuri", name: "Janakpuri", p: "Janakpuri East and West are on the Blue Line. Travel towards Dwarka Sector 21 and get off at Dwarka Sector 8, then take a short e-rickshaw ride to Manish Global Mall." },
  { k: "najafgarh", name: "Najafgarh", p: "Take the Grey Line from Najafgarh to Dwarka, then the Blue Line towards Dwarka Sector 21, getting off at Dwarka Sector 8. By car or cab, come in via Dwarka and head for Sector 22." },
  { k: "gurugram", name: "Gurugram", p: "By road, the Dwarka Expressway side is usually a straightforward way in. If you prefer the metro, reach Dwarka Sector 21 on the Orange (Airport) Line and take a short ride from there. Allow extra time on weekday evenings." },
] as const;

export const whichPlace = {
  clinic: ["Your first consultation", "Period problems, PCOS or pain", "Pregnancy check-ups", "Menopause and midlife care", "Fertility tests and planning", "Contraception and screening", "A second opinion before surgery"],
  hospital: ["Your planned operation", "Labour, delivery and pain relief", "A high-risk pregnancy that needs monitoring", "Heavy bleeding, severe pain or fainting", "Pregnancy emergencies, day or night", "Hospital OPD, usually by appointment"],
} as const;

export const beforeYouGo = [
  { icon: "clock", h: "Leave a little early", p: "Evening traffic in Dwarka can be slow. Plan to arrive ten minutes before your time." },
  { icon: "whatsapp", h: "Message if you are late", p: "A quick WhatsApp lets the clinic move your slot rather than lose it." },
  { icon: "notes", h: "Carry your file", p: "Old reports and medicines help, even if you have sent photos already." },
  { icon: "hands", h: "Bring someone if you like", p: "Family is welcome in the waiting area and, if you wish, in the room." },
] as const;

export const hospitalStay = [
  { h: "Planned admission", p: "Dr. Gupta's team will tell you the date, time and fasting instructions. Bring your file, reports, medicines and an ID. Registration is at the hospital front desk." },
  { h: "Coming in for a delivery", p: "When labour starts, your waters break, or you notice bleeding or fewer baby movements, go straight to the hospital emergency and labour ward. You do not need to go to the clinic first." },
  { h: "Family and visiting", p: "One family member can usually stay with you. The hospital sets visiting hours for others. Ask the ward staff on arrival." },
] as const;

export const moreVisitFaqs = [
  { q: "Can I walk in without booking?", a: "You can, but booked patients are seen first, so you may have to wait. Messaging on WhatsApp before you come is the quickest way to get a time." },
  { q: "How do I reach the clinic from Janakpuri or Uttam Nagar?", a: "Take the Blue Line towards Dwarka Sector 21 and get off at Dwarka Sector 8. Manish Global Mall in Sector 22 is then a short walk or e-rickshaw ride." },
  { q: "How do I reach the clinic from Palam, Dabri or Sagarpur?", a: "Use the Magenta Line to Janakpuri West, then change to the Blue Line towards Dwarka Sector 21 and get off at Dwarka Sector 8. By road, Palam Dabri Road connects towards Dwarka." },
  { q: "Can I come to the clinic from Gurugram?", a: "Yes. By road, the Dwarka Expressway side is usually a straightforward approach. By metro, reach Dwarka Sector 21 on the Orange Line and take a short ride from there." },
  { q: "Is the clinic open on Sundays?", a: "On Sundays Dr. Gupta sees patients from 11:30 am to 12:30 pm by appointment only. Message ahead to book a Sunday slot." },
  { q: "Is there parking?", a: "Yes. Manish Global Mall has covered visitor parking, listed on the ground floor. Evening spaces can fill quickly, so leave a little extra time." },
  { q: "When is the clinic least busy?", a: "Early in the session, around 6:30 pm, is usually quieter. Booking ahead on WhatsApp is the best way to avoid a wait on any day." },
  { q: "Can someone else book for me?", a: "Yes. A husband, parent or friend can message or call to book on your behalf. Please share the patient's name and age so the clinic can open the right file." },
  { q: "Is the clinic wheelchair accessible?", a: "The mall has a wheelchair-accessible entrance and lift access to the first floor. If you need help on arrival, message us and the team will meet you." },
] as const;
