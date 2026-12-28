/* ============================================================
   South Korea — university records
   Figures come from the official pages listed in `sources`.
   Unconfirmed fields are null and render as
   "Not confirmed — check official source".
   ============================================================ */
window.UNIPATH.universities.push(
{
  id: 'seoul-national-university',
  "verification": {
    "level": "partial",
    "checked": [],
    "unconfirmed": [
      "Historical scholarship reference: the SNU Before Application page says last updated in 2018. It does not confirm 2027 award amounts, eligible routes, renewal conditions or the applicable embassy deadline. Retained figures describe that reference, not confirmed Fall 2027 funding; no scholarship is deducted from the budget."
    ]
  },
  name: 'Seoul National University',
  shortName: 'SNU',
  country: 'kr',
  city: 'Seoul',
  region: 'Gwanak, Seoul',
  founded: 1946,
  type: 'National research university',
  brand: { c1: '#003876', c2: '#001c3b', initials: 'SNU' },
  description: 'Korea\'s flagship national university and the hardest domestic admission in the country — but the international track accepts either Korean or English proficiency, which opens a door that the Korean-language entrance exam does not.',
  englishTaught: null,
  languageOfInstruction: 'Korean, with English-taught courses in many departments',
  programs: ['engineering','computer-science','business','economics','social-sciences','humanities','biology','mathematics','law','medicine','arts','education'],
  englishTaughtPrograms: [],
  programNote: 'SNU teaches across every major field. Departments differ in how much English-medium teaching they offer, and SNU warns that weak Korean can count against you in some departments. SNU advises that most courses are in Korean and that students may not be able to complete the credits needed to graduate without Korean-taught courses, so no field is listed as fully English-taught.',
  links: {
    website: 'https://en.snu.ac.kr/',
    admissions: 'https://en.snu.ac.kr/admission',
    internationalAdmissions: 'https://en.snu.ac.kr/admission/undergraduate/application',
    applicationPortal: 'https://en.snu.ac.kr/admission/undergraduate/application',
    scholarships: 'https://en.snu.ac.kr/admission/undergraduate/scholarships/before_admission',
    financialAid: 'https://en.snu.ac.kr/admission/undergraduate/scholarships/before_admission',
    programs: 'https://en.snu.ac.kr/academics/programs/undergraduate',
    cost: 'https://en.snu.ac.kr/admission'
  },
  admissions: {
    platforms: ['SNU online application'],
    deadlines: [
      { name: 'Spring 2027 — online application', kind: 'intake', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-07-09', date: '6–9 July 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Closes at 17:00 KST. After the deadline the form, personal statement and study plan cannot be edited and the fee cannot be paid; email, fax and post are not accepted.', status: 'confirmed', source: 'https://en.snu.ac.kr/admission/undergraduate/application', verified: '2026-09-24', note: null },
      { name: 'Spring 2027 — recommendation letters', kind: 'documents', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-07-10', date: '10 July 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'Applicants whose referees submit online', conditions: 'Referees must submit online by 17:00 KST.', status: 'confirmed', source: 'https://en.snu.ac.kr/admission/undergraduate/application', verified: '2026-09-24', note: null },
      { name: 'Spring 2027 — preliminary decisions', kind: 'decision', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-16', date: '16 October 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'Applicants', conditions: 'Announced after 17:00 KST.', status: 'confirmed', source: 'https://en.snu.ac.kr/admission/undergraduate/application', verified: '2026-09-24', note: null },
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: false, waiver: 'Application fees are non-exemptible.', note: 'Non-refundable.' },
    documents: ['Academic transcripts', 'Proof of Korean OR English proficiency', 'Study plan'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['SNU warns that in some departments, failing to demonstrate Korean proficiency may adversely affect your candidacy — even though English proficiency satisfies the formal language requirement.']
  },
  english: {
    ielts: { min: 6.0, recommended: null, note: 'IELTS 6.0 or higher satisfies the English route.' },
    toefl: { min: 80, recommended: null, note: 'TOEFL iBT 80 or higher. MyBestScore is accepted and the Home Edition is accepted; TOEFL ITP is not accepted.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    waiver: 'You may satisfy the language requirement with Korean instead: TOPIK level 3 or higher.',
    note: 'SNU requires proof of EITHER Korean proficiency (TOPIK level 3+) OR English proficiency (TOEFL iBT 80 / TEPS 551 / IELTS 6.0 or higher).'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Not confirmed on the pages consulted — check the current admission guide PDF.' },
    act: { policy: null, note: 'Not confirmed on the pages consulted.' },
    otherTests: 'TEPS 551 is accepted as an alternative English test.',
    internationalQualifications: null
  },
  costs: {
    breakdown: { published: false },
    academicYear: null,
    currency: 'KRW',
    headline: null,
    items: [],
    totalText: null,
    note: 'SNU\'s undergraduate tuition figures were not captured from an official page during verification. As a national university, SNU\'s fees are well below private Korean universities. Check the official admissions site for current figures.'
  },
  scholarships: {
    "fullRide": {
      "available": true,
      "internationalEligible": true,
      "basis": "merit",
      "covers": {
        "tuition": true,
        "housing": false,
        "meals": false,
        "insurance": false,
        "books": false,
        "stipend": true
      },
      "renewable": true,
      "competitiveness": "The Global Korea Scholarship is a national government competition — one of the most competitive scholarships in Asia, screened first by Korean embassies and finally by the National Institute for International Education.",
      "howToApply": "Apply through a Korean embassy by the September deadline. The embassy runs initial screening; NIIED makes the final selection.",
      "note": "Historical scholarship reference: the SNU Before Application page says last updated in 2018. It does not confirm 2027 award amounts, eligible routes, renewal conditions or the applicable embassy deadline. Retained figures describe that reference, not confirmed Fall 2027 funding; no scholarship is deducted from the budget.",
      "status": "not-confirmed",
      "source": "https://en.snu.ac.kr/admission/undergraduate/scholarships/before_admission",
      "verified": "2026-11-18",
      "guaranteed": false
    },
    "merit": [
      {
        "name": "Global Korea Scholarship (GKS)",
        "amount": "Full tuition exemption for 8 semesters, KRW 1,200,000/month living allowance, one economy round-trip airfare, one year of Korean language training",
        "eligibility": "International applicants for SNU undergraduate programmes",
        "deadline": "September",
        "application": "Through a Korean embassy — embassy screening, then final selection by NIIED",
        "renewable": true,
        "note": "Historical scholarship reference: the SNU Before Application page says last updated in 2018. It does not confirm 2027 award amounts, eligible routes, renewal conditions or the applicable embassy deadline. Retained figures describe that reference, not confirmed Fall 2027 funding; no scholarship is deducted from the budget.",
        "status": "not-confirmed"
      },
      {
        "name": "Global Talent Scholarship",
        "amount": "Covers the tuition fee and living costs partially",
        "eligibility": "Selected admitted students",
        "deadline": null,
        "application": "Awarded on selection at admission",
        "renewable": null,
        "note": "Historical scholarship reference: the SNU Before Application page says last updated in 2018. It does not confirm 2027 award amounts, eligible routes, renewal conditions or the applicable embassy deadline. Retained figures describe that reference, not confirmed Fall 2027 funding; no scholarship is deducted from the budget.",
        "status": "not-confirmed"
      },
      {
        "name": "SNU university scholarship (after first semester)",
        "amount": "Exempts the whole or a partial amount of tuition fees",
        "eligibility": "Students who have completed one semester successfully",
        "deadline": null,
        "application": "Apply after completing one semester",
        "renewable": null,
        "note": "Historical scholarship reference: the SNU Before Application page says last updated in 2018. It does not confirm 2027 award amounts, eligible routes, renewal conditions or the applicable embassy deadline. Retained figures describe that reference, not confirmed Fall 2027 funding; no scholarship is deducted from the budget.",
        "status": "not-confirmed",
        "firstYearEligible": false
      },
      {
        "name": "Overseas Koreans Scholarship",
        "amount": "Full tuition exemption for up to 8 semesters (conditions apply), KRW 900,000/month for up to 8 semesters, one economy round-trip airfare, 6 months of language training fees, and medical insurance",
        "eligibility": "Overseas Korean students",
        "deadline": "February or March, roughly a one-month recruitment window",
        "application": "Through Korean embassies, then review by the Overseas Koreans Foundation",
        "renewable": true,
        "note": "Historical scholarship reference: the SNU Before Application page says last updated in 2018. It does not confirm 2027 award amounts, eligible routes, renewal conditions or the applicable embassy deadline. Retained figures describe that reference, not confirmed Fall 2027 funding; no scholarship is deducted from the budget.",
        "status": "not-confirmed"
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "SNU's published international awards are merit-based or government-funded rather than need-assessed."
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Scholarships before admission (undergraduate)', url: 'https://en.snu.ac.kr/admission/undergraduate/scholarships/before_admission' },
    { label: 'Undergraduate application', url: 'https://en.snu.ac.kr/admission/undergraduate/application' },
    { label: 'Admissions FAQ', url: 'https://en.snu.ac.kr/admission/overview/faq/admission' },
    { label: 'Undergraduate admissions FAQ', url: 'https://en.snu.ac.kr/admission/overview/faq/admission' }
  ],
  lastVerified: '2026-09-19'
},

{
  id: 'kaist',
  name: 'Korea Advanced Institute of Science and Technology',
  shortName: 'KAIST',
  country: 'kr',
  city: 'Daejeon',
  region: 'Daejeon',
  founded: 1971,
  type: 'National research university (science and technology)',
  brand: { c1: '#004191', c2: '#00214a', initials: 'KAIST' },
  description: "A science and technology university in Daejeon offering admitted international undergraduates tuition support, KRW 350,000 per month and medical insurance under its scholarship rules.",
  englishTaught: true,
  languageOfInstruction: 'English (most undergraduate courses are taught in English by policy)',
  programs: ['engineering','computer-science','mathematics','biology','business'],
  englishTaughtPrograms: ['engineering','computer-science','mathematics','biology','business'],
  programNote: "Everyone enters without a major and chooses a department in the second year, with no extra requirements. The 2027 guide lists natural and life sciences, engineering, computing, AI, and Business and Technology Management. There is no transfer admission: students from another university start as freshmen.",
  links: {
    website: 'https://www.kaist.ac.kr/en/',
    admissions: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
    internationalAdmissions: 'https://admission.kaist.ac.kr/intl-undergraduate',
    applicationPortal: 'https://univapply.kaist.ac.kr/interapply/',
    scholarships: 'https://www.kaist.ac.kr/en/html/edu/03100502.html',
    financialAid: 'https://www.kaist.ac.kr/en/html/edu/03100501.html',
    programs: 'https://www.kaist.ac.kr/en/html/edu/03.html',
    cost: 'https://admission.kaist.ac.kr/intl-undergraduate/support/coa'
  },
  admissions: {
    "platforms": [
      "KAIST international application portal (univapply.kaist.ac.kr)"
    ],
    "deadlines": [
      {
        "name": "Early admission — application period",
        "kind": "round-1",
        "entryTerm": "Spring or Fall",
        "entryYear": "2027",
        "dateISO": "2026-10-22",
        "date": "22 September – 22 October 2026",
        "time": "18:00",
        "timezone": "KST",
        "binding": false,
        "appliesTo": "International undergraduate applicants",
        "conditions": "Closes at 18:00 KST. Recommendation letters by 29 October; interviews, if needed, on 22 December 2026; decision on 7 January 2027 at 10:00 KST; reply before February.",
        "status": "confirmed",
        "source": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline",
        "verified": "2026-12-28",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "entryTerm": "Spring or Fall",
          "entryYear": "2027",
          "source": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline",
          "verified": "2026-12-28",
          "quote": "Application Timeline for 2027 Admissions"
        }
      },
      {
        "name": "Regular admission — application period",
        "kind": "round-2",
        "entryTerm": "Fall",
        "entryYear": "2027",
        "dateISO": "2027-01-14",
        "date": "10 November 2026 – 14 January 2027",
        "time": "18:00",
        "timezone": "KST",
        "binding": false,
        "appliesTo": "International undergraduate applicants",
        "conditions": "Fall track only. Application and documents by 14 January 2027, 18:00 KST. Recommendation letters by 21 January, 18:00 KST. The 25 March result is an admission announcement.",
        "status": "confirmed",
        "source": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline",
        "verified": "2026-12-28",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "entryTerm": "Fall",
          "entryYear": "2027",
          "source": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline",
          "verified": "2026-12-28",
          "quote": "Application Timeline for 2027 Admissions"
        }
      },
      {
        "name": "Academic year start",
        "kind": "notice",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "date": "End of February 2027 (spring track) or end of August 2027 (fall track)",
        "binding": false,
        "appliesTo": "Admitted students",
        "conditions": "KAIST admits to a spring or a fall track.",
        "status": "confirmed",
        "source": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline",
        "verified": "2026-12-28",
        "note": null
      },
      {
        "name": "KAIST Regular — recommendation letter",
        "kind": "documents",
        "entryTerm": "Fall",
        "entryYear": "2027",
        "dateISO": "2027-01-21",
        "date": "21 January 2027",
        "time": "18:00",
        "timezone": "KST",
        "status": "confirmed",
        "source": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline",
        "verified": "2026-12-28",
        "cycleEvidence": {
          "basis": "page-context",
          "entryTerm": "Fall",
          "entryYear": "2027",
          "source": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline",
          "verified": "2026-12-28",
          "quote": "Application Timeline for 2027 Admissions"
        }
      }
    ],
    "applicationFee": {"amount": 80, "currency": "USD", "waiverAvailableToInternational": false, "waiver": "One exception: nationals of the UN list of least developed countries who have lived there since birth and rank in the top 5% of their grade could ask for a waiver. For 2027 entry the requests closed on 3 September (Early) and 15 October 2026 (Regular).", "note": "Non-refundable. The amount in won is announced separately. After payment the track (Early or Regular) cannot be changed.", "source": "https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf", "verified": "2026-12-28"},
    "documents": ["Application form with the essay answers", "Transcripts from every high school attended, covering the final two or three years", "Copy of the passport or national ID", "At least one official exam result: SAT, ACT, AP, IB, A-Level, or a national school-leaving or university entrance exam", "English test report (TOEFL iBT, IELTS, TOEIC or TEPS), unless exempt", "Optional: up to five honours or awards with proof, a school profile, a school report"],
    "recommendations": "Optional since the 2027 cycle but highly recommended: up to two letters in English, sent online by the recommender.",
    "essay": "Five questions inside the application form: a STEM question of your own and why you ask it, activities you devoted yourself to, thinking differently, cooperation and care for others, and your background.",
    "interview": "Only if KAIST needs one: online, on 22 December 2026 for Early and 3 March 2027 for Regular. Selected applicants are told by email.",
    "notes": ["KAIST does not disclose its evaluation process or scores.", "For the Regular track the English test must be taken on or after 4 February 2025.", "Admission cannot be deferred. After admission the guide asks for a bank statement of about US$3,200 for the visa documents."]
  },
  english: {"ielts": {"min": null, "recommended": 6.5, "note": "Recommended score; no minimum is set."}, "toefl": {"min": null, "recommended": 83, "scales": [{"period": "pre2026", "min": null, "recommended": 83}, {"period": "post2026", "min": null, "recommended": 4.5}], "note": "Recommended score; ITP and home or online versions are not accepted."}, "duolingo": {"min": null, "recommended": null, "note": "Not accepted."}, "waiver": "Exempt: citizens of the English-speaking countries listed in the guide, and applicants whose high school taught in English (with an official letter from the school).", "note": "An English test is required unless you are exempt. TOEIC 720 and TEPS 326 are the other recommended scores. Results must be less than two years old.", "source": "https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf", "verified": "2026-12-28"},
  academics: {"gpa": {"min": null, "note": "No minimum grade is published in the 2027 guide."}, "sat": {"policy": "required-alternatives", "note": "At least one official result is required: SAT, ACT, AP, IB, A-Level or a national school-leaving or university entrance exam. Strong results in mathematics and science are encouraged; no minimum is published.", "source": "https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf", "verified": "2026-12-28"}, "act": {"policy": "required-alternatives", "note": "At least one official result is required: SAT, ACT, AP, IB, A-Level or a national school-leaving or university entrance exam. Strong results in mathematics and science are encouraged; no minimum is published.", "source": "https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf", "verified": "2026-12-28"}, "otherTests": "AP, IB, A-Level or a national exam can be used instead of the SAT or ACT. Results of a national exam need a one-page summary of the exam.", "internationalQualifications": "High school must be finished by 31 August 2027 for autumn entry. Applicants must hold foreign citizenship only, and neither parent may be a Korean citizen; applicants of Korean origin need all their schooling outside Korea."},
  costs: {"status": "confirmed", "breakdown": {"published": true, "period": "year", "includes": "One year at the main campus: two semesters of tuition, a shared double room for eight months, food and health insurance for twelve months, and books."}, "academicYear": null, "currency": "KRW", "headline": "Tuition covered for admitted international students", "items": [{"label": "Tuition, two semesters (covered by the KAIST scholarship)", "amount": 6866000}, {"label": "National health insurance, 12 months (covered by the KAIST scholarship)", "amount": 916680}, {"label": "Housing, shared double room, eight months", "amount": 1328000}, {"label": "Food, three meals a day all year", "amount": 5475000}, {"label": "Books", "amount": 300000}], "totalText": "₩14,885,680 a year in essential costs before the scholarship", "note": "The scholarship covers tuition and health insurance and adds ₩350,000 a month. KAIST estimates that ₩3,359,000 a year is then left for the student to pay, including a phone. The page does not name the year, and its scholarship subtotal does not add up exactly, so treat this as a guide.", "source": "https://admission.kaist.ac.kr/intl-undergraduate/support/coa", "verified": "2026-12-28"},
  scholarships: {
    "fullRide": {
      "available": true,
      "internationalEligible": true,
      "basis": "merit",
      "covers": {
        "tuition": true,
        "housing": false,
        "meals": false,
        "insurance": true,
        "books": false,
        "stipend": true
      },
      "renewable": true,
      "guaranteed": true,
      "competitiveness": "Not a separate competition — KAIST states the scholarship goes to every admitted international student. Admission itself is highly selective.",
      "howToApply": "Select KAIST scholarship in the Statement of Financial Resources of the admission application. No separate process.",
      "note": "The undergraduate scholarship covers tuition for eight semesters, KRW 350,000 per month and medical insurance. After the freshman year, retain a GPA above 2.7/4.3. Housing and meals are paid from the allowance and are not separately promised.",
      "source": "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist",
      "verified": "2026-12-28"
    },
    "merit": [
      {
        "name": "KAIST international student scholarship",
        "amount": "Eight semesters of tuition, KRW 350,000/month and medical insurance",
        "eligibility": "Every admitted international student",
        "deadline": null,
        "application": "Select KAIST scholarship in the Statement of Financial Resources of the admission application. No separate process.",
        "renewable": true,
        "note": "The undergraduate scholarship covers tuition for eight semesters, KRW 350,000 per month and medical insurance. After the freshman year, retain a GPA above 2.7/4.3. Housing and meals are paid from the allowance and are not separately promised.",
        "source": "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist",
        "verified": "2026-12-28"
      },
      {
        "name": "Academic Promotion Scholarships",
        "amount": "KRW 250,000/month (valedictorian) or KRW 200,000/month (salutatorian and honours)",
        "eligibility": "Department honours recipients",
        "deadline": null,
        "application": null,
        "renewable": null,
        "note": "Awarded to enrolled students on academic performance."
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "KAIST also runs labour scholarships (KRW 200,000–300,000/month, with the highest tier for low-income families) and financial aid of KRW 135,000/month for undergraduates, paid for four months per semester within an eight-semester limit. Whether international undergraduates are eligible for these was not confirmed."
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "International undergraduate admission",
      "url": "https://admission.kaist.ac.kr/intl-undergraduate"
    },
    {
      "label": "Scholarship types",
      "url": "https://www.kaist.ac.kr/en/html/edu/03100502.html"
    },
    {
      "label": "Scholarship basic rules",
      "url": "https://www.kaist.ac.kr/en/html/edu/03100501.html"
    },
    {
      "label": "KAIST 2027 international undergraduate guide",
      "url": "https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf"
    },
    {
      "label": "KAIST cost of attendance",
      "url": "https://admission.kaist.ac.kr/intl-undergraduate/support/coa"
    },
    {
      "label": "KAIST undergraduate scholarship",
      "url": "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist"
    }
  ],
  lastVerified: '2026-12-28'
},

{
  id: 'yonsei-university',
  name: 'Yonsei University',
  shortName: 'Yonsei (UIC)',
  country: 'kr',
  city: 'Seoul',
  region: 'Seodaemun, Seoul',
  founded: 1885,
  type: 'Private research university',
  brand: { c1: '#00396B', c2: '#001d36', initials: 'Y' },
  description: 'Underwood International College is the best-established fully English-taught undergraduate college in Korea, and it is unusual in accepting the Common Application — so you can apply to UIC in the same workflow as U.S. universities.',
  englishTaught: true,
  languageOfInstruction: 'English — all UIC courses are conducted in English',
  programs: ['economics','business','social-sciences','humanities','computer-science','engineering','biology','arts','law','psychology'],
  englishTaughtPrograms: ['humanities','social-sciences','engineering'],
  programNote: 'UIC is organised into divisions covering liberal arts and sciences, humanities/social sciences, integrated social sciences and engineering, and science and technology.',
  links: {
    website: 'https://www.yonsei.ac.kr/en_sc/index.do',
    admissions: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_02_01',
    internationalAdmissions: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_02_02',
    applicationPortal: 'https://www.commonapp.org/',
    scholarships: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_03_02',
    financialAid: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_03_02',
    programs: 'https://uic.yonsei.ac.kr/',
    cost: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_03_01'
  },
  admissions: {
    platforms: ['Common Application (search for "Underwood International College")', 'UIC application'],
    deadlines: [
      { name: 'UIC international admission — rolling', kind: 'rolling', entryTerm: 'Spring', entryYear: '2027', date: 'Rolling, with a document deadline for each round', binding: false, appliesTo: 'International applicants to Underwood International College', conditions: 'Yonsei states that international students are admitted on a rolling basis while Korean applicants follow the annual schedule. Hard copies of all documents must reach the UIC office by the round’s document deadline, otherwise the applicant is not interviewed and is disqualified.', status: 'confirmed', source: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_02_02', verified: '2026-09-24', note: null },
      { name: 'UIC Round 1 (Spring 2027) — online application', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-22', date: '26 August – 22 September 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'UIC applicants for spring entry', conditions: 'Online application from 10 a.m. on 26 August to 5 p.m. on 22 September 2026; documents must arrive by 5 p.m. on 2 October 2026; online interview on 11–12 December; admission notification on 18 December 2026.', status: 'confirmed', source: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_02_02', verified: '2026-10-07', note: null },
      { name: 'UIC Round 2 (Fall 2027)', kind: 'round-2', entryTerm: 'Fall', entryYear: '2027', date: 'Expected around March 2027', binding: false, appliesTo: 'UIC applicants for autumn entry', conditions: 'Approximate timing from the earlier verification; not confirmed for this cycle.', status: 'not-confirmed', source: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_02_02', verified: '2026-10-07', note: 'Yonsei lists the second round, for Fall 2027 entry, as “TBD”, with the online application in March 2027 and notification in June 2027.' },
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: false, waiver: 'UIC does not offer or accept fee waivers.', note: 'KRW 150,000 via the UIC application, or US$150 via the Common Application.' },
    documents: ['High school diploma or certificate of high school equivalency', 'Academic transcripts', 'English proficiency evidence'],
    recommendations: null,
    essay: null,
    interview: 'Applicants who submit required documents by the deadline receive two test calls — one to verify the applicant and one for the interview.',
    notes: [
      'Eligibility for the International Students Track is strict: you must be non-Korean with non-Korean parents. If you or either parent holds dual citizenship with Korea, you are NOT eligible for this track.',
      'Alternative route: applicants who completed all of elementary, middle and high school outside Korea are eligible; or those who lived overseas with both parents and completed at least 3 years of middle/high school overseas including at least 1 year of overseas high school.',
      'GED, home schooling and cyber schooling certificates are not accepted as a high school diploma.'
    ]
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'UIC publishes English requirements in its annual admissions guide rather than on the overview pages. All instruction is in English, so a strong score matters.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Check the current UIC admissions guide.' },
    act: { policy: null, note: 'Check the current UIC admissions guide.' },
    otherTests: null,
    internationalQualifications: 'A high school diploma or recognised equivalency certificate is required before matriculation.'
  },
  costs: {
    "breakdown": {
      "tuition": 8202000,
      "period": "semester",
      "billed": 8258000,
      "includes": "tuition and miscellaneous fees per semester on the International Students Track"
    },
    "academicYear": "2026",
    "currency": "KRW",
    "headline": "₩8,258,000 per semester",
    "items": [
      {
        "label": "Tuition per semester — International Students Track",
        "amount": 8202000
      },
      {
        "label": "Miscellaneous fees per semester",
        "amount": 56000
      },
      {
        "label": "Total per semester — International Students Track",
        "amount": 8258000
      },
      {
        "label": "First semester total — International Students Track",
        "amount": 8416000,
        "note": "The first semester is higher; miscellaneous fees are ₩61,000"
      },
      {
        "label": "Total per semester — Korean Students Track (for comparison)",
        "amount": 7454000
      }
    ],
    "billedSubtotal": null,
    "totalText": "₩8,258,000 per semester (≈ ₩16.5m per year) on the International Students Track",
    "note": "Yonsei notes the total does not include personal expenses and that exchange rates change. The rates above apply across UIC divisions; no separate entrance fee is listed.",
    "status": "previous-cycle"
  },
  scholarships: {
    fullRide: {
      available: false,
      internationalEligible: false,
      basis: 'need-based',
      covers: { tuition: true, housing: false, meals: false, insurance: false, books: false },
      renewable: null,
      competitiveness: null,
      howToApply: 'Apply as a currently enrolled UIC student.',
      note: 'UIC\'s published need-based scholarships go up to full TUITION for a semester — that is not a full ride, and they are for currently enrolled students rather than guaranteed at admission.'
    },
    merit: [
      { name: 'UIC need-based scholarships', amount: 'Full, half, or one-third of tuition per semester', eligibility: 'Currently enrolled UIC students', deadline: null, application: 'Applied for while enrolled', renewable: null, note: 'Awarded per semester rather than as a multi-year guarantee.' }
    ],
    needBased: {
      availableToInternational: true,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Need-based scholarships are available to currently enrolled UIC students at full, half or one-third of tuition per semester. Budget for the full published cost in your first semester.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'UIC first-year admissions', url: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_02_02' },
    { label: 'UIC tuition fee', url: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_03_01' },
    { label: 'UIC scholarships', url: 'https://uic.yonsei.ac.kr/main/admission.php?mid=m04_03_02' }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'korea-university',
  name: 'Korea University',
  shortName: 'KU',
  country: 'kr',
  city: 'Seoul',
  region: 'Seongbuk, Seoul',
  founded: 1905,
  type: 'Private research university',
  brand: { c1: '#862633', c2: '#43131a', initials: 'KU' },
  description: 'One of Korea\'s "SKY" universities alongside SNU and Yonsei, with a dedicated international admissions office and a broad list of accepted language qualifications. Scholarships are decided at admission with no separate application.',
  englishTaught: true,
  languageOfInstruction: 'Korean and English',
  programs: ['business','economics','engineering','computer-science','social-sciences','humanities','law','medicine','biology','mathematics','psychology','arts'],
  englishTaughtPrograms: ['social-sciences'],
  programNote: 'Korea University teaches across all major fields. Whether you can study largely in English depends on your department — students with high English proficiency may be exempted from intensive Korean language training. The fall 2026 guide lists International Studies (English Track) in the College of International Studies, which requires proof of English. The Global Open Major can also lead to an English-based major (IELTS 7.0 / TOEFL iBT 100 needed), but its list of eligible departments is published separately and is not confirmed here.',
  links: {
    website: 'https://www.korea.edu/en/index.do',
    admissions: 'https://oia.korea.ac.kr/oia/under/admission.do',
    internationalAdmissions: 'https://oia.korea.ac.kr/oia/under/admission.do',
    applicationPortal: 'https://oia.korea.ac.kr/oia/under/admission.do',
    scholarships: 'https://oia.korea.ac.kr/oia/under/admission.do',
    financialAid: 'https://oia.korea.ac.kr/oia/under/admission.do',
    programs: 'https://www.korea.edu/en/1031/subview.do',
    cost: 'https://oia.korea.ac.kr/oia/under/admission.do'
  },
  admissions: {
    platforms: ['Korea University international application'],
    deadlines: [
      { name: 'Spring 2027 — online application', kind: 'application-window', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-08-31', date: '3–31 August 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Opens at 10:00 on 3 August. Application materials must arrive by post by 17:00 KST on 7 September 2026; the online application counts only once the fee is paid and the documents are uploaded.', status: 'confirmed', source: 'https://oia.korea.ac.kr/oia2026/Admission-Guide.do', verified: '2026-10-07', note: null },
      { name: 'Fall 2027 — online application', kind: 'intake', entryTerm: 'Fall', entryYear: '2027', date: 'March 2027 (to be announced)', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'not-confirmed', source: 'https://oia.korea.ac.kr/oia2026/Admission-Guide.do', verified: '2026-10-07', note: 'Korea University lists the Fall 2027 window only as “March, 2027 (TBA)”.' },
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null },
    documents: ['Academic transcripts', 'Official language proficiency test results'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Korea University publishes a dated Application Guide PDF for each intake — use the current one for exact deadlines and fees.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'IELTS Academic is accepted; minimums are published in the current application guide.' },
    toefl: { min: null, recommended: null, note: 'TOEFL iBT is accepted; minimums are published in the current application guide.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests on the pages consulted.' },
    waiver: 'Students with high English language proficiency may receive an exemption from intensive Korean language training, depending on their department.',
    note: 'Korea University accepts a notably wide list of official language tests: TOEFL iBT, IELTS Academic, HSK, JLPT, JPT, DELF, DALF and TOPIK.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Check the current Application Guide PDF.' },
    act: { policy: null, note: 'Check the current Application Guide PDF.' },
    otherTests: 'HSK, JLPT, JPT, DELF and DALF are accepted alongside TOEFL, IELTS and TOPIK.',
    internationalQualifications: 'Admission decisions about major course enrolment take account of TOPIK scores or Korean levels completed at Korea University\'s Korean Language Center or other domestic IEQAS-certified universities.'
  },
  costs: {
    "academicYear": "2026 academic year",
    "currency": "KRW",
    "headline": "≈ ₩5.8m–7.8m per semester",
    "items": [
      {
        "label": "Humanities & Social Sciences",
        "text": "≈ ₩5,800,000 per semester"
      },
      {
        "label": "Natural Sciences",
        "text": "≈ ₩6,700,000 per semester"
      },
      {
        "label": "Engineering",
        "text": "≈ ₩7,700,000 per semester"
      },
      {
        "label": "Art",
        "text": "≈ ₩7,800,000 per semester"
      },
      {
        "label": "Interdisciplinary Studies, Global Open Major, University College",
        "text": "≈ ₩7,700,000 per semester"
      },
      {
        "label": "Miscellaneous fees (optional)",
        "text": "≈ ₩30,000"
      }
    ],
    "totalText": "≈ ₩11.6m–15.6m per year in tuition",
    "note": "Approximate per-semester figures published by Korea University's Office of International Education for 2026, subject to change.",
    "status": "previous-cycle"
  },
  scholarships: {
    fullRide: {
      available: null,
      internationalEligible: null,
      basis: 'merit',
      covers: { tuition: null, housing: null, meals: null, insurance: null, books: null },
      renewable: null,
      competitiveness: null,
      howToApply: 'No separate application — scholarships are decided as part of the admission evaluation.',
      note: 'Korea University does not publish a named full-ride award for international undergraduates on the pages consulted. Do not assume a full ride exists here.'
    },
    merit: [
      { name: 'Admission scholarships for international students', amount: null, eligibility: 'Decided on the admission evaluation', deadline: null, application: 'Automatic — no separate application required', renewable: null, note: 'Korea University states that scholarship results are notified individually at the same time as admission decisions. Amounts are published on the Global Services Center site.' }
    ],
    needBased: {
      availableToInternational: null,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Not confirmed on the pages consulted.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate admission guide (Office of International Affairs)', url: 'https://oia.korea.ac.kr/oia/under/admission.do' },
    { label: 'Application Guide for Fall 2026 (Freshman) PDF', url: 'https://oia.korea.ac.kr/_res/oia/etc/Application_Guide_for_Fall_2026_Freshman(ENG).pdf' },
    { label: 'Fall 2026 undergraduate application guide for international freshmen (PDF)', url: 'https://oia.korea.ac.kr/_res/oia/etc/Application_Guide_for_Fall_2026_Freshman(ENG).pdf' }
  ],
  lastVerified: '2026-09-19'
},

{
  id: 'sungkyunkwan-university',
  "verification": {
    "level": "partial",
    "checked": [],
    "unconfirmed": [
      "Spring 2027 scholarship and progression evidence does not confirm Fall 2027 terms. Global Leader Type A has a restricted country list; Uzbekistan is not listed in the published Spring 2027 annex. Types B/C have different selection criteria."
    ]
  },
  "stats": {
    "term": "International undergraduate admission",
    "source": {
      "label": "SKKU undergraduate scholarships",
      "url": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf"
    },
    "official": {
      "admitRate": null,
      "note": "Spring 2027 guide: IELTS 6.5 or TOEFL iBT 4.5 (80 before 21 January 2026) applies to Exploratory Studies students choosing an English-track major before year two. It is not a confirmed first-year admission minimum. English-track applicants submit an official English test; this guide gives no general numeric admission cut-off. Fall 2027 rules need separate confirmation."
    },
    "targets": null
  },
  name: 'Sungkyunkwan University',
  shortName: 'SKKU',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul and Suwon campuses',
  founded: 1398,
  type: 'Private research university',
  brand: { c1: '#00563F', c2: '#002b20', initials: 'SKKU' },
  description: 'SKKU has campuses in Seoul and Suwon. Its Spring 2027 guide distinguishes tuition-based awards from the Samsung Global Type A support package. Scholarship selection and renewal conditions apply; Fall 2027 terms require separate confirmation.',
  englishTaught: true,
  languageOfInstruction: 'Korean and English',
  programs: ['business','economics','engineering','computer-science','social-sciences','humanities','biology','mathematics','medicine','arts','education','law'],
  englishTaughtPrograms: [],
  programNote: 'SKKU splits into a Humanities and Social Sciences campus in central Seoul and a Natural Sciences campus in Suwon. Scholarship rules differ slightly between the two.',
  links: {
    website: 'https://www.skku.edu/eng/',
    admissions: 'https://admission-global.skku.edu/eng/',
    internationalAdmissions: 'https://admission-global.skku.edu/eng/',
    applicationPortal: 'https://admission-global.skku.edu/eng/',
    scholarships: 'https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf',
    financialAid: 'https://www.skku.edu/eng/CampusLife/support/scholarship.do',
    programs: 'https://www.skku.edu/eng/',
    cost: 'https://admission-global.skku.edu/eng/'
  },
  admissions: {
    platforms: ['SKKU global admissions portal'],
    deadlines: [
      { name: 'Spring 2027 — Round 1', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-08-21', date: '12–21 August 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Online application from 10:00 on 12 August to 17:00 on 21 August 2026; documents by 17:00 on 4 September 2026.', status: 'confirmed', source: 'https://admission-global.skku.edu/eng/', verified: '2026-10-07', note: null },
      { name: 'Spring 2027 — Round 2', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-13', date: '4–13 November 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Carried over from the earlier verification and not re-confirmed on the official pages during this check.', status: 'not-confirmed', source: 'https://admission-global.skku.edu/', verified: '2026-10-07', note: 'The second-round notice was not on the admissions page read on 7 October 2026.' },
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null },
    documents: ['Academic transcripts', 'TOEFL or IELTS score report'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['The required level of English proficiency varies depending on your major.']
  },
  english: {
    "ielts": {
      "min": null,
      "recommended": null,
      "varies": true,
      "profilesComplete": false,
      "profiles": [],
      "note": "Spring 2027 guide: IELTS 6.5 or TOEFL iBT 4.5 (80 before 21 January 2026) applies to Exploratory Studies students choosing an English-track major before year two. It is not a confirmed first-year admission minimum. English-track applicants submit an official English test; this guide gives no general numeric admission cut-off. Fall 2027 rules need separate confirmation.",
      "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
      "verified": "2026-11-18"
    },
    "toefl": {
      "min": null,
      "recommended": null,
      "varies": true,
      "profilesComplete": false,
      "profiles": [],
      "note": "Spring 2027 guide: IELTS 6.5 or TOEFL iBT 4.5 (80 before 21 January 2026) applies to Exploratory Studies students choosing an English-track major before year two. It is not a confirmed first-year admission minimum. English-track applicants submit an official English test; this guide gives no general numeric admission cut-off. Fall 2027 rules need separate confirmation.",
      "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
      "verified": "2026-11-18"
    },
    "duolingo": {
      "min": null,
      "recommended": null,
      "note": "Not listed among the accepted tests on the pages consulted."
    },
    "waiver": null,
    "note": "Spring 2027 guide: IELTS 6.5 or TOEFL iBT 4.5 (80 before 21 January 2026) applies to Exploratory Studies students choosing an English-track major before year two. It is not a confirmed first-year admission minimum. English-track applicants submit an official English test; this guide gives no general numeric admission cut-off. Fall 2027 rules need separate confirmation."
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Not confirmed on the pages consulted.' },
    act: { policy: null, note: 'Not confirmed on the pages consulted.' },
    otherTests: null,
    internationalQualifications: null
  },
  costs: {
    "academicYear": "First semester 2026 (freshmen)",
    "currency": "KRW",
    "headline": "≈ ₩5.4m–8.3m first semester",
    "items": [
      {
        "label": "Humanities / Social Sciences / Business / Human Science & Society",
        "amount": 5380000
      },
      {
        "label": "Global Business Administration",
        "amount": 8264000
      },
      {
        "label": "Global Economics",
        "amount": 7412000
      },
      {
        "label": "Film, TV & Multimedia / Fashion Design / Theatre",
        "amount": 6990000
      },
      {
        "label": "Natural Sciences / Sport Science",
        "amount": 6212000
      },
      {
        "label": "Engineering / Electrical / Biomedical / Computer Science & Engineering",
        "amount": 6990000
      },
      {
        "label": "Exploratory Studies",
        "amount": 7219000
      }
    ],
    "totalText": "First-semester totals including the ₩198,000 entrance fee",
    "note": "From SKKU's 2026 Fall / 2027 Spring admission guide; the figures include the one-time entrance fee and may change for 2027 entrants.",
    "status": "previous-cycle"
  },
  scholarships: {
    "fullRide": {
      "available": true,
      "internationalEligible": true,
      "basis": "merit",
      "covers": {
        "tuition": true,
        "housing": null,
        "meals": false,
        "insurance": false,
        "books": false,
        "stipend": true
      },
      "renewable": true,
      "competitiveness": "The Samsung Global Sungkyun Scholarship is highly selective and carries a demanding GPA condition — 3.7 or above (3.5 for the first two semesters) with no failing grades.",
      "howToApply": "Selected through SKKU's international admissions process.",
      "note": "Spring 2027 reference, selected international freshmen: Samsung Global Sungkyun Type A covers full dues, KRW 3,400,000 academic support per semester and dormitory fees only if assigned. Type B covers full dues without the Type A living package. No separate application; selection may include an interview. Renewal requires 12 credits (9 in semester 7), GPA 3.7, or 3.5 in semesters 1–2, with no F; one failure suspends the next payment, two end eligibility. Meals, insurance and other costs are not promised. Fall 2027 terms are not confirmed.",
      "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
      "verified": "2026-11-18",
      "guaranteed": false,
      "status": "not-confirmed"
    },
    "merit": [
      {
        "name": "Samsung Global Sungkyun Scholarship",
        "amount": "Spring 2027: full dues; Type A additionally KRW 3,400,000 per semester and assigned dormitory fees",
        "eligibility": "Selected international students",
        "deadline": null,
        "application": "Through international admissions",
        "renewable": true,
        "note": "Spring 2027 reference, selected international freshmen: Samsung Global Sungkyun Type A covers full dues, KRW 3,400,000 academic support per semester and dormitory fees only if assigned. Type B covers full dues without the Type A living package. No separate application; selection may include an interview. Renewal requires 12 credits (9 in semester 7), GPA 3.7, or 3.5 in semesters 1–2, with no F; one failure suspends the next payment, two end eligibility. Meals, insurance and other costs are not promised. Fall 2027 terms are not confirmed.",
        "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
        "verified": "2026-11-18",
        "status": "not-confirmed"
      },
      {
        "name": "SKKU Global Leader Scholarship",
        "amount": "50% of tuition for 4 years",
        "eligibility": "Selected international students",
        "deadline": null,
        "application": "Through international admissions",
        "renewable": true,
        "note": "Renewal requires a GPA of 3.5 or above.",
        "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
        "verified": "2026-11-18",
        "status": "not-confirmed"
      },
      {
        "name": "English Language Proficiency Scholarship",
        "amount": "Spring 2027, semester one only: IELTS 8.0 / TOEFL 5.5 (110 old scale): 100%; IELTS 7.0 / TOEFL 5.0 (95 old scale): 50% tuition",
        "eligibility": "Incoming international students meeting the score thresholds",
        "deadline": null,
        "application": "Automatic on the basis of submitted scores",
        "renewable": false,
        "note": "First semester only — this is not a four-year award.",
        "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
        "verified": "2026-11-18",
        "status": "not-confirmed"
      },
      {
        "name": "Admission Scholarship",
        "amount": "10–100% of dues including the entrance fee",
        "eligibility": "Remarkable freshmen, selected automatically on the admission evaluation",
        "deadline": null,
        "application": "Automatic",
        "renewable": false,
        "note": "First semester only.",
        "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
        "verified": "2026-11-18",
        "status": "not-confirmed"
      },
      {
        "name": "Merit-based scholarship (semesters 2–8)",
        "amount": "Spring 2027 reference: 30–70% tuition by previous-semester academic ranking",
        "eligibility": "Based on previous-semester GPA ranking",
        "deadline": null,
        "application": "Automatic",
        "renewable": true,
        "note": "Requires at least 12 credits completed (9 in the seventh semester) with no failing grades.",
        "source": "https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf",
        "verified": "2026-11-18",
        "firstYearEligible": false,
        "status": "not-confirmed"
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "SKKU's published international awards are merit- and language-based rather than need-assessed."
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate scholarships for international students', url: 'https://admission-global.skku.edu/common/download.php?fname=%5BEN%5D+Undergraduate+Freshmen+Admission+Guide_2027+Spring.pdf&fpath=board%2F202611041634513HFFN9.pdf' },
    { label: 'Scholarships and financial aid', url: 'https://www.skku.edu/eng/CampusLife/support/scholarship.do' }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'hanyang-university',
  name: 'Hanyang University',
  country: 'kr',
  city: 'Seoul',
  region: 'Seongdong, Seoul',
  founded: 1939,
  type: 'Private research university',
  brand: { c1: '#0E4A84', c2: '#07253f', initials: 'HYU' },
  description: 'A strong engineering and technology university in Seoul with an English Track for international students. Its entry scholarship is modest — a 30% first-semester discount — but the scholarships for enrolled students go up to a full tuition waiver.',
  englishTaught: true,
  languageOfInstruction: 'Korean, with an English Track at the Seoul campus',
  programs: ['engineering','computer-science','business','economics','social-sciences','humanities','arts','biology','mathematics','education'],
  englishTaughtPrograms: ['computer-science','business'],
  programNote: 'The Seoul campus runs English Track courses; the ERICA campus in Ansan runs its own international programmes. On the Seoul campus two majors are English Track: Data Science and Business Administration (Global Management Track), both requiring TOEFL iBT 80 or IELTS 6.0 or higher, with an English interview for Data Science; every other major is Korean Track (2025 spring admission guideline).',
  links: {
    website: 'https://www.hanyang.ac.kr/web/eng',
    admissions: 'https://www.hanyang.ac.kr/web/eng/admissions-guide',
    internationalAdmissions: 'https://oia.hanyang.ac.kr/',
    applicationPortal: 'https://oia.hanyang.ac.kr/',
    scholarships: 'https://www.hanyang.ac.kr/web/eng/scholarships',
    financialAid: 'https://www.hanyang.ac.kr/web/eng/scholarships',
    programs: 'https://www.hanyang.ac.kr/web/eng/global_s',
    cost: 'https://www.hanyang.ac.kr/web/eng/registration-guide'
  },
  admissions: {
    platforms: ['Hanyang Office of International Affairs application'],
    deadlines: [
      { name: 'Spring 2027 — online application', kind: 'intake', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-18', date: '18 September 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants (Seoul campus)', conditions: 'Closes at 17:00 KST.', status: 'confirmed', source: 'https://oia.hanyang.ac.kr/admission', verified: '2026-09-24', note: null },
      { name: 'Spring 2027 — document submission', kind: 'documents', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-30', date: '30 September 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'Applicants who submitted online', conditions: 'Supporting documents must arrive by 17:00 KST.', status: 'confirmed', source: 'https://oia.hanyang.ac.kr/admission', verified: '2026-09-24', note: null },
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null },
    documents: ['Academic transcripts', 'English Proficiency Certificate (English Track applicants)', 'TOPIK certificate where applicable'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Hanyang publishes a dated admission guideline PDF for each intake — use the current one for deadlines and fees.']
  },
  english: {
    ielts: { min: null, recommended: 6.5, note: 'IELTS 6.5 or higher qualifies for the Hanyang Scholarship for Excellence in Language Proficiency. This is a scholarship threshold, not necessarily the admission minimum.' },
    toefl: { min: null, recommended: 90, note: 'TOEFL iBT 90 or higher qualifies for the Hanyang Scholarship for Excellence in Language Proficiency.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed on the pages consulted.' },
    waiver: null,
    note: 'English Track applicants must submit an English Proficiency Certificate. Korean proficiency is recognised through TOPIK, TOPIK Speaking and TOPIK IBT.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Not confirmed on the pages consulted.' },
    act: { policy: null, note: 'Not confirmed on the pages consulted.' },
    otherTests: 'TOPIK level 5 or 6 also qualifies for the language proficiency scholarship.',
    internationalQualifications: null
  },
  costs: {
    breakdown: { published: false },
    academicYear: null,
    currency: 'KRW',
    headline: null,
    items: [
      { label: 'Compulsory insurance fee (one year)', amount: 130000 }
    ],
    totalText: null,
    note: 'Hanyang\'s tuition figures were not captured from an official page during verification. International students must pay an insurance fee of KRW 130,000 for one year.'
  },
  scholarships: {
    fullRide: {
      available: false,
      internationalEligible: false,
      basis: 'merit',
      covers: { tuition: true, housing: false, meals: false, insurance: false, books: false },
      renewable: true,
      competitiveness: null,
      howToApply: null,
      note: 'Hanyang\'s top published award for enrolled students is a 100% tuition reduction — tuition only, and awarded semester by semester on GPA. There is no published full-cost award for international undergraduates.'
    },
    merit: [
      { name: 'Hanyang Scholarship for Excellence in Language Proficiency', amount: '30% reduction in tuition', eligibility: 'Applicants who have passed TOPIK level 5 or 6, or achieved TOEFL iBT 90+ or IELTS 6.5+', deadline: null, application: 'Awarded on admission', renewable: false, note: 'First semester only.' },
      { name: 'Tuition reduction for enrolled students', amount: '100%, 70%, 50% or 30% tuition reduction', eligibility: 'Enrolled students with a minimum GPA of 3.0 from the previous semester and a valid TOPIK certificate', deadline: null, application: 'Evaluated each semester', renewable: true, note: 'A valid TOPIK certificate is required — so Korean study pays off directly in money here.' }
    ],
    needBased: {
      availableToInternational: null,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Hanyang\'s published international awards are merit- and language-based.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Scholarships', url: 'https://www.hanyang.ac.kr/web/eng/scholarships' },
    { label: 'Admissions guide', url: 'https://www.hanyang.ac.kr/web/eng/admissions-guide' },
    { label: 'International programmes (Seoul)', url: 'https://www.hanyang.ac.kr/web/eng/global_s' },
    { label: 'Admission guidelines for international students, spring 2025 (PDF)', url: 'https://oia.hanyang.ac.kr/files/attach/filebox/2025/2025_1_undergraduate_en_new.pdf' }
  ],
  lastVerified: '2026-09-18'
},

{
  id: 'ewha-womans-university',
  name: 'Ewha Womans University',
  shortName: 'Ewha',
  country: 'kr',
  city: 'Seoul',
  region: 'Seodaemun, Seoul',
  founded: 1886,
  type: 'Private women\'s university',
  brand: { c1: '#00713C', c2: '#00381e', initials: 'EWHA' },
  description: 'Korea\'s first university for women, founded in 1886, and still one of the largest women\'s universities in the world. Admission is open to female applicants only, and its Division of International Studies is taught in English.',
  englishTaught: true,
  languageOfInstruction: 'Korean, with English-taught programmes including the Division of International Studies',
  programs: ['social-sciences','humanities','business','economics','engineering','computer-science','biology','arts','education','psychology','medicine','law'],
  englishTaughtPrograms: ['social-sciences'],
  programNote: 'The Division of International Studies is the main fully English-taught undergraduate route and is exempt from the TOPIK graduation requirement that applies elsewhere.',
  links: {
    website: 'https://www.ewha.ac.kr/ewhaen/index.do',
    admissions: 'https://www.ewha.ac.kr/ewhaen/admission/admission.do',
    internationalAdmissions: 'https://isa.ewha.ac.kr/',
    applicationPortal: 'https://www.ewha.ac.kr/ewhaen/admission/admission.do',
    scholarships: 'https://www.ewha.ac.kr/ewhaen/bachelor/scholarship-iss.do',
    financialAid: 'https://www.ewha.ac.kr/ewhaen/bachelor/scholarship-undergraduate.do',
    programs: 'https://www.ewha.ac.kr/ewhaen/index.do',
    cost: 'https://www.ewha.ac.kr/ewhaen/admission/admission.do'
  },
  admissions: {
    platforms: ['Ewha international application'],
    deadlines: [
      { name: 'Spring 2027 — online application', kind: 'application-window', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-08', date: '2 September – 8 October 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Online only: opens at 13:00 on 2 September and closes at 17:00 KST on 8 October 2026. Music (Voice and Choral Conducting) applicants have an in-person interview and practical exam on 24 October 2026. Preliminary decisions on 13 November 2026; original documents 16–27 November 2026 (17:00).', status: 'confirmed', source: 'https://isa.ewha.ac.kr/oisa/1442/subview.do', verified: '2026-09-30', note: 'Ewha states the timeline is subject to change.' },
      { name: 'Original documents after preliminary admission', kind: 'documents', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-27', date: '16–27 November 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'Applicants offered preliminary admission', conditions: 'Original hard copies must be submitted in this window, otherwise preliminary admission is revoked.', status: 'confirmed', source: 'https://isa.ewha.ac.kr/oisa/1442/subview.do', verified: '2026-09-30', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null },
    documents: ['Academic transcripts', 'English proficiency test scores, or evidence of high school education conducted entirely in English'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: [
      'Ewha accepts applications from female applicants only.',
      'Applicants and their parents must hold the nationality of a country other than Korea.',
      'All students admitted to undergraduate programmes must reach TOPIK level 4 or above before graduation — except the Division of International Studies.',
      'Students who do not reach TOPIK level 3 face restrictions on taking major courses and must take Korean language and foundational general education courses.'
    ]
  },
  english: {
    ielts: { min: 6.0, recommended: null, note: 'IELTS 6.0 or above.' },
    toefl: { min: 80, recommended: null, note: 'TOEFL iBT 80 or above.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    waiver: 'Completing high school education conducted entirely in English satisfies the requirement instead of a test score.',
    note: 'New TEPS 326 or above is also accepted.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Check the current admissions guide PDF.' },
    act: { policy: null, note: 'Check the current admissions guide PDF.' },
    otherTests: 'New TEPS 326+ accepted as an English alternative. TOPIK is required for graduation outside the Division of International Studies.',
    internationalQualifications: null
  },
  costs: {
    breakdown: { published: false },
    academicYear: null,
    currency: 'KRW',
    headline: null,
    items: [],
    totalText: null,
    note: 'Ewha\'s tuition figures were not captured from an official page during verification. Check the official admissions site and the current admissions guide PDF.'
  },
  scholarships: {
    fullRide: {
      available: null,
      internationalEligible: null,
      basis: null,
      covers: { tuition: null, housing: null, meals: null, insurance: null, books: null },
      renewable: null,
      competitiveness: null,
      howToApply: null,
      note: 'Ewha\'s scholarship amounts for international undergraduates were not confirmed on the pages consulted. Do not assume a full-cost award exists.'
    },
    merit: [
      { name: 'Scholarships for international students', amount: null, eligibility: 'International undergraduate students', deadline: null, application: null, renewable: true, note: 'Ewha states recipients must meet minimum GPA and credit requirements to maintain a scholarship, and that the university may reduce, suspend or terminate an award if those requirements are not met.' }
    ],
    needBased: {
      availableToInternational: null,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Not confirmed on the pages consulted.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Admissions', url: 'https://www.ewha.ac.kr/ewhaen/admission/admission.do' },
    { label: 'Scholarships for international students', url: 'https://www.ewha.ac.kr/ewhaen/bachelor/scholarship-iss.do' },
    { label: 'Admissions guide for international applicants (PDF)', url: 'https://isa.ewha.ac.kr/sites/oisa/file/ag_english.pdf' }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'kyung-hee-university',
  name: 'Kyung Hee University',
  shortName: 'KHU',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul and Global (Yongin) campuses',
  founded: 1949,
  type: 'Private research university',
  brand: { c1: '#9B1B30', c2: '#4e0d18', initials: 'KHU' },
  description: 'A large private university with one of the biggest international student bodies in Korea and a clearly defined English Track. Read its language rules carefully: the Korean-language requirement is stricter than at many peers, though the English Track is exempt.',
  englishTaught: true,
  languageOfInstruction: 'Korean, with an English Track and a Department of International Studies',
  programs: ['business','economics','engineering','computer-science','social-sciences','humanities','arts','medicine','biology','education','law'],
  englishTaughtPrograms: ['social-sciences'],
  programNote: 'Kyung Hee runs a Seoul campus and a Global campus in Yongin. The Department of International Studies and the English Track are the main English-medium routes.',
  links: {
    website: 'https://www.khu.ac.kr/eng/',
    admissions: 'https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300150',
    internationalAdmissions: 'https://iadmission.khu.ac.kr/gglobalcenter/user/contents/view.do?menuNo=8000031',
    applicationPortal: 'https://iadmission.khu.ac.kr/',
    scholarships: 'https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300152',
    financialAid: 'https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300152',
    programs: 'https://www.khu.ac.kr/eng/',
    cost: 'https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300150'
  },
  admissions: {
    platforms: ['Kyung Hee global admissions portal'],
    deadlines: [
      { name: 'Spring 2027 — first intake', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-08-28', date: '17–28 August 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Online application closes at 17:00 on 28 August 2026; posted documents must be postmarked by 27 August. Results at 14:00 on 23 October 2026; tuition payment 28 December 2026 – 8 January 2027. Classes begin 2 March 2027.', status: 'confirmed', source: 'https://iadmission.khu.ac.kr/gglobalcenter/user/contents/view.do?menuNo=8000031', verified: '2026-10-01', note: null },
      { name: 'Spring 2027 — second intake', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-06', date: '26 October – 6 November 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Online application closes at 17:00 on 6 November 2026; posted documents must be postmarked by 5 November. Practical test, where required, on 12 December 2026; results at 14:00 on 24 December 2026; tuition payment 28 December 2026 – 8 January 2027.', status: 'confirmed', source: 'https://iadmission.khu.ac.kr/gglobalcenter/user/contents/view.do?menuNo=8000031', verified: '2026-10-01', note: null }
    ],
    applicationFee: { amount: 180000, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: '250,000 KRW for the College of Music, School of Dance, College of Fine Arts (Seoul Campus) and the Department of Post Modern Music (Global Campus). Non-refundable.', source: 'https://iadmission.khu.ac.kr/gglobalcenter/cmmn/file/fileDown.do?atchFileId=0ff44dc44b9f40feaa74a5751019a647&bbsId=&fileSn=1&menuNo=8000033', verified: '2026-10-07', status: 'confirmed', cycle: 'Spring 2027 admission guide' },
    documents: ['Academic transcripts', 'TOPIK certificate or proof of Korean language study', 'English proficiency evidence for English Track applicants'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: [
      'The standard route requires TOPIK Level 3 or above, or current enrolment in Kyung Hee\'s Korean Language Institutions, or at least 18 months in a Korean language course.',
      'Admitted students without TOPIK Level 4 must take 6 credits of Korean in their first semester — English Track and Department of International Studies applicants are exempt.',
      'English Track applicants are not eligible for the TOPIK-based admission scholarships.'
    ]
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'Kyung Hee publishes English Track requirements in its dated admission guidelines PDF rather than on the overview pages.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Check the current admission guidelines PDF.' },
    act: { policy: null, note: 'Check the current admission guidelines PDF.' },
    otherTests: 'TOPIK is central to both admission and scholarship eligibility outside the English Track.',
    internationalQualifications: null
  },
  costs: {
    breakdown: { published: false },
    academicYear: null,
    currency: 'KRW',
    headline: null,
    items: [],
    totalText: null,
    note: 'Kyung Hee\'s tuition figures were not captured from an official page during verification. Check the official admissions pages and the current guidelines PDF.'
  },
  scholarships: {
    fullRide: {
      available: null,
      internationalEligible: null,
      basis: null,
      covers: { tuition: null, housing: null, meals: null, insurance: null, books: null },
      renewable: null,
      competitiveness: null,
      howToApply: null,
      note: 'Kyung Hee\'s scholarship amounts for international undergraduates were not confirmed on the pages consulted. Note the explicit restriction: English Track applicants are not eligible for the TOPIK-based admission scholarships.'
    },
    merit: [
      { name: 'On-campus and off-campus scholarships', amount: null, eligibility: 'Enrolled students', deadline: 'Every semester', application: null, renewable: null, note: 'Kyung Hee states various on-campus and off-campus scholarships are available every semester, but does not publish amounts on the pages consulted.' }
    ],
    needBased: {
      availableToInternational: null,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Not confirmed on the pages consulted.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Scholarships', url: 'https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300152' },
    { label: 'Undergraduate admission for international students', url: 'https://iadmission.khu.ac.kr/gglobalcenter/user/contents/view.do?menuNo=8000031' },
    { label: 'Admissions', url: 'https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300150' }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'postech',
  name: 'POSTECH (Pohang University of Science and Technology)',
  shortName: 'POSTECH',
  country: 'kr',
  city: 'Pohang',
  region: 'North Gyeongsang',
  founded: 1986,
  type: 'Private research university (science and engineering)',
  brand: { c1: '#d6001c', c2: '#73000f', initials: 'PST' },
  description: 'A small, research-intensive science and engineering university on the east coast of Korea. It opened undergraduate admission to international students from the autumn 2026 semester and describes itself as a bilingual campus.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English — POSTECH states that about 70% of the courses designated for English instruction are delivered in English',
  programs: ['engineering','computer-science','mathematics','biology','economics'],
  englishTaughtPrograms: [],
  programNote: 'POSTECH is a bilingual campus rather than a fully English-taught university: it states that about 70% of courses designated for English instruction are actually taught in English, so a fully English bachelor was not confirmed here.',
  links: {
    "website": "https://www.postech.ac.kr/eng/",
    "admissions": "https://adm-iu.postech.ac.kr/user/admission/guide/international.do",
    "applicationPortal": "https://adm-iu.postech.ac.kr/",
    "scholarships": "https://www.postech.ac.kr/eng/admission-aid/scholarship_types.do",
    "cost": "https://adm-iu.postech.ac.kr/user/comm/menu/4a69b7aee6a156d3c2ddb7413544ab2c/content/index.do"
  },
  admissions: {
    platforms: ['POSTECH international undergraduate admissions portal'],
    deadlines: [
      { name: '2027 Spring — International Admissions (non-Korean applicants)', kind: 'application-window', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-02', date: '25 August – 2 September 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Preliminary admission announcement in mid-November 2026, university announcement in mid-December 2026, enrolment in December 2026; the academic year begins on 2 March 2027. POSTECH states that no interview is required on this track and that key dates may change.', status: 'confirmed', source: 'https://adm-iu.postech.ac.kr/user/comm/menu/3317587a17a23d4dacdb9ffc4762bf4a/content/index.do', verified: '2026-10-07', note: null },
      {"name": "2027 Fall — International Admissions (non-Korean applicants)", "kind": "application-window", "entryTerm": "Fall", "entryYear": "2027", "date": "Late March – early April 2027", "binding": false, "appliesTo": "International undergraduate applicants", "conditions": "The guidelines come out in late January or early February 2027; the results follow in late June 2027. POSTECH states that key dates may change.", "status": "not-confirmed", "source": "https://adm-iu.postech.ac.kr/user/comm/menu/3317587a17a23d4dacdb9ffc4762bf4a/content/index.do", "verified": "2026-12-25", "note": "The exact days are not published yet."}
    ],
    applicationFee: { amount: 60000, currency: 'KRW', waiverAvailableToInternational: false, waiver: null, note: "Non-refundable and cannot be waived (Spring 2027 guideline).", source: 'https://adm-iu.postech.ac.kr/comm/cmfile/download.do?encFileGrpSeq=cc2ba150020190627ad899352ae4d036&encFileSeq=82c441f65591f55a229cf6d79a4d6b8a', verified: '2026-12-25' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'Documents listed in the international admission guide'],
    recommendations: "One letter, emailed directly by the recommender on the POSTECH form.",
    essay: "A personal statement is required.",
    interview: 'POSTECH states that an interview is not required for the international admissions track.',
    notes: ['POSTECH participates in the Global Korea Scholarship through the embassy track only.']
  },
  english: {"ielts": {"min": null, "recommended": 6.5, "note": "IELTS Academic only. No minimum is set; 6.5 is the recommended score."}, "toefl": {"min": null, "recommended": 83, "scales": [{"period": "pre2026", "min": null, "recommended": 83}, {"period": "post2026", "min": null, "recommended": "4.0+"}], "note": "TOEFL iBT only, without the Home Edition or MyBest scores. No minimum is set; 83 (4.0+ on the new scale) is recommended."}, "duolingo": {"min": null, "recommended": null, "note": "Not accepted: only TOEFL iBT, IELTS Academic, TEPS and TOEIC are taken."}, "waiver": "Not required from graduates of a high school taught in English (with an official MOI letter) or citizens of Australia, Canada, Ireland, New Zealand, South Africa, the United Kingdom and the United States.", "note": "An English test is mandatory. TEPS 327 and TOEIC 800 are the other recommended scores. Results must be less than two years old. Read in the Spring 2027 guideline; the Fall 2027 one is due in early 2027.", "source": "https://adm-iu.postech.ac.kr/comm/cmfile/download.do?encFileGrpSeq=cc2ba150020190627ad899352ae4d036&encFileSeq=82c441f65591f55a229cf6d79a4d6b8a", "verified": "2026-12-25"},
  academics: {
    gpa: null,
    sat: {"policy": "optional", "note": "SAT, ACT, AP, IB or A-Level results are optional but recommended. Strong mathematics and science results are valued; superscores are not accepted.", "source": "https://adm-iu.postech.ac.kr/comm/cmfile/download.do?encFileGrpSeq=cc2ba150020190627ad899352ae4d036&encFileSeq=82c441f65591f55a229cf6d79a4d6b8a", "verified": "2026-12-25"},
    act: {"policy": "optional", "note": "SAT, ACT, AP, IB or A-Level results are optional but recommended. Strong mathematics and science results are valued; superscores are not accepted.", "source": "https://adm-iu.postech.ac.kr/comm/cmfile/download.do?encFileGrpSeq=cc2ba150020190627ad899352ae4d036&encFileSeq=82c441f65591f55a229cf6d79a4d6b8a", "verified": "2026-12-25"},
    otherTests: "AP, IB, A-Level, national exam results and olympiad certificates can be added.",
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea (or an equivalent qualification); Korean universities also set separate rules for applicants of overseas Korean descent.'
  },
  costs: {
    "breakdown": {
      "published": true,
      "period": "year",
      "includes": "Essential-expense example as of 2026; not a full Fall 2027 budget. Housing covers eight months, food and phone twelve."
    },
    "academicYear": "2026",
    "currency": "KRW",
    "headline": "2026 cost reference: tuition figures disagree; first-semester waiver separate",
    "items": [
      {
        "label": "Tuition — conflicting 2026 table and footnote",
        "text": "The 2026 essential-expense table lists tuition of KRW 2,790,000 per semester (5,580,000 for two), but its footnote gives first-semester 2026 tuition as KRW 2,924,000. These figures are not reconciled here. The table is a 2026 reference, not confirmed Fall 2027 pricing."
      },
      {
        "label": "National health insurance, 12 months, 2026 reference",
        "amount": 951840
      },
      {
        "label": "Housing, two four-month terms, 2026 reference",
        "amount": 1400000
      },
      {
        "label": "Mobile phone, 12 months, 2026 reference",
        "amount": 360000
      },
      {
        "label": "Food, three meals daily for 365 days, 2026 reference",
        "amount": 5475000
      }
    ],
    "billedSubtotal": null,
    "totalText": "The published 2026 essential-expense subtotal is KRW 13,766,840 before aid. This uses the table tuition, which differs from its 2026 footnote, and excludes vacation housing and additional expenses. It is not a confirmed full budget.",
    "note": "POSTECH also illustrates KRW 2,186,840 after subtracting tuition support and a KRW 6,000,000 annual living allowance. UniAtlas does not use that net amount: tuition is unconditional only in semester one, renewal requires previous-semester GPA 3.0/4.3. The reference excludes vacation housing, books, transport and other personal costs; Fall 2027 amounts are not confirmed.",
    "source": "https://adm-iu.postech.ac.kr/user/comm/menu/4a69b7aee6a156d3c2ddb7413544ab2c/content/index.do",
    "verified": "2026-11-18",
    "status": "conflict",
    "conflict": {
      "text": "The 2026 essential-expense table lists tuition of KRW 2,790,000 per semester (5,580,000 for two), but its footnote gives first-semester 2026 tuition as KRW 2,924,000. These figures are not reconciled here. The table is a 2026 reference, not confirmed Fall 2027 pricing.",
      "source": "https://adm-iu.postech.ac.kr/user/comm/menu/4a69b7aee6a156d3c2ddb7413544ab2c/content/index.do",
      "verified": "2026-11-18"
    }
  },
  scholarships: {
    fullRide: { guaranteed: true, available: true, internationalEligible: true, basis: 'admission', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false, stipend: true }, renewable: true, competitiveness: 'Granted to every student admitted through International Admissions I', howToApply: 'No separate application \u2014 the award is made with admission.', note: 'POSTECH gives every admitted international student a full tuition waiver for the first semester and a monthly living allowance of ₩500,000 with no grade requirement. From the second semester the waiver continues, for up to eight semesters in all, only with a GPA of at least 3.0 out of 4.3 in the previous semester. Housing and meals are not listed as covered.' },
    merit: [
      { name: 'Full tuition waiver', amount: 'Full tuition for up to 8 semesters', eligibility: 'All students admitted through International Admissions', deadline: null, deadlineScope: 'no-separate-application', application: 'Automatic with admission', renewable: true, note: 'The first semester is unconditional; continuing needs a GPA of at least 3.0 out of 4.3 in the previous semester.', source: 'https://adm-iu.postech.ac.kr/user/comm/menu/e2afb97fa1b8f43c574be0dabef78f87/content/index.do', verified: '2026-12-25' },
      { name: 'Living stipend', amount: '\u20a9500,000 a month, including vacation periods', eligibility: 'International admissions students', deadline: null, deadlineScope: 'no-separate-application', application: 'Automatic with admission', renewable: true, note: 'POSTECH states there is no GPA requirement for the stipend.', source: 'https://adm-iu.postech.ac.kr/user/comm/menu/e2afb97fa1b8f43c574be0dabef78f87/content/index.do', verified: '2026-12-25' },
      { name: 'Travel reimbursement', amount: 'One-way economy airfare to Korea plus domestic travel, up to \u20a92,500,000', eligibility: 'New international students', deadline: null, deadlineScope: 'no-separate-application', application: 'Automatic with admission', renewable: false, note: null, source: 'https://adm-iu.postech.ac.kr/user/comm/menu/e2afb97fa1b8f43c574be0dabef78f87/content/index.do', verified: '2026-12-25' },
      { name: 'TOPIK bonus', amount: '\u20a9300,000, one-time', eligibility: 'Students who reach TOPIK level 4 or higher during a semester', deadline: "After enrolment", deadlineScope: 'as-stated', application: null, renewable: false, note: null, source: 'https://adm-iu.postech.ac.kr/user/comm/menu/e2afb97fa1b8f43c574be0dabef78f87/content/index.do', verified: '2026-12-25' },
      { name: 'Learning voucher', amount: "₩11,000,000 in total", eligibility: "Students admitted in 2026 or later, after three semesters", deadline: "After enrolment", deadlineScope: 'as-stated', application: null, renewable: true, note: null, source: 'https://adm-iu.postech.ac.kr/user/comm/menu/e2afb97fa1b8f43c574be0dabef78f87/content/index.do', verified: '2026-12-25' }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'POSTECH awards the international package on admission rather than on financial need.' },
    source: 'https://adm-iu.postech.ac.kr/user/comm/menu/e2afb97fa1b8f43c574be0dabef78f87/content/index.do',
    verified: '2026-09-24'
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: "Admissions guideline, Spring 2027 (PDF, pages 13–28)", url: 'https://adm-iu.postech.ac.kr/comm/cmfile/download.do?encFileGrpSeq=cc2ba150020190627ad899352ae4d036&encFileSeq=82c441f65591f55a229cf6d79a4d6b8a' },
    {
      "label": "International undergraduate admissions guide",
      "url": "https://adm-iu.postech.ac.kr/user/admission/guide/international.do"
    },
    {
      "label": "POSTECH to admit international undergraduate students from Fall 2026",
      "url": "https://postech.ac.kr/eng/news-center/university_news.do?mode=view&articleNo=23959&title=POSTECH+to+Admit+International+Undergraduate+Students+Beginning+Fall+2026"
    },
    {
      "label": "Types of scholarships and eligibility",
      "url": "https://www.postech.ac.kr/eng/admission-aid/scholarship_types.do"
    },
    {
      "label": "About — history and facts",
      "url": "https://math.postech.ac.kr/en/bbs/page.php?hid=m01_03"
    },
    {
      "label": "2026 essential expenses — tuition discrepancy and scholarship illustration",
      "url": "https://adm-iu.postech.ac.kr/user/comm/menu/4a69b7aee6a156d3c2ddb7413544ab2c/content/index.do"
    }
  ],
  verification: { level: 'partial', checked: ['new international undergraduate route','expected 2027 application window','interview rule','GKS embassy track participation','language of instruction share','scholarship package (waiver, stipend, travel, TOPIK bonus, voucher)'], unconfirmed: ['tuition figure before the waiver','English test scores','exact deadlines'] },
  lastVerified: '2026-12-25'
},

{
  id: 'unist',
  name: 'UNIST (Ulsan National Institute of Science and Technology)',
  shortName: 'UNIST',
  country: 'kr',
  city: 'Ulsan',
  region: 'Ulsan',
  type: 'National research university (science and engineering)',
  brand: { c1: '#003f7d', c2: '#00203f', initials: 'UNI' },
  description: "A national science and engineering university in Ulsan that teaches in English. About 50 international places for fall 2027 come with a full tuition waiver in the first semester and waivers based on grades afterwards.",
  englishTaught: true,
  languageOfInstruction: 'English',
  programs: ['engineering','computer-science','biology','mathematics','business'],
  englishTaughtPrograms: ['engineering','computer-science','biology','mathematics','business'],
  programNote: 'UNIST teaches its undergraduate courses in English; students choose a major track after a common first year.',
  links: {
    website: 'https://www.unist.ac.kr/',
    admissions: 'https://admu-intl.unist.ac.kr/admission/guidelines/',
    applicationPortal: 'https://studyinkorea.go.kr/',
    scholarships: 'https://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do',
    cost: 'https://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do'
  },
  admissions: {
    platforms: ["Study in Korea portal (studyinkorea.go.kr), choosing UNIST"],
    deadlines: [
      { name: 'Fall 2027 undergraduate admission — online application', kind: 'application-window', entryTerm: 'Fall', entryYear: '2027', dateISO: '2027-01-22', date: '2 December 2026 – 22 January 2027', time: '16:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Online application and documents from 09:00 on 2 December 2026 to 16:00 KST on 22 January 2027, through studyinkorea.go.kr. Evaluation 8 March – 9 April 2027, with interviews possible between 29 March and 9 April; results expected 7 May 2027; registration deposit 7–18 May 2027.', status: 'confirmed', source: 'https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do', verified: '2026-12-28', cycleEvidence: {"basis": "page-context", "entryTerm": "Fall", "entryYear": "2027", "source": "https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download", "verified": "2026-12-28", "quote": "Fall 2027 Undergraduate Admission Guidelines for International Applicants"}, note: 'From UNIST’s Fall 2027 Undergraduate Admission Guidelines; UNIST notes the schedule may change.' }
    ],
    applicationFee: { amount: 50000, currency: 'KRW', waiverAvailableToInternational: false, waiver: null, note: "₩50,000 for document screening; no extra fee for the interview. It is non-refundable and cannot be waived.", source: 'https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download', verified: '2026-12-27' },
    documents: ["Application form", "High school transcript for the last three years", "High school diploma or certificate of expected graduation", "English test report (TOEFL, IELTS, TEPS or TOEIC), unless exempt", "Passport or ID of the applicant and both parents, and proof of the family relationship", "Optional: up to five awards, exam results (IB, A-Level, SAT, ACT, national exams), TOPIK, a school profile"],
    recommendations: "Not in the document list of the Fall 2027 guideline.",
    essay: "A Personal Statement and Study Plan, written directly in the online application.",
    interview: "Online, for applicants who pass the document screening, between 29 March and 9 April 2027. Documents and interview count 50% each; UNIST may skip the interview.",
    notes: ["You choose Engineering or Business when you apply. Documents not in English need a notarised English translation.", 'From the second year a tuition waiver depends on results: 12 credits or more with a GPA of 2.7 or above gives a full waiver, and a GPA of 2.0 or above gives a half waiver.']
  },
  english: {"ielts": {"min": null, "recommended": null, "note": "Accepted. The Fall 2027 guideline publishes no minimum score."}, "toefl": {"min": null, "recommended": null, "scales": [], "note": "Accepted. The Fall 2027 guideline publishes no minimum score."}, "duolingo": {"min": null, "recommended": null, "note": "Not in the list of accepted tests: TOEFL, IELTS, TEPS and TOEIC."}, "waiver": "Applicants from the USA, Canada, the UK, Australia, New Zealand and Ireland do not submit an English test report.", "note": "Test reports must be recent — within two years of the application deadline.", "source": "https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download", "verified": "2026-12-28"},
  academics: {"gpa": {"min": null, "note": "No minimum grade is published in the Fall 2027 guideline."}, "sat": {"policy": "optional", "note": "Optional: SAT, ACT, IB and A-Level results can be added as supplementary documents.", "source": "https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download", "verified": "2026-12-28"}, "act": {"policy": "optional", "note": "Optional: SAT, ACT, IB and A-Level results can be added as supplementary documents.", "source": "https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download", "verified": "2026-12-28"}, "otherTests": "National exam results and TOPIK can also be added; none of them is required.", "internationalQualifications": "High school must be finished before the Fall 2027 semester starts. Foreign citizens apply if neither parent is a Korean citizen. GED, homeschooling and online schooling are not recognised."},
  costs: {
    "breakdown": {
      "tuition": 3316500,
      "tuitionText": "₩3,316,500 per semester for engineering (₩2,795,500 for business), fully waived in the first semester for students admitted with the scholarship",
      "period": "semester",
      "includes": "the published semester tuition before the waiver; accommodation, food and insurance are handled by the separate living scholarships",
      "published": true
    },
    "academicYear": "2026–2027",
    "currency": "KRW",
    "headline": "₩3,316,500 per semester, waived with the scholarship",
    "items": [
      {
        "label": "Tuition — engineering (per semester)",
        "amount": 3316500
      },
      {
        "label": "Tuition — business (per semester)",
        "amount": 2795500
      },
      {
        "label": "First-semester tuition with the scholarship",
        "amount": 0
      }
    ],
    "billedSubtotal": null,
    "totalText": "Published tuition is ₩3,316,500 a semester for engineering and ₩2,795,500 for business, and it is fully waived in the first semester for students admitted with the scholarship",
    "note": "Freshmen admitted with the scholarship receive a full tuition waiver in their first semester. For their second semester, the published freshman exception requires 12 credits and GPA 2.0 for full tuition support. After that, 12 credits and GPA 2.7 qualify for a full waiver, while GPA 2.0 qualifies for half. Living-scholarship tiers are assigned on admission and have their own renewal criteria. Meals mean two per day during the semester. Health-insurance payments of KRW 75,000/month are reimbursed against proof. Housing and personal costs remain separate.",
    "source": "https://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do",
    "verified": "2026-12-28"
  },
  scholarships: {
    "fullRide": {
      "available": false,
      "internationalEligible": true,
      "basis": "merit",
      "covers": {
        "tuition": true,
        "housing": false,
        "meals": true,
        "insurance": true,
        "books": false
      },
      "renewable": true,
      "competitiveness": "About 50 places for fall 2027. UNIST may also admit extra students on a non-scholarship track; the living scholarship tier is set by UNIST on acceptance.",
      "howToApply": "No separate application; it does not apply to offers on the non-scholarship track.",
      "note": "Freshmen admitted with the scholarship receive a full tuition waiver in their first semester. For their second semester, the published freshman exception requires 12 credits and GPA 2.0 for full tuition support. After that, 12 credits and GPA 2.7 qualify for a full waiver, while GPA 2.0 qualifies for half. Living-scholarship tiers are assigned on admission and have their own renewal criteria. Meals mean two per day during the semester. Health-insurance payments of KRW 75,000/month are reimbursed against proof. Housing and personal costs remain separate.",
      "source": "https://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do",
      "verified": "2026-12-28"
    },
    "merit": [
      {
        "name": "International undergraduate tuition waiver",
        "amount": "Full tuition in semester one; conditional renewal from semester two",
        "eligibility": "International freshmen admitted within the quota of about 50 places, not on the non-scholarship track",
        "deadline": null,
        "application": "Automatic",
        "renewable": true,
        "note": "Freshmen admitted with the scholarship receive a full tuition waiver in their first semester. For their second semester, the published freshman exception requires 12 credits and GPA 2.0 for full tuition support. After that, 12 credits and GPA 2.7 qualify for a full waiver, while GPA 2.0 qualifies for half. Living-scholarship tiers are assigned on admission and have their own renewal criteria. Meals mean two per day during the semester. Health-insurance payments of KRW 75,000/month are reimbursed against proof. Housing and personal costs remain separate.",
        "source": "https://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do",
        "verified": "2026-12-28",
        "internationalEligible": true,
        "firstYearEligible": true
      },
      {
        "name": "Global Uni-Star Scholarship (Gold)",
        "amount": "₩630,000 a month with meals",
        "eligibility": "Tier set by UNIST when the offer is made",
        "deadline": null,
        "application": "Automatic",
        "renewable": true,
        "note": "Renewal needs 12 credits and a GPA of 2.7 or above in the previous term."
      },
      {
        "name": "Global Uni-Star Scholarship (Silver)",
        "amount": "₩330,000 a month with meals",
        "eligibility": "Tier set by UNIST when the offer is made",
        "deadline": null,
        "application": "Automatic",
        "renewable": true,
        "note": "Renewal needs 12 credits and a GPA of 2.7 or above in the previous term."
      },
      {
        "name": "Global Dream Scholarship",
        "amount": "₩130,000 a month with meals",
        "eligibility": "Tier set by UNIST when the offer is made",
        "deadline": null,
        "application": "Automatic",
        "renewable": true,
        "note": "Renewal needs 12 credits and a GPA of 2.0 or above in the previous term."
      },
      {
        "name": "Health insurance reimbursement",
        "amount": "₩75,000 a month, reimbursed on proof of payment",
        "eligibility": "International undergraduate students",
        "deadline": null,
        "application": null,
        "renewable": true,
        "note": null
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "UNIST awards these on admission and academic results rather than on financial need."
    },
    "source": "http://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do",
    "verified": "2026-12-28"
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate admission guidelines for international applicants', url: 'https://admu-intl.unist.ac.kr/admission/guidelines/' },
    { label: 'Scholarships', url: 'https://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do' },
    { label: "Fall 2027 undergraduate admission guideline (PDF)", url: "https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download" }
  ],
  verification: { level: 'partial', checked: ['English-taught degrees','first-semester tuition waiver','tuition per semester by field','living scholarship tiers and conditions','health insurance reimbursement','Fall 2027 dates','application fee','documents and interview','accepted English tests'], unconfirmed: ['housing cost'] },
  lastVerified: '2026-12-28'
},

{
  id: 'handong-global-university',
  name: 'Handong Global University',
  shortName: 'Handong',
  country: 'kr',
  city: 'Pohang',
  region: 'North Gyeongsang',
  founded: 1995,
  type: 'Private Christian university',
  brand: { c1: '#00437a', c2: '#00223d', initials: 'HGU' },
  description: "A private Christian university in Pohang. Four majors are taught fully in English: Global Management, US & International Law, Information Technology and Global Convergence Studies. Selected students from developing countries can get tuition and the dormitory covered.",
  englishTaught: true,
  languageOfInstruction: "Korean and English; four majors are taught 100% in English",
  programs: ['business','computer-science','law','social-sciences','engineering','humanities'],
  englishTaughtPrograms: ['business','computer-science','law','social-sciences'],
  programNote: "Students enter without a major and choose in the second year, usually a double major. The 2027 guide names four majors taught 100% in English — Global Management, US & International Law, Information Technology and Global Convergence Studies — and says 43.9% of major courses are in English.",
  links: {
    website: 'https://www.handong.edu/eng/',
    admissions: 'https://www.handong.edu/eng/admission/undergraduate/application/overview/',
    applicationPortal: 'https://www.handong.edu/eng/admission/undergraduate/',
    scholarships: 'https://www.handong.edu/eng/admission/undergraduate/scholarship/new/',
    cost: 'https://www.handong.edu/eng/admission/undergraduate/tuition/',
    programs: 'https://www.handong.edu/eng/academics/undergraduate/english-programs/english/'
  },
  admissions: {
    platforms: ['Handong Global University online application'],
    deadlines: [
      { name: 'Fall 2027 — application submission', kind: 'application-window', entryTerm: 'Fall', entryYear: '2027', dateISO: '2027-03-15', date: '1 February – 15 March 2027', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International applicants', conditions: 'Applications close at 5 PM on 15 March 2027. First-step results on 10 April 2027 (3 PM); interview on 14 April 2027; final admission announcement on 30 April 2027 (3 PM); registration by 15 June 2027 (5 PM).', status: 'confirmed', source: 'https://www.handong.edu/eng/admission/undergraduate/application/overview/', verified: '2026-12-28', cycleEvidence: {"basis": "page-context", "entryTerm": "Fall", "entryYear": "2027", "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28", "quote": "2nd Round (Fall 2027 entry)"}, note: "The same dates are in the 2027 admission guide; all times are Korean time." },
      { name: 'Spring 2027 — application submission', kind: 'application-window', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-15', date: '1 August – 15 September 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International applicants', conditions: 'This round has closed. Final admission announcement on 30 October 2026; registration by 15 December 2026.', status: 'confirmed', source: 'https://www.handong.edu/eng/admission/undergraduate/application/overview/', verified: '2026-12-28', cycleEvidence: {"basis": "page-context", "entryTerm": "Spring", "entryYear": "2027", "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28", "quote": "1st Round (Spring 2027 entry)"}, note: null }
    ],
    applicationFee: {"amount": 100000, "currency": "KRW", "waiverAvailableToInternational": null, "waiver": null, "note": "Paid by bank transfer; transfer charges are extra. There is no separate fee for the interview, and the fee is not returned once the application is complete.", "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28"},
    documents: ["Online application form, letter of consent, honour pledge and financial statement", "High school transcript for all years, with the grading scale and GPA", "High school graduation certificate or certificate of expected graduation", "Passports of the applicant and both parents, and a birth or family relation certificate", "Bank certificate for US$13,000 or more (optional for Cornerstone applicants)", "Recommended: a language score; required for the Cornerstone Scholarship"],
    recommendations: "One letter, optional: from the principal or a teacher, a missionary, or a pastor.",
    essay: "A personal statement and a study plan are optional. The Cornerstone Scholarship has its own form with a personal statement.",
    interview: "Required for applicants who pass the document screening, online or in person, on 14 April 2027 for autumn entry. It counts for 50% of the final score.",
    notes: ["The applicant and both parents must hold a nationality other than Korean."]
  },
  english: {"ielts": {"min": null, "recommended": 5.5, "note": "Recommended, not required for admission."}, "toefl": {"min": null, "recommended": 85, "scales": [], "note": "TOEFL iBT; recommended, not required for admission."}, "duolingo": {"min": null, "recommended": null, "note": "Not mentioned in the 2027 guide."}, "waiver": "Without a score, language ability is checked at the interview.", "note": "TOPIK 4 or New TEPS 285 are the other recommended scores. Cornerstone Scholarship applicants must submit a language certificate.", "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28"},
  academics: {"gpa": {"min": null, "note": "No minimum grade for admission is published in the 2027 guide."}, "sat": {"policy": "optional", "note": "Optional: SAT, IB, AP and A-Level results can be added as supporting documents.", "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28"}, "act": {"policy": "unknown", "note": "The 2027 guide does not name the ACT.", "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28"}, "otherTests": "Optional: SAT, IB, AP and A-Level results can be added as supporting documents.", "internationalQualifications": "High school must be finished before the semester starts. Homeschooling, online schooling, adult education and equivalency exams such as the GED are not recognised."},
  costs: {
    "breakdown": {
      "tuition": 4023000,
      "tuitionText": "₩4,023,000 for the first semester, then ₩3,171,000–₩4,068,000 depending on the area of study",
      "period": "semester",
      "includes": "tuition for one semester; housing, food and living costs in Pohang are extra",
      "published": true
    },
    "academicYear": "2027",
    "currency": "KRW",
    "headline": "₩4,023,000 tuition in the first semester",
    "items": [
      {
        "label": "Tuition — freshman, first semester",
        "amount": 4023000
      },
      {
        "label": "Tuition — freshman, second semester",
        "amount": 3843000
      },
      {
        "label": "Tuition — humanities and social science",
        "amount": 3171000
      },
      {
        "label": "Tuition — engineering and arts",
        "amount": 4068000
      },
      {
        "label": "Tuition — combined humanities and engineering track",
        "amount": 3618000
      },
      {
        "label": "Dormitory, per semester (approximate)",
        "amount": 880000
      }
    ],
    "billedSubtotal": null,
    "totalText": "₩7,866,000 tuition in the first year (two semesters added up by UniAtlas), before any scholarship",
    "note": "Rates per semester from the 2027 admission guide, which says they may change; the subject rates apply from the second year. The guide puts a meal at ₩4,500–10,000 and the dormitory at ₩880,000 a semester, both approximate. Health insurance is paid by the student: ₩500,000 a semester on the costs page, also approximate.",
    "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397",
    "verified": "2026-12-28",
    "status": "confirmed"
  },
  scholarships: {
    "fullRide": {
      "available": true,
      "internationalEligible": true,
      "basis": "merit",
      "covers": {
        "tuition": true,
        "housing": true,
        "meals": null,
        "insurance": false,
        "books": false
      },
      "renewable": true,
      "competitiveness": "The scholarship page limits it to 15 recipients, transfers included. It is meant for nationals of developing countries on the KOICA list; the top student from other countries is considered for the Presidential Scholarship.",
      "howToApply": "Scholarship form and a language certificate, together with the admission application.",
      "note": "Covers full tuition and the dormitory for up to eight regular semesters, part of the meals and ₩200,000 a month. Dormitory and two meals a day are also given in the first two vacations of year one. Insurance is paid by the student. To keep it: GPA 3.0 of 4.5 each semester, living in the dormitory, TOPIK 2 by the fourth semester, and faith education and spiritual training set by the university.",
      "source": "https://www.handong.edu/eng/admission/undergraduate/scholarship/new/",
      "verified": "2026-12-28"
    },
    "merit": [
      {
        "name": "Cornerstone Scholarship",
        "amount": "Full tuition and dormitory, part of the meals and ₩200,000 a month",
        "eligibility": "The applicant and both parents hold the nationality of a developing country on the KOICA list; applicants from other countries may be considered after a separate review. Handong looks for strong grades and the qualities of a Christian leader. A language certificate and the scholarship form are required.",
        "deadline": null,
        "application": "With the admission application",
        "renewable": true,
        "note": "Covers full tuition and the dormitory for up to eight regular semesters, part of the meals and ₩200,000 a month. Dormitory and two meals a day are also given in the first two vacations of year one. Insurance is paid by the student. To keep it: GPA 3.0 of 4.5 each semester, living in the dormitory, TOPIK 2 by the fourth semester, and faith education and spiritual training set by the university.",
        "source": "https://www.handong.edu/eng/admission/undergraduate/scholarship/new/",
        "verified": "2026-12-28",
        "internationalEligible": true,
        "firstYearEligible": true
      },
      {"name": "Presidential Scholarship", "amount": "100% of tuition and the dormitory fee for 4 years", "eligibility": "The top admitted applicant from countries that are not eligible for the Cornerstone Scholarship", "deadline": null, "application": null, "renewable": true, "note": "Renewal requires a GPA of at least 3.0 each semester.", "source": "https://www.handong.edu/eng/admission/undergraduate/scholarship/new/", "verified": "2026-12-28", "internationalEligible": true, "firstYearEligible": true},
      {"name": "Outstanding International Students", "amount": "50% of tuition and no admission fee", "eligibility": "Top 10% of admitted students by the document screening and interview score", "deadline": null, "application": "Automatic", "renewable": true, "note": "Renewal requires a GPA of at least 3.0 each semester.", "source": "https://www.handong.edu/eng/admission/undergraduate/scholarship/new/", "verified": "2026-12-28", "internationalEligible": true, "firstYearEligible": true},
      {"name": "Christian Leader Scholarship", "amount": "50% of tuition for up to two semesters", "eligibility": "Admitted students who aspire to become Christian leaders, including children of pastors and missionaries; up to six a semester", "deadline": null, "application": null, "renewable": false, "note": "Needs a GPA of 3.0 each semester and the university’s spiritual training. The scholarship page still says up to eight semesters; the 2027 guide says one year at most.", "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28", "internationalEligible": true, "firstYearEligible": true},
      {"name": "Korean-score entrance scholarship", "amount": "50% of tuition with TOPIK 4, 100% with TOPIK 6, first semester only", "eligibility": "A TOPIK result valid on the application deadline; F-4 visa holders are excluded", "deadline": null, "application": null, "renewable": false, "note": null, "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397", "verified": "2026-12-28", "internationalEligible": true, "firstYearEligible": true},
      {
        "name": "Scholarship for Academic Performance",
        "amount": "50% of tuition with a GPA of 3.50–4.29, 100% with 4.30–4.50",
        "eligibility": "From the second semester, with at least 15 credits and TOPIK 4, IELTS 6.0, TOEFL iBT 85 or New TEPS 430",
        "deadline": null,
        "application": null,
        "renewable": true,
        "note": null,
        "source": "https://www.handong.edu/ext/bbs/download.dcp?id=16397",
        "verified": "2026-12-28"
      },
      {
        "name": "English-score entrance scholarship",
        "amount": "50% tuition for the first semester only",
        "internationalEligible": true,
        "firstYearEligible": true,
        "basis": "merit",
        "eligibility": "Valid IELTS 5.5 or TOEFL iBT 85; countries with English as a first language are excluded. This is a scholarship threshold, not a published bachelor admission minimum.",
        "note": "From semester two, different GPA and English rules apply, including IELTS 6.0. The first-semester waiver does not establish annual funding.",
        "source": "https://www.handong.edu/eng/admission/undergraduate/scholarship/new/",
        "verified": "2026-12-28"
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "Not confirmed during this check."
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Scholarships for new international students', url: 'https://www.handong.edu/eng/admission/undergraduate/scholarship/new/' },
    { label: 'English-taught programmes', url: 'https://www.handong.edu/eng/academics/undergraduate/english-programs/english/' },
    { label: "Handong 2027 admission guide for international students (PDF)", url: 'https://www.handong.edu/ext/bbs/download.dcp?id=16397' },
    { label: 'Undergraduate admission overview', url: 'https://www.handong.edu/eng/admission/undergraduate/application/overview/' },
    { label: 'About — history and facts', url: 'https://handong.edu/site/handong-en/v1/about.jsp' }
  ],
  verification: { level: 'partial', checked: ['English-taught programmes','Cornerstone Scholarship coverage and conditions','tuition per semester by area of study','2027 dates','application fee','documents and interview','recommended language scores'], unconfirmed: ['the list of KOICA countries used for Cornerstone'] },
  lastVerified: '2026-12-28'
},

{
  id: 'gist',
  name: 'GIST (Gwangju Institute of Science and Technology)',
  shortName: 'GIST',
  country: 'kr',
  city: 'Gwangju',
  region: 'Gwangju',
  type: 'National research university (science and engineering)',
  brand: { c1: '#00539b', c2: '#002b52', initials: 'GIS' },
  description: "A national science and engineering institute in Gwangju. The bachelor admission route has its own guide; graduate funding and English-score rules do not establish undergraduate eligibility.",
  englishTaught: true,
  languageOfInstruction: 'English',
  programs: ['engineering','computer-science','biology','mathematics'],
  englishTaughtPrograms: ['engineering','computer-science','biology','mathematics'],
  programNote: 'The undergraduate school takes a small intake and teaches in English, with a broad first year before students choose a major.',
  links: {
    website: 'https://www.gist.ac.kr/en/',
    admissions: 'https://ewww.gist.ac.kr/iadm/main.html',
    applicationPortal: 'https://ipa.gist.ac.kr/iuadm/',
    scholarships: 'https://www.gist.ac.kr/iadm/html/sub04/0401.html',
    cost: 'https://www.gist.ac.kr/iadm/html/sub04/0401.html'
  },
  admissions: {
    "platforms": [
      "GIST international undergraduate application"
    ],
    "deadlines": [
      {
        "name": "International undergraduate admission (Fall 2027)",
        "kind": "application-window",
        "entryTerm": "Fall",
        "entryYear": "2027",
        "dateISO": "2027-01-29",
        "date": "1 December 2026 – 29 January 2027",
        "timezone": "KST",
        "binding": false,
        "appliesTo": "International undergraduate applicants",
        "conditions": "GIST announced this application period with its 2027 Fall Undergraduate Admission Guideline; applications go through the GIST application system. No changes are allowed after the deadline.",
        "status": "confirmed",
        "source": "https://www.gist.ac.kr/iuadm/html/sub04/0401.html?mode=V&no=222779",
        "verified": "2026-10-01",
        "note": "The closing time is given in the guideline PDF, which was not read during this check."
      }
    ],
    "applicationFee": {
      "amount": null,
      "currency": "KRW",
      "waiverAvailableToInternational": null,
      "waiver": null,
      "note": "Not confirmed during this check."
    },
    "documents": [
      "School transcripts and graduation certificate",
      "Official English test score unless exempt",
      "Documents listed in the admission guideline"
    ],
    "recommendations": null,
    "essay": null,
    "interview": null,
    "notes": [
      "The IELTS 6.5 / TOEFL 80 source belongs to International Graduate Admissions. Its waiver and conditional-score rules cannot establish requirements for a first-year bachelor applicant. The Fall 2027 undergraduate English minimum remains unconfirmed."
    ]
  },
  english: {
    "ielts": {
      "min": null,
      "recommended": null,
      "status": "not-checked",
      "note": "The IELTS 6.5 / TOEFL 80 source belongs to International Graduate Admissions. Its waiver and conditional-score rules cannot establish requirements for a first-year bachelor applicant. The Fall 2027 undergraduate English minimum remains unconfirmed.",
      "source": "https://www.gist.ac.kr/iadm/html/sub02/0203.html",
      "verified": "2026-11-17"
    },
    "toefl": {
      "min": null,
      "recommended": null,
      "status": "not-checked",
      "scales": [],
      "note": "The IELTS 6.5 / TOEFL 80 source belongs to International Graduate Admissions. Its waiver and conditional-score rules cannot establish requirements for a first-year bachelor applicant. The Fall 2027 undergraduate English minimum remains unconfirmed."
    },
    "waiver": null,
    "note": "The IELTS 6.5 / TOEFL 80 source belongs to International Graduate Admissions. Its waiver and conditional-score rules cannot establish requirements for a first-year bachelor applicant. The Fall 2027 undergraduate English minimum remains unconfirmed."
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Not confirmed during this check.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    "breakdown": {},
    "academicYear": "2026–2027",
    "currency": "KRW",
    "headline": "Undergraduate annual cost not confirmed",
    "items": [],
    "billedSubtotal": null,
    "totalText": null,
    "note": "The previous ₩3,607,000 per-semester tuition and ₩680,000 matriculation figures came from the graduate financial-support page. They are retained here as graduate-context figures and cannot price a Fall 2027 bachelor year. Undergraduate scholarship coverage requires the undergraduate guide.",
    "status": "not-checked",
    "source": "https://www.gist.ac.kr/iadm/html/sub04/0401.html",
    "verified": "2026-11-17"
  },
  scholarships: {
    "fullRide": {
      "available": null,
      "internationalEligible": null,
      "basis": "merit",
      "covers": {
        "tuition": null,
        "housing": null,
        "meals": null,
        "insurance": null,
        "books": null
      },
      "renewable": true,
      "competitiveness": "Undergraduate scholarship eligibility and coverage require the current undergraduate guide.",
      "howToApply": "Applied through the admission process.",
      "note": "The previous ₩3,607,000 per-semester tuition and ₩680,000 matriculation figures came from the graduate financial-support page. They are retained here as graduate-context figures and cannot price a Fall 2027 bachelor year. Undergraduate scholarship coverage requires the undergraduate guide."
    },
    "merit": [
      {
        "name": "Undergraduate funding \u2014 coverage not confirmed",
        "amount": "Undergraduate coverage not confirmed",
        "eligibility": "Undergraduate applicants; funding conditions not confirmed",
        "deadline": null,
        "application": "Check the undergraduate guide",
        "renewable": true,
        "note": "The previous ₩3,607,000 per-semester tuition and ₩680,000 matriculation figures came from the graduate financial-support page. They are retained here as graduate-context figures and cannot price a Fall 2027 bachelor year. Undergraduate scholarship coverage requires the undergraduate guide.",
        "internationalEligible": null
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "Not confirmed during this check."
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "GIST scholarships and financial support",
      "url": "https://www.gist.ac.kr/iadm/html/sub04/0401.html"
    },
    {
      "label": "2026 Fall undergraduate admission guideline (PDF)",
      "url": "https://ipa.gist.ac.kr/iuadm/img/main/2026_Fall_Undergraduate_Admission_Guideline.pdf"
    },
    {
      "label": "International admissions",
      "url": "https://ewww.gist.ac.kr/iadm/main.html"
    },
    {
      "label": "Graduate scope of the former English source",
      "url": "https://www.gist.ac.kr/iadm/html/sub02/0203.html"
    }
  ],
  verification: { level: 'partial', checked: ['Graduate scope of the former English and fee source'], unconfirmed: ['Fall 2027 undergraduate English minimum','Undergraduate tuition and scholarship coverage','2027 application dates','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'inha-university',
  name: 'Inha University',
  shortName: 'Inha',
  country: 'kr',
  city: 'Incheon',
  region: 'Incheon',
  founded: 1954,
  type: 'Private research university',
  brand: { c1: '#00437b', c2: '#00223f', initials: 'INH' },
  description: 'A private university in Incheon with engineering, logistics and business strengths and admission scholarships for international students based on English or Korean test scores.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English depending on the programme',
  programs: ['engineering','business','computer-science','economics','social-sciences','biology'],
  englishTaughtPrograms: [],
  programNote: 'Inha teaches in both Korean and English; whether a full bachelor can be completed in English was not confirmed during this check, so applicants should check the programme they want.',
  links: {
    website: 'https://eng.inha.ac.kr/eng/',
    admissions: 'https://internationalcenter.inha.ac.kr/',
    applicationPortal: 'https://internationalcenter.inha.ac.kr/',
    scholarships: 'https://internationalcenter.inha.ac.kr/internationalcenter/9987/subview.do',
    cost: 'https://internationalcenter.inha.ac.kr/internationalcenter/9988/subview.do'
  },
  admissions: {
    platforms: ['Inha University international student application'],
    deadlines: [
      { name: 'Undergraduate international student admission (Fall intake)', kind: 'intake', entryTerm: 'Fall', entryYear: '2027', date: 'Published in the admission guideline', status: 'not-confirmed', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Inha publishes a guideline for each intake; the 2027 dates were not read during this check', source: 'https://internationalcenter.inha.ac.kr/', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Language test certificates (English or Korean) submitted before admission if used for a scholarship', 'Documents listed in the admission guideline'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Admission scholarships are decided only after the language certificates are submitted before admission and the documents are screened.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'TOEFL and IELTS scores are used both for admission and to decide admission scholarships; the thresholds were not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Korean language test scores can be used instead of English for some scholarships.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'Inha publishes tuition and fees for international students on its international centre pages; the figures were not read during this check' },
    academicYear: '2026–2027',
    currency: 'KRW',
    headline: 'Tuition published on the international centre pages',
    items: [ { label: 'Tuition and fees', text: 'Published by the international centre; not read during this check' } ],
    billedSubtotal: null,
    totalText: 'Not confirmed — see the official tuition page',
    note: 'Living costs in Incheon are extra.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: 'merit', covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Inha offers admission scholarships of one, two or four years based on TOEFL or IELTS scores; the percentages were not read during this check.' },
    merit: [
      { name: 'Admission scholarship based on English test scores', amount: 'One, two or four years of support, depending on the score', eligibility: 'International applicants who submit qualifying TOEFL or IELTS results before admission', deadline: 'Certificates must be submitted before admission', application: 'Through the admission process', renewable: null, note: null },
      { name: 'Jungseok International Scholarship', amount: 'Not confirmed during this check', eligibility: 'Awarded on Korean or English language proficiency test scores', deadline: null, application: null, renewable: null, note: null }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Scholarships for international students', url: 'https://internationalcenter.inha.ac.kr/internationalcenter/9987/subview.do' },
    { label: 'Tuition and fees', url: 'https://internationalcenter.inha.ac.kr/internationalcenter/9988/subview.do' },
    { label: 'Jungseok International Scholarship', url: 'https://internationalcenter.inha.ac.kr/internationalcenter/9993/subview.do' },
    { label: 'About — history and facts', url: 'https://www.inha.ac.kr/eng/3775/subview.do' }
  ],
  verification: {
    "level": "partial",
    "checked": [
      "scholarship structure (score-based)",
      "international admission route"
    ],
    "unconfirmed": [
      "whether a full bachelor is available in English",
      "tuition amounts",
      "English score thresholds",
      "deadlines",
      "The English homepage timed out. This is a transport limitation, not evidence that Inha or its programmes are unavailable."
    ]
  },
  lastVerified: '2026-09-23'
},

{
  id: 'sogang-university',
  name: 'Sogang University',
  shortName: 'Sogang',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul',
  type: 'Private Jesuit research university',
  brand: { c1: '#8b1e3f', c2: '#4a0f21', initials: 'SOG' },
  description: 'A private Jesuit university in Seoul, strong in economics, business and humanities, that teaches undergraduate courses in both Korean and English and admits international students in a late-autumn round.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English',
  programs: ['economics','business','humanities','social-sciences','computer-science','engineering'],
  englishTaughtPrograms: [],
  programNote: 'Sogang states that undergraduate programmes are delivered in Korean and English; whether a specific degree can be completed entirely in English was not confirmed during this check.',
  links: {
    website: 'https://wwwe.sogang.ac.kr/wwwe/index.html',
    admissions: 'https://wwwe.sogang.ac.kr/wwwe/admissionprograms.html',
    applicationPortal: 'https://admission.sogang.ac.kr/',
    scholarships: 'https://wwwe.sogang.ac.kr/wwwe/scholarships_01.html',
    cost: 'https://wwwe.sogang.ac.kr/wwwe/admissionprograms.html'
  },
  admissions: {
    platforms: ['Sogang international student application'],
    deadlines: [
      { name: 'International undergraduate admission round', kind: 'intake', entryTerm: 'Spring', entryYear: '2027', date: 'Applications generally fall between November and December', status: 'not-confirmed', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Sogang states that application deadlines fall between November and December; the exact 2027 dates were not read during this check', source: 'https://wwwe.sogang.ac.kr/wwwe/admissionprograms.html', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency certificates submitted during the application period', 'Documents listed in the admissions guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Language certificates must be submitted during the application period if they are to count for the scholarship.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'IELTS is accepted, but Sogang publishes no single numeric minimum: applicants without TOPIK level 3 can be admitted on academic qualifications or on English ability shown through TOEFL, IELTS or a similar test.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Accepted; no numeric minimum was published on the pages read.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    otherTests: 'TOEIC and TEPS certificates are also accepted, and TOPIK level 3 or above is the Korean-side requirement.',
    waiver: 'Native English speakers from the USA, the UK, Canada, Australia, New Zealand and Ireland, and graduates of universities where teaching was entirely in English, can be exempt.',
    note: 'The English score report must be valid at submission and from a test taken within the past two years as of the application date. Sogang uses both English and Korean proficiency evidence in its international admission and scholarship decisions.',
    source: 'https://wwwe.sogang.ac.kr/wwwe/admissionprograms.html',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Korean proficiency (TOPIK) is used alongside English evidence.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'Sogang publishes tuition per school and programme; the figures were not read during this check' },
    academicYear: '2026–2027',
    currency: 'KRW',
    headline: 'Tuition published per school and programme',
    items: [ { label: 'Tuition', text: 'Varies by school and programme; published in the admissions materials' } ],
    billedSubtotal: null,
    totalText: 'Not confirmed — see the official admissions pages',
    note: 'Living costs in Seoul are extra.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: null, covers: { tuition: false, housing: false, meals: false, insurance: false, books: false }, renewable: null, competitiveness: null, howToApply: null, note: 'The confirmed award is a partial first-semester tuition reduction.' },
    merit: [ { name: 'Language proficiency scholarship', amount: '20% of the first-semester tuition fee', eligibility: 'International students who meet the conditions for both English and Korean proficiency', deadline: 'Certificates must be submitted during the application period', application: 'With the admission application', renewable: false, note: null } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate programmes for international students', url: 'https://wwwe.sogang.ac.kr/wwwe/admissionprograms.html' },
    { label: 'Scholarships', url: 'https://wwwe.sogang.ac.kr/wwwe/scholarships_01.html' }
  ],
  verification: { level: 'partial', checked: ['application window (approximate)','language scholarship value','english (accepted tests, TOPIK alternative and waiver rules)'], unconfirmed: ['fully English-taught degrees','tuition amounts','English score thresholds','exact deadlines'] },
  lastVerified: '2026-09-23'
},

{
  id: 'chung-ang-university',
  name: 'Chung-Ang University',
  shortName: 'Chung-Ang',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul',
  founded: 1916,
  type: 'Private research university',
  brand: { c1: '#00205b', c2: '#001133', initials: 'CAU' },
  description: 'A large private university in Seoul with strong media, business and engineering faculties and a dedicated international admissions office.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English depending on the programme',
  programs: ['business','engineering','computer-science','arts','social-sciences','economics','psychology'],
  englishTaughtPrograms: [],
  programNote: 'Chung-Ang teaches mostly in Korean with English-taught courses in some departments; a fully English-taught bachelor was not confirmed during this check.',
  links: {
    website: 'https://neweng.cau.ac.kr/',
    admissions: 'https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=410',
    applicationPortal: 'https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=540',
    scholarships: 'https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=550&CONTENTS_NO=2',
    cost: 'https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=410'
  },
  admissions: {
    platforms: ['Chung-Ang University online application for international students'],
    deadlines: [
      { name: 'Spring 2027 — first round (online application and documents)', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-18', date: '31 August – 18 September 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Results on 30 October 2026. Departments with an in-person practical test recruit in the first round only.', status: 'confirmed', source: 'https://www.kecla.org/uploads/board/attach1/20260821085932.pdf', verified: '2026-10-07', note: 'Read in Chung-Ang’s 2027 Admissions Guide for International Students, in the copy published by the Korean Education Center in Los Angeles. The guide says the schedule may change.' },
      { name: 'Spring 2027 — second round (online application and documents)', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-27', date: '16–27 November 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Results on 18 December 2026.', status: 'confirmed', source: 'https://www.kecla.org/uploads/board/attach1/20260821085932.pdf', verified: '2026-10-07', note: 'Read in Chung-Ang’s 2027 Admissions Guide for International Students, in the copy published by the Korean Education Center in Los Angeles. The guide says the schedule may change.' }
    ],
    applicationFee: { amount: 150000, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'First-choice fee for most colleges; 200,000 KRW for the College of Arts and the College of Sport Sciences, and 60,000 KRW for a second choice where one is allowed. Non-refundable after the application period. Read in the copy of the guide published by the Korean Education Center in Los Angeles.', source: 'https://www.kecla.org/uploads/board/attach1/20260821085932.pdf', verified: '2026-10-07', status: 'confirmed', cycle: '2027 Spring admissions guide' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admission guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Scholarship decisions are made within the university budget, with the strongest applicants chosen on grade average and admission results.']
  },
  english: {
    ielts: {
      min: null,
      recommended: null,
      note: 'Chung-Ang lists IELTS 6.5 overall alongside TOPIK level 5, TOEFL iBT 91 and TOEIC 780 as the language thresholds used for newly admitted international students. These figures are tied to the scholarship assessment rather than to a bare admission minimum, which is set in the admission guide and was not confirmed during this check.'
    },
    toefl: { min: null, recommended: null, scales: [], note: 'TOEFL iBT above 91 is the threshold for the scholarship assessment, not an admission minimum.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    otherTests: 'TOEIC above 780, and TOPIK level 5 or above on the Korean side.',
    waiver: null,
    note: 'Students who reach these levels submit their original transcript before the deadline for the scholarship assessment. The bare admission minimum is set in the admission guide and was not confirmed during this check.',
    source: 'https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=410',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Korean proficiency (TOPIK) is commonly used for Korean-taught programmes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'Chung-Ang publishes tuition in its admission materials; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission materials',
    items: [ { label: 'Tuition', text: 'Published per college in the admission materials' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official admission pages',
    note: 'Living costs in Seoul are extra.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "Undergraduate admission",
      "url": "https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=410"
    },
    {
      "label": "Scholarship and benefits",
      "url": "https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=550&CONTENTS_NO=2"
    },
    {
      "label": "Office of International Affairs",
      "url": "https://oia.cau.ac.kr/sub06/sub03_2.php"
    },
    {
      "label": "About — history and facts",
      "url": "https://neweng.cau.ac.kr/cms/FR_CON/index.do?MENU_ID=170"
    },
    {
      "label": "Current admissions reference — not a replacement confirmation of the unavailable cycle",
      "url": "https://oias.cau.ac.kr/cauoie/under/recruitment-guidelines.do"
    }
  ],
  verification: {
    "level": "partial",
    "checked": [
      "international admission route exists",
      "scholarship selection basis",
      "english (IELTS, TOEFL, TOEIC and TOPIK thresholds)"
    ],
    "unconfirmed": [
      "English-taught degrees",
      "tuition",
      "deadlines",
      "The old undergraduate guide link is missing. The replacement admissions page lists Spring 2027 guidance, which does not by itself verify Fall 2027 conditions."
    ]
  },
  lastVerified: '2026-09-23'
},

{
  id: 'hufs',
  name: 'Hankuk University of Foreign Studies',
  shortName: 'HUFS',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul',
  founded: 1954,
  type: 'Private university (languages and international studies)',
  brand: { c1: '#003f87', c2: '#002145', initials: 'HUF' },
  description: 'A private Seoul university specialising in languages, area studies and international affairs, with English-taught departments such as English for International Communication and Conferences.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English; some departments teach in English',
  programs: ['humanities','social-sciences','business','economics','law'],
  englishTaughtPrograms: [],
  programNote: 'HUFS states that a range of courses is taught in English and names departments such as EICC and ELLT, but also that not all departments offer English-taught courses, so a fully English bachelor should be confirmed per department.',
  links: {
    website: 'https://www.hufs.ac.kr/',
    admissions: 'https://international.hufs.ac.kr/',
    applicationPortal: 'https://international.hufs.ac.kr/',
    scholarships: 'https://international.hufs.ac.kr/',
    cost: 'https://international.hufs.ac.kr/'
  },
  admissions: {
    platforms: ['HUFS international admissions application'],
    deadlines: [
      { name: 'Spring 2027 — Regular Decision: online application and documents', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-20', date: '19 October – 20 November 2026', binding: false, appliesTo: 'International undergraduate applicants (both parents non-Korean)', conditions: 'Apply online, pay the fee and send the original documents so that they arrive by the deadline. Result and interview notice on 14 December 2026; online interview on 19 December 2026; final results on 4 January 2027; tuition payment 4–15 January 2027.', status: 'confirmed', source: 'https://international.hufs.ac.kr/sites/international/contents/files/2027spring/HUFS_2027-1_Admission_guide(ENG).pdf', verified: '2026-10-05', note: 'HUFS notes that the schedule may change.' },
      { name: 'Spring 2027 — Early Decision: online application and documents', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-11', date: '1–11 September 2026', binding: false, appliesTo: 'International undergraduate applicants (both parents non-Korean)', conditions: 'This round has closed. Final results are announced on 30 October 2026.', status: 'confirmed', source: 'https://international.hufs.ac.kr/sites/international/contents/files/2027spring/HUFS_2027-1_Admission_guide(ENG).pdf', verified: '2026-10-05', note: null },
      { name: 'Fall 2027 admission', kind: 'intake', entryTerm: 'Fall', entryYear: '2027', date: 'Published in the admission guide for that intake', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'The Fall 2027 guide had not been published when this was checked.', status: 'not-confirmed', source: 'https://international.hufs.ac.kr/', verified: '2026-10-05', note: null }
    ],
    applicationFee: { amount: 158000, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Online application fee in the Spring 2027 admission guide; it is non-refundable except in exceptional circumstances.' },
    documents: ['School transcripts and graduation certificate', 'Proof that neither biological parent nor legal guardian holds Korean citizenship', 'Language proficiency evidence'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Eligibility requires that both biological parents, or the current legal guardians, are not Korean citizens.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'HUFS accepts the IELTS Academic band score and IELTS Online, but not IELTS Indicator. The numeric minimum for undergraduate admission was not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Accepted; the minimum was not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    otherTests: 'Students majoring in International Studies must submit TOPIK level 3 or above to graduate, and a TOPIK level 4 or above excludes a student from the bridge programmes.',
    waiver: 'No official English score is required from applicants whose native or official language is English, or who completed at least three years of high school or university education in an English-speaking country \u2014 unless they then lived more than two years in a non-English-speaking country.',
    note: 'Requirements are published in the annual admission guide for each intake.',
    source: 'https://international.hufs.ac.kr/sites/international/contents/files/2026fall/HUFS_2026_Fall_Admission_guide(ENG)_update_ver.pdf',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is used for Korean-taught programmes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'HUFS publishes tuition and waiver rules in its admission guide; the amounts were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission guide',
    items: [
      { label: 'Tuition', text: 'Published in the annual admission guide' },
      { label: 'Tuition waiver', text: 'Fully waived during regular semesters for students majoring or minoring in Korean-related or East Asian studies; partially waived for other fields' }
    ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official admission guide',
    note: 'The waiver rule means the real cost depends heavily on the chosen major.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: null, covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: null, competitiveness: null, howToApply: null, note: 'A full tuition waiver applies to students majoring or minoring in Korean-related or East Asian studies; it does not cover housing or living costs.' },
    merit: [ { name: 'Tuition waiver by field of study', amount: 'Full waiver for Korean-related or East Asian studies majors and minors; partial waiver for other fields', eligibility: 'International undergraduate students during regular semesters', deadline: null, application: 'Applied by the university', renewable: null, note: 'Confirmed from the HUFS admission guide summary; the detailed conditions were not read during this check.' } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'International student services', url: 'https://international.hufs.ac.kr/' },
    { label: '2026 Fall admission guide (PDF)', url: 'https://international.hufs.ac.kr/sites/international/contents/files/2026fall/HUFS_2026_Fall_Admission_guide(ENG)_update_ver.pdf' },
    { label: 'English-taught courses', url: 'https://exchange.hufs.ac.kr/Course-Information/How-to-Register/English-taught-Courses' },
    { label: 'About — history and facts', url: 'https://international.hufs.ac.kr/international/14827/subview.do' },
    { label: 'Spring 2027 undergraduate admission guide (PDF)', url: 'https://international.hufs.ac.kr/sites/international/contents/files/2027spring/HUFS_2027-1_Admission_guide(ENG).pdf' }
  ],
  verification: { level: 'partial', checked: ['eligibility rule on citizenship','tuition waiver by field','English-taught departments (partial)','english (accepted IELTS versions and waiver rules)'], unconfirmed: ['fully English-taught degrees','tuition amounts','language score requirements','deadlines'] },
  lastVerified: '2026-10-05'
},

{
  id: 'ajou-university',
  name: 'Ajou University',
  shortName: 'Ajou',
  country: 'kr',
  city: 'Suwon',
  region: 'Gyeonggi',
  founded: 1973,
  type: 'Private research university',
  brand: { c1: '#0055a5', c2: '#002c56', initials: 'AJU' },
  description: 'A private research university in Suwon, south of Seoul, with English-track undergraduate admission, published English requirements and a set of entry scholarships for international students.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English; an English track exists for international students',
  programs: ['engineering','business','computer-science','social-sciences','economics','biology'],
  englishTaughtPrograms: [],
  programNote: 'Ajou runs English-track admission with its own English requirements; which degrees can be completed fully in English should be checked on the departments page.',
  links: {
    website: 'https://www.ajou.ac.kr/iadmissions_en/index.do',
    admissions: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/guideline.do',
    applicationPortal: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/guideline.do',
    scholarships: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/scholarship.do',
    cost: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/tuition.do',
    programs: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/major.do'
  },
  admissions: {
    platforms: ['Ajou international admissions online application'],
    deadlines: [
      { name: 'Spring 2027 international undergraduate admission', kind: 'application-window', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-20', date: '28 September \u2013 20 November 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Online application and document submission open 28 September 2026 at 09:00; results announced 31 December 2026 at 18:00, with tuition payment and certificate issuance in January\u2013February 2027 and orientation in February 2027', status: 'confirmed', source: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/qualification.do', verified: '2026-09-24', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Official English test score for the English track', 'Documents listed in the admission guideline'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Continuing students need at least 12 credits in the previous semester and a GPA of 2.0 or above to keep a scholarship.']
  },
  english: {
    ielts: { min: 6.5, recommended: null, note: 'IELTS 6.5 is the published requirement for the English track (TOEFL iBT 80 or an equivalent official test is also accepted).' },
    toefl: { min: 80, recommended: null, scales: [{ period: 'pre2026', min: 80, recommended: null }], note: 'TOEFL iBT 80 is the published English-track requirement.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'English-track entry scholarships are decided on TOEFL, IELTS or an equivalent official score.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is used for Korean-taught routes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { tuition: 3748000, tuitionText: '\u20a93,748,000\u2013\u20a95,143,000 per semester depending on the college', period: 'semester', includes: 'tuition for one semester by college; housing and living costs in Suwon are extra', published: true },
    academicYear: '2026\u20132027',
    currency: 'KRW',
    headline: '\u20a93,748,000\u2013\u20a95,143,000 per semester',
    items: [
      { label: 'Tuition \u2014 humanities, social sciences and business administration', amount: 3748000 },
      { label: 'Tuition \u2014 International Business, Korean track', amount: 4050000 },
      { label: 'Tuition \u2014 International Business, English track', amount: 4270000 },
      { label: 'Tuition \u2014 natural sciences', amount: 4349000 },
      { label: 'Tuition \u2014 engineering, information technology and computing', amount: 4916000 }
    ],
    billedSubtotal: null,
    totalText: 'About \u20a97,500,000\u2013\u20a99,800,000 a year depending on the college, before any scholarship',
    note: 'Ajou publishes these figures in US dollars at a reference rate of 1 USD = 1,000 KRW, and states that tuition is subject to change and may differ each semester. Living costs in Suwon are lower than in central Seoul but are extra.',
    source: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/tuition.do',
    verified: '2026-09-24'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: 'merit', covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: true, competitiveness: null, howToApply: 'Entry scholarships are decided with admission; continuing awards depend on credits and GPA.', note: 'Ajou Global Scholarships 1–4 apply to entering students; the percentage each covers was not read during this check.' },
    merit: [ { name: 'Ajou Global Scholarships 1–4', amount: 'Not confirmed during this check', eligibility: 'Students entering in their first semester; English-track awards are based on TOEFL, IELTS or an equivalent score', deadline: null, application: 'With the admission application', renewable: true, note: 'Continuing students need 12+ credits and a GPA of 2.0 or above.' } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Scholarships for international undergraduates', url: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/scholarship.do' },
    { label: 'Tuition and fees', url: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/tuition.do' },
    { label: 'Eligibility and admission schedule', url: 'https://www.ajou.ac.kr/iadmissions_en/undergraduate/qualification.do' },
    { label: 'About — history and facts', url: 'https://www.ajou.ac.kr/en/intro/history01.do' }
  ],
  verification: { level: 'partial', checked: ['English-track English requirements','scholarship structure and renewal rules','tuition (per semester by college)','Spring 2027 application window and result date','Korean proficiency requirement'], unconfirmed: ['which degrees are fully English-taught','scholarship values'] },
  lastVerified: '2026-09-23'
},

{
  id: 'konkuk-university',
  name: 'Konkuk University',
  shortName: 'Konkuk',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul',
  founded: 1946,
  type: 'Private research university',
  brand: { c1: '#00693c', c2: '#00381f', initials: 'KON' },
  description: 'A large private university in Seoul with a second campus in Chungju. It teaches more than 500 courses in English each semester and offers tuition waivers of 40–100% to students who keep good academic standing.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English; more than 500 courses a semester are taught in English',
  programs: ['business','engineering','computer-science','arts','social-sciences','biology','economics'],
  englishTaughtPrograms: [],
  programNote: 'Konkuk states that over 500 courses are taught in English each semester, but a complete English-taught bachelor was not confirmed during this check.',
  links: {
    website: 'https://en.konkuk.ac.kr/',
    admissions: 'https://ciss.konkuk.ac.kr/ciss/18391/subview.do',
    applicationPortal: 'https://ciss.konkuk.ac.kr/ciss/18391/subview.do',
    scholarships: 'https://ciss.konkuk.ac.kr/ciss/18391/subview.do',
    cost: 'https://ciss.konkuk.ac.kr/ciss/18391/subview.do'
  },
  admissions: {
    platforms: ['Konkuk international student application'],
    deadlines: [
      { name: 'Undergraduate admission for international students (Fall 2026 guideline published)', kind: 'intake', entryTerm: 'Fall', entryYear: '2026', date: 'Published in the Fall 2026 admission guidelines', status: 'previous-cycle', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Konkuk publishes separate spring and fall guidelines; the 2027 dates were not published when this was checked', source: 'https://ciss.konkuk.ac.kr/sites/ciss/files/260205_Fall_Semester_Admission_Guidelines_pc_en.pdf', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admission guidelines'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Scholarships of 40% to 100% of tuition go to students who pass more than 15 credits and keep good academic standing.']
  },
  english: {
    ielts: {
      min: null,
      recommended: null,
      note: 'Konkuk publishes IELTS 5.5 as one of the language levels international students must reach to graduate, alongside TOPIK level 4, TOEFL iBT 80, TOEIC 800 and TEPS 550. The level required for admission itself was not confirmed during this check.'
    },
    toefl: { min: null, recommended: null, scales: [], note: 'TOEFL iBT 80 appears as a graduation requirement option rather than an admission minimum.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    otherTests: 'TOEIC 800 and TEPS 550 are listed as alternatives, and TOPIK level 4 or above on the Korean side.',
    waiver: null,
    note: 'All international students must reach TOPIK level 4 or one of the listed English levels to graduate, and admitted students may be placed in Korean language courses by proficiency.',
    source: 'https://ciss.konkuk.ac.kr/sites/ciss/files/260205_Fall_Semester_Admission_Guidelines_pc_en.pdf',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is used for Korean-taught routes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'Konkuk publishes tuition in its admission guidelines; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission guidelines',
    items: [ { label: 'Tuition', text: 'Published per college in the admission guidelines' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official guidelines',
    note: 'Living costs in Seoul are extra.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: true, competitiveness: 'A 100% waiver is the top band of a 40–100% scale.', howToApply: 'Awarded on academic results after enrolment.', note: 'Even a 100% tuition waiver leaves housing, food and living costs to the student.' },
    merit: [ { name: 'Academic tuition waiver', amount: '40% to 100% of tuition', eligibility: 'Students who pass more than 15 credits and keep good academic standing', deadline: null, application: 'Awarded on results', renewable: true, note: null } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Konkuk also points to the Korean government scholarship programme.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'International student services and admissions', url: 'https://ciss.konkuk.ac.kr/ciss/18391/subview.do' },
    { label: 'Fall 2026 undergraduate admission guidelines (PDF)', url: 'https://ciss.konkuk.ac.kr/sites/ciss/files/260205_Fall_Semester_Admission_Guidelines_pc_en.pdf' },
    { label: 'Undergraduate international students', url: 'https://old.konkuk.ac.kr/eng/jsp/Admissions/undergraduate_international_students.jsp' },
    { label: 'About — history and facts', url: 'http://bulletin.konkuk.ac.kr/news/articleView.html?idxno=700' }
  ],
  verification: { level: 'partial', checked: ['English-taught course volume','tuition waiver scale and conditions','previous-cycle guideline','english (graduation language levels and TOPIK requirement)'], unconfirmed: ['fully English-taught degrees','tuition amounts','2027 dates'] },
  lastVerified: '2026-09-23'
},

{
  id: 'pusan-national-university',
  name: 'Pusan National University',
  shortName: 'PNU',
  country: 'kr',
  city: 'Busan',
  region: 'Busan',
  founded: 1946,
  type: 'National research university',
  brand: { c1: '#004c97', c2: '#00294f', initials: 'PNU' },
  description: "A national university in Busan, one of Korea's largest public universities, with international admission that accepts either Korean or English proficiency evidence and score-based scholarships.",
  englishTaught: false,
  languageOfInstruction: 'Korean, with some courses in English',
  programs: ['engineering','business','humanities','social-sciences','biology','medicine','economics'],
  englishTaughtPrograms: [],
  programNote: 'Teaching is mainly in Korean; applicants can submit either Korean (TOPIK) or English proficiency evidence, and should check with the department whether their degree can be taken in English.',
  links: {
    website: 'https://www.pusan.ac.kr/eng/Main.do',
    admissions: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN013',
    applicationPortal: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN013',
    scholarships: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016',
    cost: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016'
  },
  admissions: {
    platforms: ['PNU international student application'],
    deadlines: [
      { name: 'Spring 2027 — online application', kind: 'application-window', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-23', date: '12–23 October 2026', time: '18:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Opens at 9:00 on 12 October. Original documents by 18:00 KST on 6 November 2026; final decisions are due on 18 December 2026 (tentative).', status: 'confirmed', source: 'https://international.pusan.ac.kr/bbs/international/2089/1459481/artclView.do', verified: '2026-10-07', note: null }
    ],
    applicationFee: { amount: 144000, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Stated in the 2027 Spring Semester admissions guide attached to the official notice. Not refunded once the application is completed.', source: 'https://international.pusan.ac.kr/bbs/international/2089/1459481/artclView.do', verified: '2026-10-07', status: 'confirmed', cycle: '2027 Spring admissions guide' },
    documents: ['School transcripts and graduation certificate', 'Certificate of English or Korean proficiency', 'Documents listed in the admission brochure'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['PNU states that there is no separate application for its honor scholarship: the language certificate submitted with the admission application is reviewed and the award depends on grades.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Either an English or a Korean proficiency certificate can be submitted with the application.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is accepted as the Korean proficiency evidence.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'PNU publishes tuition in its admission materials; as a national university its fees are lower than most private universities, but the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission materials',
    items: [ { label: 'Tuition', text: 'Published per college in the admission materials' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official admission materials',
    note: 'Living costs in Busan are generally lower than in Seoul.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: 'merit', covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: 'No separate application: the language certificate submitted with the admission application is reviewed.', note: 'One PNU scholarship pays ₩500,000 a month and can be held alongside grade-based awards; the tuition share was not read during this check.' },
    merit: [ { name: 'PNU honor scholarship', amount: 'Depends on grades; a separate award pays ₩500,000 a month', eligibility: 'International students who submit a language proficiency certificate with the application', deadline: 'With the admission application', application: 'No separate application', renewable: null, note: null } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "Undergraduate admissions",
      "url": "https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN013"
    },
    {
      "label": "PNU scholarship programs",
      "url": "https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016"
    },
    {
      "label": "Admissions for international students (PDF brochure)",
      "url": "https://international.pusan.ac.kr/sites/international/download/brochure/005-Admissons%20For%20International%20Student(English).pdf"
    },
    {
      "label": "About — history and facts",
      "url": "https://channelpnu.pusan.ac.kr/news/articleView.html?idxno=38735"
    },
    {
      "label": "Current admissions reference — not a replacement confirmation of the unavailable cycle",
      "url": "https://international.pusan.ac.kr/international/15210/subview.do"
    }
  ],
  verification: {
    "level": "partial",
    "checked": [
      "language evidence rule",
      "scholarship process and one award value"
    ],
    "unconfirmed": [
      "English-taught degrees",
      "tuition amounts",
      "score thresholds",
      "deadlines",
      "The old Pusan international admissions brochure is missing. Current notices provide Spring 2027 guidance, not confirmation of Fall 2027 figures."
    ]
  },
  lastVerified: '2026-09-23'
},

{
  id: 'dgist',
  name: 'DGIST (Daegu Gyeongbuk Institute of Science and Technology)',
  shortName: 'DGIST',
  country: 'kr',
  city: 'Daegu',
  region: 'Daegu',
  founded: 2004,
  type: 'National research institute with an undergraduate school',
  brand: { c1: '#00426a', c2: '#002236', initials: 'DGI' },
  description: 'A national science and technology institute in Daegu with a small undergraduate school built around a convergence curriculum, and scholarships that can waive tuition in full.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English; DGIST runs global programmes in English',
  programs: ['engineering','computer-science','biology','mathematics'],
  englishTaughtPrograms: [],
  programNote: 'DGIST describes itself as a convergence university with a single undergraduate school; how much of the degree is taught in English was not confirmed during this check.',
  links: {
    "website": "https://www.dgist.ac.kr/eng/",
    "admissions": "https://www.dgist.ac.kr/iuadm/index.do",
    "applicationPortal": "https://www.dgist.ac.kr/iuadm/index.do",
    "scholarships": "https://www.dgist.ac.kr/iuadm/sub04_01.do",
    "cost": "https://www.dgist.ac.kr/eng/sub05_03_02_02.do",
    "programs": "https://www.dgist.ac.kr/en_college/sub06_05.do"
  },
  admissions: {
    platforms: ['DGIST international undergraduate application'],
    deadlines: [
      { name: 'International undergraduate admission', kind: 'intake', entryTerm: 'Spring or Fall', entryYear: '2027', date: 'Published in the admission guide', status: 'not-confirmed', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'The university publishes an admission guide for each intake; the 2027 dates were not read during this check', source: 'https://www.dgist.ac.kr/iuadm/sub03_01.do', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: 50000, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Paid in the online application for document screening; DGIST states it is non-refundable and cannot be waived. No fee is charged for the interview stage.', source: 'https://www.dgist.ac.kr/iuadm/sub02_03.do', verified: '2026-10-07', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admissions guidebook'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['DGIST states that tuition is fully waived under certain scholarship programmes for undergraduates.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Requirements are in the admissions guidebook, which was not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Not confirmed during this check.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { tuition: 3967000, tuitionText: '\u20a93,967,000 per semester (\u20a97,934,000 a year), fully waived for international students', period: 'semester', includes: 'the published tuition before the waiver; DGIST waives it for all international students for eight semesters, and living costs in Daegu are covered by separate monthly scholarships', published: true },
    academicYear: '2026\u20132027',
    currency: 'KRW',
    headline: 'Tuition fully waived for international students',
    items: [
      { label: 'Tuition (per semester, before the waiver)', amount: 3967000 },
      { label: 'Tuition (per year, before the waiver)', amount: 7934000 },
      { label: 'Tuition actually paid by an international student', amount: 0 },
      { label: 'Monthly financial aid during the semester', amount: 328500 },
      { label: 'International student scholarship, including vacations (per month)', amount: 330000 }
    ],
    billedSubtotal: null,
    totalText: 'No tuition: DGIST waives the full \u20a97,934,000 a year for all international students for eight semesters',
    note: 'DGIST states the waiver applies to all international students without special conditions and is granted for eight semesters only. The monthly aid needs more than 10 credits and no academic probation in the previous semester.',
    source: 'https://www.dgist.ac.kr/iuadm/sub04_01.do',
    verified: '2026-09-24'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: true, basis: 'admission', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: true, competitiveness: 'The tuition waiver goes to all international students without special conditions.', howToApply: 'No separate application \u2014 the waiver is applied on admission.', note: 'Tuition is waived in full and monthly scholarships are paid, but housing, food and insurance are not listed as covered, so DGIST does not present this as a full ride. The published total benefit is up to \u20a917,473,840 in the first year and up to \u20a918,473,840 a year afterwards.' },
    merit: [
      { name: 'Tuition fee waiver', amount: 'Full tuition, \u20a93,967,000 a semester', eligibility: 'All international students, without special conditions', deadline: null, application: 'Automatic', renewable: true, note: 'Granted for eight semesters only and not refunded individually.' },
      { name: 'Student financial aid', amount: '\u20a9328,500 a month', eligibility: 'International undergraduates with more than 10 credits and no academic probation', deadline: null, application: 'Automatic', renewable: true, note: 'Paid for eight semesters, excluding vacation periods.' },
      { name: 'International student scholarship (DGISTep)', amount: '\u20a9330,000 a month', eligibility: 'International undergraduates with at least 10 credits and no academic probation', deadline: null, application: 'Automatic', renewable: true, note: 'Paid for eight semesters, including vacation periods.' },
      { name: 'Academic Excellence Scholarship (DGISTep-S)', amount: '\u20a91,500,000 a semester', eligibility: 'Previous-semester GPA above 3.7 out of 4.3 for freshmen, or above 4.0 afterwards', deadline: null, application: 'Automatic', renewable: true, note: 'Not granted in the first semester of the freshman year.' }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'DGIST awards the international package on admission and academic results rather than on financial need.' },
    source: 'https://www.dgist.ac.kr/iuadm/sub04_01.do',
    verified: '2026-09-24'
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "DGIST international undergraduate admissions",
      "url": "https://www.dgist.ac.kr/iuadm/index.do"
    },
    {
      "label": "Scholarships and student support",
      "url": "https://www.dgist.ac.kr/iuadm/sub04_01.do"
    },
    {
      "label": "Undergraduate financial aid and scholarships",
      "url": "https://www.dgist.ac.kr/eng/sub05_03_02_02.do"
    },
    {
      "label": "About — history and facts",
      "url": "https://www.dgist.ac.kr/eng/sub01_02_02.do"
    }
  ],
  verification: { level: 'partial', checked: ['tuition per semester and per year','full tuition waiver for international students','monthly scholarships and conditions'], unconfirmed: ['language of instruction share','English requirements','deadlines'] },
  lastVerified: '2026-09-23'
},

{
  id: 'sejong-university',
  name: 'Sejong University',
  shortName: 'Sejong',
  country: 'kr',
  city: 'Seoul',
  founded: 1940,
  region: 'Seoul',
  type: 'Private research university',
  brand: { c1: '#00539f', c2: '#002b52', initials: 'SEJ' },
  description: 'A private university in eastern Seoul with an English-track route for international students, free Korean classes and a dormitory reserved for international students.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English; an English track exists for international students',
  programs: ['business','engineering','computer-science','arts','social-sciences','economics'],
  englishTaughtPrograms: [],
  programNote: 'Sejong runs an English track whose students take preparatory courses in mathematics, statistics and Python; whether a full degree can be completed in English was not confirmed during this check.',
  links: {
    website: 'https://en.sejong.ac.kr/eng/index.do',
    admissions: 'https://en.sejong.ac.kr/eng/academics/Undergraduate_School.do',
    applicationPortal: 'https://en.sejong.ac.kr/eng/academics/Undergraduate_School.do',
    scholarships: 'https://eng.sejong.ac.kr/contents/eng/cor/scholarships.html',
    cost: 'https://eng.sejong.ac.kr/contents/eng/cor/scholarships.html'
  },
  admissions: {
    platforms: ['Sejong University international admissions'],
    deadlines: [
      { name: 'Online application and documents — first round', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-21', date: '7–21 September 2026', time: '17:00', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://en.sejong.ac.kr/eng/academics/Undergraduate_School.do', verified: '2026-10-07', note: 'The timeline gives these dates with the year but does not print the semester; rounds held in the autumn lead to the semester that starts in March 2027.' },
      { name: 'Online application and documents — second round', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-13', date: '22 October – 13 November 2026', time: '17:00', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://en.sejong.ac.kr/eng/academics/Undergraduate_School.do', verified: '2026-10-07', note: 'The timeline gives these dates with the year but does not print the semester; rounds held in the autumn lead to the semester that starts in March 2027.' }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admission guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['The international dormitory holds about 150 students and costs roughly US$1,200 for six months.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Language scholarships are awarded on admission and continue at the same percentage while the previous semester GPA is 3.5 or higher.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Free after-school Korean classes are offered to international students.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'tuition is published in the admission guide; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission guide',
    items: [ { label: 'Tuition', text: 'Published per college in the admission guide' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official admission guide',
    note: 'The international dormitory costs about US$1,200 for six months.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: 'merit', covers: { tuition: false, housing: false, meals: false, insurance: false, books: false }, renewable: true, competitiveness: null, howToApply: 'Language scholarships are decided on admission.', note: 'The confirmed awards are partial tuition scholarships rather than full funding.' },
    merit: [ { name: 'Language scholarship continuation', amount: 'The same percentage of tuition as the entry award', eligibility: 'Students who keep a previous-semester GPA of 3.5 or higher', deadline: null, application: 'Continues automatically while the GPA condition is met', renewable: true, note: null } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "Scholarships",
      "url": "https://eng.sejong.ac.kr/contents/eng/cor/scholarships.html"
    },
    {
      "label": "Undergraduate school",
      "url": "https://en.sejong.ac.kr/eng/academics/Undergraduate_School.do"
    },
    {
      "label": "Undergraduate admission guide for international students (PDF)",
      "url": "https://sos.sejong.ac.kr/pdf/409094/"
    }
  ],
  verification: {
    "level": "partial",
    "checked": [
      "English track exists",
      "scholarship continuation rule",
      "dormitory cost"
    ],
    "unconfirmed": [
      "fully English-taught degrees",
      "tuition amounts",
      "English score requirements",
      "2027 dates",
      "The old international undergraduate policy PDF is unavailable. The current portal links a 43-page online-application tutorial, which cannot verify tuition, language or scholarship rules. Spring 2027 policies must not be extrapolated to Fall 2027."
    ]
  },
  lastVerified: '2026-09-23'
},

{
  id: 'kyungpook-national-university',
  name: 'Kyungpook National University',
  shortName: 'KNU',
  country: 'kr',
  city: 'Daegu',
  founded: 1946,
  region: 'Daegu',
  type: 'National research university',
  brand: { c1: '#00447c', c2: '#00233f', initials: 'KNU' },
  description: 'A large national university in Daegu whose international undergraduate scholarships are tied to Korean language level, with a full first-semester tuition scholarship for TOPIK level 6.',
  englishTaught: false,
  languageOfInstruction: 'Korean, with some courses in English',
  programs: ['engineering','business','humanities','social-sciences','biology','medicine','economics'],
  englishTaughtPrograms: [],
  programNote: 'KNU teaches mainly in Korean and rewards Korean proficiency with scholarships; English-medium degree options were not confirmed during this check.',
  links: {
    website: 'https://en.knu.ac.kr/',
    admissions: 'https://en.knu.ac.kr/admission/foreign01.htm',
    applicationPortal: 'https://en.knu.ac.kr/admission/foreign01.htm',
    scholarships: 'https://en.knu.ac.kr/admission/foreign03.htm',
    cost: 'https://en.knu.ac.kr/admission/foreign03.htm'
  },
  admissions: {
    platforms: ['KNU international student application'],
    deadlines: [
      { name: 'International undergraduate admission', kind: 'intake', entryTerm: 'Spring or Fall', entryYear: '2027', date: 'Published in the admission guide', status: 'not-confirmed', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'The university publishes an admission guide for each intake; the 2027 dates were not read during this check', source: 'https://en.knu.ac.kr/admission/foreign01.htm', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'TOPIK certificate where used for a scholarship', 'Documents listed in the admission guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Only one language scholarship can be held: either the TOPIK scholarship or the Korean Language Program scholarship.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'KNU publishes scholarship levels for Korean proficiency (TOPIK) rather than English; English requirements were not confirmed here.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK level decides the size of the entry scholarship.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'tuition is published in the admission guide; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission guide',
    items: [ { label: 'Tuition', text: 'Published per college in the admission guide' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official admission guide',
    note: 'The size of the first-semester scholarship depends on the TOPIK level, so the real first-year cost varies widely.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: false, competitiveness: 'A 100% award requires TOPIK level 6.', howToApply: 'Submit the TOPIK certificate with the application.', note: 'Even the top award covers the first semester of tuition only, not housing or living costs.' },
    merit: [
      { name: 'TOPIK scholarship', amount: '16–20% of tuition for level 3, 40–42% for level 4, 80–84% for level 5 and 100% for level 6', eligibility: 'International undergraduate applicants with a TOPIK certificate', deadline: 'With the admission application', application: 'With the admission application', renewable: false, note: 'Covers the first semester.' },
      { name: 'KNU Korean Language Program scholarship', amount: '16–20% of first-semester tuition', eligibility: 'Students who complete two semesters of the KNU Korean Language Program', deadline: null, application: null, renewable: false, note: 'Cannot be combined with the TOPIK scholarship.' }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Admission for international students', url: 'https://en.knu.ac.kr/admission/foreign01.htm' },
    { label: 'Admission guide for undergraduate international students', url: 'https://en.knu.ac.kr/~eng/admission/foreign03.htm' },
    { label: 'KNU fact sheet 2026–2027 (PDF)', url: 'https://en.knu.ac.kr/download/KNU%20Fact%20Sheet%202026-2027.pdf' }
  ],
  verification: { level: 'partial', checked: ['scholarship scale by TOPIK level','exclusivity of the two language scholarships'], unconfirmed: ['English-taught degrees','tuition amounts','English requirements','2027 dates'] },
  lastVerified: '2026-09-23'
},

{
  id: 'seoultech',
  name: 'Seoul National University of Science and Technology',
  shortName: 'SeoulTech',
  country: 'kr',
  city: 'Seoul',
  founded: 1910,
  region: 'Seoul',
  type: 'National university of science and technology',
  brand: { c1: '#0d4a8f', c2: '#072748', initials: 'SET' },
  description: 'A national technology university in northern Seoul with an International College that combines intensive Korean language teaching with degree programmes such as Global IT Convergence and AI & Media.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English; the International College combines Korean language teaching with degree study',
  programs: ['engineering','computer-science','business','arts','humanities'],
  englishTaughtPrograms: [],
  programNote: 'The International College includes the School of Global Basic Education and the School of Global Liberal Studies, with departments such as Global Korean Language & Culture, AI & Media and Global IT Convergence. Intensive Korean is part of the model, so this is not a fully English-taught route.',
  links: {
    website: 'https://en.seoultech.ac.kr/',
    admissions: 'https://global.seoultech.ac.kr/apply/undergraduate',
    applicationPortal: 'https://global.seoultech.ac.kr/apply/undergraduate',
    scholarships: 'https://en.seoultech.ac.kr/adm/guide/',
    cost: 'https://en.seoultech.ac.kr/adm/guide/'
  },
  admissions: {
    platforms: ['SeoulTech international undergraduate application'],
    deadlines: [
      { name: 'Spring 2027 — first round', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-02', date: '7 September – 2 October 2026', time: '17:00', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://global.seoultech.ac.kr/notice/notice?bidx=895056&bnum=58432&do=commonview', verified: '2026-10-07', note: null },
      { name: 'Spring 2027 — second round', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-18', date: '9–18 November 2026', time: '17:00', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://global.seoultech.ac.kr/notice/notice?bidx=895056&bnum=58432&do=commonview', verified: '2026-10-07', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admission guidelines'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Coordinator professors support international students from admission to graduation.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Requirements are set in the admission guidelines, which were not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Intensive Korean language education is part of the International College programme.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'tuition is published in the admission guide; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission guide',
    items: [ { label: 'Tuition', text: 'Published per college in the admission guide' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official admission guide',
    note: 'As a national university, SeoulTech charges lower tuition than most private universities in Seoul.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'SeoulTech lists scholarships for international students in its admission guide; the values were not read during this check.' },
    merit: [], needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate admission for international students', url: 'https://global.seoultech.ac.kr/apply/undergraduate' },
    { label: 'Admission guide', url: 'https://en.seoultech.ac.kr/adm/guide/' },
    { label: 'Undergraduate programmes', url: 'https://en.seoultech.ac.kr/adm/under/intro' }
  ],
  verification: { level: 'partial', checked: ['International College structure and departments'], unconfirmed: ['language of instruction per degree','tuition','scholarship values','deadlines','English requirements'] },
  lastVerified: '2026-09-23'
},

{
  id: 'dongguk-university',
  name: 'Dongguk University',
  shortName: 'Dongguk',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul',
  founded: 1906,
  type: 'Private Buddhist-founded university',
  brand: { c1: '#e35205', c2: '#7a2c02', initials: 'DON' },
  description: 'A private university in central Seoul founded on Buddhist principles, with an international admission route, a Global Leaders Track for international students and participation in the Global Korea Scholarship.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English depending on the programme',
  programs: ['business','engineering','humanities','social-sciences','arts','economics','law'],
  englishTaughtPrograms: [],
  programNote: 'Dongguk runs a Dongguk Global Leaders Track for international students; whether a full bachelor can be taken in English was not confirmed during this check.',
  links: {
    website: 'https://www.dongguk.edu/eng/',
    admissions: 'https://www.dongguk.edu/eng/page/446',
    applicationPortal: 'https://www.dongguk.edu/eng/page/446',
    scholarships: 'https://www.dongguk.edu/eng/page/1507',
    cost: 'https://www.dongguk.edu/eng/page/422'
  },
  admissions: {
    platforms: ['Dongguk international admission application'],
    deadlines: [
      { name: 'Spring 2027 — first recruitment: online application', kind: 'application-window', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-21', date: '8–21 October 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Documents by post 8–23 October 2026, or in person 21–23 October; results on 7 December 2026. This is the Seoul campus notice — Dongguk WISE runs its own admissions.', status: 'confirmed', source: 'https://en.dongguk.edu/article/INTSTUNOTICE/detail/26766179', verified: '2026-10-07', note: null }
    ],
    applicationFee: { amount: 100000, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Stated for all departments except the Division of Theater and Fine Art.', source: 'https://www.dongguk.edu/eng/page/422', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admission guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Students who already hold a full government or organisational scholarship are excluded from Dongguk university scholarships.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Requirements are set in the admission guide, which was not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is used for Korean-taught routes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'tuition is published in the admission materials; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission materials',
    items: [ { label: 'Tuition', text: 'Published per college in the admission materials' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official pages',
    note: 'Dongguk notes that tuition can change with school policy, so the current figure should be confirmed.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: 'Dongguk takes part in the Global Korea Scholarship for undergraduate degrees.', note: 'A GKS award is a Korean government scholarship, not a Dongguk one; students holding a full external scholarship are excluded from the university\'s own awards.' },
    merit: [], needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Admission for international students', url: 'https://www.dongguk.edu/eng/page/446' },
    { label: 'Tuition fee', url: 'https://www.dongguk.edu/eng/page/422' },
    { label: 'Global Korea Scholarship (undergraduate)', url: 'https://www.dongguk.edu/eng/page/1507' }
  ],
  verification: { level: 'partial', checked: ['GKS participation','exclusion rule for externally funded students'], unconfirmed: ['English-taught degrees','tuition amounts','English requirements','deadlines'] },
  lastVerified: '2026-09-23'
},

{
  id: 'sookmyung-womens-university',
  name: "Sookmyung Women's University",
  shortName: 'Sookmyung',
  country: 'kr',
  city: 'Seoul',
  founded: 1906,
  region: 'Seoul',
  type: "Private women's university",
  brand: { c1: '#003da5', c2: '#001f52', initials: 'SMU' },
  description: "A private women's university in Seoul offering more than 150 English-taught courses across Korean studies, international studies, business and economics, with several scholarships for international students.",
  englishTaught: false,
  languageOfInstruction: 'Korean and English; over 150 courses a semester are taught in English',
  programs: ['business','economics','social-sciences','humanities','arts','computer-science'],
  englishTaughtPrograms: [],
  programNote: 'Sookmyung offers more than 150 English-taught courses at undergraduate and graduate level, and states that applicants to its English programmes need citizenship of an English-speaking country. It admits women only.',
  links: {
    website: 'https://www.sookmyung.ac.kr/en/',
    admissions: 'https://www.sookmyung.ac.kr/en/admission/undergraduate.do',
    applicationPortal: 'https://www.sookmyung.ac.kr/en/admission/admission-guide.do',
    scholarships: 'https://www.sookmyung.ac.kr/en/university-life/foreign-students.do',
    cost: 'https://www.sookmyung.ac.kr/en/admission/admission-guide.do'
  },
  admissions: {
    platforms: ['Sookmyung international undergraduate application'],
    deadlines: [
      { name: 'Spring 2027 — first round', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-16', date: '7–16 October 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Opens at 10 a.m. KST on 7 October.', status: 'confirmed', source: 'https://www.sookmyung.ac.kr/en/admission/undergraduate.do', verified: '2026-10-07', note: null },
      { name: 'Spring 2027 — second round', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-20', date: '6–20 November 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Opens at 10 a.m. KST on 6 November.', status: 'confirmed', source: 'https://www.sookmyung.ac.kr/en/admission/undergraduate.do', verified: '2026-10-07', note: null },
      { name: 'Spring 2027 — third round', kind: 'round-3', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-12-18', date: '3–18 December 2026', time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Opens at 10 a.m. KST on 3 December.', status: 'confirmed', source: 'https://www.sookmyung.ac.kr/en/admission/undergraduate.do', verified: '2026-10-07', note: null }
    ],
    applicationFee: { amount: 150000, currency: 'KRW', waiverAvailableToInternational: false, waiver: null, note: 'Sookmyung states that applicants submit a payment of \u20a9150,000 with the application.' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admission guidelines'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['This is a women-only university, so applications are limited to female applicants.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: 'Sookmyung states that applicants to its English programmes need citizenship of an English-speaking country.',
    note: 'Requirements for other applicants are set in the admission guidelines, which were not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is used for Korean-taught routes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'tuition is published in the admission materials; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission materials',
    items: [ { label: 'Tuition', text: 'Published per college in the admission materials' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official pages',
    note: 'Living costs in Seoul are extra; a student can earn ₩10,000 an hour through the language tutoring scholarship schemes.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [
      { name: 'Entrance scholarship for international students', amount: 'Not confirmed during this check', eligibility: 'International undergraduate students', deadline: null, application: null, renewable: null, note: 'Sookmyung also lists an alumni scholarship and exchange scholarships.' },
      { name: 'Language teaching scholarship', amount: '₩10,000 per hour for work in the English Speaking Spot or Second Language Tutoring programme', eligibility: 'International students who volunteer in these programmes', deadline: null, application: null, renewable: null, note: 'This is paid work-style support rather than a tuition award.' }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate admission', url: 'https://www.sookmyung.ac.kr/en/admission/undergraduate.do' },
    { label: 'Admission information', url: 'https://www.sookmyung.ac.kr/en/admission/admission-guide.do' },
    { label: 'Support for foreign students', url: 'https://www.sookmyung.ac.kr/en/university-life/foreign-students.do' }
  ],
  verification: { level: 'partial', checked: ['English-taught course volume','citizenship rule for English programmes','language tutoring scholarship','application fee'], unconfirmed: ['tuition amounts','English score requirements','deadlines','entrance scholarship values'] },
  lastVerified: '2026-09-23'
},

{
  id: 'chonnam-national-university',
  name: 'Chonnam National University',
  shortName: 'Chonnam',
  country: 'kr',
  city: 'Gwangju',
  founded: 1952,
  region: 'Gwangju',
  type: 'National research university',
  brand: { c1: '#00447c', c2: '#00233f', initials: 'CNU' },
  description: 'A national university in Gwangju that offers new international students tuition exemptions for four semesters and takes part in the Global Korea Scholarship.',
  englishTaught: false,
  languageOfInstruction: 'Korean, with some courses in English',
  programs: ['engineering','business','humanities','social-sciences','biology','medicine','economics'],
  englishTaughtPrograms: [],
  programNote: 'Teaching is mainly in Korean; English-taught degree options were not confirmed during this check.',
  links: {
    website: 'https://global.jnu.ac.kr/',
    admissions: 'https://international.jnu.ac.kr/',
    applicationPortal: 'https://international.jnu.ac.kr/',
    scholarships: 'https://global.jnu.ac.kr/Academics/Resources/Scholarships',
    cost: 'https://global.jnu.ac.kr/Academics/Resources/Tuition'
  },
  admissions: {
    platforms: ['Chonnam National University international admission application'],
    deadlines: [
      { name: 'Spring 2027 — round 1 (online application)', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-14', date: '1–14 October 2026', time: '18:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do', verified: '2026-10-07', note: 'From the university’s 2027 admission guidelines (dated September 2026). The guide lists document-submission dates separately and has typing errors in some weekdays; the online application dates are given as printed.' },
      { name: 'Spring 2027 — round 2 (online application)', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-10-23', date: '15–23 October 2026', time: '18:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do', verified: '2026-10-07', note: 'From the university’s 2027 admission guidelines (dated September 2026). The guide lists document-submission dates separately and has typing errors in some weekdays; the online application dates are given as printed.' },
      { name: 'Fall 2027 — round 1 (online application)', kind: 'round-1', entryTerm: 'Fall', entryYear: '2027', dateISO: '2027-04-16', date: '1–16 April 2027', time: '18:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do', verified: '2026-12-28', cycleEvidence: {"basis": "explicit-date", "entryTerm": "Fall", "entryYear": "2027", "source": "https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do", "verified": "2026-12-28", "quote": "Round1 2027. Apr. 1.(Thu) ~ Apr. 16.(Fri) 18:00 Fall"}, note: 'From the university’s 2027 admission guidelines (dated September 2026). The guide lists document-submission dates separately and has typing errors in some weekdays; the online application dates are given as printed.' },
      { name: 'Fall 2027 — round 2 (online application)', kind: 'round-2', entryTerm: 'Fall', entryYear: '2027', dateISO: '2027-05-14', date: '26 April – 14 May 2027', time: '18:00', timezone: 'KST', binding: false, appliesTo: 'International undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do', verified: '2026-12-28', cycleEvidence: {"basis": "explicit-date", "entryTerm": "Fall", "entryYear": "2027", "source": "https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do", "verified": "2026-12-28", "quote": "Round2 2027. Apr. 26.(Mon) ~ May. 14.(Fri) 18:00"}, note: 'From the university’s 2027 admission guidelines (dated September 2026). The guide lists document-submission dates separately and has typing errors in some weekdays; the online application dates are given as printed.' }
    ],
    applicationFee: { amount: 70000, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Stated in the 2027 admission guidelines. No cancellation or refund once the application is completed, except in the cases the guide lists.', source: 'https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do', verified: '2026-10-07', status: 'confirmed', cycle: '2027 admission guidelines' },
    documents: ['School transcripts and graduation certificate', 'English or Korean proficiency evidence', 'Documents listed in the admission guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Scholarship results are announced together with the admission result, and the amounts depend on the available budget.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: 'Citizens or nationals of Australia, Canada, England, Ireland, New Zealand, the United States or South Africa are exempt from the English proficiency requirement.',
    note: 'Other applicants follow the requirements in the admission guide, which were not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is used for Korean-taught routes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    status: 'confirmed',
    breakdown: { tuition: 1837000, tuitionText: '\u20a91,837,000\u2013\u20a92,436,000 per semester depending on the college', period: 'semester', includes: 'undergraduate tuition for one semester by college; housing, meals and insurance are extra', published: true },
    academicYear: 'Year not stated on the page', currency: 'KRW', headline: '\u20a91,837,000\u2013\u20a92,436,000 tuition per semester, by college',
    items: [ { label: 'Tuition per semester — Business Administration (lowest)', amount: 1837000 }, { label: 'Tuition per semester — Humanities, Social Sciences', amount: 1869000 }, { label: 'Tuition per semester — Natural Sciences, Nursing, Human Ecology', amount: 2200000 }, { label: 'Tuition per semester — Engineering (Gwangju)', amount: 2370000 }, { label: 'Tuition per semester — Arts (highest)', amount: 2436000 } ],
    billedSubtotal: null, totalText: 'Tuition only; housing, meals and insurance are not included',
    note: 'From the undergraduate tuition table on the university’s international site. The table does not state its academic year. New international students can be exempted from tuition for four semesters under the university scholarship scheme.',
    source: 'https://global.jnu.ac.kr/Academics/Resources/Tuition', verified: '2026-10-07', studentCategory: 'Undergraduates, by college'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: false, competitiveness: 'The scheme is for new students, and the amounts depend on budget.', howToApply: 'Considered with the admission application.', note: 'The exemption covers tuition, the entrance fee and association dues for four semesters, but not housing or living costs, so it is not a full ride.' },
    merit: [ { name: 'New international student tuition exemption', amount: 'Exemption from tuition, entrance fee and association dues for four semesters', eligibility: 'New international students', deadline: null, application: 'Announced with the admission result', renewable: false, note: 'Amounts are subject to budget availability.' } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'The university also takes part in the Global Korea Scholarship for undergraduate degrees.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Scholarships', url: 'https://global.jnu.ac.kr/Academics/Resources/Scholarships' },
    { label: 'Tuition', url: 'https://global.jnu.ac.kr/Academics/Resources/Tuition' },
    { label: 'Office of International Affairs', url: 'https://international.jnu.ac.kr/' }
  ],
  verification: { level: 'partial', checked: ['tuition exemption scheme','English requirement exemption by nationality','GKS participation'], unconfirmed: ['English-taught degrees','tuition amounts','English score requirements','deadlines'] },
  lastVerified: '2026-09-23'
},

{
  id: 'incheon-national-university',
  name: 'Incheon National University',
  shortName: 'INU',
  country: 'kr',
  city: 'Incheon',
  region: 'Incheon',
  founded: 1979,
  type: 'National university',
  brand: { c1: '#004c9b', c2: '#002750', initials: 'INU' },
  description: 'A national university in Incheon with two undergraduate programmes taught fully in English — Korean Trade and Commerce in the School of Northeast Asian Studies, and Public Administration — and scholarships that cover most or all of tuition for many international students.',
  englishTaught: true,
  languageOfInstruction: 'Korean and English; two undergraduate programmes are taught fully in English',
  programs: ['business','economics','social-sciences','engineering','computer-science'],
  englishTaughtPrograms: ['business','social-sciences'],
  programNote: 'INU states that Korean Trade & Commerce (School of Northeast Asian Studies) and Public Administration are offered fully in English; other programmes are taught in Korean.',
  links: {
    website: 'https://www.inu.ac.kr/inuengl/',
    admissions: 'https://www.inu.ac.kr/inuengl/8528/subview.do',
    applicationPortal: 'https://www.inu.ac.kr/inuengl/8528/subview.do',
    scholarships: 'https://www.inu.ac.kr/ibe/3882/subview.do',
    cost: 'https://www.inu.ac.kr/inuengl/8498/subview.do'
  },
  admissions: {
    platforms: ['INU international undergraduate application'],
    deadlines: [
      { name: 'International undergraduate admission — latest published schedule', kind: 'intake', entryTerm: 'Spring', entryYear: '2026', date: '8 September – 17 October 2025 (stated for the 2026 Spring semester)', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'The admissions guide page also lists 10 March – 18 April 2025 for the 2025 Fall semester.', status: 'previous-cycle', source: 'https://www.inu.ac.kr/inuengl/8529/subview.do', verified: '2026-10-07', note: 'The page read on 7 October 2026 still shows the schedule for 2025 Fall and 2026 Spring; no dates for 2027 are published there.' }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['Proof that the applicant and both parents are foreign nationals from birth', 'High school completion or an equivalent qualification', 'Language proficiency evidence'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Eligibility is strict: the applicant and both parents must have held foreign nationality from birth.']
  },
  english: {
    ielts: { min: 5.5, recommended: null, note: 'The English track, which applies to the International Business and Economics major, asks for IELTS 5.5.' },
    toefl: { min: 75, recommended: null, scales: [{ period: 'pre2026', min: 75, note: 'TOEFL iBT 75 for the English track.' }], note: 'TOEFL iBT 75 for the English track.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    otherTests: 'TOEIC 700 or PETS level 4 are also accepted. The Korean track needs TOPIK level 3 or above, INU Language Center level 4, or a pass in the INU Korean proficiency test; Korean Language and Literature and IBE need TOPIK level 4.',
    waiver: 'Students from countries where English is the mother tongue \u2014 Australia, Canada, Ireland, New Zealand, the United Kingdom, the United States and South Africa \u2014 are exempt.',
    note: 'The English-track requirement applies to the International Business and Economics major; other majors are taught in Korean and set TOPIK levels instead.',
    source: 'https://www.inu.ac.kr/inuengl/8530/subview.do',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply, and whether SAT results are accepted was not confirmed here.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK is used for Korean-taught routes.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'tuition is published on the university pages; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published on the official pages',
    items: [ { label: 'Tuition', text: 'Published per college on the official pages' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official pages',
    note: 'INU states that almost all international students receive a needs-based scholarship covering most or all of tuition.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: true, basis: 'need-based', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: null, competitiveness: 'INU states that almost all international students receive a needs-based scholarship.', howToApply: 'Through the admission and scholarship process.', note: 'Even a full tuition scholarship leaves housing, food and living costs to the student.' },
    merit: [ { name: 'Language proficiency and GPA scholarships', amount: 'Varies with language level and grades', eligibility: 'International undergraduate students', deadline: null, application: 'Through the university', renewable: null, note: null } ],
    needBased: { availableToInternational: true, meetsFullNeed: null, needBlindInternational: null, forms: [], deadlines: null, note: 'INU describes a needs-based scholarship that covers most or all of tuition for almost all international students.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate application', url: 'https://www.inu.ac.kr/inuengl/8528/subview.do' },
    { label: 'Tuition and scholarship', url: 'https://www.inu.ac.kr/ibe/3882/subview.do' },
    { label: 'Undergraduate tuition fee', url: 'https://www.inu.ac.kr/inuengl/8498/subview.do' },
    { label: 'About — history and facts', url: 'https://www.inu.ac.kr/inuengl/8557/subview.do' }
  ],
  verification: { level: 'partial', checked: ['fully English-taught programmes','eligibility rule','scholarship coverage description','english (IELTS, TOEFL, TOEIC minimums and TOPIK levels)'], unconfirmed: ['tuition amounts','2027 dates'] },
  lastVerified: '2026-09-23'
},

{
  id: 'soongsil-university',
  name: 'Soongsil University',
  shortName: 'Soongsil',
  country: 'kr',
  city: 'Seoul',
  region: 'Seoul',
  founded: 1897,
  type: 'Private university',
  brand: { c1: '#00539b', c2: '#002b52', initials: 'SSU' },
  description: 'A private university in central Seoul with about 1,600 international undergraduates, teaching in Korean and English and requiring TOPIK level 4 for graduation.',
  englishTaught: false,
  languageOfInstruction: 'Korean and English (some courses are also taught in Chinese)',
  programs: ['business','engineering','computer-science','social-sciences','humanities','economics','law'],
  englishTaughtPrograms: [],
  programNote: 'Soongsil states that all admitted students must reach TOPIK grade 4 to graduate, so Korean is needed even where courses are taught in English.',
  links: {
    website: 'https://eng.ssu.ac.kr/',
    admissions: 'https://eng.ssu.ac.kr/admission/undergraduate/',
    applicationPortal: 'https://eng.ssu.ac.kr/admission/undergraduate/',
    scholarships: 'https://eng.ssu.ac.kr/academics/academic-affairs/scholarship/',
    cost: 'https://eng.ssu.ac.kr/academics/academic-affairs/scholarship/'
  },
  admissions: {
    platforms: ['Soongsil University international admission application'],
    deadlines: [
      { name: 'International undergraduate admission', kind: 'intake', entryTerm: 'Spring or Fall', entryYear: '2027', date: 'Published in the admission guidelines', status: 'not-confirmed', binding: false, appliesTo: 'New and transfer international applicants', conditions: 'Soongsil publishes special procedures for new and transfer international students for each intake; the 2027 dates were not read during this check', source: 'https://eng.ssu.ac.kr/admission/undergraduate/', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Language proficiency evidence', 'Documents listed in the admission procedures'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Soongsil Global Scholarships cannot be combined with other university scholarships.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Scholarships are linked to Korean language ability; English requirements were not confirmed during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'Admission is by document screening under the international route; the US test-optional classification does not apply.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'TOPIK grade 4 is required for graduation, whatever the language of teaching.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Korea, or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'tuition is published in the admission materials; the figures were not read during this check' },
    academicYear: '2026–2027', currency: 'KRW', headline: 'Tuition published in the admission materials',
    items: [ { label: 'Tuition', text: 'Published per college in the admission materials' } ],
    billedSubtotal: null, totalText: 'Not confirmed — see the official pages',
    note: 'Living costs in Seoul are extra.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: 'merit', covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Soongsil Global Scholarships are for excellent students and cannot be combined with other scholarships on campus; the values were not read during this check.' },
    merit: [ { name: 'Soongsil Global Scholarship', amount: 'Not confirmed during this check', eligibility: 'Excellent international students', deadline: null, application: null, renewable: null, note: 'Cannot be combined with other university scholarships.' } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate admission', url: 'https://eng.ssu.ac.kr/admission/undergraduate/' },
    { label: 'Scholarships', url: 'https://eng.ssu.ac.kr/academics/academic-affairs/scholarship/' },
    { label: 'Special procedures for new and transfer international students (PDF)', url: 'https://iphak.ssu.ac.kr/upload/SSU(1)_26030384642.pdf' },
    { label: 'About — history and facts', url: 'https://study.ssu.ac.kr/en/introduction/overview.do' }
  ],
  verification: { level: 'partial', checked: ['TOPIK graduation requirement','scholarship exclusivity rule'], unconfirmed: ['English-taught degrees','tuition amounts','English requirements','deadlines'] },
  lastVerified: '2026-09-23'
},

{
  "id": "suny-korea",
  "name": "SUNY Korea (The State University of New York, Korea)",
  "shortName": "SUNY Korea",
  "country": "kr",
  "city": "Incheon (Songdo)",
  "region": "Incheon",
  "founded": 2012,
  "type": "Korean campus of a US public university",
  "institutionKind": "public",
  "degrees": [
    "bachelor"
  ],
  "brand": {
    "c1": "#990000",
    "c2": "#5c0000",
    "initials": "SK"
  },
  "description": "The Korean campus of the State University of New York, on the Incheon Global Campus in Songdo. It teaches Stony Brook University bachelor’s degrees in English — applied mathematics and statistics, business management, computer science, electrical and mechanical engineering, and technological systems management — plus two-year Fashion Institute of Technology programmes.",
  "englishTaught": true,
  "languageOfInstruction": "English",
  "programs": [
    "engineering",
    "computer-science",
    "business",
    "mathematics"
  ],
  "englishTaughtPrograms": [
    "engineering",
    "computer-science",
    "business",
    "mathematics"
  ],
  "programNote": "Stony Brook University majors at SUNY Korea are taught in English. The Fashion Institute of Technology programmes on the same campus lead to a two-year Associate in Applied Science degree, not a bachelor’s degree.",
  "links": {
    "website": "https://www.sunykorea.ac.kr/en/",
    "admissions": "https://www.sunykorea.ac.kr/adm/html/sub02/0201.html",
    "internationalAdmissions": "https://www.sunykorea.ac.kr/adm/html/sub02/02020101.html",
    "applicationPortal": "https://apply.sunykorea.ac.kr/",
    "scholarships": "https://www.sunykorea.ac.kr/costaid/",
    "financialAid": "https://www.sunykorea.ac.kr/costaid/",
    "programs": "https://www.sunykorea.ac.kr/adm/html/sub02/0201.html",
    "cost": "https://www.sunykorea.ac.kr/costaid/html/sub01/0101.html"
  },
  "admissions": {
    "platforms": [
      "SUNY Korea online application"
    ],
    "deadlines": [
      {
        "name": "Spring 2027 — second priority deadline",
        "kind": "priority",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2026-12-16",
        "date": "29 September – 16 December 2026",
        "binding": false,
        "appliesTo": "Applicants to Stony Brook University programmes at SUNY Korea",
        "conditions": "Non-Korean applicants are advised to apply by this date to leave time for the visa.",
        "status": "confirmed",
        "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html",
        "verified": "2026-12-28", "cycleEvidence": {"basis": "page-context", "entryTerm": "Spring", "entryYear": "2027", "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html", "verified": "2026-12-28", "quote": "Spring 2027 Application Timeline"},
        "note": null
      },
      {
        "name": "Spring 2027 — final deadline",
        "kind": "application-window",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2027-01-20",
        "date": "17 December 2026 – 20 January 2027",
        "binding": false,
        "appliesTo": "Applicants to Stony Brook University programmes at SUNY Korea",
        "conditions": "Final period for spring entry.",
        "status": "confirmed",
        "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html",
        "verified": "2026-12-28", "cycleEvidence": {"basis": "page-context", "entryTerm": "Spring", "entryYear": "2027", "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html", "verified": "2026-12-28", "quote": "Spring 2027 Application Timeline"},
        "note": null
      },
      {
        "name": "Fall 2027 — first priority deadline",
        "kind": "priority",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2026-12-16",
        "date": "19 October – 16 December 2026",
        "binding": false,
        "appliesTo": "Applicants to Stony Brook University programmes at SUNY Korea",
        "conditions": "Applicants in this period have priority in scholarship consideration.",
        "status": "confirmed",
        "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html",
        "verified": "2026-12-28", "cycleEvidence": {"basis": "page-context", "entryTerm": "Autumn", "entryYear": "2027", "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html", "verified": "2026-12-28", "quote": "Fall 2027 Application Timeline"},
        "note": null
      },
      {
        "name": "Fall 2027 — second priority deadline",
        "kind": "priority",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-03-18",
        "date": "17 December 2026 – 18 March 2027",
        "binding": false,
        "appliesTo": "Applicants to Stony Brook University programmes at SUNY Korea",
        "conditions": "Non-Korean applicants are advised to apply by this date to leave time for the visa.",
        "status": "confirmed",
        "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html",
        "verified": "2026-12-28", "cycleEvidence": {"basis": "page-context", "entryTerm": "Autumn", "entryYear": "2027", "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html", "verified": "2026-12-28", "quote": "Fall 2027 Application Timeline"},
        "note": null
      },
      {
        "name": "Fall 2027 — final deadline",
        "kind": "application-window",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-06-24",
        "date": "19 March – 24 June 2027",
        "binding": false,
        "appliesTo": "Applicants to Stony Brook University programmes at SUNY Korea",
        "conditions": "Final period for fall entry. Applications usually take 4–6 weeks to review.",
        "status": "confirmed",
        "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html",
        "verified": "2026-12-28", "cycleEvidence": {"basis": "page-context", "entryTerm": "Autumn", "entryYear": "2027", "source": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html", "verified": "2026-12-28", "quote": "Fall 2027 Application Timeline"},
        "note": null
      }
    ],
    "applicationFee": {
      "amount": 50,
      "currency": "USD",
      "waiverAvailableToInternational": null,
      "waiver": null,
      "note": "Paid after submitting the online application."
    },
    "documents": [
      "Online application with personal statement",
      "High school transcript (official documents in English)",
      "Official English proficiency test score report",
      "At least one recommendation letter (Stony Brook University applicants)"
    ],
    "recommendations": "At least one recommendation letter for Stony Brook University applicants",
    "essay": null,
    "interview": "There is no interview in the standard process.",
    "notes": []
  },
  "english": {
    "ielts": {
      "min": 6.5,
      "recommended": null,
      "note": "Minimum score for Stony Brook University programmes."
    },
    "toefl": {
      "min": 80,
      "recommended": null,
      "scales": [
        {
          "period": "pre2026",
          "min": 80,
          "recommended": null
        },
        {
          "period": "post2026",
          "min": 4,
          "recommended": null
        }
      ],
      "note": "80 for exams taken before 21 January 2026; 4 for exams taken after that date (institution code 7499)."
    },
    "duolingo": {
      "min": 105,
      "recommended": null,
      "note": "Minimum Duolingo English Test score."
    },
    "waiver": null,
    "note": "PTE Academic 53, SAT Reading and Writing 480, ACT English 19, IB English HL 5 and A-level English C are also accepted. Scores must be reported officially by the application deadline; applicants without a qualifying score can be admitted provisionally through the Intensive English Center."
  },
  "academics": {
    "gpa": null,
    "sat": {
      "policy": "optional",
      "note": "SUNY Korea says applicants are highly advised to submit SAT, ACT or other academic credentials; they are not listed as required."
    },
    "act": {
      "policy": "optional",
      "note": "Same as the SAT."
    },
    "otherTests": null,
    "internationalQualifications": null
  },
  "costs": {
    "breakdown": {
      "tuition": 11775,
      "tuitionText": "$11,775 per semester of full-time undergraduate tuition (Fall 2026, non-New York State resident)",
      "includes": "tuition only; course-specific fees, the dormitory and living costs are extra",
      "published": true,
      "period": "semester"
    },
    "academicYear": "2026–2027",
    "currency": "USD",
    "headline": "$11,775 per semester in full-time undergraduate tuition (Fall 2026, non-New York State resident)",
    "items": [
      {
        "label": "Full-time undergraduate tuition per semester, non-New York State resident (Fall 2026)",
        "amount": 11775
      }
    ],
    "billedSubtotal": null,
    "totalText": "$11,775 per semester as listed for Fall 2026; course fees, dormitory and living costs are extra",
    "note": "SUNY Korea’s tuition installment plan gives the Fall 2026 semester balance as $11,775, so the listed figure is for one semester. Dormitory rates are published by the Incheon Global Campus.",
    "status": "previous-cycle"
  },
  "scholarships": {
    "fullRide": {
      "available": null,
      "internationalEligible": null,
      "basis": null,
      "covers": {
        "tuition": null,
        "housing": null,
        "meals": null,
        "insurance": null,
        "books": null
      },
      "renewable": null,
      "competitiveness": null,
      "howToApply": null,
      "note": "Scholarship details were not read; applying by the first priority deadline gives priority in scholarship consideration."
    },
    "merit": [],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": null,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": "First priority deadline",
      "note": "Scholarship amounts and eligibility were not confirmed during this check."
    }
  },
  "sources": [
    {
      "label": "Application timeline",
      "url": "https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html"
    },
    {
      "label": "Undergraduate academics",
      "url": "https://www.sunykorea.ac.kr/adm/html/sub02/0201.html"
    },
    {
      "label": "Undergraduate FAQ",
      "url": "https://www.sunykorea.ac.kr/adm/html/sub02/0207.html"
    },
    {
      "label": "Tuition",
      "url": "https://www.sunykorea.ac.kr/costaid/html/sub01/0101.html"
    },
    {
      "label": "Application documents — Stony Brook University programmes",
      "url": "https://www.sunykorea.ac.kr/adm/html/sub02/02010103.html"
    },
    {
      "label": "About — history and facts",
      "url": "https://www.sunykorea.ac.kr/en/html/sub01/010201.html"
    },
    {
      "label": "Tuition installment plan",
      "url": "https://sunykorea.ac.kr/costaid/html/sub03/0301.html"
    }
  ],
  "verification": {
    "level": "partial",
    "checked": [
      "language and majors",
      "application timeline for 2027",
      "application fee",
      "listed tuition",
      "English tests",
      "SAT/ACT policy",
      "founding year",
      "tuition period"
    ],
    "unconfirmed": [
      "scholarships",
      "dormitory costs"
    ]
  },
  "lastVerified": "2026-10-04",
  "photos": {
    "main": null,
    "gallery": [],
    "city": null
  }
},

{
  "id": "dongseo-university",
  "name": "Dongseo University",
  "shortName": "DSU",
  "country": "kr",
  "city": "Busan",
  "region": "Busan",
  "founded": 1992,
  "type": "Private university",
  "institutionKind": "private",
  "degrees": [
    "bachelor"
  ],
  "brand": {
    "c1": "#00467F",
    "c2": "#002a4d",
    "initials": "DSU"
  },
  "description": "A private university in Busan. Its International College has English-track majors; for first-year applicants these are Computer Science and Film and Visual Effects, while the other English-track majors take transfer students only. Admission scholarships waive 20%–100% of the first semester’s tuition by English score, and later scholarships depend on grades.",
  "englishTaught": true,
  "languageOfInstruction": "English",
  "programs": [
    "computer-science",
    "arts",
    "business"
  ],
  "englishTaughtPrograms": [
    "computer-science",
    "arts"
  ],
  "programNote": "English tracks exist only where the guideline says so. For first-year applicants the English-track majors in the International College are Computer Science and Film and Visual Effects; Global Business Administration, Game Development and Digital Design are marked “transfer only”. Other programmes are taught in Korean.",
  "links": {
    "website": "https://uni.dongseo.ac.kr/eng/",
    "admissions": "https://uni.dongseo.ac.kr/eng/index.php?pCode=Admission",
    "internationalAdmissions": "https://uni.dongseo.ac.kr/eng/index.php?pCode=Eligibility",
    "applicationPortal": "https://uni.dongseo.ac.kr/eng/index.php?pCode=HowtoApply",
    "scholarships": "https://uni.dongseo.ac.kr/eng/index.php?pCode=CostsNAid",
    "financialAid": "https://uni.dongseo.ac.kr/eng/index.php?pCode=CostsNAid",
    "programs": "https://uni.dongseo.ac.kr/ic/",
    "cost": "https://uni.dongseo.ac.kr/eng/index.php?pCode=CostsNAid"
  },
  "admissions": {
    "platforms": [
      "JinhakApply (online application only)"
    ],
    "deadlines": [
      {
        "name": "Spring 2027 — round 1",
        "kind": "round-1",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2026-10-31",
        "date": "1–31 October 2026",
        "time": "18:00",
        "timezone": "KST",
        "binding": false,
        "appliesTo": "International undergraduate applicants",
        "conditions": "Online application through JinhakApply and submission of documents 1–31 October 2026. Results announced 9 December 2026.",
        "status": "confirmed",
        "source": "https://uni.dongseo.ac.kr/eng/index.php?pCode=MN5000141&mode=view&idx=534",
        "verified": "2026-10-04",
        "note": null
      },
      {
        "name": "Spring 2027 — round 2",
        "kind": "round-2",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2027-01-03",
        "date": "21 December 2026 – 3 January 2027",
        "time": "18:00",
        "timezone": "KST",
        "binding": false,
        "appliesTo": "International undergraduate applicants",
        "conditions": "Online application through JinhakApply and submission of documents 21 December 2026 – 3 January 2027. Results announced 18 January 2027.",
        "status": "confirmed",
        "source": "https://uni.dongseo.ac.kr/eng/index.php?pCode=MN5000141&mode=view&idx=534",
        "verified": "2026-10-04",
        "note": null
      },
      {
        "name": "Spring 2027 — round 3",
        "kind": "round-3",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2027-01-29",
        "date": "25–29 January 2027",
        "time": "18:00",
        "timezone": "KST",
        "binding": false,
        "appliesTo": "International undergraduate applicants",
        "conditions": "Online application through JinhakApply and submission of documents 25–29 January 2027. Results announced 12 February 2027.",
        "status": "confirmed",
        "source": "https://uni.dongseo.ac.kr/eng/index.php?pCode=MN5000141&mode=view&idx=534",
        "verified": "2026-10-04",
        "note": null
      },
      {
        "name": "Fall semester — application deadline",
        "kind": "application-window",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-05-31",
        "date": "31 May 2027",
        "binding": false,
        "appliesTo": "International undergraduate applicants",
        "conditions": "The how-to-apply page gives 31 May for the fall semester; the guideline for fall 2027 had not been issued.",
        "status": "not-confirmed",
        "source": "https://uni.dongseo.ac.kr/eng/index.php?pCode=HowtoApply",
        "verified": "2026-10-04",
        "note": "Published as a recurring date without a year."
      }
    ],
    "applicationFee": {
      "amount": 60000,
      "currency": "KRW",
      "waiverAvailableToInternational": null,
      "waiver": "Waived only for admissions under agreements with overseas universities and institutions",
      "note": "Online payment only; ₩60,000 for bachelor’s applicants."
    },
    "documents": [
      "Application forms: personal and academic information, personal statement, teacher evaluation, financial affidavit, study plan, medical report",
      "Certificate and transcript of the highest level of education (apostilled or verified by a Korean embassy)",
      "Bank balance certificate showing ₩16,000,000 or more, issued within 30 days",
      "Copy of passport",
      "English certificate for English-based programmes"
    ],
    "recommendations": "Teacher or professor evaluation form",
    "essay": "Personal statement and study plan forms",
    "interview": null,
    "notes": []
  },
  "english": {
    "ielts": {
      "min": 5.5,
      "recommended": null,
      "note": "For English-track programmes; also required for graduation."
    },
    "toefl": {
      "min": 59,
      "recommended": null,
      "scales": [
        {
          "period": "pre2026",
          "min": 59,
          "recommended": null
        },
        {
          "period": "post2026",
          "min": 3.5,
          "recommended": null
        }
      ],
      "note": "TOEFL iBT 3.5, or 59 on the previous scale."
    },
    "duolingo": {
      "min": null,
      "recommended": null,
      "note": "Not confirmed during this check."
    },
    "waiver": "Citizens of countries where English is the native or official language may be exempt with proof of secondary or higher education in English.",
    "note": "CEFR B2 or NEW TEPS 202 are also accepted. Korean-track programmes require TOPIK instead."
  },
  "academics": {
    "gpa": null,
    "sat": {
      "policy": "not-applicable",
      "note": "Admission is on school-leaving qualifications rather than the SAT or ACT."
    },
    "act": {
      "policy": "not-applicable",
      "note": "The US test-optional classification does not apply to this admission route."
    },
    "otherTests": null,
    "internationalQualifications": "High school graduation in Korea or abroad; the applicant and both parents must hold non-Korean citizenship."
  },
  "costs": {
    "breakdown": {
      "tuition": 4223000,
      "period": "semester",
      "tuitionText": "₩4,223,000 in the first semester for engineering, arts and media (₩4,110,000 afterwards); ₩3,120,000 for humanities and social sciences (₩3,007,000 afterwards)",
      "includes": "tuition only; the dormitory (₩600,000–₩850,000 a semester), insurance and living costs are extra",
      "published": true
    },
    "academicYear": "2027",
    "currency": "KRW",
    "headline": "₩3,120,000–₩4,223,000 tuition in the first semester",
    "items": [
      {
        "label": "Tuition, first semester — engineering, arts, media",
        "amount": 4223000
      },
      {
        "label": "Tuition, later semesters — engineering, arts, media",
        "amount": 4110000
      },
      {
        "label": "Tuition, first semester — humanities and social sciences",
        "amount": 3120000
      },
      {
        "label": "Tuition, later semesters — humanities and social sciences",
        "amount": 3007000
      },
      {
        "label": "Dormitory per semester (16 weeks), by room type",
        "text": "₩600,000–₩850,000"
      }
    ],
    "billedSubtotal": null,
    "totalText": "About ₩8,333,000 in tuition in the first year for engineering and arts majors, before any scholarship",
    "note": "From the guideline for the 2027 spring semester. The English-track majors open to first-year applicants are in the engineering and arts fields.",
    "source": "https://uni.dongseo.ac.kr/eng/index.php?pCode=MN5000141&mode=view&idx=534",
    "verified": "2026-10-04"
  },
  "scholarships": {
    "fullRide": {
      "available": false,
      "internationalEligible": true,
      "basis": "merit",
      "covers": {
        "tuition": false,
        "housing": false,
        "meals": false,
        "insurance": false,
        "books": false
      },
      "renewable": null,
      "competitiveness": null,
      "howToApply": null,
      "note": "The admission scholarship waives 20%–100% of tuition for the first semester only and provides a dormitory place for one to four semesters; from the second semester a GPA-based scholarship covers 20%–70% of tuition. It is not full funding."
    },
    "merit": [
      {
        "name": "International Student Admission Scholarship (English track)",
        "amount": "100%, 60%, 30% or 20% of first-semester tuition",
        "internationalEligible": true,
        "deadline": "With the application",
        "note": "By English score: IELTS 7.5 (100%), 7.0 (60%), 6.5 (30%), 5.5 (20%), with TOEFL equivalents. First semester only."
      },
      {
        "name": "Living Allowance Scholarship",
        "amount": "Dormitory place for 4, 2 or 1 semesters",
        "internationalEligible": true,
        "deadline": null,
        "note": "Tied to the admission scholarship grade (S, A, or B and C); vacation periods are excluded."
      },
      {
        "name": "International Merit Scholarship",
        "amount": "70%, 50% or 20% of tuition",
        "internationalEligible": true,
        "deadline": null,
        "note": "From the second semester, awarded automatically: top 10% of GPA, top 25%, or a GPA of 2.5 or above, with at least 15 credits a semester."
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "The 2027 guideline describes score- and GPA-based scholarships only."
    }
  },
  "sources": [
    {
      "label": "Guidelines for international admission, 2027 spring semester (PDF)",
      "url": "https://uni.dongseo.ac.kr/eng/index.php?pCode=MN5000141&mode=view&idx=534"
    },
    {
      "label": "Undergraduate eligibility",
      "url": "https://uni.dongseo.ac.kr/eng/index.php?pCode=Eligibility"
    },
    {
      "label": "How to apply",
      "url": "https://uni.dongseo.ac.kr/eng/index.php?pCode=HowtoApply"
    },
    {
      "label": "Costs and aid",
      "url": "https://uni.dongseo.ac.kr/eng/index.php?pCode=CostsNAid"
    },
    {
      "label": "Admission guidelines",
      "url": "https://uni.dongseo.ac.kr/eng/index.php?pCode=MN5000141"
    },
    {
      "label": "About — history and facts",
      "url": "https://uni.dongseo.ac.kr/eng/index.php?pCode=History"
    }
  ],
  "verification": {
    "level": "partial",
    "checked": [
      "English-track majors for first-year applicants",
      "rounds for spring 2027",
      "application fee",
      "English requirement",
      "tuition",
      "scholarships",
      "dormitory rates",
      "founding year"
    ],
    "unconfirmed": [
      "fall 2027 rounds",
      "Duolingo acceptance"
    ]
  },
  "lastVerified": "2026-10-04",
  "photos": {
    "main": null,
    "gallery": [],
    "city": null
  }
}
);
