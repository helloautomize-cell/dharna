import type { IconName } from "./content";

export type AnswerArticle = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keyword: string;
  category: string;
  topic: string;
  topicType: "MedicalCondition" | "MedicalProcedure" | "MedicalTest";
  icon: IconName;
  published: string;
  updated?: string;
  readMins: number;
  body: string;
  schemaJson?: string;
};

export const answers: AnswerArticle[] = [
  {
    slug: "when-to-see-infertility-specialist",
    title: "When should we see an infertility specialist if we are not conceiving?",
    metaTitle: "When to See an Infertility Specialist in Dwarka, Delhi",
    description: "Not conceiving after a year of trying? Learn the age-based timelines, warning signs and what a first infertility consultation in Dwarka, Delhi involves.",
    keyword: "when to see an infertility specialist",
    category: "Fertility",
    topic: "Infertility",
    topicType: "MedicalCondition",
    icon: "calendar",
    published: "2026-12-01",
    updated: "2026-12-15",
    readMins: 8,
    body: `
# When should we see an infertility specialist if we are not conceiving?

## Quick Answer

When to see an infertility specialist depends mainly on age. Couples should consult after 12 months of regular, unprotected intercourse if the woman is under 35, and after 6 months if she is 35 or older. Go sooner if periods are irregular, a uterine or tubal problem is known, or the husband has a semen concern.

> **Key Points**
> - About 84 in 100 couples conceive within a year and about 92 in 100 within two years of regular unprotected intercourse (Indian Fertility Society).
> - Under 35 years: wait 12 months. From 35 years: wait 6 months. From 40 years: consult at the start.
> - Irregular periods, endometriosis, past pelvic infection or surgery and low sperm counts justify an early visit.
> - The first consultation covers history, examination, a pelvic scan and blood tests for the woman, and a semen test for the husband.
> - Seeing a specialist does not commit you to IVF.

## How long should we try before seeing a specialist?

Indian and international guidelines advise 12 months of trying before assessment when the woman is under 35. The figure comes from population data. About 84 in 100 couples conceive within a year and about 92 in 100 within two years (Indian Fertility Society). After 35, egg number and quality fall faster, so the wait is cut to 6 months. At 40 and above, we advise assessment straight away. "Trying" means intercourse every 2 to 3 days through the month, without contraception, rather than only on a calculated ovulation day. If you are still unsure where you stand, our [infertility treatment in Delhi](/services/infertility-treatment-in-delhi/) service page explains how we approach a first consultation.

| Situation | When to consult |
|---|---|
| Woman under 35, regular periods, no known problem | After 12 months of trying |
| Woman aged 35 to 39 | After 6 months of trying |
| Woman aged 40 or above | At the start of trying |
| Irregular or absent periods, PCOS | As soon as you decide to try |
| Endometriosis, fibroids, tubal disease, past pelvic TB or surgery | Early, ideally before trying |
| Husband with low sperm count, varicocele or past testicular problem | Early, with a semen test first |

## Which signs mean we should not wait a full year?

Periods that come further apart than 35 days, or skip for months, suggest ovulation is not happening regularly, and waiting a year only loses time. Painful periods or pain during intercourse can point to endometriosis. A past ectopic pregnancy, burst appendix, pelvic infection or genital tuberculosis, which we see in Indian patients, can damage the tubes. On the husband's side, mumps in adulthood, undescended testis, diabetes, heavy smoking and long exposure to heat at work all matter.

## What happens at the first infertility consultation?

We take a detailed history from both partners: cycle pattern, previous pregnancies, surgeries, medicines, work hours, smoking and how often you have intercourse. The woman has an examination and usually a pelvic scan. Blood tests and a semen analysis follow, and the husband is always part of this step. A male factor is the sole cause in about 20–30% of infertile couples and is involved, alone or with a female cause, in about half. The full list of investigations is set out in [what tests are done for infertility in a couple](/answers/infertility-tests-for-couples/).

## Does seeing a specialist mean we will need IVF?

No. Many couples conceive after treating a thyroid problem, inducing ovulation with tablets, removing a uterine polyp or timing intercourse correctly. IVF is kept for blocked tubes, severe male factor, advanced age or when simpler steps have not worked. How the two main options differ is covered in [how IUI and IVF compare](/answers/iui-vs-ivf/).

## What can we do at home while waiting for the appointment?

Have intercourse every 2 to 3 days, not only around a predicted ovulation day. Begin a folic acid supplement as your doctor advises. Aim for a healthy weight, since both underweight and overweight reduce ovulation. Stop tobacco in every form, including gutka, and keep alcohol low. The husband should avoid anabolic steroids and unprescribed muscle supplements, which can suppress sperm production.

## From the Clinic: a case example

A 33-year-old bank employee from West Delhi and her husband, 36, had been trying for 14 months. Her periods came every 40 to 50 days, which she had accepted as normal since school. His semen analysis was normal. The scan showed polycystic-looking ovaries and cycle monitoring showed that she was not ovulating regularly. We started tablets to induce ovulation with timed intercourse, and she conceived in the fourth cycle. The lesson was that long, irregular cycles are not a harmless variation when pregnancy is delayed. Details changed to protect patient privacy.

## When to See a Doctor

Book a routine fertility consultation if you fit any row in the table above. Seek same-day care for severe one-sided lower abdominal pain, fainting or heavy bleeding, especially with a missed period or a positive pregnancy test, because an ectopic pregnancy must be excluded. Fever with pelvic pain or foul discharge also needs prompt assessment.

## Doctor's Note

In more than twenty years of practice I have seen many couples wait two or three years out of hesitation, and age is the one factor we cannot reverse. A first consultation costs you little and often shows that the problem is simple and treatable. Come together.

## FAQs

### My wife and I have been trying to conceive for over a year without success. Which doctor should we consult?

Start with a gynaecologist who treats infertility and can examine you both and order tests in one place. If the semen report is abnormal, a urologist or andrologist may join. A single clinic that coordinates both sides usually saves time and repeat tests.

### Should we consult a general gynaecologist or a dedicated infertility specialist?

A general gynaecologist can begin the basic work-up. Choose a gynaecologist with infertility training if you are over 35, have irregular cycles, have had tubal or uterine surgery, or the first tests are abnormal. Ask whether the doctor offers ovulation induction, IUI and, where needed, assisted reproduction.

### Is it possible to get pregnant after years of infertility with the right treatment?

Yes, many couples do, though chances depend on age, cause and duration. A treatable cause such as an ovulation problem or a uterine polyp carries a good outlook. Very low ovarian reserve or severe male factor lowers the odds, and we say so plainly.

### Should the husband be tested first?

A semen analysis is simple, painless and cheaper than most female tests, so it is sensible to do early. It should be done after 2 to 5 days of abstinence and may need repeating. Testing him first can spare the wife unnecessary procedures.

### Can stress or work pressure cause infertility?

Everyday stress rarely causes infertility by itself, although severe stress, shift work and poor sleep can disturb cycles. Infertility itself is stressful, so counselling and rest help. Do not assume stress is the cause while a treatable factor remains unchecked.

### Does a regular period mean I am ovulating?

Not always. Regular cycles between 24 and 35 days usually mean ovulation, but some women bleed without releasing an egg. Mid-luteal blood tests or cycle monitoring by scan confirm it. A normal cycle does not replace testing when a year has passed.

## Consult Dr. Dharna Gupta

If you would like an assessment, [book a fertility consultation](/contact/) at Women Care Clinic, F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi. Consultation hours are Monday to Saturday, 6:30 PM to 8:30 PM, except Friday. Please call +91 95821 65964 to confirm a slot.

## Related reading

- [Infertility treatment options for women in Dwarka, Delhi](/blog/infertility-treatment-options-for-women-in-dwarka-delhi/)
- [Why we are not conceiving even when all reports are normal](/answers/normal-reports-but-not-conceiving/)
- [What infertility treatment costs in Delhi](/answers/infertility-treatment-cost-delhi/)
- [Checking whether PCOS is behind irregular ovulation](/answers/pcos-symptoms-and-diagnosis/)

## References

- Indian Council of Medical Research (ICMR). Standard Treatment Workflows: Female Infertility and Male Infertility.
- Indian Fertility Society. Male Infertility: Myths and Facts (patient booklet). Accessed December 2026.
- Indian Society for Assisted Reproduction and Indian Fertility Society (ISAR–IFS). Best practice recommendations for infertility management. Journal of Human Reproductive Sciences, 2024.
- Urological Society of India. Guidelines for the management of male infertility. Indian Journal of Urology, 2023.
- National Institute for Health and Care Excellence (NICE). Fertility problems: assessment and treatment. NICE guideline NG257, 2026.
- Practice Committee of the American Society for Reproductive Medicine. Definitions of infertility and recurrent pregnancy loss: a committee opinion. Fertility and Sterility, 2020.
- World Health Organization. Infertility: key facts, 2023.
- Practice Committee of the American Society for Reproductive Medicine. Diagnostic evaluation of the infertile male: a committee opinion. Fertility and Sterility, 2015.

This page offers general information and does not replace a consultation; please see a doctor for advice on your own situation.
`,
    schemaJson: `
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": "https://drdharnagupta.com/answers/when-to-see-infertility-specialist/#webpage",
      "url": "https://drdharnagupta.com/answers/when-to-see-infertility-specialist/",
      "name": "When should we see an infertility specialist if we are not conceiving?",
      "headline": "When should we see an infertility specialist if we are not conceiving?",
      "description": "Not conceiving after a year of trying? Learn the age-based timelines, warning signs and what a first infertility consultation in Dwarka, Delhi involves.",
      "inLanguage": "en-IN",
      "lastReviewed": "2026-12-15",
      "dateModified": "2026-12-15",
      "about": {
        "@type": "MedicalCondition",
        "name": "Infertility"
      },
      "author": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "reviewedBy": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "publisher": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic",
        "url": "https://drdharnagupta.com/"
      },
      "mainEntity": {
        "@id": "https://drdharnagupta.com/answers/when-to-see-infertility-specialist/#faq"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://drdharnagupta.com/answers/when-to-see-infertility-specialist/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "My wife and I have been trying to conceive for over a year without success. Which doctor should we consult?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start with a gynaecologist who treats infertility and can examine you both and order tests in one place. If the semen report is abnormal, a urologist or andrologist may join. A single clinic that coordinates both sides usually saves time and repeat tests."
          }
        },
        {
          "@type": "Question",
          "name": "Should we consult a general gynaecologist or a dedicated infertility specialist?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A general gynaecologist can begin the basic work-up. Choose a gynaecologist with infertility training if you are over 35, have irregular cycles, have had tubal or uterine surgery, or the first tests are abnormal. Ask whether the doctor offers ovulation induction, IUI and, where needed, assisted reproduction."
          }
        },
        {
          "@type": "Question",
          "name": "Is it possible to get pregnant after years of infertility with the right treatment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, many couples do, though chances depend on age, cause and duration. A treatable cause such as an ovulation problem or a uterine polyp carries a good outlook. Very low ovarian reserve or severe male factor lowers the odds, and we say so plainly."
          }
        },
        {
          "@type": "Question",
          "name": "Should the husband be tested first?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A semen analysis is simple, painless and cheaper than most female tests, so it is sensible to do early. It should be done after 2 to 5 days of abstinence and may need repeating. Testing him first can spare the wife unnecessary procedures."
          }
        },
        {
          "@type": "Question",
          "name": "Can stress or work pressure cause infertility?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Everyday stress rarely causes infertility by itself, although severe stress, shift work and poor sleep can disturb cycles. Infertility itself is stressful, so counselling and rest help. Do not assume stress is the cause while a treatable factor remains unchecked."
          }
        },
        {
          "@type": "Question",
          "name": "Does a regular period mean I am ovulating?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not always. Regular cycles between 24 and 35 days usually mean ovulation, but some women bleed without releasing an egg. Mid-luteal blood tests or cycle monitoring by scan confirm it. A normal cycle does not replace testing when a year has passed."
          }
        }
      ]
    },
    {
      "@type": "Physician",
      "name": "Dr. Dharna Gupta",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "description": "Obstetrician, gynaecologist, laparoscopic and robotic surgeon and infertility specialist. MBBS, DGO, DNB, FICOG, FMAS.",
      "url": "https://drdharnagupta.com/about-us/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "worksFor": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic"
      },
      "@id": "https://drdharnagupta.com/#physician"
    },
    {
      "@type": "MedicalClinic",
      "name": "Women Care Clinic",
      "url": "https://drdharnagupta.com/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka",
        "addressLocality": "New Delhi",
        "postalCode": "110075",
        "addressCountry": "IN"
      },
      "openingHours": "Mo,Tu,We,Th,Sa 18:30-20:30",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "@id": "https://drdharnagupta.com/#clinic"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://drdharnagupta.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Answers",
          "item": "https://drdharnagupta.com/answers/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "When should we see an infertility specialist if we are not conceiving?",
          "item": "https://drdharnagupta.com/answers/when-to-see-infertility-specialist/"
        }
      ]
    }
  ]
}
`,
  },
  {
    slug: "infertility-tests-for-couples",
    title: "What tests are done for infertility in a couple?",
    metaTitle: "Infertility Tests for Couples: What Is Checked and Why",
    description: "Semen analysis, AMH, thyroid, ultrasound and HSG explained. See which infertility tests a couple needs, when they are done in the cycle and what they show.",
    keyword: "infertility tests for couples",
    category: "Fertility",
    topic: "Fertility evaluation",
    topicType: "MedicalTest",
    icon: "lens",
    published: "2026-12-02",
    updated: "2026-12-15",
    readMins: 8,
    body: `
# What tests are done for infertility in a couple?

## Quick Answer

Infertility tests for couples usually include a semen analysis for the husband, and for the wife blood tests for ovarian reserve and thyroid, a pelvic ultrasound with follicle count, and a check that the fallopian tubes are open. Most basic tests can be completed within one to two menstrual cycles.

> **Key Points**
> - Semen analysis is the first and simplest test, and it is done for every couple.
> - AMH, TSH and prolactin are drawn on any day; FSH, LH and oestradiol are best on day 2 or 3 of the period.
> - Tubal patency is checked by HSG, a dye X-ray, or where available by HyCoSy, a saline-and-foam ultrasound test without X-rays.
> - A transvaginal scan shows the uterus, ovaries and antral follicle count.
> - Normal basic tests still leave some couples without an explanation, which is called unexplained infertility.

## Which blood tests are done for infertility in a woman?

We usually test AMH, which reflects how many eggs remain, along with TSH for thyroid function and prolactin, since both disturb ovulation when abnormal. FSH, LH and oestradiol are measured on day 2 or 3 of the cycle. A progesterone level about a week before the expected period shows whether ovulation took place. A low AMH describes quantity, not quality, and it does not forbid pregnancy. Because genital tuberculosis is still seen in India, we may test an endometrial sample for TB when the history suggests it. These tests form part of our [infertility evaluation and treatment](/services/infertility-treatment-in-delhi/) service.

## How is the semen analysis done and what do the results mean?

The husband gives a fresh sample after 2 to 5 days of abstinence, collected at the laboratory or delivered within the hour in a sterile container. The laboratory reports volume, sperm concentration, total count, motility and shape. WHO reference values, for example a concentration of about 16 million per mL and progressive motility near 30 percent, mark the lower limit of the range seen in fertile men, not a pass mark. One abnormal result needs repeating after about 3 months, since sperm counts vary and a fever can lower them temporarily.

## How do doctors check whether the fallopian tubes are open?

Hysterosalpingography, or HSG, is the usual first test. Contrast dye is passed through the cervix and X-ray pictures show whether it fills the uterine cavity and spills from both tubes. It is done after bleeding stops and before ovulation, normally between day 7 and day 10. Some women feel cramps for a few minutes, and an anti-spasm tablet before the test may help. Where available, a saline-and-foam ultrasound test (HyCoSy) is an alternative to HSG without X-rays. If the picture is unclear, or endometriosis or adhesions are suspected, laparoscopy with a dye test gives a direct view and lets us treat problems in the same sitting.

| Test | What it shows | Usual timing |
|---|---|---|
| Semen analysis | Count, movement, shape of sperm | After 2 to 5 days of abstinence |
| AMH, TSH, prolactin | Egg reserve, thyroid, hormone balance | Any day |
| FSH, LH, oestradiol | Ovarian function | Day 2 or 3 of the cycle |
| Transvaginal scan | Uterus, ovaries, follicle count | Day 2 to 5, and later for follicle tracking |
| HSG | Open tubes, shape of uterine cavity | Day 7 to 10 |
| Mid-luteal progesterone | Whether ovulation occurred | About 7 days before the expected period |

## What does an ultrasound show in a fertility work-up?

A transvaginal scan, or TVS, measures the uterus and lining and looks for fibroids, polyps, a uterine septum, ovarian cysts and endometriosis cysts. Counting antral follicles on day 2 to 5 estimates ovarian reserve. Folliculometry is a series of scans through the cycle that follows a follicle until it releases an egg, and it shows whether timing of intercourse or insemination is right.

## Are the tests painful, and do we need all of them at once?

Blood tests and scans cause little discomfort. HSG is the only test that brings brief cramps. We seldom order everything on the first day. We begin with semen analysis, hormone tests and a scan, then add HSG or other tests based on what we find. If you have questions about the overall plan, see [when to see an infertility specialist](/answers/when-to-see-infertility-specialist/).

## From the Clinic: a case example

A 28-year-old homemaker and her 31-year-old husband had been married for two years. Her cycles, scan and AMH were normal. His semen report showed low count and motility, and a repeat after three months was similar. On history he had used gym supplements with anabolic steroids and smoked heavily. We advised stopping both, and the next report improved. They conceived naturally after about six months without any procedure. The lesson was that testing the husband early can change the whole plan. Details changed to protect patient privacy.

## When to See a Doctor

Book a visit if any result is abnormal, and do not wait to repeat tests on your own for months. Seek same-day care after an HSG or any pelvic procedure if you develop fever, severe lower abdominal pain or heavy bleeding. A positive pregnancy test with one-sided pain also needs urgent assessment.

## Doctor's Note

Couples often arrive with a stack of scattered reports, and the wife has usually been tested far more than the husband. I ask for a semen analysis first because it is quick and tells us a great deal. Bring every earlier report.

## FAQs

### Which doctor should we visit if all our basic fertility reports are normal but we are still unable to conceive?

Consult a gynaecologist with infertility training. Normal basic tests can still miss egg quality, subtle tubal problems or sperm function. See [why we are not conceiving when reports are normal](/answers/normal-reports-but-not-conceiving/) for the next steps, which depend on age and how long you have tried.

### What is AMH and does a low value mean I cannot conceive?

AMH is a hormone made by small follicles in the ovary, and it mainly shows how many eggs remain. It also helps us predict how the ovaries will respond to fertility injections, so we can choose the right dose if treatment is needed. AMH is not a reliable test of egg quality, for which age remains the best guide, although very low levels, especially in the late thirties and beyond, can mean fewer healthy embryos. A low AMH means treatment may need to start sooner, but on its own it does not mean you cannot conceive naturally.

### How many days of abstinence should the husband keep before a semen test?

Two to five days is the accepted range. Shorter abstinence can lower volume and count, while a longer gap raises the proportion of old, less mobile sperm. Collect the sample in the container supplied and deliver it to the laboratory within the time they advise.

### Do we need to repeat an abnormal semen test?

Yes. Sperm take about two to two-and-a-half months to form, and fever, illness or stress can lower a result temporarily. We usually repeat the test after about 3 months, or sooner if the first result shows no sperm at all. Keep a record of illnesses before each test.

### Does HSG involve a dangerous amount of radiation?

The radiation dose is small, similar to a few plain X-rays of the abdomen, and the test is done only when pregnancy is excluded. The benefit of seeing the tubes and uterine cavity outweighs this small dose. Tell the radiology staff if a period is overdue.

### Can the tests be done during periods?

Some can. Day 2 or 3 hormone tests and the baseline scan are done during the period. HSG must wait until bleeding stops, and a semen test can be done on any day. Your doctor lists the exact days on the request so that no test is wasted or repeated.

## Consult Dr. Dharna Gupta

For a step-by-step fertility work-up, [book an appointment at the clinic](/contact/) at Women Care Clinic, F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi. Consultation hours are Monday to Saturday, 6:30 PM to 8:30 PM, except Friday. Please call +91 95821 65964 to confirm.

## Related reading

- [Treatment options for women with infertility in Dwarka](/blog/infertility-treatment-options-for-women-in-dwarka-delhi/)
- [IUI or IVF: how to choose the right fertility treatment](/answers/iui-vs-ivf/)
- [What infertility treatment costs in Delhi, with IUI and IVF ranges](/answers/infertility-treatment-cost-delhi/)
- [Tests advised after two or more miscarriages](/answers/recurrent-miscarriage-tests/)

## References

- World Health Organization. WHO laboratory manual for the examination and processing of human semen, 6th edition, 2021.
- World Health Organization. Guideline for the prevention, diagnosis and treatment of infertility, 2023.
- National Institute for Health and Care Excellence (NICE). Fertility problems: assessment and treatment. NICE guideline NG257, 2026.
- Practice Committee of the American Society for Reproductive Medicine. Fertility evaluation of infertile women: a committee opinion, 2026.
- American Urological Association and American Society for Reproductive Medicine. Diagnosis and treatment of infertility in men: AUA/ASRM guideline.
- Indian Council of Medical Research (ICMR). Standard Treatment Workflow: Female Infertility.
- Indian Council of Medical Research (ICMR). Standard Treatment Workflow: Male Infertility.

This page offers general information and does not replace a consultation; please see a doctor for advice on your own situation.
`,
    schemaJson: `
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": "https://drdharnagupta.com/answers/infertility-tests-for-couples/#webpage",
      "url": "https://drdharnagupta.com/answers/infertility-tests-for-couples/",
      "name": "What tests are done for infertility in a couple?",
      "headline": "What tests are done for infertility in a couple?",
      "description": "Semen analysis, AMH, thyroid, ultrasound and HSG explained. See which infertility tests a couple needs, when they are done in the cycle and what they show.",
      "inLanguage": "en-IN",
      "lastReviewed": "2026-12-15",
      "dateModified": "2026-12-15",
      "about": {
        "@type": "MedicalCondition",
        "name": "Infertility evaluation"
      },
      "author": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "reviewedBy": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "publisher": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic",
        "url": "https://drdharnagupta.com/"
      },
      "mainEntity": {
        "@id": "https://drdharnagupta.com/answers/infertility-tests-for-couples/#faq"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://drdharnagupta.com/answers/infertility-tests-for-couples/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which doctor should we visit if all our basic fertility reports are normal but we are still unable to conceive?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consult a gynaecologist with infertility training. Normal basic tests can still miss egg quality, subtle tubal problems or sperm function. See why we are not conceiving when reports are normal for the next steps, which depend on age and how long you have tried."
          }
        },
        {
          "@type": "Question",
          "name": "What is AMH and does a low value mean I cannot conceive?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AMH is a hormone made by small follicles in the ovary, and it mainly shows how many eggs remain. It also helps us predict how the ovaries will respond to fertility injections, so we can choose the right dose if treatment is needed. AMH is not a reliable test of egg quality, for which age remains the best guide, although very low levels, especially in the late thirties and beyond, can mean fewer healthy embryos. A low AMH means treatment may need to start sooner, but on its own it does not mean you cannot conceive naturally."
          }
        },
        {
          "@type": "Question",
          "name": "How many days of abstinence should the husband keep before a semen test?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Two to five days is the accepted range. Shorter abstinence can lower volume and count, while a longer gap raises the proportion of old, less mobile sperm. Collect the sample in the container supplied and deliver it to the laboratory within the time they advise."
          }
        },
        {
          "@type": "Question",
          "name": "Do we need to repeat an abnormal semen test?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Sperm take about two to two-and-a-half months to form, and fever, illness or stress can lower a result temporarily. We usually repeat the test after about 3 months, or sooner if the first result shows no sperm at all. Keep a record of illnesses before each test."
          }
        },
        {
          "@type": "Question",
          "name": "Does HSG involve a dangerous amount of radiation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The radiation dose is small, similar to a few plain X-rays of the abdomen, and the test is done only when pregnancy is excluded. The benefit of seeing the tubes and uterine cavity outweighs this small dose. Tell the radiology staff if a period is overdue."
          }
        },
        {
          "@type": "Question",
          "name": "Can the tests be done during periods?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some can. Day 2 or 3 hormone tests and the baseline scan are done during the period. HSG must wait until bleeding stops, and a semen test can be done on any day. Your doctor lists the exact days on the request so that no test is wasted or repeated."
          }
        }
      ]
    },
    {
      "@type": "Physician",
      "name": "Dr. Dharna Gupta",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "description": "Obstetrician, gynaecologist, laparoscopic and robotic surgeon and infertility specialist. MBBS, DGO, DNB, FICOG, FMAS.",
      "url": "https://drdharnagupta.com/about-us/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "worksFor": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic"
      },
      "@id": "https://drdharnagupta.com/#physician"
    },
    {
      "@type": "MedicalClinic",
      "name": "Women Care Clinic",
      "url": "https://drdharnagupta.com/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka",
        "addressLocality": "New Delhi",
        "postalCode": "110075",
        "addressCountry": "IN"
      },
      "openingHours": "Mo,Tu,We,Th,Sa 18:30-20:30",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "@id": "https://drdharnagupta.com/#clinic"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://drdharnagupta.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Answers",
          "item": "https://drdharnagupta.com/answers/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "What tests are done for infertility in a couple?",
          "item": "https://drdharnagupta.com/answers/infertility-tests-for-couples/"
        }
      ]
    }
  ]
}
`,
  },
  {
    slug: "normal-reports-but-not-conceiving",
    title: "Why am I not conceiving when all my reports are normal?",
    metaTitle: "Not Conceiving With Normal Reports: Causes and Next Steps",
    description: "All reports normal but no pregnancy? Understand unexplained infertility, what routine tests miss and the step-wise treatment options for Indian couples.",
    keyword: "not conceiving with normal reports",
    category: "Fertility",
    topic: "Unexplained infertility",
    topicType: "MedicalCondition",
    icon: "notes",
    published: "2026-12-03",
    updated: "2026-12-15",
    readMins: 7,
    body: `
# Why am I not conceiving when all my reports are normal?

## Quick Answer

Not conceiving with normal reports usually means unexplained infertility, found in roughly one in four infertile couples. Standard tests cannot measure egg quality, subtle tubal function or sperm function. Treatment depends on age and how long you have been trying, and ranges from timed intercourse to ovulation stimulation with IUI or IVF.

> **Key Points**
> - Unexplained infertility is a label given after standard tests are normal. It does not mean nothing is wrong.
> - The woman's age and the duration of trying are the strongest predictors of success.
> - A normal HSG shows open tubes, not necessarily healthy tubal function, and mild endometriosis can be missed on a scan.
> - Couples under 35 with under two years of infertility may do well with a few months of timed attempts.
> - Treatment moves in steps, from least to most intensive.

## What does unexplained infertility mean?

Conception needs a healthy egg, healthy sperm, open tubes, a receptive uterine lining and good timing, and routine reports test only some of these. Egg quality, the way sperm bind to the egg, the pick-up of the egg by the tube and the readiness of the lining cannot be measured by a standard test. Age matters most: even with normal AMH, egg quality declines gradually from the early thirties. Many couples in this group conceive naturally over the next year or two, and this is why we do not rush into IVF. Couples in this position are a regular part of our [infertility specialist care in Dwarka](/services/infertility-treatment-in-delhi/).

## Which problems can routine tests miss?

Minimal or mild endometriosis may not show on ultrasound. Small endometrial polyps and thin adhesions inside the uterus can be missed on a scan and appear only on hysteroscopy. Tubes that fill with dye on HSG can still fail to move the egg. Sperm may count and move normally yet struggle to fertilise. Intercourse may be timed too early or too late, or too infrequent, which is surprisingly common in busy working couples who live apart on weekdays.

## What should be re-checked before calling it unexplained?

First, confirm that the original tests were complete. Our list of [infertility tests for couples](/answers/infertility-tests-for-couples/) is a useful checklist. Then look at four points:

1. Repeat the semen analysis if the first was done long ago or after illness.
2. Confirm ovulation by cycle monitoring, rather than by regular periods alone.
3. Check the uterine cavity by hysteroscopy if the history or scan raises any doubt.
4. Consider laparoscopy only when pain, past surgery or tubal doubt makes endometriosis or adhesions likely.

## What treatment options exist for unexplained infertility?

We match treatment to age and duration. Younger couples with a short history can try timed intercourse for a few more months. Ovulation stimulation with tablets or injections plus IUI is a common next step, and it works better with stimulation than without. IVF is the most effective step when age is advanced, years have passed or other treatments have failed. A side-by-side view is in [the difference between IUI and IVF](/answers/iui-vs-ivf/).

| Step | Suitable when | Point to remember |
|---|---|---|
| Timed intercourse with monitoring | Under 35, under 2 years of trying | Costs least, no procedure |
| Ovulation stimulation with IUI | Normal tubes, adequate sperm | Several cycles may be needed, multiple pregnancy risk rises |
| IVF or ICSI | Age 35 or more, long duration, failed IUI | Highest success per cycle, higher cost |

## Can lifestyle changes help when everything looks normal?

They help at the edges, and edges matter when the margin is small. Aim for a body mass index in the healthy range for Indian adults, about 18.5 to 22.9. Stop tobacco in all forms and keep alcohol low. Sleep seven hours and avoid the long night-shift pattern where possible. Have intercourse every 2 to 3 days through the cycle. The husband should avoid anabolic supplements, and a daily folic acid supplement as advised by your doctor is sensible for the wife.

## From the Clinic: a case example

A 34-year-old software engineer and her 37-year-old husband had been trying for two and a half years. Every report was normal and she had been told to "relax." Her scan was reported normal, but because of occasional spotting between periods, we did a hysteroscopy, which showed a small endometrial polyp, and we removed it in the same sitting. After that we monitored ovulation and gave three cycles of ovulation stimulation with IUI. She conceived in the third cycle. The lesson was that a normal scan does not always see the inside of the uterus. Details changed to protect patient privacy.

## When to See a Doctor

Book a consultation if you have tried for 12 months and are under 35, or for 6 months and are 35 or older, even with normal reports. Seek same-day care for severe one-sided pain, fainting or heavy bleeding with a missed period.

## Doctor's Note

The words "all reports are normal" bring relief and frustration together. I tell couples that this result is good news about their organs and incomplete news about their eggs, and that age remains the deciding factor. We plan around time, not only around reports.

## FAQs

### Is unexplained infertility curable?

Many couples conceive, either naturally or with treatment, so the outlook is often good. The word cure is not quite right because no single cause is removed. Success depends mostly on the woman's age and how long the couple has been trying, and your specialist can estimate your chance after reviewing the details.

### Does a normal HSG mean my tubes are working?

A normal HSG shows that the tubes are open and the cavity is regular. It does not prove that the tubes move and pick up the egg properly. Disease at the tube ends or adhesions outside the tubes can be missed, which is why laparoscopy is considered in selected women.

### How long should we wait before IVF if everything is normal?

Guidelines suggest continuing to try for up to two years of total infertility before IVF in younger couples. Over 35, or with a long history, we move faster and may recommend IVF after fewer failed attempts at IUI or earlier still, depending on your tests.

### Is laparoscopy needed when all reports are normal?

Not routinely. We consider it if you have pelvic pain, painful periods, a past pelvic infection, previous surgery or if treatment has failed. Laparoscopy lets us see and treat endometriosis and adhesions, but it is a surgery under anaesthesia and is used only when it is likely to help.

### Can an earlier abortion or termination cause this?

A safely managed abortion rarely harms later fertility. Infection after an unsafe procedure, or heavy curettage causing uterine scarring, can. If you had either, tell your doctor, because a hysteroscopy can look for scarring inside the uterus. Be open about any past procedure, as this helps the doctor choose tests.

### Should we change doctors if no cause is found?

Not necessarily. Ask your doctor for a clear plan with timelines and steps. A second opinion is reasonable when treatment is not moving forward or you want an explanation of the options, and a good doctor will welcome it. Bring all reports to any new doctor.

## Consult Dr. Dharna Gupta

If you have normal reports but no pregnancy, a [fertility consultation at our clinic](/contact/) can review them and plan the next step. Women Care Clinic is at F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi. Consultation hours are Monday to Saturday, 6:30 PM to 8:30 PM, except Friday; please call +91 95821 65964.

## Related reading

- [When to consult an infertility specialist](/answers/when-to-see-infertility-specialist/)
- [Options for infertility treatment in Dwarka](/blog/infertility-treatment-options-for-women-in-dwarka-delhi/)
- [Can I get pregnant if I have PCOS?](/answers/pregnancy-with-pcos/)
- [Fertility treatment price ranges for IUI and IVF](/answers/infertility-treatment-cost-delhi/)

## References

- European Society of Human Reproduction and Embryology (ESHRE). Guideline on unexplained infertility, 2023.
- National Institute for Health and Care Excellence (NICE). Fertility problems: assessment and treatment. NICE guideline NG257, 2026.
- Indian Council of Medical Research (ICMR). Standard Treatment Workflow: Female Infertility.
- Misra A, et al. Consensus statement for diagnosis of obesity, abdominal obesity and the metabolic syndrome for Asian Indians and recommendations for physical activity, medical and surgical management. Journal of the Association of Physicians of India, 2009;57:163–170.
- Practice Committee of the American Society for Reproductive Medicine. Evidence-based treatments for couples with unexplained infertility: a guideline. Fertility and Sterility, 2020.

This page offers general information and does not replace a consultation; please see a doctor for advice on your own situation.
`,
    schemaJson: `
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": "https://drdharnagupta.com/answers/normal-reports-but-not-conceiving/#webpage",
      "url": "https://drdharnagupta.com/answers/normal-reports-but-not-conceiving/",
      "name": "Why am I not conceiving when all my reports are normal?",
      "headline": "Why am I not conceiving when all my reports are normal?",
      "description": "All reports normal but no pregnancy? Understand unexplained infertility, what routine tests miss and the step-wise treatment options for Indian couples.",
      "inLanguage": "en-IN",
      "lastReviewed": "2026-12-15",
      "dateModified": "2026-12-15",
      "about": {
        "@type": "MedicalCondition",
        "name": "Unexplained infertility"
      },
      "author": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "reviewedBy": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "publisher": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic",
        "url": "https://drdharnagupta.com/"
      },
      "mainEntity": {
        "@id": "https://drdharnagupta.com/answers/normal-reports-but-not-conceiving/#faq"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://drdharnagupta.com/answers/normal-reports-but-not-conceiving/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is unexplained infertility curable?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many couples conceive, either naturally or with treatment, so the outlook is often good. The word cure is not quite right because no single cause is removed. Success depends mostly on the woman's age and how long the couple has been trying, and your specialist can estimate your chance after reviewing the details."
          }
        },
        {
          "@type": "Question",
          "name": "Does a normal HSG mean my tubes are working?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A normal HSG shows that the tubes are open and the cavity is regular. It does not prove that the tubes move and pick up the egg properly. Disease at the tube ends or adhesions outside the tubes can be missed, which is why laparoscopy is considered in selected women."
          }
        },
        {
          "@type": "Question",
          "name": "How long should we wait before IVF if everything is normal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Guidelines suggest continuing to try for up to two years of total infertility before IVF in younger couples. Over 35, or with a long history, we move faster and may recommend IVF after fewer failed attempts at IUI or earlier still, depending on your tests."
          }
        },
        {
          "@type": "Question",
          "name": "Is laparoscopy needed when all reports are normal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not routinely. We consider it if you have pelvic pain, painful periods, a past pelvic infection, previous surgery or if treatment has failed. Laparoscopy lets us see and treat endometriosis and adhesions, but it is a surgery under anaesthesia and is used only when it is likely to help."
          }
        },
        {
          "@type": "Question",
          "name": "Can an earlier abortion or termination cause this?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A safely managed abortion rarely harms later fertility. Infection after an unsafe procedure, or heavy curettage causing uterine scarring, can. If you had either, tell your doctor, because a hysteroscopy can look for scarring inside the uterus. Be open about any past procedure, as this helps the doctor choose tests."
          }
        },
        {
          "@type": "Question",
          "name": "Should we change doctors if no cause is found?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. Ask your doctor for a clear plan with timelines and steps. A second opinion is reasonable when treatment is not moving forward or you want an explanation of the options, and a good doctor will welcome it. Bring all reports to any new doctor."
          }
        }
      ]
    },
    {
      "@type": "Physician",
      "name": "Dr. Dharna Gupta",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "description": "Obstetrician, gynaecologist, laparoscopic and robotic surgeon and infertility specialist. MBBS, DGO, DNB, FICOG, FMAS.",
      "url": "https://drdharnagupta.com/about-us/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "worksFor": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic"
      },
      "@id": "https://drdharnagupta.com/#physician"
    },
    {
      "@type": "MedicalClinic",
      "name": "Women Care Clinic",
      "url": "https://drdharnagupta.com/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka",
        "addressLocality": "New Delhi",
        "postalCode": "110075",
        "addressCountry": "IN"
      },
      "openingHours": "Mo,Tu,We,Th,Sa 18:30-20:30",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "@id": "https://drdharnagupta.com/#clinic"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://drdharnagupta.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Answers",
          "item": "https://drdharnagupta.com/answers/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Why am I not conceiving when all my reports are normal?",
          "item": "https://drdharnagupta.com/answers/normal-reports-but-not-conceiving/"
        }
      ]
    }
  ]
}
`,
  },
  {
    slug: "iui-vs-ivf",
    title: "IUI or IVF: which treatment is right for us?",
    metaTitle: "IUI vs IVF: How to Choose the Right Fertility Treatment",
    description: "IUI or IVF? Compare how each works, who suits which, success per cycle, risks and how many IUI cycles to try before moving on to IVF in India.",
    keyword: "IUI vs IVF",
    category: "Fertility",
    topic: "Intrauterine insemination and in vitro fertilisation",
    topicType: "MedicalProcedure",
    icon: "seed",
    published: "2026-12-04",
    updated: "2026-12-15",
    readMins: 7,
    body: `
# IUI or IVF: which treatment is right for us?

## Quick Answer

The choice between IUI and IVF depends on your tubes, sperm count and age. IUI places washed sperm into the uterus at ovulation and suits couples with open tubes and adequate sperm. IVF fertilises eggs in the laboratory and suits blocked tubes, severe male factor, advanced age or repeated IUI failure. IVF gives higher success per cycle, and IUI is simpler and cheaper.

> **Key Points**
> - IUI needs at least one open tube and a reasonable number of moving sperm after washing.
> - IVF, with or without ICSI, bypasses the tubes and can overcome low sperm counts.
> - UK registry data (HFEA, 2022) show about one live birth for every three embryos transferred under 35, falling to about one in ten at 40 to 42. Results vary between clinics and countries.
> - IUI with ovarian stimulation carries a risk of twins or triplets, which we keep low by monitoring.
> - Most couples are advised to try a limited number of IUI cycles, usually three, before moving on.

## What is the difference between IUI and IVF?

In IUI, which stands for intrauterine insemination, the husband's sperm is washed and concentrated, then placed in the uterus through a thin tube at the time of ovulation. Fertilisation still happens inside the woman's body. In IVF, eggs are collected from the ovaries after stimulation and fertilised in the laboratory, and one or two embryos are transferred to the uterus. In ICSI, a single sperm is injected into each egg. Our [infertility treatment services](/services/infertility-treatment-in-delhi/) include both routes, and the choice follows your tests.

| Feature | IUI | IVF or ICSI |
|---|---|---|
| Where fertilisation happens | Inside the body | In the laboratory |
| Tubes must be open | Yes, at least one | No |
| Sperm requirement | Adequate count after washing | Works with very low counts |
| Medicines | Tablets or small injections | Daily injections for about 10 days |
| Procedure | Short, no anaesthesia | Egg collection under sedation |
| Success per cycle | Lower | Higher |
| Cost | Lower | Several times higher |

## Who is suitable for IUI?

IUI suits women with open tubes, mild male factor, ovulation problems that are being treated, cervical mucus problems or unexplained infertility in younger couples. It also helps when intercourse is difficult. It does not help blocked tubes, severe sperm abnormality or very low ovarian reserve. Per-cycle success in suitable couples is often quoted at around 8 to 15 percent, and it is better with gentle stimulation than without. We do not advise unlimited cycles.

## When is IVF or ICSI the better choice?

IVF is advised for blocked or damaged tubes, severe male factor, advanced maternal age, low ovarian reserve, endometriosis that has not responded to surgery, and when three or four good IUI cycles have not worked. From 35 onwards, and especially after 38, each month matters, so we may advise IVF without IUI. The price of faster results is higher cost and a more demanding schedule of scans, injections and procedures.

## What are the risks and side effects of each?

IUI with stimulation can produce more than one follicle, so twins or higher multiples are possible, and we monitor with scans to cancel a cycle if too many follicles develop. IVF carries the risk of ovarian hyperstimulation syndrome, which causes bloating and fluid collection and is uncommon with modern protocols, along with small risks from egg collection and anaesthesia. IVF babies are mostly healthy. Twin pregnancies carry the highest risk of preterm birth, which is why single embryo transfer is encouraged where suitable. Even single IVF pregnancies have a slightly higher chance of preterm birth, so we monitor them carefully.

## How many IUI cycles should we try before moving to IVF?

For most couples we plan up to three cycles, since most IUI pregnancies happen in the first three or four cycles. If the woman is 35 or older, or if there is mild male factor along with other findings, we may stop after one or two. If you want to understand the money side first, see [infertility treatment cost in Delhi](/answers/infertility-treatment-cost-delhi/). Couples who prefer not to jump to IVF should ask for this step-wise plan at the first visit.

## From the Clinic: a case example

A 36-year-old teacher and her 39-year-old husband had been trying for about three years. Her HSG showed both tubes blocked at the ends, and his semen analysis was normal. IUI could not help because the sperm had no path to the egg. There was no fluid collection in the tubes on scan, so after counselling we proceeded directly to IVF. The first transfer did not result in pregnancy, and the second, using a frozen embryo, did. The lesson was that choosing the right treatment first saved them months of unsuccessful cycles. Details changed to protect patient privacy.

## When to See a Doctor

Consult before starting any treatment so that tubes, sperm and ovarian reserve are known. During a cycle, seek same-day care for severe abdominal pain, rapid abdominal swelling, breathlessness, fever or heavy bleeding, since these may indicate hyperstimulation or infection.

## Doctor's Note

Couples often ask me which is better. I explain that neither is better in general, only better for them, and that the report decides it. I would rather start a couple on the right treatment at the right age than begin with the cheaper option and lose a year.

## FAQs

### Where can I find a doctor who provides infertility evaluation and treatment without immediately recommending IVF?

Ask at the first consultation whether the doctor offers a graded plan: tests, then ovulation induction, then IUI, then IVF only if needed. A doctor who explains why a step is chosen, and when you would stop it, is working in your interest. Request the plan in writing.

### Is IUI painful?

Most women feel mild cramps like a Pap smear, lasting a few minutes. It takes about 10 minutes, needs no anaesthesia, and you can resume normal activity the same day. Rest in bed is not required after the procedure. Mild cramping afterwards usually settles within a few hours.

### When can I take a pregnancy test after IUI or embryo transfer?

A blood test is reliable about 14 days after IUI or on the day advised after embryo transfer. Home urine tests done earlier can be falsely negative or show trigger injection hormone that is still in the body, causing needless anxiety.

### Can IUI be done if I have PCOS?

Yes, if the tubes are open and the husband's sperm is adequate. We first induce ovulation, often with tablets, and monitor the response by scan. IUI is added if timed intercourse alone has not worked after a few cycles. Gentle stimulation lowers the risk of twins.

### Are babies born through IVF healthy?

Most are healthy. Studies find a slightly higher risk of preterm birth and low birth weight, partly because IVF raises the chance of twins, though single IVF pregnancies also carry a slightly higher risk. Transferring a single embryo lowers this risk, and long-term follow-up studies of IVF children are reassuring so far.

### How many embryos should be transferred in IVF?

The aim is a healthy single baby, so we usually advise one embryo for younger women with good quality embryos. Two may be considered at an older age or after repeated failures, after discussing the risk of twins. The final decision is made with you.

## Consult Dr. Dharna Gupta

To discuss which option fits your reports, [arrange a fertility treatment consultation](/contact/) at Women Care Clinic, F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi. Consultation hours are Monday to Saturday, 6:30 PM to 8:30 PM, except Friday. Call +91 95821 65964 to confirm.

## Related reading

- [How long to try before seeing an infertility doctor](/answers/when-to-see-infertility-specialist/)
- [Infertility tests: what is checked and why](/answers/infertility-tests-for-couples/)
- [Not conceiving with normal reports: causes and next steps](/answers/normal-reports-but-not-conceiving/)
- [What makes a pregnancy high risk and how it is managed](/answers/high-risk-pregnancy/)
- [Fertility treatment options for women in Dwarka](/blog/infertility-treatment-options-for-women-in-dwarka-delhi/)

## References

- National Institute for Health and Care Excellence (NICE). Fertility problems: assessment and treatment. NICE guideline NG257, 2026.
- Indian Council of Medical Research (ICMR). Standard Treatment Workflow: Female Infertility.
- European Society of Human Reproduction and Embryology (ESHRE). Guideline on unexplained infertility, 2023.
- Human Fertilisation and Embryology Authority (HFEA). Fertility treatment 2022: preliminary trends and figures, UK.
- World Health Organization. Infertility: key facts, 2023.

This page offers general information and does not replace a consultation; please see a doctor for advice on your own situation.
`,
    schemaJson: `
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": "https://drdharnagupta.com/answers/iui-vs-ivf/#webpage",
      "url": "https://drdharnagupta.com/answers/iui-vs-ivf/",
      "name": "IUI or IVF: which treatment is right for us?",
      "headline": "IUI or IVF: which treatment is right for us?",
      "description": "IUI or IVF? Compare how each works, who suits which, success per cycle, risks and how many IUI cycles to try before moving on to IVF in India.",
      "inLanguage": "en-IN",
      "lastReviewed": "2026-12-15",
      "dateModified": "2026-12-15",
      "about": {
        "@type": "MedicalProcedure",
        "name": "Infertility treatment"
      },
      "author": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "reviewedBy": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "publisher": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic",
        "url": "https://drdharnagupta.com/"
      },
      "mainEntity": {
        "@id": "https://drdharnagupta.com/answers/iui-vs-ivf/#faq"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://drdharnagupta.com/answers/iui-vs-ivf/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where can I find a doctor who provides infertility evaluation and treatment without immediately recommending IVF?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ask at the first consultation whether the doctor offers a graded plan: tests, then ovulation induction, then IUI, then IVF only if needed. A doctor who explains why a step is chosen, and when you would stop it, is working in your interest. Request the plan in writing."
          }
        },
        {
          "@type": "Question",
          "name": "Is IUI painful?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most women feel mild cramps like a Pap smear, lasting a few minutes. It takes about 10 minutes, needs no anaesthesia, and you can resume normal activity the same day. Rest in bed is not required after the procedure. Mild cramping afterwards usually settles within a few hours."
          }
        },
        {
          "@type": "Question",
          "name": "When can I take a pregnancy test after IUI or embryo transfer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A blood test is reliable about 14 days after IUI or on the day advised after embryo transfer. Home urine tests done earlier can be falsely negative or show trigger injection hormone that is still in the body, causing needless anxiety."
          }
        },
        {
          "@type": "Question",
          "name": "Can IUI be done if I have PCOS?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, if the tubes are open and the husband's sperm is adequate. We first induce ovulation, often with tablets, and monitor the response by scan. IUI is added if timed intercourse alone has not worked after a few cycles. Gentle stimulation lowers the risk of twins."
          }
        },
        {
          "@type": "Question",
          "name": "Are babies born through IVF healthy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most are healthy. Studies find a slightly higher risk of preterm birth and low birth weight, partly because IVF raises the chance of twins, though single IVF pregnancies also carry a slightly higher risk. Transferring a single embryo lowers this risk, and long-term follow-up studies of IVF children are reassuring so far."
          }
        },
        {
          "@type": "Question",
          "name": "How many embryos should be transferred in IVF?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The aim is a healthy single baby, so we usually advise one embryo for younger women with good quality embryos. Two may be considered at an older age or after repeated failures, after discussing the risk of twins. The final decision is made with you."
          }
        }
      ]
    },
    {
      "@type": "Physician",
      "name": "Dr. Dharna Gupta",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "description": "Obstetrician, gynaecologist, laparoscopic and robotic surgeon and infertility specialist. MBBS, DGO, DNB, FICOG, FMAS.",
      "url": "https://drdharnagupta.com/about-us/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "worksFor": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic"
      },
      "@id": "https://drdharnagupta.com/#physician"
    },
    {
      "@type": "MedicalClinic",
      "name": "Women Care Clinic",
      "url": "https://drdharnagupta.com/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka",
        "addressLocality": "New Delhi",
        "postalCode": "110075",
        "addressCountry": "IN"
      },
      "openingHours": "Mo,Tu,We,Th,Sa 18:30-20:30",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "@id": "https://drdharnagupta.com/#clinic"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://drdharnagupta.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Answers",
          "item": "https://drdharnagupta.com/answers/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IUI or IVF: which treatment is right for us?",
          "item": "https://drdharnagupta.com/answers/iui-vs-ivf/"
        }
      ]
    }
  ]
}
`,
  },
  {
    slug: "infertility-treatment-cost-delhi",
    title: "How much does infertility treatment cost in Delhi?",
    metaTitle: "Infertility Treatment Cost in Delhi: IUI and IVF Ranges",
    description: "Approximate costs of fertility tests, ovulation induction, IUI and IVF in Delhi, what drives the price, insurance, and how to plan with a written estimate.",
    keyword: "infertility treatment cost in Delhi",
    category: "Fertility",
    topic: "Infertility treatment",
    topicType: "MedicalProcedure",
    icon: "rupee",
    published: "2026-12-05",
    updated: "2026-12-15",
    readMins: 7,
    body: `
# How much does infertility treatment cost in Delhi?

## Quick Answer

Infertility treatment cost in Delhi varies widely. As a general market guide, basic fertility tests cost approximately ₹6,000 to ₹20,000, one IUI cycle approximately ₹8,000 to ₹25,000, and one IVF or ICSI cycle approximately ₹1.2 lakh to ₹2.5 lakh at private centres, with medicines sometimes charged extra. Medicines, number of cycles and your diagnosis decide the final figure.

> **Key Points**
> - Figures on this page are approximate market ranges, not a price list. The final cost depends on consultation and the treatment chosen.
> - Many couples need only tests, ovulation induction or timed intercourse, which cost far less than IVF.
> - IVF packages differ in what they include, so ask what medicines, scans, freezing and transfer are covered.
> - Most Indian health insurance policies exclude infertility treatment under a standard IRDAI exclusion, so check your policy before you begin.
> - A written, stage-wise estimate at the first visit prevents surprises.

## How much do the initial fertility tests cost in Delhi?

The basic work-up usually includes semen analysis, AMH, thyroid and prolactin tests, a transvaginal scan and, for the wife, an HSG. Together these come to about ₹6,000 to ₹20,000, depending on the laboratory and which tests are needed. Not every couple needs every test. The list and the reason for each are explained in [which fertility tests couples need and when](/answers/infertility-tests-for-couples/), and a sensible doctor orders them in stages. Our [infertility care at Women Care Clinic](/services/infertility-treatment-in-delhi/) follows the same staged approach.

## What does ovulation induction or IUI cost?

Ovulation induction with tablets and cycle monitoring by scan is the least expensive treatment, with a monthly cost of about ₹3,000 to ₹10,000, rising if injections are needed. An IUI cycle, which adds sperm preparation and the insemination itself, falls at about ₹8,000 to ₹25,000 per cycle. Most couples who get pregnant with IUI do so within three or four cycles, so the total depends on how many are needed.

## What does one IVF or ICSI cycle cost in Delhi?

At private centres in Delhi NCR a single fresh IVF or ICSI cycle usually costs approximately ₹1.2 lakh to ₹2.5 lakh. Some centres quote this without injections, which can add roughly ₹50,000 to ₹80,000 depending on the dose and brand. Freezing spare embryos, later frozen embryo transfers, genetic testing and annual storage are generally charged separately. Because many couples need more than one transfer, ask about the cost of a full course, not one step.

| Stage | Approximate range | What it usually covers |
|---|---|---|
| Basic tests for the couple | ₹6,000 to ₹20,000 | Semen analysis, hormones, scan, HSG |
| Ovulation induction cycle | ₹3,000 to ₹10,000 | Tablets or injections, follicle scans |
| IUI cycle | ₹8,000 to ₹25,000 | Monitoring, sperm preparation, insemination |
| IVF or ICSI cycle | ₹1.2 lakh to ₹2.5 lakh | Stimulation monitoring, egg collection, lab work, transfer |
| Embryo freezing and later transfer | Charged separately | Freezing, storage, thaw and transfer |

## What makes the cost go up or down?

Age and ovarian reserve matter most. A woman with low AMH may need higher doses of injections, which raises the cost. Male factor requiring ICSI, a need for surgical sperm retrieval, treatment of a polyp, fibroid or endometriosis before IVF, and the number of cycles all add up. Hospital category, laboratory facilities and city location also influence rates. Treating a thyroid or sugar problem first costs little and often improves results.

## How can we plan the cost sensibly?

Ask for a stage-wise written estimate, including what is excluded. Begin with the least invasive treatment that fits your tests, and understand when it will be stopped, since this prevents repeated cycles with little chance of success. [Choosing between IUI and IVF](/answers/iui-vs-ivf/) sets out when each is worth the cost. Be wary of add-ons that carry a large price but have limited evidence of benefit, and ask your doctor to explain their purpose. Check whether your insurer or employer covers any part.

## From the Clinic: a case example

A 29-year-old woman with PCOS and her husband came after being advised IVF straight away. Her tubes were open on HSG and his semen report was normal. Her main problem was irregular ovulation. We treated that with ovulation induction and scan monitoring, and she conceived in the third cycle. The family spent only a small fraction of what an IVF cycle would have cost. The lesson was that the diagnosis, not the budget, should decide the treatment, and that the right diagnosis is often the cheaper one. Details changed to protect patient privacy.

## When to See a Doctor

See a doctor before deciding on a package, so that the plan rests on your own reports. Seek same-day care during any treatment for severe abdominal pain, rapid abdominal swelling, breathlessness, fever or heavy bleeding.

## Doctor's Note

Cost is a legitimate concern, and I never think less of a couple for raising it first. I would rather spend an hour explaining the options and what each costs than see a family borrow money for a treatment they may not need. Ask for the estimate in writing.

## FAQs

### Where can couples get infertility treatment in Dwarka?

Dwarka and West Delhi have several private clinics and hospitals, and government and teaching hospitals in Delhi also offer services with longer waits. Women Care Clinic lists ovulation induction, IUI, HSG, TVS, folliculometry and IVF-ICSI under its infertility treatment services. Choose the setting that matches your diagnosis and budget.

### Is infertility treatment covered by health insurance in India?

Most policies do not cover it. IRDAI's standard exclusion list includes infertility treatment, including IUI and IVF. A few insurers offer special plans or add-ons, and some employer group policies include limited cover, so read your policy wording and ask the insurer in writing. Surgery for a disease such as a fibroid, endometriosis or a polyp may be covered when it treats that condition, but claims made only for fertility are often refused. Ask us for clear medical records if your claim is questioned.

### Do cheaper IVF packages mean poorer results?

Not necessarily, but compare the details. Ask about the laboratory, the embryologist's experience, the clinic's own live-birth rate per transfer, and what is excluded. A low headline price that leaves out medicines, freezing or repeated scans may end up costing the same.

### Do frozen embryo transfers cost extra?

Usually yes. Freezing, annual storage and each later transfer are charged separately from the fresh cycle, although a frozen transfer costs much less than a new stimulation. Ask the clinic for a clear schedule of these charges before you begin.

### Is it worth starting treatment before saving the full amount?

Age can matter more than a few months of saving, particularly above 35. Simple treatment can begin while you plan finances for later steps. Discuss the timeline with your doctor so that delay does not reduce your chances. Ask whether a staged plan fits your budget.

### Do medicines for IVF cost a lot?

They can. Stimulation injections are priced by dose and brand and may form a large share of the bill. Your doctor can choose a protocol that balances effectiveness with cost, and women with good reserve often need lower doses. Generic and branded options can differ in price.

## Consult Dr. Dharna Gupta

For a plan and a written estimate based on your own reports, [make an appointment for infertility counselling](/contact/) at Women Care Clinic, F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi. Consultation hours are Monday to Saturday, 6:30 PM to 8:30 PM, except Friday. Call +91 95821 65964 to confirm.

## Related reading

- [Age-based timelines for seeing a fertility specialist](/answers/when-to-see-infertility-specialist/)
- [Unexplained infertility when every report is normal](/answers/normal-reports-but-not-conceiving/)
- [Tests to get before planning a pregnancy](/answers/tests-before-planning-pregnancy/)
- [Infertility treatment choices for women in Delhi](/blog/infertility-treatment-options-for-women-in-dwarka-delhi/)

## References

- Insurance Regulatory and Development Authority of India (IRDAI). Guidelines on Standardization of Exclusions in Health Insurance Contracts, 2019, amended 2020. Exclusion Code Excl17.
- World Health Organization. Infertility: key facts, 2023.
- European Society of Human Reproduction and Embryology (ESHRE). Guideline on unexplained infertility, 2023.

This page offers general information and does not replace a consultation; please see a doctor for advice on your own situation.
`,
    schemaJson: `
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": "https://drdharnagupta.com/answers/infertility-treatment-cost-delhi/#webpage",
      "url": "https://drdharnagupta.com/answers/infertility-treatment-cost-delhi/",
      "name": "How much does infertility treatment cost in Delhi?",
      "headline": "How much does infertility treatment cost in Delhi?",
      "description": "Approximate costs of fertility tests, ovulation induction, IUI and IVF in Delhi, what drives the price, insurance, and how to plan with a written estimate.",
      "inLanguage": "en-IN",
      "lastReviewed": "2026-12-15",
      "dateModified": "2026-12-15",
      "about": {
        "@type": "MedicalProcedure",
        "name": "Infertility treatment cost"
      },
      "author": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "reviewedBy": {
        "@type": "Physician",
        "name": "Dr. Dharna Gupta"
      },
      "publisher": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic",
        "url": "https://drdharnagupta.com/"
      },
      "mainEntity": {
        "@id": "https://drdharnagupta.com/answers/infertility-treatment-cost-delhi/#faq"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://drdharnagupta.com/answers/infertility-treatment-cost-delhi/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where can couples get infertility treatment in Dwarka?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dwarka and West Delhi have several private clinics and hospitals, and government and teaching hospitals in Delhi also offer services with longer waits. Women Care Clinic lists ovulation induction, IUI, HSG, TVS, folliculometry and IVF-ICSI under its infertility treatment services. Choose the setting that matches your diagnosis and budget."
          }
        },
        {
          "@type": "Question",
          "name": "Is infertility treatment covered by health insurance in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most policies do not cover it. IRDAI's standard exclusion list includes infertility treatment, including IUI and IVF. A few insurers offer special plans or add-ons, and some employer group policies include limited cover, so read your policy wording and ask the insurer in writing. Surgery for a disease such as a fibroid, endometriosis or a polyp may be covered when it treats that condition, but claims made only for fertility are often refused. Ask us for clear medical records if your claim is questioned."
          }
        },
        {
          "@type": "Question",
          "name": "Do cheaper IVF packages mean poorer results?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily, but compare the details. Ask about the laboratory, the embryologist's experience, the clinic's own live-birth rate per transfer, and what is excluded. A low headline price that leaves out medicines, freezing or repeated scans may end up costing the same."
          }
        },
        {
          "@type": "Question",
          "name": "Do frozen embryo transfers cost extra?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually yes. Freezing, annual storage and each later transfer are charged separately from the fresh cycle, although a frozen transfer costs much less than a new stimulation. Ask the clinic for a clear schedule of these charges before you begin."
          }
        },
        {
          "@type": "Question",
          "name": "Is it worth starting treatment before saving the full amount?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Age can matter more than a few months of saving, particularly above 35. Simple treatment can begin while you plan finances for later steps. Discuss the timeline with your doctor so that delay does not reduce your chances. Ask whether a staged plan fits your budget."
          }
        },
        {
          "@type": "Question",
          "name": "Do medicines for IVF cost a lot?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "They can. Stimulation injections are priced by dose and brand and may form a large share of the bill. Your doctor can choose a protocol that balances effectiveness with cost, and women with good reserve often need lower doses. Generic and branded options can differ in price."
          }
        }
      ]
    },
    {
      "@type": "Physician",
      "name": "Dr. Dharna Gupta",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "description": "Obstetrician, gynaecologist, laparoscopic and robotic surgeon and infertility specialist. MBBS, DGO, DNB, FICOG, FMAS.",
      "url": "https://drdharnagupta.com/about-us/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "worksFor": {
        "@type": "MedicalClinic",
        "name": "Women Care Clinic"
      },
      "@id": "https://drdharnagupta.com/#physician"
    },
    {
      "@type": "MedicalClinic",
      "name": "Women Care Clinic",
      "url": "https://drdharnagupta.com/",
      "telephone": "+91 95821 65964",
      "email": "drdharna.gupta@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "F 10, 1st Floor, Manish Global Mall, Sector 22, Dwarka",
        "addressLocality": "New Delhi",
        "postalCode": "110075",
        "addressCountry": "IN"
      },
      "openingHours": "Mo,Tu,We,Th,Sa 18:30-20:30",
      "medicalSpecialty": [
        "Obstetrics",
        "Gynecologic"
      ],
      "@id": "https://drdharnagupta.com/#clinic"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://drdharnagupta.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Answers",
          "item": "https://drdharnagupta.com/answers/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "How much does infertility treatment cost in Delhi?",
          "item": "https://drdharnagupta.com/answers/infertility-treatment-cost-delhi/"
        }
      ]
    }
  ]
}
`,
  }
];

export function answerBySlug(slug: string): AnswerArticle | undefined {
  return answers.find((answer) => answer.slug === slug);
}
