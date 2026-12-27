/* ============================================================
   Japan — university records
   Figures come from the official pages listed in `sources`.
   Unconfirmed fields are null and render as
   "Not confirmed — check official source".
   ============================================================ */
window.UNIPATH.universities.push(
{
  id: 'university-of-tokyo',
  name: 'The University of Tokyo',
  shortName: 'UTokyo',
  country: 'jp',
  city: 'Tokyo',
  region: 'Bunkyo, Tokyo',
  founded: 1877,
  type: 'National research university',
  brand: { c1: '#004098', c2: '#001f4a', initials: '東' },
  description: 'Japan\'s leading national university. Fees are set at the national rate and are identical for international and domestic students. For a school leaver, the English-taught way in is the new College of Design, a five-year combined bachelor\'s and master\'s programme whose first cohort starts in September 2027. PEAK, the earlier English-medium programme, has stopped recruiting, and the Global Science Course takes only transfer students.',
  englishTaught: false,
  languageOfInstruction: 'Japanese, with some English-taught routes',
  programs: ['engineering','computer-science','economics','mathematics','biology','social-sciences','humanities','law','medicine','arts'],
  englishTaughtPrograms: [],
  programNote: 'The field tags above describe the university as a whole, where most undergraduate teaching is in Japanese. The College of Design is taught in English but is a single interdisciplinary programme without conventional majors, so no field is marked as English-taught. PEAK is closed to new applicants; the Global Science Course admits transfer students into the third year of the Faculty of Science.',
  links: {
    website: 'https://www.u-tokyo.ac.jp/en/',
    admissions: 'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_admissions.html',
    internationalAdmissions: 'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html',
    applicationPortal: null,
    scholarships: 'https://www.u-tokyo.ac.jp/en/prospective-students/tuition_scholarships.html',
    financialAid: 'https://www.u-tokyo.ac.jp/en/prospective-students/exemptions.html',
    programs: 'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_admissions.html',
    cost: 'https://www.u-tokyo.ac.jp/en/prospective-students/tuition_fees.html'
  },
  admissions: {
    platforms: [],
    deadlines: [
      {"name": "College of Design — final grades for conditional offers", "kind": "documents", "entryTerm": "September", "entryYear": "2027", "dateISO": "2027-08-16", "date": "16 August 2027", "appliesTo": "Route B applicants holding a conditional offer", "conditions": "Send final standardized test or qualification scores.", "status": "confirmed", "source": "https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/", "verified": "2026-11-16", "cycleEvidence": {"basis": "explicit-date", "source": "https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/", "verified": "2026-11-16", "quote": "August 16, 2027", "entryTerm": "September", "entryYear": "2027"}},
      { name: 'College of Design — Route B application period', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2026-11-05', date: '15 October – 5 November 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'Applicants using IB, A-levels or other designated tests and qualifications (Route B, 50 places)', conditions: 'Applications open at 09:00 JST on 15 October and close at 17:00 JST on 5 November 2026; everything is submitted online. Applicants for September 2027 cannot also apply to other UTokyo programmes for April 2027. Route A (50 places) uses the Japanese Common Test in January 2027.', status: 'confirmed', source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/", "verified": "2026-11-16", "quote": "November 5 at 5:00 PM (JST), 2026", "entryTerm": "September", "entryYear": "2027"}, note: 'Applicants unsure about eligibility had to contact the office by 17:00 JST on 25 September 2026.' },
      { name: 'College of Design — video assignment', kind: 'portfolio', entryTerm: 'September', entryYear: '2027', dateISO: '2026-11-16', date: '13–16 November 2026', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'Route B applicants', conditions: 'Submitted through the online application system from 12:00 JST on 13 November to 23:59 JST on 16 November 2026.', status: 'confirmed', source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/", "verified": "2026-11-16", "quote": "November 16 at 11:59 PM (JST), 2026", "entryTerm": "September", "entryYear": "2027"}, note: null },
      { name: 'College of Design — online interviews', kind: 'interview', entryTerm: 'September', entryYear: '2027', dateISO: '2027-01-22', date: '13–22 January 2027', binding: false, appliesTo: 'Route B applicants who pass the first screening', conditions: 'First-screening results on 22 December 2026; interviews are online and in English.', status: 'confirmed', source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/', verified: '2026-09-30', note: null },
      { name: 'College of Design — admission decisions', kind: 'decision', entryTerm: 'September', entryYear: '2027', dateISO: '2027-02-20', date: '20 February 2027', binding: false, appliesTo: 'Route B applicants', conditions: 'Admitted applicants confirm enrolment and pay the admission fee by late March 2027; conditional offers require final scores by 16 August 2027.', status: 'confirmed', source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/', verified: '2026-09-30', note: null },
      { name: 'College of Design — Needs-Based Scholarship application', kind: 'aid', entryTerm: 'September', entryYear: '2027', dateISO: '2026-11-05', date: '15 October – 5 November 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'College of Design applicants on either route, regardless of nationality', conditions: 'Submitted in the online application system together with the admission application; results on 20 February 2027.', status: 'confirmed', source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/", "verified": "2026-11-16", "quote": "October 15 to November 5, 2026", "entryTerm": "September", "entryYear": "2027"}, note: null },
      { name: 'PEAK — programme closing to new applicants', kind: 'notice', entryTerm: 'September', entryYear: '2026', date: 'Last intake was September 2026 enrolment', binding: false, appliesTo: 'International first-year applicants', conditions: 'The University of Tokyo states that the September 2026 enrolment was the last recruitment for PEAK, its English-taught first-year programme, and that PEAK applications are now closed. No PEAK intake is offered for 2027.', status: 'confirmed', source: 'https://peak.c.u-tokyo.ac.jp/apply/index.html', verified: '2026-09-24', note: 'This removes the main English-taught first-year route at Tokyo; check the university site for any replacement before planning an application.' },
      { name: 'Global Science Course (GSC) — transfer route', kind: 'intake', entryTerm: 'Autumn', entryYear: '2027', date: 'Late January – late March (exact dates in the guidelines)', binding: false, appliesTo: 'Students who have already completed at least two years of undergraduate study outside Japan', conditions: 'The GSC schedule page says the application guidelines are updated by late December and that applications run from late January to late March, with evaluation in April–May.', status: 'not-confirmed', source: 'https://www.s.u-tokyo.ac.jp/GSC/admissions/schedule.html', verified: '2026-10-06', note: 'No dated schedule for the next application period was published when the page was read.' }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null,
      note: 'College of Design, 2027 entry (Route B), paid in the online application system. ¥17,000 is refunded, minus transaction fees, to applicants found ineligible, and ¥13,000 to those who do not pass the first screening.',
      source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/', verified: '2026-10-11' },
    documents: [
      'College of Design, Route B: two essays and one video assignment',
      'School transcripts for the final three consecutive years of secondary school',
      'Result of one designated standardized test or qualification, chosen as the primary result',
      'Result of one designated English proficiency test, sent directly by the testing body, unless the applicant qualifies for the English-medium education exemption',
      'Evaluations from evaluators, on the questions in Appendix B3 of the guidelines'
    ],
    recommendations: null,
    essay: null,
    interview: 'College of Design: applicants who pass the first screening have an individual online interview of about 30 minutes on one date between 13 and 22 January 2027. Two web cameras are needed; smartphones and tablets cannot be used as cameras.',
    notes: [
      'This page describes three separate routes; see “Admission routes” for which one applies to you. Requirements, dates and funding of one route do not carry over to another.',
      'Most other undergraduate entry is through the Japanese-language general entrance examination, which requires high Japanese proficiency.'
    ]
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'College of Design: all courses are taught in English. Applicants submit one designated English test unless they qualify for the English-medium education exemption in the guidelines. The figures the guidelines give are called expectations.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'required-alternatives', note: 'College of Design, Route B: one designated standardized test or qualification is required as the primary result. The SAT is one option, with an expected score of 1480 or above and no superscoring; IB, A-levels and other designated qualifications are alternatives. The guidelines say expected scores are not cut-off scores. Route A uses the Japanese Common Test instead.' },
    act: { policy: 'required-alternatives', note: 'College of Design, Route B: the ACT is one option, with an expected composite score of 33 or above and no superscoring. Expected scores are not cut-off scores.' },
    otherTests: 'College of Design, Route B: applicants are advised to submit AP scores with the SAT or ACT if they have them. Other tests such as EJU are not accepted.',
    internationalQualifications: 'Applicants generally need 12 years of formal schooling or an equivalent qualification recognised in Japan.'
  },
  costs: {
    breakdown: { tuition: 642960, includes: "tuition per year, paid in two instalments in November and May; the one-time admission fee and the first-year accommodation at the College of Design are charged separately" },
    academicYear: 'Fees as of 2026, printed in the guidelines for September 2027 entry',
    currency: 'JPY',
    studentCategory: 'College of Design, September 2027 entry; the same national rate applies to domestic and international students',
    source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/',
    verified: '2026-10-11',
    headline: '¥642,960 tuition per year',
    items: [
      { label: 'Admission fee — one-time', amount: 282000 },
      { label: 'Tuition per year (two instalments)', amount: 642960 },
      { label: 'Accommodation, first year — initial cost', amount: 70930, note: 'Required: all first-year College of Design students live at Mejirodai International Village.' },
      { label: 'Accommodation, first year — per month', amount: 82300, note: 'Monthly total as of July 2026.' }
    ],
    totalText: '¥642,960 per year, plus a one-time ¥282,000 admission fee and the required first-year accommodation',
    conflict: {
      text: 'The Application Guidelines of 14 September 2026 give the first-year accommodation as ¥70,930 initially and ¥82,300 a month (as of July 2026). The College of Design FAQ says about ¥88,000 a month including internet and utilities. Both are shown; the guidelines are the dated document.',
      sources: [
        { label: 'College of Design — Application Guidelines 2027, Route B', url: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/' },
        { label: 'College of Design — FAQ', url: 'https://design.adm.u-tokyo.ac.jp/faq/' }
      ]
    },
    note: 'The guidelines say these fees are correct as of July 2026 and may change with university regulations. Recipients of the Needs-Based Scholarship are not eligible for the admission and tuition fee exemption.'
  },
  scholarships: {
    fullRide: {
      available: true,
      internationalEligible: true,
      basis: 'need-based',
      appliesTo: 'College of Design, September 2027 entry',
      covers: { tuition: true, housing: null, meals: null, insurance: null, books: null, stipend: true },
      renewable: true,
      competitiveness: 'Applicants are reviewed on their financial situation; the guidelines do not say how many awards are made.',
      howToApply: 'Complete the scholarship application form in the online application system between 15 October and 5 November 2026, with a statement explaining the need and documents proving it. Results come with the admission decision on 20 February 2027.',
      note: 'UTokyo Design Needs-Based Scholarship: a grant of ¥2,400,000 a year, an amount equivalent to the admission fee in the first year, and one-way travel to Japan for residents overseas, for a maximum of five years. The guidelines describe it as support equivalent to the admission fee, tuition fees and living expenses in Japan; it is paid as money, and housing and meals are not named as separately covered items. From the second year it depends on continuing financial need and satisfactory academic performance. It is open to all applicants regardless of route or nationality.'
    },
    merit: [
      { name: 'UTokyo Design Merit-Based Scholarship', amount: '¥600,000 per year for up to five years', eligibility: 'College of Design students showing exceptional academic excellence, selected by the university on admission results', deadline: null, deadlineScope: 'no-separate-application', application: 'No application for the first year; recipients are notified on 20 February 2027', renewable: true, note: 'From the second year students submit an annual application and are selected on academic performance.' }
    ],
    needBased: {
      availableToInternational: true,
      meetsFullNeed: null,
      needBlindInternational: null,
      forms: ['Scholarship application form in the online application system', 'Statement explaining the need for the scholarship', 'Documents proving financial need'],
      deadlines: 'College of Design: with the admission application.',
      note: 'These awards belong to the College of Design. Scholarships that were published for PEAK applicants are listed under that closed route and are not offered to College of Design applicants on the pages read. UTokyo also runs admission-fee and tuition-fee exemption schemes; recipients of the Needs-Based Scholarship cannot use them.'
    }
  },
  /* Three separate ways into an English-taught degree. Each has its own
     status, applicants, dates and funding; nothing is shared between them. */
  routes: [
    {
      id: 'college-of-design', name: 'College of Design', status: 'open',
      intake: 'September 2027 (first cohort)',
      forWhom: 'School leavers and others with 12 years of schooling or a designated qualification; no nationality restriction. Route A uses the Japanese Common Test, Route B designated international tests and qualifications.',
      summary: 'A five-year combined bachelor\'s and master\'s degree taught entirely in English, for about 100 students a year.',
      facts: [
        { label: 'Application', text: '15 October, 09:00 – 5 November 2026, 17:00 JST, online. Application fee ¥17,000.' },
        { label: 'What is assessed', text: 'Two essays, a video assignment, school transcripts, one standardized test or qualification, an English test and an online interview for those who pass the first screening.' },
        { label: 'Tests', text: 'Expected, not cut-off: SAT 1480 or above, or ACT 33 or above, without superscoring; IB, A-levels and other designated qualifications are alternatives.' },
        { label: 'English', text: 'Expectations: IELTS Academic greater than 6.0, TOEFL iBT greater than 80 (or greater than 4 on the scale used from 21 January 2026), Duolingo greater than 110, Cambridge greater than 169.' },
        { label: 'Decisions', text: '20 February 2027; enrolment on 1 September 2027.' }
      ],
      funding: { status: 'confirmed', text: 'UTokyo Design Needs-Based Scholarship (¥2,400,000 a year plus the admission fee equivalent, up to five years) and Merit-Based Scholarship (¥600,000 a year), both open regardless of nationality.' },
      source: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/', verified: '2026-10-11'
    },
    {
      id: 'peak', name: 'PEAK (Programs in English at Komaba)', status: 'closed',
      intake: 'Last intake: September 2026',
      forWhom: 'No longer open to new applicants.',
      summary: 'Historical information. The University of Tokyo stated that the September 2026 enrolment was the last recruitment for PEAK and that applications are closed; no PEAK intake is offered for 2027.',
      facts: [
        { label: 'Selection, when it ran', text: 'Documentary and interview-based screening through the Admissions Office entrance examination.' },
        { label: 'Scholarships published for PEAK', text: 'The MEXT scholarship could be offered to up to five successful international applicants (admission fee, tuition, ¥120,000 a month and round-trip airfare), and country-specific scholarships existed for students from Vietnam and Indonesia. These were for PEAK applicants and are not offered to College of Design applicants on the pages read.' }
      ],
      funding: { status: 'not-applicable', text: 'The route is closed, so its scholarships cannot be applied for.' },
      source: 'https://peak.c.u-tokyo.ac.jp/apply/index.html', verified: '2026-09-24',
      note: 'The PEAK site did not answer on 11 October 2026; the university\'s page on English-taught undergraduate programmes read that day lists only the Global Science Course.'
    },
    {
      id: 'gsc', name: 'Global Science Course (GSC)', status: 'transfer',
      intake: 'October each year',
      forWhom: 'Transfer students who have already completed at least two years of undergraduate study at a university outside Japan. It is not a route straight from school.',
      summary: 'An all-English transfer programme: students enter the third year of the Faculty of Science and graduate with a Bachelor of Science.',
      facts: [
        { label: 'Schedule', text: 'Guidelines by late December; applications from late January to late March; document screening and an online interview in April–May; decisions by early June; enrolment in October. No dated schedule for the next period was published on the page read.' }
      ],
      funding: { status: 'confirmed', text: 'The university states that all GSC transfer students receive a monthly scholarship of ¥150,000 and accommodation with the monthly rent fully supported.' },
      source: 'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html', verified: '2026-10-11'
    }
  ],
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate programs in English (PEAK and GSC)', url: 'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html' },
    { label: 'Admission fee and tuition', url: 'https://www.u-tokyo.ac.jp/en/prospective-students/tuition_fees.html' },
    { label: 'PEAK fees & scholarships', url: 'https://peak.c.u-tokyo.ac.jp/fees_scholarships/index.html' },
    { label: 'UTokyo College of Design — FAQ (language of instruction)', url: 'https://design.adm.u-tokyo.ac.jp/faq/' },
    { label: 'UTokyo College of Design — Application Guidelines 2027, Route B (fees and scholarships)', url: 'https://design.adm.u-tokyo.ac.jp/admissions/application-guidelines-2027/route-b/' },
    { label: 'Global Science Course — application schedule', url: 'https://www.s.u-tokyo.ac.jp/GSC/admissions/schedule.html' }
  ],
  lastVerified: '2026-10-11'
},

{
  id: 'kyoto-university',
  name: 'Kyoto University',
  country: 'jp',
  city: 'Kyoto',
  region: 'Kyoto Prefecture',
  founded: 1897,
  type: 'National research university',
  brand: { c1: '#1A4E8A', c2: '#0a2648', initials: '京' },
  description: 'Japan\'s second national university and its strongest research rival to UTokyo. Its international undergraduate programme, Kyoto iUP, is unusual and generous: every iUP student receives a full admission-fee waiver plus a full or partial tuition waiver for the entire 4.5-year programme.',
  englishTaught: true,
  languageOfInstruction: 'Bilingual — English and Japanese',
  programs: ['engineering','computer-science','economics','mathematics','biology','social-sciences','humanities','law','medicine','education'],
  englishTaughtPrograms: [],
  programNote: 'Kyoto iUP is a 4.5-year route: a six-month preparatory course followed by four years of undergraduate study in a chosen faculty. Students graduate with academic-level Japanese in addition to their degree. Kyoto iUP states that the first two years are taught in English and/or Japanese, and the final two years focus on the major, "taught mainly or exclusively in Japanese" — so no field is listed as fully English-taught.',
  links: {
    website: 'https://www.kyoto-u.ac.jp/en',
    admissions: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/undergraduate-degree-programs',
    internationalAdmissions: 'https://www.iup.kyoto-u.ac.jp/',
    applicationPortal: 'https://www.iup.kyoto-u.ac.jp/',
    scholarships: 'https://www.kyoto-u.ac.jp/en/education-campus/faq/2-2',
    financialAid: 'https://www.kyoto-u.ac.jp/en/education-campus/faq/2-2',
    programs: 'https://www.iup.kyoto-u.ac.jp/about/overview.html',
    cost: 'https://www.kyoto-u.ac.jp/en/education-campus/faq/2-2'
  },
  admissions: {
    platforms: ['Kyoto iUP online application'],
    deadlines: [
      { name: 'Kyoto iUP — application period (October 2027 enrolment)', kind: 'intake', entryTerm: 'October', entryYear: '2027', dateISO: '2026-12-03', date: '2 November – 3 December 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'International applicants to Kyoto iUP', conditions: 'Applications close at 17:00 JST through the online system. First-screening results on 5 February 2027; online interviews 1–16 March 2027; posted documents must arrive by 16 March 2027. iUP runs 4.5 years, starting with a six-month preparatory course.', status: 'confirmed', source: 'https://www.iup.kyoto-u.ac.jp/apply/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://www.iup.kyoto-u.ac.jp/apply/", "verified": "2026-11-16", "quote": "December 3, 2026 (5 p.m. Japan Standard Time)", "entryTerm": "October", "entryYear": "2027"}, note: null },
      { name: 'Kyoto iUP — first screening results', kind: 'decision', entryTerm: 'October', entryYear: '2027', dateISO: '2027-02-05', date: '5 February 2027', binding: false, appliesTo: 'Applicants who submitted in the November–December window', conditions: 'Announced through the online application system.', status: 'confirmed', source: 'https://www.iup.kyoto-u.ac.jp/apply/', verified: '2026-09-24', note: null },
      { name: 'Kyoto iUP — online interviews', kind: 'interview', entryTerm: 'October', entryYear: '2027', dateISO: '2027-03-16', date: '1–16 March 2027', binding: false, appliesTo: 'Shortlisted applicants', conditions: 'Interviews are held online.', status: 'confirmed', source: 'https://www.iup.kyoto-u.ac.jp/apply/', verified: '2026-09-24', note: null },
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: false, waiver: 'Kyoto University offers no application fee waivers.', note: 'A ¥429 processing fee is added; the fee is non-refundable.' },
    documents: ['Academic transcripts', 'English proficiency test result or Form C', 'Application documents in original form for shortlisted applicants'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Selection runs in multiple stages; shortlisted applicants must submit original documents.']
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: 'Form C may be submitted instead of a test result.',
    note: 'Kyoto iUP requires either a specified English proficiency test result or Form C, and states that applicants are expected to have adequate English proficiency. Minimum scores are published in the annual Application Guidelines PDF rather than on the overview page.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'Not confirmed on the pages consulted.' },
    act: { policy: null, note: 'Not confirmed on the pages consulted.' },
    otherTests: null,
    internationalQualifications: null
  },
  costs: {
    status: 'confirmed',
    breakdown: { published: false },
    academicYear: null,
    currency: 'JPY',
    headline: 'Tuition waived in full or part for all iUP students',
    items: [],
    totalText: null,
    note: 'Kyoto University\'s standard national tuition and admission fee were not captured from an official page during verification — but for iUP students the admission fee is waived in full and tuition is waived fully or partly for the whole 4.5 years. Living costs in Kyoto are additional.'
  },
  scholarships: {
    fullRide: {
      available: true,
      internationalEligible: true,
      basis: 'merit',
      covers: { tuition: true, housing: null, meals: false, insurance: false, books: false },
      renewable: true,
      competitiveness: 'Awarded to all Kyoto iUP students — so the competition is for a place on iUP itself, which is highly selective.',
      howToApply: 'Automatic for admitted iUP students; no separate scholarship application.',
      note: 'Kyoto states that scholarships including full admission-fee waivers and full or partial tuition-fee waivers for four and a half years are available for all Kyoto iUP students, plus a monthly allowance of up to ¥120,000 during the six-month preparatory course. Because the tuition waiver may be partial, do not assume this is always a literal full ride.'
    },
    merit: [
      { name: 'Kyoto iUP scholarship package', amount: 'Full admission-fee waiver plus full or partial tuition waiver for 4.5 years; up to ¥120,000/month during the 6-month preparatory course', eligibility: 'All Kyoto iUP students', deadline: null, application: 'Automatic with iUP admission', renewable: true, note: 'After enrolling in the undergraduate course, further merit-based monthly allowances from supporting companies and organisations are available to eligible students.' }
    ],
    needBased: {
      availableToInternational: null,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Kyoto\'s support for iUP students is awarded as part of the programme rather than through a separate need assessment.'
    }
  },
  housingNote: 'Accommodation in a Kyoto University International House is available for the first one and a half years of the programme (an initial 12-month tenancy extendable by up to six months).',
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Kyoto iUP official site', url: 'https://www.iup.kyoto-u.ac.jp/' },
    { label: 'Kyoto iUP programme overview', url: 'https://www.iup.kyoto-u.ac.jp/about/overview.html' },
    { label: 'Kyoto iUP on the university site', url: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/undergraduate-degree-programs/kyoto-iup-kyoto-university-international-undergraduate-program' },
    { label: 'Kyoto iUP — curriculum', url: 'https://www.iup.kyoto-u.ac.jp/academics/' }
  ],
  lastVerified: '2026-09-19'
},

{
  id: 'waseda-university',
  name: 'Waseda University',
  country: 'jp',
  city: 'Tokyo',
  region: 'Shinjuku, Tokyo',
  founded: 1882,
  type: 'Private research university',
  brand: { c1: '#9E1B32', c2: '#4d0d18', initials: 'W' },
  description: 'The private university with the widest choice of fully English-taught undergraduate degrees in Japan — six schools run English-based programmes, from political economy to engineering. Applications are document-based and can be completed entirely from your home country.',
  englishTaught: true,
  languageOfInstruction: 'English (English-based degree programmes) or Japanese',
  programs: ['economics','business','social-sciences','computer-science','engineering','mathematics','humanities','arts','law'],
  englishTaughtPrograms: ['economics','social-sciences','humanities','mathematics','computer-science','engineering'],
  programNote: 'Six schools offer English-based degrees: Political Science and Economics (Political Science, Economics, Global Political Economy); Social Sciences (TAISI); International Liberal Studies (SILS); Culture, Media and Society (Transcultural Studies, Global Studies in Japanese Cultures); Fundamental Science and Engineering (Mathematical Sciences, Computer Science and Communications Engineering); and Creative Science and Engineering (Mechanical Engineering, Civil and Environmental Engineering).',
  links: {
    website: 'https://www.waseda.jp/top/en/',
    admissions: 'https://www.waseda.jp/inst/admission/en/',
    internationalAdmissions: 'https://www.waseda.jp/inst/admission/en/undergraduate/english/',
    applicationPortal: 'https://www.waseda.jp/inst/admission/en/undergraduate/english/',
    scholarships: 'https://www.waseda.jp/inst/scholarship/en/for-international-students/',
    financialAid: 'https://www.waseda.jp/inst/scholarship/en/for-international-students/',
    programs: 'https://www.waseda.jp/inst/admission/en/undergraduate/english/',
    cost: 'https://www.waseda.jp/inst/admission/en/other/tuition/'
  },
  admissions: {
    platforms: ['Waseda online application'],
    deadlines: [
      { name: 'SILS — AO September 2027 entry, Early Admission', kind: 'round-1', entryTerm: 'September', entryYear: '2027', dateISO: '2027-01-12', date: '7–12 January 2027', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'Applicants to the School of International Liberal Studies (SILS)', conditions: 'Opens at 10:00 JST on 7 January and closes at 23:59 JST on 12 January 2027. Early results on 9 March 2027.', status: 'confirmed', source: 'https://www.waseda.jp/fire/sils/en/applicants/admission/', verified: '2026-10-01', note: null },
      { name: 'SILS — AO September 2027 entry, Regular Admission', kind: 'round-2', entryTerm: 'September', entryYear: '2027', dateISO: '2027-01-28', date: '13–28 January 2027', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'Applicants to the School of International Liberal Studies (SILS)', conditions: 'Closes at 17:00 JST on 28 January 2027. Interview, if required, on 26 or 27 March 2027; results on 13 April 2027; waitlist announcements on 18 May and 1 June 2027.', status: 'confirmed', source: 'https://www.waseda.jp/fire/sils/en/applicants/admission/', verified: '2026-10-01', note: null },
      { name: 'Political Science and Economics — AO September 2027 enrolment', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2027-01-28', date: '7–28 January 2027', binding: false, appliesTo: 'Applicants to the English-based Degree Program, School of Political Science and Economics', conditions: 'Online application period. Examinee numbers and interview invitations on 13 April 2027; interviews, if required, on 16 or 17 April; results on 22 April 2027; first enrolment payment by 10 May 2027.', status: 'confirmed', source: 'https://www.waseda.jp/fpse/pse/en/applicants/admissions/', verified: '2026-10-01', note: 'The school’s timeline prints the closing date as 28 January 2026, an evident misprint for 2027.' },
      { name: 'Science and Engineering — AO September 2027 entry', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2027-01-28', date: '7–28 January 2027', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'Applicants to the English-based undergraduate programmes of the Faculty of Science and Engineering', conditions: 'Opens at 10:00 JST on 7 January and closes automatically at 17:00 JST on 28 January 2027. Document screening results on 9 April 2027; interviews on 17 or 18 April; final results on 23 April 2027.', status: 'confirmed', source: 'https://www.waseda.jp/fsci/en/admissions_us/', verified: '2026-10-01', note: 'Each Waseda school publishes its own application guide; other English-based schools may differ.' }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null },
    documents: ['Academic transcripts', 'Standardized test scores', 'English proficiency evidence'],
    recommendations: null,
    essay: null,
    interview: 'Assessment is based on document screening and, where applicable, online interviews.',
    notes: ['Applicants are not required to travel to Japan — assessment is by documents and, if applicable, an online interview.', 'Japanese language proficiency is not required at the time of application.']
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'Waseda does not publish a single university-wide minimum English score on its English-based programmes page. Each school sets its own requirement — check the individual school\'s application guidelines.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'accepted', note: 'Waseda accepts a wide range of standardized tests as academic evidence.' },
    act: { policy: 'accepted', note: 'Waseda accepts a wide range of standardized tests as academic evidence.' },
    otherTests: 'Waseda states it accepts SAT, ACT, IB, A-Level, Gaokao, GSAT, CSAT, HKDSE, AISSCE, O-NET, Baccalauréat, Abitur, Canadian provincial exams and others.',
    internationalQualifications: 'A broad list of national qualifications is accepted — see the list above.'
  },
  costs: {
    breakdown: { published: false },
    academicYear: null,
    currency: 'JPY',
    headline: null,
    items: [],
    totalText: null,
    note: 'Waseda publishes tuition per school in downloadable PDFs that could not be read automatically during verification. Expect private-university Tokyo tuition plus roughly ¥1,000,000–¥2,000,000 per year for accommodation and living expenses, which Waseda states separately. Check the official tuition page for exact figures for your school.'
  },
  scholarships: {
    fullRide: {
      available: false,
      internationalEligible: false,
      basis: 'merit',
      covers: { tuition: false, housing: false, meals: false, insurance: false, books: false },
      renewable: null,
      competitiveness: null,
      howToApply: null,
      note: 'Waseda states explicitly that all scholarships offered at the university are partial, that scholarships for international students are quite competitive, and that applicants should have a firm financial plan before coming to Japan. Do not plan on a full ride here.'
    },
    merit: [
      { name: 'Pre-enrolment scholarships (undergraduate)', amount: 'Partial — Waseda states all its scholarships are partial', eligibility: 'Successful applicants showing high academic calibre', deadline: null, application: 'Automatic — no additional scholarship application is required; awards are made based on admission results', renewable: null, note: 'Merit-based in principle.' },
      { name: 'After-enrolment scholarships', amount: 'Varies', eligibility: 'Enrolled international students', deadline: null, application: 'Separate application after enrolment', renewable: null, note: 'About 20+ types provided by Waseda and about 100+ by external organisations. Around 40% of Waseda\'s international students receive a scholarship.' }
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
    { label: 'English-based undergraduate programmes', url: 'https://www.waseda.jp/inst/admission/en/undergraduate/english/' },
    { label: 'Tuition and visa', url: 'https://www.waseda.jp/inst/admission/en/other/tuition/' },
    { label: 'Scholarships for international students', url: 'https://www.waseda.jp/inst/scholarship/en/for-international-students/' }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'keio-university',
  name: 'Keio University',
  country: 'jp',
  city: 'Tokyo',
  region: 'Minato, Tokyo',
  founded: 1858,
  type: 'Private research university',
  brand: { c1: '#00366C', c2: '#001a36', initials: 'K' },
  description: 'Japan\'s oldest modern private university and Waseda\'s long-standing rival, with especially strong links into Japanese business. Three faculties admit in English — PEARL in Economics, and the GIGA programme across the two SFC faculties — with a combined intake of about 100 students.',
  englishTaught: true,
  languageOfInstruction: 'English (PEARL and GIGA) or Japanese',
  programs: ['economics','business','social-sciences','computer-science','engineering','humanities','law','medicine','arts'],
  englishTaughtPrograms: ['economics','social-sciences','computer-science'],
  programNote: 'PEARL (Programme in Economics for Alliances, Research and Leadership) sits in the Faculty of Economics. GIGA spans the Faculty of Policy Management and the Faculty of Environment and Information Studies at the Shonan Fujisawa Campus, combining technology, design, business and policy.',
  links: {
    website: 'https://www.keio.ac.jp/en/',
    admissions: 'https://www.keio.ac.jp/en/admissions/faculty/',
    internationalAdmissions: 'https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/',
    applicationPortal: 'https://web-entry2.admissions.keio.ac.jp/pearl/',
    scholarships: 'https://www.keio.ac.jp/en/admissions/fees/',
    financialAid: 'https://www.keio.ac.jp/en/admissions/fees/',
    programs: 'https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/',
    cost: 'https://www.keio.ac.jp/en/admissions/fees/'
  },
  admissions: {
    "platforms": [
      "Keio online application (web-entry2.admissions.keio.ac.jp)"
    ],
    "deadlines": [
      {
        "name": "PEARL 2027 application — round 1",
        "kind": "application-window",
        "entryTerm": "Fall",
        "entryYear": "2027",
        "dateISO": "2026-12-02",
        "date": "2026-12-02",
        "time": "15:00",
        "timezone": "JST",
        "status": "confirmed",
        "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
        "verified": "2026-11-17",
        "appliesTo": "PEARL first-year applicants",
        "cycleEvidence": {
          "basis": "page-context",
          "entryTerm": "Fall",
          "entryYear": "2027",
          "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
          "verified": "2026-11-17",
          "quote": "Application Schedule for September 2027 Entry"
        }
      },
      {
        "name": "PEARL 2027 application — round 2",
        "kind": "application-window",
        "entryTerm": "Fall",
        "entryYear": "2027",
        "dateISO": "2027-01-27",
        "date": "2027-01-27",
        "time": "15:00",
        "timezone": "JST",
        "status": "confirmed",
        "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
        "verified": "2026-11-17",
        "appliesTo": "PEARL first-year applicants",
        "cycleEvidence": {
          "basis": "page-context",
          "entryTerm": "Fall",
          "entryYear": "2027",
          "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
          "verified": "2026-11-17",
          "quote": "Application Schedule for September 2027 Entry"
        }
      },
      {
        "name": "PEARL 2027 application — round 3",
        "kind": "application-window",
        "entryTerm": "Fall",
        "entryYear": "2027",
        "dateISO": "2027-04-07",
        "date": "2027-04-07",
        "time": "15:00",
        "timezone": "JST",
        "status": "confirmed",
        "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
        "verified": "2026-11-17",
        "appliesTo": "PEARL first-year applicants",
        "cycleEvidence": {
          "basis": "page-context",
          "entryTerm": "Fall",
          "entryYear": "2027",
          "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
          "verified": "2026-11-17",
          "quote": "Application Schedule for September 2027 Entry"
        }
      }
    ],
    "applicationFee": {
      "amount": 35000,
      "currency": "JPY",
      "waiverAvailableToInternational": null,
      "waiver": null
    },
    "documents": [
      "Academic transcripts",
      "Standardized test scores",
      "English proficiency evidence"
    ],
    "recommendations": null,
    "essay": null,
    "interview": null,
    "notes": [
      "Japanese proficiency is not required to apply for PEARL or the GIGA programme.",
      "The admission quota is approximately 100 students across all three application periods."
    ]
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'Keio publishes English requirements in the PEARL/GIGA application guidebook rather than on the overview page. Japanese is not required.'
  },
  academics: {
    "gpa": null,
    "sat": {
      "policy": "required-alternatives",
      "note": "PEARL, September 2027: IB Diploma results or SAT are required. ACT and school-leaving qualifications cannot replace them. IELTS Academic or TOEFL iBT is also required, including for native English speakers. No score cut-off is published. GIGA has separate requirements.",
      "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
      "verified": "2026-11-17"
    },
    "act": {
      "policy": "not-used",
      "note": "ACT is no longer accepted for PEARL from September 2027 entry.",
      "source": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/",
      "verified": "2026-11-17"
    },
    "otherTests": null,
    "internationalQualifications": null
  },
  costs: {
    breakdown: { published: false },
    academicYear: '2026',
    currency: 'JPY',
    headline: null,
    items: [
      { label: 'Application fee', amount: 35000, note: 'Paid by credit card' }
    ],
    totalText: null,
    note: 'Keio publishes AY2026 undergraduate academic fees in a downloadable PDF that could not be read automatically during verification. Use the official fees page for tuition by faculty.'
  },
  scholarships: {
    fullRide: {
      available: null, internationalEligible: null, basis: null,
      covers: { tuition: null, housing: null, meals: null, insurance: null, books: null },
      renewable: null, competitiveness: null, howToApply: null,
      note: 'Not confirmed on the pages consulted. Check Keio\'s fees and scholarships pages before assuming any full-cost award exists.'
    },
    merit: [],
    needBased: {
      availableToInternational: null, meetsFullNeed: false, needBlindInternational: null,
      forms: [], deadlines: null,
      note: 'Not confirmed on the pages consulted.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "Degree programmes offered in English",
      "url": "https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/"
    },
    {
      "label": "PEARL admissions procedures",
      "url": "https://www.keio.ac.jp/en/admissions/undergraduate/pearl/"
    },
    {
      "label": "Undergraduate academic fees",
      "url": "https://www.keio.ac.jp/en/admissions/fees/"
    },
    {
      "label": "PEARL FAQ (English tests, no cut-off scores)",
      "url": "https://www.keio.ac.jp/en/admissions/undergraduate/pearl/faq.html"
    },
    {
      "label": "Keio PEARL application guidebook (PDF)",
      "url": "https://www.keio.ac.jp/en/admissions/undergraduate/pearl/application_guidebook.pdf"
    },
    {
      "label": "PEARL September 2027 admission and tests",
      "url": "https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/"
    }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'sophia-university',
  name: 'Sophia University',
  country: 'jp',
  city: 'Tokyo',
  region: 'Chiyoda, Tokyo',
  founded: 1913,
  type: 'Private Catholic research university',
  brand: { c1: '#00539B', c2: '#002a4e', initials: 'S' },
  description: 'A central-Tokyo Jesuit university with the longest track record of English-medium undergraduate teaching in Japan: its Faculty of Liberal Arts began in 1949 as the only faculty in the country where every class was taught in English.',
  englishTaught: true,
  languageOfInstruction: 'English (Faculty of Liberal Arts and other English-taught programmes) or Japanese',
  programs: ['social-sciences','humanities','economics','business','engineering','computer-science','arts','law','education'],
  englishTaughtPrograms: ['humanities','social-sciences','engineering'],
  programNote: 'The Faculty of Liberal Arts (FLA) is the flagship English-taught route. Sophia also runs English-taught programmes in science and technology, and in green engineering and science.',
  links: {
    website: 'https://www.sophia.ac.jp/eng/',
    admissions: 'https://www.sophia.ac.jp/eng/admissions-and-aid/',
    internationalAdmissions: 'https://www.sophia.ac.jp/eng/academics/global-education/learning/english-taught-program/',
    applicationPortal: 'https://www.sophia.ac.jp/eng/admissions-and-aid/',
    scholarships: 'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/scholarship-before/',
    financialAid: 'https://piloti.sophia.ac.jp/eng/scholarships1/international-students/',
    programs: 'https://www.sophia.ac.jp/eng/academics/global-education/learning/english-taught-program/',
    cost: 'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/'
  },
  admissions: {
    platforms: ['Sophia online application'],
    deadlines: [
      {"name": "FLA / SPSF — decision notification, round 1", "kind": "decision", "dateISO": "2027-02-05", "date": "5 February 2027", "entryTerm": "September", "entryYear": "2027", "status": "confirmed", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "cycleEvidence": {"basis": "page-context", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "quote": "Notice of Results · February 5, 2027, 10:00 a.m.", "entryTerm": "September", "entryYear": "2027"}, "time": "10:00", "timezone": "JST", "appliesTo": "FLA and SPSF first-year applicants only"},
      {"name": "FLA / SPSF — decision notification, round 2", "kind": "decision", "dateISO": "2027-06-04", "date": "4 June 2027", "entryTerm": "September", "entryYear": "2027", "status": "confirmed", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "cycleEvidence": {"basis": "page-context", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "quote": "Notice of Results · June 4, 2027, 10:00 a.m.", "entryTerm": "September", "entryYear": "2027"}, "time": "10:00", "timezone": "JST", "appliesTo": "FLA and SPSF first-year and eligible third-year transfer applicants"},
      {"name": "FLA / SPSF — supporting documents, round 1", "kind": "documents", "entryTerm": "September", "entryYear": "2027", "dateISO": "2026-12-11", "date": "11 December 2026", "status": "confirmed", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "cycleEvidence": {"basis": "page-context", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "quote": "December 11, 2026, 11:59 p.m. (JST)", "entryTerm": "September", "entryYear": "2027"}, "appliesTo": "FLA and SPSF first-year applicants only", "time": "23:59", "timezone": "JST"},
      {"name": "FLA / SPSF — supporting documents, round 2", "kind": "documents", "entryTerm": "September", "entryYear": "2027", "dateISO": "2027-04-07", "date": "7 April 2027", "status": "confirmed", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "cycleEvidence": {"basis": "page-context", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "quote": "April 7, 2027, 11:59 p.m. (JST)", "entryTerm": "September", "entryYear": "2027"}, "appliesTo": "FLA and SPSF first-year and eligible third-year transfer applicants", "time": "23:59", "timezone": "JST"},
      { name: 'Spring (April) 2027 — first period', kind: 'round-1', entryTerm: 'April', entryYear: '2027', dateISO: '2026-09-09', date: '1–9 September 2026', binding: false, appliesTo: 'Applicants to the English-taught programmes (FLA, SPSF, FST)', conditions: 'Documents due by 16 September 2026. Sophia publishes the full 2027-intake procedure booklets on the programme pages.', status: 'confirmed', source: 'https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/', verified: '2026-09-24', note: null },
      { name: 'Spring (April) 2027 — second period', kind: 'round-2', entryTerm: 'April', entryYear: '2027', dateISO: '2026-12-04', date: '11 November – 4 December 2026', binding: false, appliesTo: 'English-taught programme applicants', conditions: 'Documents due by 11 December 2026.', status: 'confirmed', source: 'https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/', verified: '2026-09-24', note: null },
      { name: 'Autumn (September) 2027 — first period', kind: 'round-1', entryTerm: 'September', entryYear: '2027', dateISO: '2026-12-04', date: '11 November – 4 December 2026', binding: false, appliesTo: "FLA and SPSF first-year applicants only", conditions: 'Documents due by 11 December 2026.', status: 'confirmed', source: "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", verified: "2026-11-16", note: null, time: "23:59", timezone: "JST", cycleEvidence: {"basis": "page-context", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "quote": "For Autumn (September) 2027 Intake", "entryTerm": "September", "entryYear": "2027"} },
      { name: 'Autumn (September) 2027 — second period', kind: 'round-2', entryTerm: 'September', entryYear: '2027', dateISO: '2027-03-31', date: '10–31 March 2027', binding: false, appliesTo: "FLA and SPSF first-year and eligible third-year transfer applicants", conditions: 'Documents due by 7 April 2027.', status: 'confirmed', source: "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", verified: "2026-11-16", note: null, time: "23:59", timezone: "JST", cycleEvidence: {"basis": "page-context", "source": "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/", "verified": "2026-11-16", "quote": "For Autumn (September) 2027 Intake", "entryTerm": "September", "entryYear": "2027"} },
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null },
    documents: ['Evidence of 12 or more years of formal education, or an International Baccalaureate Diploma, A-Levels or equivalent'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Applicants who have completed 12 years or more of formal education in Japanese schools, foreign countries or recognised foreign schools in Japan — or who hold an IB Diploma or A-Levels — may apply to the Faculty of Liberal Arts.']
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'Sophia publishes FLA English requirements in its annual application procedure PDF rather than on the overview pages. Check the current FLA application procedure document.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'See the current FLA application procedure PDF.' },
    act: { policy: null, note: 'See the current FLA application procedure PDF.' },
    otherTests: null,
    internationalQualifications: 'IB Diploma and A-Levels are explicitly listed as qualifying routes.'
  },
  costs: {
    breakdown: { published: false },
    academicYear: '2026',
    currency: 'JPY',
    headline: null,
    items: [
      { label: 'Education Enhancement Fee (second semester onwards)', amount: 105000 }
    ],
    totalText: null,
    note: 'Sophia publishes full tuition and fee tables in an annual PDF. The Faculty of Liberal Arts uses a flat-rate tuition system for students enrolled from 2020 onwards, and fees are revised annually with inflation. A ¥40,000 lifetime alumni association fee is payable in the final year.'
  },
  scholarships: {
    fullRide: {
      available: null,
      internationalEligible: true,
      basis: 'merit',
      covers: { tuition: true, housing: false, meals: false, insurance: false, books: false },
      renewable: null,
      competitiveness: null,
      howToApply: 'Apply before entering Sophia — see the pre-enrolment scholarship page.',
      note: 'Sophia\'s Benefactors\' (Adachi) Scholarship covers full tuition and the education enhancement fee for the FIRST YEAR of study only. That is a full-tuition award for one year, not a four-year full ride — do not budget as if it were.'
    },
    merit: [
      { name: 'Sophia University New Student Scholarship', amount: 'One-third, one-half, or full tuition for the first year of study', eligibility: 'New students', deadline: null, application: "Apply for the scholarship when applying for admission.", renewable: null, note: "Competitive tuition support for the first year. Housing, meals and other costs are separate.", source: "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/pay_aid/", verified: "2026-11-16", internationalEligible: true },
      { name: 'Sophia University Benefactors\' (Adachi) Scholarship', amount: 'Full tuition and the education enhancement fee for the first year of study', eligibility: "Applicants from Southeast Asia or Africa whose first-choice university is Sophia; academic merit and financial hardship are considered.", source: "https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/pay_aid/", verified: "2026-11-16", deadline: null, application: 'Apply before enrolment', renewable: null, note: 'Covers the first year of study.' },
      { name: 'Scholarships for privately financed international students', amount: 'Varies', eligibility: 'Privately financed international students with excellent grades and character who need financial assistance to continue their studies', deadline: null, application: null, renewable: null, note: null }
    ],
    needBased: {
      availableToInternational: true,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Several Sophia awards combine academic merit with demonstrated financial hardship, but Sophia does not commit to meeting full need.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'English-taught programmes', url: 'https://www.sophia.ac.jp/eng/academics/global-education/learning/english-taught-program/' },
    { label: 'Tuition and scholarships', url: 'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/' },
    { label: 'Scholarships before entering Sophia', url: 'https://piloti.sophia.ac.jp/eng/scholarships1/scholraship_e0005/' },
    { label: 'Scholarships for international students', url: 'https://piloti.sophia.ac.jp/eng/scholarships1/international-students/' }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'international-christian-university',
  name: 'International Christian University',
  shortName: 'ICU',
  country: 'jp',
  city: 'Mitaka',
  region: 'Tokyo',
  founded: 1953,
  type: 'Private liberal arts university',
  brand: { c1: '#6A2C70', c2: '#361447', initials: 'ICU' },
  description: 'A small bilingual liberal arts university in western Tokyo with a genuinely dual-language model. Its English Language Based Admissions route is conducted entirely in English and needs no Japanese at application — but ICU is explicit that you cannot graduate on English-only courses.',
  englishTaught: true,
  languageOfInstruction: 'Bilingual — English and Japanese',
  programs: ['social-sciences','humanities','economics','business','computer-science','mathematics','biology','psychology','arts','education'],
  englishTaughtPrograms: [],
  programNote: 'ICU has a single College of Liberal Arts with one admission point; students choose from around 30 majors at the end of their second year rather than applying to a faculty.',
  links: {
    website: 'https://www.icu.ac.jp/en/',
    admissions: 'https://www.icu.ac.jp/en/admissions/',
    internationalAdmissions: 'https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/',
    applicationPortal: 'https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/',
    scholarships: 'https://www.icu.ac.jp/en/admissions/finance/',
    financialAid: 'https://www.icu.ac.jp/en/admissions/finance/',
    programs: 'https://www.icu.ac.jp/en/academics/',
    cost: 'https://www.icu.ac.jp/en/admissions/tuition/'
  },
  admissions: {
    platforms: ['ICU online application (English Language Based Admissions — ELBA)'],
    deadlines: [
      { name: 'ELBA — April 2027 entry', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-10-08', date: '1–8 October 2026', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'Applicants through English Language Based Admissions (ELBA), Type A and Type B', conditions: 'Online applications open at 10:00 JST on 1 October and close at 23:59 JST on 8 October 2026. Type B applicants have an online interview on 21 November 2026 (connection test 16 November). Decisions on 1 December 2026; matriculation fee due 1 February 2027.', status: 'confirmed', source: 'https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/schedules/', verified: '2026-09-30', note: null },
      { name: 'ELBA — September 2027 entry, 1st period', kind: 'round-1', entryTerm: 'September', entryYear: '2027', dateISO: '2027-01-14', date: '6–14 January 2027', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'ELBA applicants, Type A', conditions: 'Online applications open at 10:00 JST on 6 January and close at 23:59 JST on 14 January 2027. Decisions on 26 February 2027; matriculation fee due 1 June 2027.', status: 'confirmed', source: 'https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/schedules/', verified: '2026-09-30', note: null },
      { name: 'ELBA — September 2027 entry, 2nd period', kind: 'round-2', entryTerm: 'September', entryYear: '2027', dateISO: '2027-02-25', date: '15–25 February 2027', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'ELBA applicants, Type A and Type B', conditions: 'Online applications open at 10:00 JST on 15 February and close at 23:59 JST on 25 February 2027. Type B online interview on 2 April 2027 (connection test 29 March). Decisions on 16 April 2027.', status: 'confirmed', source: 'https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/schedules/', verified: '2026-09-30', note: 'ICU states there is no advantage or disadvantage in applying for April or September entry.' }
    ],
    applicationFee: { amount: 30000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Non-refundable; an additional ¥880 system operation fee applies' },
    documents: ['Academic transcripts', 'English proficiency test result', 'SAT or ACT scores (Type A applicants)', 'IB Full Diploma where applicable'],
    recommendations: null,
    essay: null,
    interview: 'Type B applicants are interviewed instead of submitting SAT/ACT scores.',
    notes: [
      'There are three application periods per year: one for April entry and two for September entry.',
      'Students admitted via ELBA must complete the Japanese Language Program (JLP). ICU states you cannot graduate by taking only English-taught or only Japanese-taught courses.'
    ]
  },
  english: {
    ielts: { min: 6.5, recommended: null, note: 'Minimum overall band 6.5.' },
    toefl: { min: 79, recommended: null, scales: [{ period: 'pre2026', min: 79, recommended: null }, { period: 'post2026', min: 4.5, recommended: null }], note: 'TOEFL iBT 79 for tests taken before 20 January 2026; 4.5 for tests taken on or after 21 January 2026 under the revised scale. Only single test-date scores count — MyBest scores are not accepted.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed on the page consulted.' },
    waiver: null,
    note: 'No Japanese language proficiency is required at the time of application.'
  },
  academics: {
    "gpa": null,
    "sat": {
      "policy": "conditional",
      "note": "Type A applicants must submit SAT or ACT scores (no published minimum). Type B applicants are interviewed instead.",
      "source": "https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/",
      "verified": "2026-11-17"
    },
    "act": {
      "policy": "conditional",
      "note": "Type A applicants: SAT or ACT required.",
      "source": "https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/",
      "verified": "2026-11-17"
    },
    "otherTests": "Only the full IB Diploma is accepted — IB Course Certificates and the IBCP are not.",
    "internationalQualifications": "Only the IB Full Diploma is accepted — IB Course Certificates and the IBCP Certificate are not."
  },
  costs: {
    "breakdown": {
      "tuition": 1203000,
      "billed": 1857000,
      "period": "year"
    },
    "academicYear": "2027–2028",
    "currency": "JPY",
    "headline": "AY2027 tuition and facilities: ¥1,557,000; entrance fee separate",
    "items": [
      {
        "label": "Annual tuition",
        "amount": 1203000
      },
      {
        "label": "Annual facilities fee",
        "amount": 354000
      },
      {
        "label": "Entrance fee, once",
        "amount": 300000
      }
    ],
    "billedSubtotal": null,
    "totalText": null,
    "note": "For regular new students entering AY2027. UniAtlas adds the published annual tuition and facilities fee to the one-time ¥300,000 entrance fee: ¥1,857,000 before living expenses. Japanese-language study is part of ICU’s bilingual curriculum; English-based admission does not mean every graduation requirement is English-taught.",
    "source": "https://www.icu.ac.jp/en/admissions/tuition/",
    "verified": "2026-11-17",
    "status": "confirmed"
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
      note: 'ICU offers tuition reduction scholarships over four years and a range of benefit-based awards, but a university-wide full-cost award for international students was not confirmed. The JICUF full scholarship is restricted to U.S. citizens with a demonstrated commitment to Christianity.'
    },
    merit: [
      { name: 'ICU tuition reduction scholarships', amount: 'Partial tuition reduction, available over four years', eligibility: 'Enrolled students', deadline: null, application: null, renewable: true, note: 'ICU states many of its own scholarships are benefit-based and do not require repayment. About one third of students receive financial support from ICU and external scholarships each year.' },
      { name: 'JICUF Scholarship', amount: 'Full scholarship', eligibility: 'U.S. citizens with a demonstrated commitment to Christianity', deadline: null, application: 'Through the Japan ICU Foundation, a New York-based public charity', renewable: null, note: 'Not open to most international applicants — the eligibility is narrow.' },
      { name: 'MEXT (Japanese Government) Scholarship', amount: 'Covers tuition and provides a monthly stipend', eligibility: 'Selected international students', deadline: null, application: 'Via university recommendation or a Japanese embassy', renewable: true, note: null }
    ],
    needBased: {
      availableToInternational: true,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'ICU states that around one third of students receive financial support from ICU and external scholarships annually, and that many ICU scholarships are benefit-based grants rather than loans.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'English Language Based Admissions (ELBA)', url: 'https://www.icu.ac.jp/en/admissions/undergraduate/engdoc/' },
    { label: 'Tuition and fees (undergraduate)', url: 'https://www.icu.ac.jp/en/admissions/tuition/' },
    { label: 'Financial aid (undergraduate)', url: 'https://www.icu.ac.jp/en/admissions/finance/' }
  ],
  lastVerified: '2026-09-16'
},

{
  id: 'ritsumeikan-apu',
  name: 'Ritsumeikan Asia Pacific University',
  shortName: 'APU',
  country: 'jp',
  city: 'Beppu',
  region: 'Oita Prefecture',
  founded: 2000,
  type: 'Private university',
  brand: { c1: '#00A0A0', c2: '#005757', initials: 'APU' },
  description: 'Roughly half of APU\'s students come from outside Japan, making it the most internationally mixed campus in the country. Its tuition reduction scholarship is the clearest published discount ladder in Japanese higher education — awards run at 30%, 50%, 65%, 80% and 100% of tuition, and every international applicant can apply.',
  englishTaught: true,
  languageOfInstruction: 'English and Japanese (dual-language campus)',
  programs: ['business','economics','social-sciences','humanities','computer-science','education','arts'],
  englishTaughtPrograms: ['social-sciences','business'],
  programNote: 'APU has colleges covering Asia Pacific Studies, International Management (AACSB-accredited) and Sustainability and Tourism. Students can study in English throughout while learning Japanese alongside.',
  links: {
    website: 'https://en.apu.ac.jp/home/',
    admissions: 'https://admissions.apu.ac.jp/',
    internationalAdmissions: 'https://admissions.apu.ac.jp/',
    applicationPortal: 'https://admissions.apu.ac.jp/',
    scholarships: 'https://apu-admissions.jp/en/costs/',
    financialAid: 'https://en.apu.ac.jp/studentsupport/scholarship_tuition/international/exemption_Undergraduate/',
    programs: 'https://en.apu.ac.jp/academic/',
    cost: 'https://apu-admissions.jp/en/costs/'
  },
  admissions: {
    platforms: ['APU Online Application System'],
    deadlines: [
      { name: 'April 2027 enrolment — application period 4 (GSP4)', kind: 'round-4', entryTerm: 'April', entryYear: '2027', dateISO: '2026-10-14', date: '17 September – 14 October 2026', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'First-year applicants living outside Japan in any country or region other than China, India, Indonesia, Korea, Thailand and Viet Nam', conditions: 'Applications must be completed by 23:59 Japan Standard Time on the deadline, including the application fee and the recorded interview. Results on 1 December 2026.', status: 'confirmed', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-10-05', note: 'Earlier periods for April 2027 (deadlines 15 July, 19 August and 16 September 2026) have closed. Applicants living in China, India, Indonesia, Korea, Thailand, Viet Nam or Japan have separate schedules in the handbook.' },
      { name: 'September 2027 enrolment — application period 2 (GFA2)', kind: 'round-2', entryTerm: 'September', entryYear: '2027', dateISO: '2026-10-28', date: '3 September – 28 October 2026', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'First-year applicants living outside Japan in any country or region other than China, India, Indonesia, Korea, Thailand and Viet Nam', conditions: 'Applications must be completed by 23:59 Japan Standard Time on the deadline, including the application fee and the recorded interview. Results on 15 December 2026.', status: 'confirmed', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', cycleEvidence: { basis: 'explicit-date', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', quote: 'GFA2: October 28, 2026', entryYear: '2027', entryTerm: 'September' }, note: null },
      { name: 'September 2027 enrolment — application period 3 (GFA3)', kind: 'round-3', entryTerm: 'September', entryYear: '2027', dateISO: '2026-12-09', date: '29 October – 9 December 2026', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'First-year applicants living outside Japan in any country or region other than China, India, Indonesia, Korea, Thailand and Viet Nam', conditions: 'Applications must be completed by 23:59 Japan Standard Time on the deadline, including the application fee and the recorded interview. Results on 2 February 2027.', status: 'confirmed', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', cycleEvidence: { basis: 'explicit-date', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', quote: 'GFA3: December 9, 2026', entryYear: '2027', entryTerm: 'September' }, note: null },
      { name: 'September 2027 enrolment — application period 4 (GFA4)', kind: 'round-4', entryTerm: 'September', entryYear: '2027', dateISO: '2027-01-20', date: '10 December 2026 – 20 January 2027', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'First-year applicants living outside Japan in any country or region other than China, India, Indonesia, Korea, Thailand and Viet Nam', conditions: 'Applications must be completed by 23:59 Japan Standard Time on the deadline, including the application fee and the recorded interview. Results on 9 March 2027.', status: 'confirmed', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', cycleEvidence: { basis: 'explicit-date', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', quote: 'GFA4: January 20, 2027', entryYear: '2027', entryTerm: 'September' }, note: null },
      { name: 'September 2027 enrolment — application period 5 (GFA5)', kind: 'round-5', entryTerm: 'September', entryYear: '2027', dateISO: '2027-03-03', date: '21 January – 3 March 2027', time: '23:59', timezone: 'JST', binding: false, appliesTo: 'First-year applicants living outside Japan in any country or region other than China, India, Indonesia, Korea, Thailand and Viet Nam', conditions: 'Applications must be completed by 23:59 Japan Standard Time on the deadline, including the application fee and the recorded interview. Results on 20 April 2027.', status: 'confirmed', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', cycleEvidence: { basis: 'explicit-date', source: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf', verified: '2026-11-15', quote: 'GFA5: March 3, 2027', entryYear: '2027', entryTerm: 'September' }, note: 'APU warns that some periods leave less time to complete the enrolment procedures after admission, and that deadlines are not extended.' }
    ],
    applicationFee: { amount: 5500, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'For international applicants living outside Japan, paid by credit card (JPY 36,500 for international applicants living in Japan). APU states that all amounts are subject to change.' },
    documents: ['Academic transcripts', 'English proficiency evidence', 'Scholarship application documents', 'Video-recorded interview'],
    recommendations: null,
    essay: null,
    interview: 'Scholarship assessment includes an online assessment and a video-recorded interview.',
    notes: ['Applying earlier in an enrolment period improves scholarship chances, according to APU.']
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'APU publishes English requirements in its application guidelines rather than on the costs pages. Check the current admissions requirements page.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'See the current APU application guidelines.' },
    act: { policy: null, note: 'See the current APU application guidelines.' },
    otherTests: null,
    internationalQualifications: null
  },
  costs: {
    breakdown: { tuition: 1455000, includes: "tuition for year one at a 0% scholarship; years 2–4 cost ¥1,655,000 a year" },
    academicYear: '2027 enrolment',
    currency: 'JPY',
    headline: '¥1,455,000 tuition in year 1',
    items: [
      { label: 'Admission fee — one-time', amount: 200000 },
      { label: 'Tuition, year 1 (both semesters, at 0% scholarship)', amount: 1455000 },
      { label: 'Tuition, years 2–4 (per year, at 0% scholarship)', amount: 1655000 },
      { label: 'AP House dormitory entrance fee — one-time', amount: 243600 },
      { label: 'Comprehensive insurance — first year', amount: 12740 },
      { label: 'Comprehensive insurance — second year', amount: 9800 },
      { label: 'Comprehensive insurance — third year', amount: 6850 }
    ],
    billedSubtotal: null,
    totalText: "First-year tuition is ¥1,455,000 before scholarships. Admission, housing, insurance and other living expenses are separate.",
    note: 'Tuition is paid per semester — ¥727,500 per semester in year one at a 0% scholarship. Your actual tuition depends entirely on the APU Tuition Reduction Scholarship percentage you are awarded; at 100% you pay ¥0 tuition.'
  },
  scholarships: {
    fullRide: {
      available: true,
      internationalEligible: true,
      basis: 'need and merit combined',
      covers: { tuition: true, housing: false, meals: false, insurance: false, books: false },
      renewable: true,
      competitiveness: 'Open to all international applicants, with awards graded by assessment. The 100% tier exists but is the top band of five — most recipients get a partial reduction.',
      howToApply: 'Apply for the APU Tuition Reduction Scholarship inside the APU Online Application System, at the same time as applying for admission.',
      note: 'The 100% tier covers TUITION ONLY. Admission fee, dormitory entrance fee, insurance, housing and living costs are still payable — this is a full-tuition award, not a full ride. APU states awards cover the standard period of time until graduation.'
    },
    merit: [
      { name: 'APU Tuition Reduction Scholarship for International Students (Undergraduate)', amount: '30%, 50%, 65%, 80% or 100% of tuition', eligibility: 'All international students are eligible to apply', deadline: 'Within each enrolment period — earlier applications have a better chance', application: 'Apply within the APU Online Application System', renewable: true, note: 'Recipients are selected on a comprehensive evaluation of submitted documents, a recorded interview, and family financial circumstances. Funded by companies, individuals and MEXT, aimed at outstanding international students of lesser financial means. Covers the standard period until graduation.' }
    ],
    needBased: {
      availableToInternational: true,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Family financial situation is one of the criteria used to decide the tuition reduction percentage, so the award blends need and merit. APU does not commit to meeting full demonstrated need.'
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Tuition and fees', url: 'https://apu-admissions.jp/en/costs/' },
    { label: 'APU Tuition Reduction Scholarship for international students', url: 'https://en.apu.ac.jp/studentsupport/scholarship_tuition/international/exemption_Undergraduate/' },
    { label: 'Scholarships before enrolment', url: 'https://apu-admissions.jp/en/costs/' },
    { label: 'Application Handbook for 2027 enrolment (PDF)', url: 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20(1).pdf' }
  ],
  lastVerified: '2026-10-05'
},

{
  id: 'tohoku-university',
  name: 'Tohoku University',
  country: 'jp',
  city: 'Sendai',
  region: 'Miyagi Prefecture',
  founded: 1907,
  type: 'National research university',
  brand: { c1: '#4B1E78', c2: '#240d3a', initials: '東北' },
  description: 'A major national research university in Sendai with a long record of teaching international undergraduates in English. Important timing note: Tohoku states that admissions to the final intake of its Future Global Leadership (FGL) undergraduate programme have ended, and a new English-taught undergraduate programme — Gateway College — launches in 2027.',
  englishTaught: true,
  languageOfInstruction: 'English (FGL / Gateway College) or Japanese',
  programs: ['engineering','biology','computer-science','mathematics','medicine','social-sciences','humanities','economics'],
  englishTaughtPrograms: [],
  programNote: 'FGL taught three English-medium undergraduate courses: Advanced Molecular Chemistry (AMC), International Mechanical and Aerospace Engineering (IMAC-U) and Applied Marine Biology (AMB). These are being succeeded by Gateway College from 2027. Gateway College is interdisciplinary: applicants choose a Humanities & Social Sciences or a STEM admission track and declare a major from the third year. Tohoku has not yet published the list of majors, and notes that Humanities & Social Sciences students may need Japanese for research, so no field is listed as English-taught yet.',
  links: {
    website: 'https://www.tohoku.ac.jp/en/',
    admissions: 'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
    internationalAdmissions: 'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
    applicationPortal: 'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
    scholarships: 'https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/',
    financialAid: 'https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/',
    programs: 'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
    cost: 'https://admissions.tohoku.ac.jp/en/adcms/wp-content/uploads/2026/08/ApplicationGuideGWC2027Fall.pdf'
  },
  admissions: {
    platforms: ["Gateway College online application"],
    deadlines: [
      { name: 'Gateway College — Term II (October 2027 enrolment)', kind: 'application-window', entryTerm: 'October', entryYear: '2027', dateISO: '2027-01-14', date: '15 December 2026 – 14 January 2027', binding: false, appliesTo: 'International students (90 places); the whole selection is in English and online', conditions: 'First stage (document screening) 5 February 2027; second stage (written exam and interview) 21–22 February 2027; results 24 March 2027. Applicants may apply for spring or fall enrolment, not both. Term I (April 2027) is for students from the Japanese school curriculum and is examined mainly in Japanese.', status: 'confirmed', source: 'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/', verified: '2026-09-30', note: 'Tohoku publishes a separate Application Guide for Gateway College 2027 Fall Enrollment.' },
      { name: 'Future Global Leadership (FGL) — closed to new applicants', kind: 'notice', entryTerm: 'October', entryYear: '2026', date: 'The last FGL undergraduate intake has ended', binding: false, appliesTo: 'International first-year applicants', conditions: 'Tohoku University states that admissions to the last intake of the FGL undergraduate programme have ended and that a new English-taught undergraduate programme, Gateway College, launches in 2027.', status: 'confirmed', source: 'https://www.insc.tohoku.ac.jp/english/degree/undergraduate-english/', verified: '2026-09-24', note: null }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null },
    documents: ['Academic transcripts', 'English proficiency evidence'],
    recommendations: null,
    essay: null,
    interview: 'The second-stage screening is conducted online and consists of a written test and/or an interview assessing basic academic ability, motivation and communication skills.',
    notes: [
      'Admissions to the last intake of the FGL undergraduate programme have ended. Gateway College, a new English-taught undergraduate programme, launches in 2027 — confirm its requirements on the official site before planning an application.',
      'No Japanese language proficiency is needed for the English-taught route.'
    ]
  },
  english: {
    ielts: null, toefl: null, duolingo: null,
    waiver: null,
    note: 'Tohoku publishes English requirements in the annual FGL Application Guide PDF rather than on its overview pages.'
  },
  academics: {
    gpa: null,
    sat: { policy: null, note: 'See the current application guide.' },
    act: { policy: null, note: 'See the current application guide.' },
    otherTests: null,
    internationalQualifications: null
  },
  costs: {
    breakdown: { published: false },
    academicYear: null,
    currency: 'JPY',
    headline: '≈ ¥36,000/month dormitory',
    items: [
      { label: 'University House Aobayama dormitory (per month)', amount: 36000, note: 'Rent, maintenance and rental items; utilities charged separately' },
      { label: 'Other living expenses (per month)', text: '¥70,000 – ¥80,000' }
    ],
    totalText: null,
    note: 'Tohoku\'s national tuition and admission fee were not captured from an official page during verification. Tohoku provides rooms at University House Aobayama to all FGL students for the first two years; from the third year students move to private apartments.'
  },
  scholarships: {
    fullRide: {"available": true, "internationalEligible": true, "basis": "merit", "covers": {"tuition": true, "housing": false, "meals": false, "insurance": false, "books": false, "stipend": false}, "renewable": null, "competitiveness": "Half or full tuition goes to about the top third of students.", "howToApply": "Tick “Wish to apply for the scholarship” in the Gateway College application.", "note": "Travel and living costs are not covered. It cannot be combined with another government or public scholarship.", "tiers": "Full or half tuition.", "source": "https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/", "verified": "2026-12-25", "detailsSource": "https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/", "detailsVerified": "2026-12-25"},
    merit: [{"name": "Tohoku University International Excellence Scholarship", "amount": "Half or full tuition", "eligibility": "International students of Gateway College; no limit on nationality or age", "basis": "merit", "deadline": null, "deadlineScope": "no-separate-application", "application": "Tick “Wish to apply for the scholarship” in the Gateway College application.", "renewable": null, "note": null, "internationalEligible": true, "firstYearEligible": true, "source": "https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/", "verified": "2026-12-25"}],
    needBased: {
      availableToInternational: null,
      meetsFullNeed: false,
      needBlindInternational: null,
      forms: [],
      deadlines: null,
      note: 'Tohoku\'s published awards for international undergraduates are merit-based.'
    }
  },
  housingNote: null,
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate programmes taught in English', url: 'https://www.insc.tohoku.ac.jp/english/degree/undergraduate-english/' },
    { label: 'Future Global Leadership (FGL) programme', url: 'https://www.insc.tohoku.ac.jp/english/degree/undergraduate-english-future-global-leadership-program/' },
    { label: 'FGL FAQ (PDF)', url: 'https://www.insc.tohoku.ac.jp/english/wp-content/uploads/2025/05/FGL-FAQ_20260501.pdf' },
    { label: 'Tohoku University International Excellence Scholarship', url: 'https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/' },
    { label: 'Gateway College Application Guide, fall 2027 (PDF)', url: 'https://admissions.tohoku.ac.jp/en/adcms/wp-content/uploads/2026/08/ApplicationGuideGWC2027Fall.pdf' },
    { label: 'Gateway College — admissions', url: 'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/' }
  ],
  lastVerified: '2026-12-25'
},

{
  id: 'institute-of-science-tokyo',
  name: 'Institute of Science Tokyo',
  shortName: 'Science Tokyo',
  country: 'jp',
  city: 'Tokyo',
  region: 'Tokyo',
  founded: 2024,
  type: 'National university (science and engineering)',
  brand: { c1: '#00559f', c2: '#002d55', initials: 'IST' },
  description: 'A national science and engineering university in Tokyo, formed from Tokyo Institute of Technology and Tokyo Medical and Dental University. Its GSEP programme is a Bachelor of Engineering taught entirely in English.',
  englishTaught: true,
  languageOfInstruction: 'English (GSEP) and Japanese',
  programs: ['engineering','computer-science','mathematics'],
  englishTaughtPrograms: ['engineering'],
  programNote: 'The Global Scientists and Engineers Program (GSEP) is the first international bachelor of engineering at the university and is taught fully in English, so applicants need no Japanese to start.',
  links: {
    website: 'https://www.isct.ac.jp/en',
    admissions: 'https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep',
    applicationPortal: 'https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep',
    scholarships: 'https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep',
    cost: 'https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep',
    programs: 'https://www.tse.ens.titech.ac.jp/~gsep/'
  },
  admissions: {
    platforms: ['Science Tokyo GSEP online application'],
    deadlines: [
      { name: 'GSEP admission eligibility application (2026 cycle)', kind: 'intake', entryTerm: 'September', entryYear: '2027', dateISO: '2026-08-06', date: '7 July – 6 August 2026', binding: false, appliesTo: 'GSEP applicants', conditions: 'Science Tokyo states that applications received after the deadline are not accepted', status: 'confirmed', source: 'https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep', verified: '2026-09-23', note: 'The assessment period published for this cycle; check the site for the next cycle before applying' }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Application fee listed for the Global Scientists and Engineers Program (GSEP). The enrolment fee is a separate charge.', source: 'https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'English proficiency test score report taken within two years of the application period', 'Application form through the admissions portal'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Eight successful GSEP applicants are recommended for the MEXT scholarship each year.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'A score report from an English proficiency test is required, but Science Tokyo states there is no minimum score for GSEP. The test must have been taken within two years before the end of the application period.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Accepted as proof of English; no minimum score is set for GSEP.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'The absence of a minimum score does not mean the test is optional — a score report must be submitted.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: "Selection uses school results, documents and the university's own assessment; US-style test-optional categories do not apply." },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Selection includes document screening and an interview stage set by the programme.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 535800, billed: 817800, includes: 'the standard national-university tuition of ¥535,800 a year plus the one-time ¥282,000 admission fee in the first year; living costs are extra' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: '¥535,800 tuition per year',
    items: [
      { label: 'Tuition (per year)', amount: 535800 },
      { label: 'Admission fee (one-time)', amount: 282000 }
    ],
    billedSubtotal: 817800,
    totalText: '¥535,800 a year in tuition, plus a one-time ¥282,000 admission fee',
    note: 'These are the standard national-university rates in Japan; individual universities can differ, and fee waivers or exemptions are awarded separately.'
  },
  scholarships: {
    fullRide: { available: true, internationalEligible: true, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false, stipend: true }, renewable: true, competitiveness: 'Recommendations are limited in number and go to the strongest applicants.', howToApply: 'Selected applicants are recommended by the university for the Japanese government (MEXT) scholarship after admission selection.', note: 'A MEXT scholarship covers the enrolment fee and tuition and pays a monthly stipend, but housing, food and insurance are paid from that stipend rather than provided.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Global Scientists and Engineers Program (GSEP)', url: 'https://admissions.isct.ac.jp/en/013/undergraduate/programs/gsep' },
    { label: 'GSEP programme site', url: 'https://www.tse.ens.titech.ac.jp/~gsep/' },
    { label: 'About — history and facts', url: 'https://www.isct.ac.jp/en/001/about/overview' }
  ],
  verification: { level: 'partial', checked: ['English-taught programme','application period','English test rule','MEXT recommendation'], unconfirmed: ['exact tuition for this university','application fee','2027 cycle dates'] },
  lastVerified: '2026-09-23'
},

{
  id: 'nagoya-university',
  name: 'Nagoya University',
  shortName: 'Nagoya',
  country: 'jp',
  city: 'Nagoya',
  region: 'Aichi',
  founded: 1939,
  type: 'National research university',
  brand: { c1: '#004098', c2: '#00214f', initials: 'NAG' },
  description: 'A national research university in central Japan whose G30 International Programs have offered full degrees taught in English since 2011, across science, engineering, agriculture, medicine and the humanities.',
  englishTaught: true,
  languageOfInstruction: 'English (G30 International Programs) and Japanese',
  programs: ['engineering','computer-science','biology','medicine','humanities','social-sciences','mathematics','economics'],
  englishTaughtPrograms: ['engineering','computer-science','biology','medicine','humanities','social-sciences','mathematics','economics'],
  programNote: 'Nagoya states that the G30 undergraduate programmes are taught fully in English, with no minimum Japanese requirement at enrolment.',
  links: {
    website: 'https://en.nagoya-u.ac.jp/',
    admissions: 'https://admissions.g30.nagoya-u.ac.jp/',
    applicationPortal: 'https://admissions.g30.nagoya-u.ac.jp/',
    scholarships: 'https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/',
    cost: 'https://en.nagoya-u.ac.jp/admissions/undergraduate_students/index.html'
  },
  admissions: {
    platforms: ['G30 online application'],
    deadlines: [
      { name: 'G30 undergraduate — first round (2027 admission)', kind: 'round-1', entryTerm: 'Autumn', entryYear: '2027', dateISO: '2026-11-19', date: '19 November 2026', time: '12:00', timezone: 'JST', binding: false, appliesTo: 'G30 undergraduate applicants', conditions: null, status: 'confirmed', source: 'https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "quote": "November 19, 2026 at 12:00 noon", "entryTerm": "Autumn", "entryYear": "2027"}, note: null },
      { name: 'G30 undergraduate — second round (2027 admission)', kind: 'round-2', entryTerm: 'Autumn', entryYear: '2027', dateISO: '2027-01-21', date: '21 January 2027', time: '12:00', timezone: 'JST', binding: false, appliesTo: 'G30 undergraduate applicants', conditions: "This round is limited to selected programmes.", status: 'confirmed', source: 'https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "quote": "January 21, 2027 at 12:00 noon", "entryTerm": "Autumn", "entryYear": "2027"}, note: null },
      {"name": "G30 scholarship application — first round", "kind": "scholarship", "entryTerm": "Autumn", "entryYear": "2027", "dateISO": "2026-11-19", "date": "19 November 2026", "time": "12:00", "timezone": "JST", "status": "confirmed", "source": "https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/", "verified": "2026-11-16", "cycleEvidence": {"basis": "explicit-date", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "quote": "November 19, 2026 at 12:00 noon", "entryTerm": "Autumn", "entryYear": "2027"}, "appliesTo": "G30 applicants requesting the scholarship in this round", "conditions": "Upload the scholarship form and proof of income with the admission application.", "awardId": "nagoya-g30-undergraduate-scholarship", "awardCategory": "merit"},
      {"name": "G30 official documents — first round", "kind": "documents", "entryTerm": "Autumn", "entryYear": "2027", "dateISO": "2027-03-08", "date": "8 March 2027", "time": "16:00", "timezone": "JST", "status": "confirmed", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "cycleEvidence": {"basis": "explicit-date", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "quote": "March 8, 2027, 16:00 JST", "entryTerm": "Autumn", "entryYear": "2027"}, "appliesTo": "Applicants who pass primary screening in this round", "conditions": "Submit originals or certified true copies. Follow delivery instructions in T-Cens."},
      {"name": "G30 scholarship application — second round", "kind": "scholarship", "entryTerm": "Autumn", "entryYear": "2027", "dateISO": "2027-01-21", "date": "21 January 2027", "time": "12:00", "timezone": "JST", "status": "confirmed", "source": "https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/", "verified": "2026-11-16", "cycleEvidence": {"basis": "explicit-date", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "quote": "January 21, 2027 at 12:00 noon", "entryTerm": "Autumn", "entryYear": "2027"}, "appliesTo": "G30 applicants requesting the scholarship in this round", "conditions": "Upload the scholarship form and proof of income with the admission application.", "awardId": "nagoya-g30-undergraduate-scholarship", "awardCategory": "merit"},
      {"name": "G30 official documents — second round", "kind": "documents", "entryTerm": "Autumn", "entryYear": "2027", "dateISO": "2027-04-16", "date": "16 April 2027", "time": "16:00", "timezone": "JST", "status": "confirmed", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "cycleEvidence": {"basis": "explicit-date", "source": "https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/", "verified": "2026-11-16", "quote": "April 16, 2027, 16:00 JST", "entryTerm": "Autumn", "entryYear": "2027"}, "appliesTo": "Applicants who pass primary screening in this round", "conditions": "Submit originals or certified true copies. Follow delivery instructions in T-Cens."}
    ],
    applicationFee: { amount: 10000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Application fee for the G30 undergraduate programmes, as stated in the programme FAQ; most applicants must pay it.', source: 'https://admissions.g30.nagoya-u.ac.jp/faqs/', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'Standardised test or school-leaving examination results as set in the guidelines', 'English proficiency evidence for non-native speakers'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Nagoya states that international students pay the same tuition as domestic students.']
  },
  english: {
    ielts: { min: 6, recommended: null, note: 'Nagoya asks for IELTS Academic 6.0 overall for the G30 undergraduate programmes.' },
    toefl: { min: 80, recommended: null, scales: [{ period: 'pre2026', min: 80, note: 'TOEFL iBT 80, or 60 on the paper-delivered test. The iBT Home Edition and MyBest scores are accepted; TOEIC and TOEFL ITP are not.' }], note: 'TOEFL iBT 80 or paper-delivered 60. TOEIC and TOEFL ITP are not accepted.' },
    duolingo: { min: 110, recommended: null, note: 'Duolingo English Test 110 and above is accepted.' },
    otherTests: 'An ACT English score of 21 and above, and CEFR C1 and above, are also accepted.',
    waiver: null,
    note: 'Official scores should be sent directly by the testing institution by the deadline; if they arrive late, a soft copy can be uploaded to the online admission system.',
    source: 'https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening against the G30 admission requirements; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'The G30 guidelines set which school-leaving or standardised examinations are accepted.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 535800, billed: 817800, includes: 'the standard national-university tuition of ¥535,800 a year plus the one-time ¥282,000 admission fee in the first year; living costs are extra' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: '¥535,800 tuition per year',
    items: [
      { label: 'Tuition (per year)', amount: 535800 },
      { label: 'Admission fee (one-time)', amount: 282000 }
    ],
    billedSubtotal: 817800,
    totalText: '¥535,800 a year in tuition, plus a one-time ¥282,000 admission fee',
    note: 'These are the standard national-university rates in Japan; individual universities can differ, and fee waivers or exemptions are awarded separately.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [{"id": "nagoya-g30-undergraduate-scholarship", "category": "merit", "entryTerm": "Autumn", "entryYear": "2027", "name": "G30 Undergraduate Scholarship", "basis": "need-merit", "amount": "Full tuition for four years and reimbursement of the registration fee after enrolment; stipend period to confirm", "internationalEligible": true, "eligibility": "Eligible G30 undergraduate applicants; competitive selection based on academic and non-academic factors and financial need", "application": "Upload the scholarship form and proof of income with the admissions application by your round deadline.", "note": "Housing, meals, insurance and travel are not confirmed as separately covered. Continued support is conditional.", "source": "https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/", "verified": "2026-11-16"}],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {"label": "G30 scholarship rules", "url": "https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/", "verified": "2026-11-16"},
    { label: 'Admissions requirements released for G30 undergraduate programs 2027', url: 'https://en.nagoya-u.ac.jp/news/articles/admissions-requirements-released-for-g30-undergraduate-programs-2027/' },
    { label: 'G30 International Programs admissions', url: 'https://admissions.g30.nagoya-u.ac.jp/' },
    { label: 'About — history and facts', url: 'https://en.nagoya-u.ac.jp/about/history/' }
  ],
  verification: { level: 'partial', checked: ['English-taught degrees','2027 application rounds','tuition parity with domestic students','english (IELTS, TOEFL, Duolingo and ACT minimums)'], unconfirmed: ['application fee', 'G30 scholarship stipend payment period'] },
  lastVerified: '2026-09-23'
},

{
  id: 'kyushu-university',
  name: 'Kyushu University',
  shortName: 'Kyushu',
  country: 'jp',
  city: 'Fukuoka',
  region: 'Fukuoka',
  founded: 1911,
  type: 'National research university',
  brand: { c1: '#7b1e3a', c2: '#40101f', initials: 'KYU' },
  description: 'A national university in Fukuoka with four-year English-taught bachelor programmes in engineering and agriculture, where every class except Japanese language is in English.',
  englishTaught: true,
  languageOfInstruction: 'English (International Undergraduate Programs) and Japanese',
  programs: ['engineering','biology','computer-science','mathematics'],
  englishTaughtPrograms: ['engineering','biology'],
  programNote: 'Kyushu states it runs five English-taught undergraduate programmes, in the School of Engineering and the School of Agriculture; all classes except Japanese language classes are in English.',
  links: {
    "website": "https://www.kyushu-u.ac.jp/en/",
    "admissions": "https://www.kyushu-u.ac.jp/en/admission/faculty/foreign/foreign10/",
    "applicationPortal": "https://www.kyushu-u.ac.jp/en/admission/faculty/foreign/foreign10/",
    "scholarships": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf",
    "cost": "https://www.kyushu-u.ac.jp/en/admission/fees/expenses"
  },
  admissions: {
    platforms: ['Kyushu University international undergraduate application'],
    deadlines: [
      {"name": "October 2027 — admission decision announcement", "kind": "decision", "dateISO": "2027-03-23", "date": "23 March 2027", "entryTerm": "October", "entryYear": "2027", "status": "confirmed", "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf", "verified": "2026-11-16", "cycleEvidence": {"basis": "page-context", "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf", "verified": "2026-11-16", "quote": "Admission Decision Announcement March 23, 2027, 11 a.m.", "entryTerm": "October", "entryYear": "2027"}, "time": "11:00", "timezone": "JST", "appliesTo": "Engineering, Interdisciplinary Science and Innovation, or Bioresource and Bioenvironment Type B"},
      {"name": "October 2027 — receipt of postal documents", "kind": "documents", "entryTerm": "October", "entryYear": "2027", "dateISO": "2026-12-17", "date": "17 December 2026", "status": "confirmed", "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf", "verified": "2026-11-16", "cycleEvidence": {"basis": "page-context", "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf", "verified": "2026-11-16", "quote": "Required documents must be received by December 17, 2026.", "entryTerm": "October", "entryYear": "2027"}, "appliesTo": "Engineering, Interdisciplinary Science and Innovation, or Bioresource and Bioenvironment Type B", "conditions": "The required postal documents must reach Kyushu University by December 17, 2026 at 17:00 JST. Allow time for delivery.", "time": "17:00", "timezone": "JST"},
      { name: 'International Undergraduate Programs — online application (October 2027 enrolment)', kind: 'application-window', entryTerm: 'October', entryYear: '2027', dateISO: '2026-12-11', date: '7–11 December 2026', binding: false, appliesTo: "Engineering, Interdisciplinary Science and Innovation, or Bioresource and Bioenvironment Type B", conditions: 'The online system is open only during this period; all required documents must also be sent by post. Minimum standardized test scores are set in each programme’s application instructions.', status: 'confirmed', source: "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf", verified: "2026-11-16", note: 'The closing time is given in the application instructions PDF, which was not read during this check.', time: "17:00", timezone: "JST", cycleEvidence: {"basis": "page-context", "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf", "verified": "2026-11-16", "quote": "December 11, 2026, 5 p.m.", "entryTerm": "October", "entryYear": "2027"} }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Application fee for undergraduate schools. The official fees page gives its amounts as of 1 April 2020.', source: 'https://www.kyushu-u.ac.jp/en/admission/fees/expenses', verified: '2026-10-06', status: 'previous-cycle', cycle: 'As of 1 April 2020' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'Application form and supporting documents listed in the application instructions'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Kyushu states that students on the international programmes can receive an exemption of half the tuition for the first year if they meet the conditions.']
  },
  english: {
    ielts: {"min": null, "recommended": null, "note": "Engineering requires IELTS 6.5 overall when IELTS is used. Consult the separate handbook for the intended programme.", "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf", "verified": "2026-11-16"},
    toefl: { min: 79, recommended: null, scales: [{ period: 'pre2026', min: 79, note: 'TOEFL iBT 79. Kyushu accepts scores from a single test date only, not MyBest scores.' }], note: 'TOEFL iBT 79, from a single test date; MyBest scores are not accepted.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    waiver: null,
    note: 'Kyushu runs five English-taught undergraduate programmes. Selection has a preliminary document screening and a secondary stage.',
    source: 'https://www.kyushu-u.ac.jp/en/admission/faculty/foreign/foreign10/',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: "Selection is by document screening and the university's own assessment; US test-optional categories do not apply." },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'The application instructions set which examinations are accepted.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 535800, billed: 817800, includes: 'the standard national-university tuition of ¥535,800 a year plus the one-time ¥282,000 admission fee in the first year; living costs are extra' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: '¥535,800 tuition per year',
    items: [
      { label: 'Tuition (per year)', amount: 535800 },
      { label: 'Admission fee (one-time)', amount: 282000 }
    ],
    billedSubtotal: 817800,
    totalText: '¥535,800 a year in tuition, plus a one-time ¥282,000 admission fee',
    note: 'These are the standard national-university rates in Japan; individual universities can differ, and fee waivers or exemptions are awarded separately.'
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
      "competitiveness": "MEXT places are limited and awarded to the strongest applicants.",
      "howToApply": "Applicants to the international undergraduate programmes can be recommended for the MEXT scholarship through the admission process.",
      "note": "Engineering October 2027, MEXT: selection and university nomination are conditional on Japanese government approval of Kyushu’s new scholarship proposal. Approval is not confirmed here. If approved and awarded, the published terms are four years, JPY 117,000 per month, entrance and tuition exemptions and flights. Housing, meals and personal costs are paid from the allowance. This is not guaranteed aid or a confirmed budget reduction.",
      "status": "not-confirmed",
      "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf",
      "verified": "2026-11-18",
      "guaranteed": false
    },
    "merit": [
      {
        "name": "Kyushu University International Undergraduate Scholarship",
        "amount": "Engineering: ¥60,000 per month; annual selection for later years",
        "eligibility": "Competitive; eligible foreign-only applicants with a qualification from outside Japan, residence abroad at application, and a new student visa; MEXT recipients excluded.",
        "deadline": null,
        "application": "Complete the scholarship section of the application form.",
        "renewable": true,
        "note": "Living allowance; tuition and other expenses are separate. The ¥48,000 six-month allowance is a distinct Monbukagakusho Honors Scholarship.",
        "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf",
        "verified": "2026-11-16",
        "internationalEligible": true
      },
      {
        "name": "First-year tuition exemption",
        "amount": "Half of the tuition for the first two semesters",
        "eligibility": "Engineering: only foreign nationality, qualification obtained abroad, residence abroad when applying, and a new student visa.",
        "deadline": null,
        "application": "Applied through the university",
        "renewable": false,
        "note": "Half tuition for the first two semesters for eligible students. Enrolment fee, housing and other expenses remain.",
        "source": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf",
        "verified": "2026-11-16"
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
      "label": "Enrolling in undergraduate school (language of instruction: English)",
      "url": "https://www.kyushu-u.ac.jp/en/admission/faculty/foreign/foreign10/"
    },
    {
      "label": "Engineering October 2027: financial aid, pages 16–17",
      "url": "https://www.kyushu-u.ac.jp/f/66827/ENG_2027_Application%20Instruction.pdf"
    },
    {
      "label": "Tuition and fees",
      "url": "https://www.kyushu-u.ac.jp/en/admission/fees/expenses"
    },
    {
      "label": "About — history and facts",
      "url": "https://www.kyushu-u.ac.jp/en/university"
    }
  ],
  verification: {
    "level": "partial",
    "checked": [
      "English-taught programmes",
      "scholarships",
      "previous-cycle application window",
      "english (IELTS and TOEFL minimums)"
    ],
    "unconfirmed": [
      "2027 application dates",
      "application fee",
      "MEXT government approval for Engineering October 2027 is not established by the conditional application guide."
    ]
  },
  lastVerified: '2026-09-23'
},

{
  id: 'osaka-university',
  name: 'The University of Osaka',
  shortName: 'Osaka',
  country: 'jp',
  city: 'Osaka',
  region: 'Osaka',
  founded: 1931,
  type: 'National research university',
  brand: { c1: '#003f8e', c2: '#00204a', initials: 'OSA' },
  description: 'A large national research university in western Japan. Its International College runs two undergraduate degrees taught in English — Human Sciences and a Chemistry–Biology combined major.',
  englishTaught: true,
  languageOfInstruction: 'English (International College degrees) and Japanese',
  programs: ['social-sciences','biology','engineering','medicine','humanities','mathematics'],
  englishTaughtPrograms: ['social-sciences','biology'],
  programNote: 'Two undergraduate degrees are taught in English: Human Sciences and Chemistry–Biology Combined Major. A separate International Undergraduate Program in Science is taught partly in English and partly in Japanese, and usually takes 4.5 years including six months of intensive Japanese.',
  links: {
    website: 'https://www.osaka-u.ac.jp/en',
    admissions: 'https://www.osaka-u.ac.jp/en/admissions/intl-students/Undergraduate-Students-Degree-Programs-in-English',
    applicationPortal: 'https://www.osaka-u.ac.jp/en/admissions/intl-students/Undergraduate-Students-Degree-Programs-in-English',
    scholarships: 'https://www.osaka-u.ac.jp/en/campus/tuition/scholar/support',
    cost: 'https://www.osaka-u.ac.jp/en/campus/tuition/tuition.html'
  },
  admissions: {
    platforms: ['Osaka University online application'],
    deadlines: [
      { name: 'English-taught undergraduate programmes — registration period (April 2027 enrolment)', kind: 'intake', entryTerm: 'April', entryYear: '2027', dateISO: '2026-01-07', date: '1 December 2025 – 7 January 2026', binding: false, appliesTo: 'Applicants to the English-taught undergraduate degrees', conditions: 'Registration window published for April 2027 enrolment', status: 'confirmed', source: 'https://www.osaka-u.ac.jp/en/admissions/intl-students/Undergraduate-Students-Degree-Programs-in-English', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Listed as the entrance examination fee for undergraduate students. The matriculation fee is a separate charge.', source: 'https://www.osaka-u.ac.jp/en/campus/tuition/tuition.html', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'Programme-specific documents listed in the guidelines'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Applicants who pass the university screening can receive a full or partial exemption from tuition and the matriculation fee.']
  },
  english: {
    ielts: {
      min: null,
      recommended: null,
      varies: true,
      profilesComplete: false,
      profiles: [
        {
          name: 'Special Integrated Science Course (SISC)',
          overall: 5.0,
          sections: '5.0 or more in every component',
          scope: 'Applicants to SISC',
          source: 'https://www.sci.osaka-u.ac.jp/en/wp-content/uploads/2020/09/11-SISC-Guidelines_2025-1.pdf',
          verified: '2026-09-24'
        }
      ],
      note: 'Osaka publishes the requirement separately for each English-taught degree programme; SISC is the confirmed example. TOEIC 700 is also accepted for SISC.'
    },
    toefl: {
      min: null,
      recommended: null,
      varies: true,
      profilesComplete: false,
      profiles: [
        {
          name: 'Special Integrated Science Course (SISC)',
          overall: '60',
          scope: 'Applicants to SISC',
          source: 'https://www.sci.osaka-u.ac.jp/en/wp-content/uploads/2020/09/11-SISC-Guidelines_2025-1.pdf',
          verified: '2026-09-24'
        }
      ],
      note: 'Each English-taught programme publishes its own level.'
    },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    otherTests: 'TOEIC 700 or higher is accepted for the Special Integrated Science Course.',
    waiver: null,
    note: 'Osaka publishes the requirement separately for each English-taught degree programme, so the figure that applies depends on the course.',
    source: 'https://www.sci.osaka-u.ac.jp/en/wp-content/uploads/2020/09/11-SISC-Guidelines_2025-1.pdf',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: "Selection is by document screening and the university's own assessment; US test-optional categories do not apply." },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Programme guidelines set which examinations are accepted.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 535800, billed: 817800, includes: 'the standard national-university tuition of ¥535,800 a year plus the one-time ¥282,000 admission fee in the first year; living costs are extra' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: '¥535,800 tuition per year',
    items: [
      { label: 'Tuition (per year)', amount: 535800 },
      { label: 'Admission fee (one-time)', amount: 282000 }
    ],
    billedSubtotal: 817800,
    totalText: '¥535,800 a year in tuition, plus a one-time ¥282,000 admission fee',
    note: 'These are the standard national-university rates in Japan; exemptions and waivers are decided separately.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: 'merit', covers: { tuition: true, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: 'Applicants who pass the university screening can be exempted from tuition and the matriculation fee.', note: 'A tuition and matriculation exemption is not a full scholarship: housing, food and living costs remain payable.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Undergraduate students — degree programs in English', url: 'https://www.osaka-u.ac.jp/en/admissions/intl-students/Undergraduate-Students-Degree-Programs-in-English' },
    { label: 'Tuition fees and matriculation fee', url: 'https://www.osaka-u.ac.jp/en/campus/tuition/tuition.html' },
    { label: 'Financial support for English-taught undergraduate students', url: 'https://www.osaka-u.ac.jp/en/campus/tuition/scholar/support' },
    { label: 'About — history and facts', url: 'https://www.osaka-u.ac.jp/en/news/topics/2025/05/01001' }
  ],
  verification: { level: 'partial', checked: ['English-taught degrees','registration period for April 2027','fee exemption route','english (confirmed programme examples)'], unconfirmed: ['exact tuition for this university','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'hokkaido-university',
  name: 'Hokkaido University',
  shortName: 'Hokkaido',
  country: 'jp',
  city: 'Sapporo',
  region: 'Hokkaido',
  founded: 1876,
  type: 'National research university',
  brand: { c1: '#00693e', c2: '#00381f', initials: 'HOK' },
  description: 'A national research university in Sapporo whose Integrated Science Program is a four-year English-taught bachelor covering physics, chemistry and biology.',
  englishTaught: true,
  languageOfInstruction: 'English (Integrated Science Program) and Japanese',
  programs: ['biology','engineering','mathematics','humanities','social-sciences'],
  englishTaughtPrograms: ['biology','mathematics'],
  programNote: 'The Integrated Science Program (ISP) is a cross-disciplinary English-taught bachelor in the School of Science; most other undergraduate programmes are taught in Japanese.',
  links: {
    website: 'https://www.global.hokudai.ac.jp/',
    admissions: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/',
    applicationPortal: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/',
    scholarships: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/fees-scholarships/',
    cost: 'https://www.global.hokudai.ac.jp/admissions/student-fees/'
  },
  admissions: {
    platforms: ['ISP online registration and application'],
    deadlines: [
      { name: 'Integrated Science Program — online registration (October 2027 enrolment)', kind: 'application-window', entryTerm: 'October', entryYear: '2027', dateISO: '2026-11-20', date: '12–20 November 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'International applicants to the Integrated Science Program (ISP)', conditions: 'Online registration opens at 10:00 JST on 12 November and closes at 17:00 JST on 20 November 2026. The letter of recommendation must arrive by 17:00 JST on 4 December 2026. First-stage results expected 10 February 2027; online interviews 16 February – 2 March 2027; final results expected 23 March 2027.', status: 'confirmed', source: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/", "verified": "2026-11-16", "quote": "5:00 pm, Nov. 20, 2026", "entryTerm": "October", "entryYear": "2027"}, note: 'Hokkaido marks the later result dates as expected.' },
      { name: 'Letter of recommendation', kind: 'documents', entryTerm: 'October', entryYear: '2027', dateISO: '2026-12-04', date: '4 December 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'ISP applicants', conditions: 'Deadline for the letter of recommendation to arrive.', status: 'confirmed', source: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/", "verified": "2026-11-16", "quote": "5:00 pm, Dec. 4, 2026", "entryTerm": "October", "entryYear": "2027"}, note: null }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Listed as the entrance examination fee for undergraduate students, paid at the time of application. The entrance fee is a separate charge.', source: 'https://www.global.hokudai.ac.jp/admissions/student-fees/', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'ISP application documents'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Upload application documents and arrange delivery of required official test reports by the online registration deadline. The recommendation letter has its own deadline.']
  },
  english: {
    ielts: { min: 6, recommended: null, note: 'The Integrated Science Program asks for IELTS Academic 6.0 or higher.' },
    toefl: { min: 79, recommended: null, scales: [{ period: 'pre2026', min: 79, note: 'TOEFL iBT 79 or higher, including the Home Edition. Only test-date scores count, not MyBest Scores.' }], note: 'TOEFL iBT 79 or higher; only test-date scores are accepted.' },
    duolingo: { min: 110, recommended: null, note: 'Duolingo English Test 110 or higher is accepted.' },
    waiver: 'Applicants can be exempt with a Certificate of Primary Language of Instruction stating English, or with four or more years of secondary or higher education taught primarily in English.',
    note: 'Test results must be from within two years of the online registration deadline.',
    source: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: "Selection is by document screening and the programme's own stages; US test-optional categories do not apply." },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'ISP selection runs in stages set out in the application guidelines.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 535800, billed: 817800, includes: 'the standard national-university tuition of ¥535,800 a year plus the one-time ¥282,000 admission fee in the first year; living costs are extra' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: '¥535,800 tuition per year',
    items: [
      { label: 'Tuition (per year)', amount: 535800 },
      { label: 'Admission fee (one-time)', amount: 282000 }
    ],
    billedSubtotal: 817800,
    totalText: '¥535,800 a year in tuition, plus a one-time ¥282,000 admission fee',
    note: "For October 2027 ISP entrants, Hokkaido waives the enrolment fee and first-semester tuition. Later waivers are competitive."
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: null, covers: { tuition: false, housing: false, meals: false, insurance: false, books: false }, renewable: null, competitiveness: null, howToApply: null, note: 'The ISP waiver covers the enrolment fee and first-semester tuition. MEXT nomination for October 2027 depends on programme approval and individual selection.' },
    merit: [
      { name: 'ISP enrolment fee and first-semester tuition waiver', basis: 'automatic', amount: 'Full enrolment fee and first-semester tuition', eligibility: "ISP bachelor students enrolling in October 2027", deadline: null, internationalEligible: true, entryTerm: 'October', entryYear: '2027', deadlineScope: 'no-separate-application', source: "https://www.oia.hokudai.ac.jp/isp/wp-content/uploads/2026/11/ISP-Application-Guidelines-for-2027-Enrollment-2.pdf", verified: '2026-11-16', application: "Applied by the university for the initial semester; later waivers are decided annually.", renewable: false, note: "The waiver covers fees only. Housing, meals, insurance and travel remain separate. The 2027 MEXT nomination route is conditional." }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {"label": "ISP application guidelines, October 2027 (PDF)", "url": "https://www.oia.hokudai.ac.jp/isp/wp-content/uploads/2026/11/ISP-Application-Guidelines-for-2027-Enrollment-2.pdf", "verified": "2026-11-16"},
    { label: 'ISP — fees and scholarships', url: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/fees-scholarships/' },
    { label: 'ISP — how to apply', url: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/' },
    { label: 'Student fees', url: 'https://www.global.hokudai.ac.jp/admissions/student-fees/' },
    { label: 'About — history and facts', url: 'https://www.global.hokudai.ac.jp/about/history/' }
  ],
  verification: { level: 'partial', checked: ['English-taught programme','fee waivers','2027 application and recommendation dates','english (IELTS, TOEFL and Duolingo minimums)'], unconfirmed: ['application fee', 'MEXT nomination availability for October 2027'] },
  lastVerified: '2026-09-23'
},

{
  id: 'university-of-tsukuba',
  name: 'University of Tsukuba',
  shortName: 'Tsukuba',
  country: 'jp',
  city: 'Tsukuba',
  region: 'Ibaraki',
  founded: 1973,
  type: 'National research university',
  brand: { c1: '#5c2d91', c2: '#301848', initials: 'TSU' },
  description: 'A national research university north-east of Tokyo running several undergraduate courses taught entirely in English, including International Social Studies.',
  englishTaught: true,
  languageOfInstruction: 'English (English-taught programmes) and Japanese',
  programs: ['social-sciences','engineering','biology','mathematics','humanities','economics'],
  englishTaughtPrograms: ['social-sciences','biology','mathematics'],
  programNote: 'Tsukuba states it offers seven courses across five English-taught programmes, with all required classes in English until graduation; Japanese level does not affect entry to these courses.',
  links: {
    website: 'https://www.global.tsukuba.ac.jp/',
    admissions: 'https://www.global.tsukuba.ac.jp/apply/',
    applicationPortal: 'https://www.global.tsukuba.ac.jp/apply/',
    scholarships: 'https://www.tsukuba.ac.jp/en/admissions/financial-exemption/',
    cost: 'https://www.tsukuba.ac.jp/en/admissions/fees-tuition/fees-tuition-students/'
  },
  admissions: {
    platforms: ['University of Tsukuba online application'],
    deadlines: [
      {"name": "TISS and TILES — original graduation documents", "kind": "documents", "entryTerm": "September", "entryYear": "2027", "dateISO": "2027-08-31", "date": "31 August 2027", "timezone": "JST", "appliesTo": "Applicants who passed the final examination", "conditions": "Provide original qualification certificate and transcript after final selection.", "status": "confirmed", "source": "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf", "verified": "2026-11-16", "cycleEvidence": {"basis": "explicit-date", "source": "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf", "verified": "2026-11-16", "quote": "by August 31, 2027 (JST)", "entryTerm": "September", "entryYear": "2027"}},
      {"name": "Tsukuba Scholarship — separate application", "kind": "scholarship", "entryTerm": "September", "entryYear": "2027", "dateISO": "2027-02-22", "date": "22 February 2027", "appliesTo": "Non-Japanese TISS or TILES first-year applicants meeting the student visa and other scholarship conditions", "conditions": "Use the separate form sent to applicants who pass first-stage screening.", "status": "confirmed", "source": "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf", "verified": "2026-11-16", "cycleEvidence": {"basis": "explicit-date", "source": "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf", "verified": "2026-11-16", "quote": "5 p.m., 22nd February 2027 (JST)", "entryTerm": "September", "entryYear": "2027"}, "time": "17:00", "timezone": "JST", "awardId": "tsukuba-student-support", "awardCategory": "merit"},
      { name: 'English-taught undergraduate programmes — online application (September 2027 enrolment)', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2026-11-19', date: '21 October – 19 November 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'First-year applicants to the Undergraduate Program of International Social Studies and the Interdisciplinary Program of Life and Environmental Sciences', conditions: 'Online registration, documents and the first-stage examination fee must be completed by 5:00 pm JST on 19 November 2026. An applicant can apply to only one of the English-taught programmes. Applicants who need an individual eligibility screening had to request it by 30 September 2026.', status: 'confirmed', source: 'https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf', verified: '2026-11-16', cycleEvidence: {"basis": "explicit-date", "source": "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf", "verified": "2026-11-16", "quote": "November 19 (5:00 pm), 2026", "entryTerm": "September", "entryYear": "2027"}, note: 'The same schedule is printed in the 2027 guidelines of both programmes.' },
      { name: 'First-stage screening results', kind: 'decision', entryTerm: 'September', entryYear: '2027', dateISO: '2027-02-10', date: '10 February 2027', time: '10:00', timezone: 'JST', binding: false, appliesTo: 'All applicants', conditions: 'Successful applicants pay the second-stage fee between 11 and 15 February 2027 (5:00 pm JST).', status: 'confirmed', source: 'https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf', verified: '2026-10-05', note: null },
      { name: 'Second-stage screening — online individual interviews', kind: 'interview', entryTerm: 'September', entryYear: '2027', dateISO: '2027-03-08', date: '26 February – 8 March 2027', binding: false, appliesTo: 'Applicants who pass the first stage', conditions: 'Interviews are held online.', status: 'confirmed', source: 'https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf', verified: '2026-10-05', note: null },
      { name: 'Final results', kind: 'decision', entryTerm: 'September', entryYear: '2027', dateISO: '2027-03-25', date: '25 March 2027', time: '10:00', timezone: 'JST', binding: false, appliesTo: 'All applicants', conditions: 'Admission procedures run from 5 to 19 April 2027; enrolment is on 1 September 2027.', status: 'confirmed', source: 'https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf', verified: '2026-10-05', note: null }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'JPY 4,000 is paid with the online application and JPY 13,000 by applicants who pass the first-stage screening.' },
    documents: ['Proof of 12 years of school education completed outside Japan', 'TOEFL or IELTS score for non-native English speakers', 'Programme application documents'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Students entering in September also pay a part-year tuition instalment of ¥44,650 for that month.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'A TOEFL or IELTS score is required from applicants who are not native English speakers; the minimum was not read during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Required from non-native speakers; minimum not confirmed here.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: 'Native English speakers are not required to submit a test score for the International Social Studies programme.',
    note: 'Applicants must also hold non-Japanese nationality and have completed 12 years of schooling outside Japan for this route.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening and programme-specific assessment; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Programme guidelines set any additional requirements.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 535800, billed: 817800, includes: 'tuition of ¥535,800 a year and the ¥282,000 admission fee; September entrants also pay ¥44,650 for that month' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: '¥535,800 tuition per year',
    items: [
      { label: 'Tuition (per year)', amount: 535800 },
      { label: 'Admission fee (one-time)', amount: 282000 },
      { label: 'September part-month tuition', amount: 44650 }
    ],
    billedSubtotal: 817800,
    totalText: '¥535,800 a year plus the ¥282,000 admission fee',
    note: 'MEXT scholarship holders are exempt from tuition; other exemptions are decided by application.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Tsukuba exempts MEXT scholarship holders from tuition and runs its own entrance fee and tuition waiver scheme; the conditions were not read during this check.' },
    merit: [{"id": "tsukuba-student-support", "category": "merit", "entryTerm": "September", "entryYear": "2027", "name": "Tsukuba Scholarship", "basis": "merit", "amount": "¥60,000 per month for living costs, September 2027 to March 2028", "internationalEligible": true, "eligibility": "Non-Japanese TISS or TILES first-year applicants meeting the student visa and other scholarship conditions", "application": "Use the separate form sent to applicants who pass first-stage screening.", "renewable": null, "note": "Competitive living allowance. Full housing and food, tuition, fees, insurance and travel are not separately covered by this award.", "source": "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf", "verified": "2026-11-16"}],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'The university operates entrance fee exemption and tuition waivers for students in financial difficulty; details not read during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Tuition fees for undergraduate and graduate students', url: 'https://www.tsukuba.ac.jp/en/admissions/fees-tuition/fees-tuition-students/' },
    { label: 'English programmes — undergraduate', url: 'https://www.global.tsukuba.ac.jp/undergraduate/' },
    { label: 'International Social Studies admission', url: 'https://www.global.tsukuba.ac.jp/undergraduate/bachelor-arts-international-social-sciences/admission/' },
    { label: 'About — history and facts', url: 'https://www.tsukuba.ac.jp/en/about/history/outline-history/' },
    { label: '2027 application guidelines — International Social Studies (PDF)', url: 'https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/01_TISS_Application-guidelines-2027.pdf' },
    { label: '2027 application guidelines — Life and Environmental Sciences (PDF)', url: 'https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/02_TILES_Application-guidelines-2027.pdf' }
  ],
  verification: { level: 'partial', checked: ['English-taught programmes','tuition and fees','English test requirement (existence)'], unconfirmed: ['English minimum scores','application fee'] },
  lastVerified: '2026-10-05'
},

{
  id: 'tokyo-international-university',
  name: 'Tokyo International University',
  shortName: 'TIU',
  country: 'jp',
  city: 'Kawagoe',
  region: 'Saitama',
  founded: 1965,
  type: 'Private university',
  brand: { c1: '#004b8d', c2: '#00284b', initials: 'TIU' },
  description: 'A private university near Tokyo whose English Track (E-Track) lets international students take a full bachelor degree in English in business economics, international relations, digital business and data science.',
  englishTaught: true,
  languageOfInstruction: 'English (E-Track) and Japanese',
  programs: ['business','economics','social-sciences','computer-science'],
  englishTaughtPrograms: ['business','economics','social-sciences','computer-science'],
  programNote: 'E-Track bachelor degrees are offered in Data Science and AI, Business Economics, Digital Business and Innovation, and International Relations. No Japanese is needed to apply.',
  links: {
    website: 'https://www.tiu.ac.jp/etrack/',
    admissions: 'https://www.tiu.ac.jp/etrack/admissions/',
    applicationPortal: 'https://www.tiu.ac.jp/etrack/admissions/',
    scholarships: 'https://www.tiu.ac.jp/etrack/admissions/reductions/',
    cost: 'https://www.tiu.ac.jp/etrack/admissions/tuition/'
  },
  admissions: {
    platforms: ['TIU E-Track online application'],
    deadlines: [
      { name: 'April 2027 intake \u2014 round 1', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-07-01', date: '17 June \u2013 1 July 2026', binding: false, appliesTo: 'First-year E-Track applicants', conditions: 'Results 3 August 2026; enrollment fee by 21 August 2026 and tuition by 11 September 2026', status: 'confirmed', source: 'https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf', verified: '2026-09-24', note: null },
      { name: 'April 2027 intake \u2014 round 2', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-09-02', date: '19 August \u2013 2 September 2026', binding: false, appliesTo: 'First-year E-Track applicants', conditions: 'Results 5 October 2026; enrollment fee by 23 October 2026 and tuition by 6 November 2026', status: 'confirmed', source: 'https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf', verified: '2026-09-24', note: null },
      { name: 'April 2027 intake \u2014 round 3', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-11-04', date: '14 October \u2013 4 November 2026', binding: false, appliesTo: 'First-year E-Track applicants', conditions: 'Results 14 December 2026; enrollment fee by 7 January 2027', status: 'confirmed', source: 'https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf', verified: '2026-09-24', note: null },
      { name: 'September 2027 intake \u2014 round 1', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2026-12-09', date: '18 November \u2013 9 December 2026', binding: false, appliesTo: 'First-year E-Track applicants', conditions: 'Enrollment fee by 19 February 2027 and tuition by 26 February 2027', status: 'confirmed', source: 'https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf', verified: '2026-09-24', note: null },
      { name: 'September 2027 intake \u2014 round 2', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2027-02-17', date: '27 January \u2013 17 February 2027', binding: false, appliesTo: 'First-year E-Track applicants', conditions: 'Enrollment fee by 16 April 2027 and tuition by 23 April 2027', status: 'confirmed', source: 'https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf', verified: '2026-09-24', note: null },
      { name: 'September 2027 intake \u2014 round 3', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2027-04-07', date: '17 March \u2013 7 April 2027', binding: false, appliesTo: 'First-year E-Track applicants', conditions: 'Enrollment fee by 1 June 2027', status: 'confirmed', source: 'https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf', verified: '2026-09-24', note: null }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check. A one-time 40,000 yen alumni association fee is added to the first tuition invoice.' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'E-Track application form'],
    recommendations: null,
    essay: null,
    interview: 'TIU states that an interview is not required unless it asks for one.',
    notes: ['Applying for admission and for the tuition reduction scholarship is a single process - there is no separate scholarship application.']
  },
  english: {
    ielts: { min: 6, recommended: null, note: 'E-Track asks for IELTS Academic 6.0 overall. IELTS Indicator is accepted; the One Skill Retake is not.' },
    toefl: { min: 72, recommended: null, scales: [{ period: 'pre2026', min: 72, note: 'TOEFL 72 on the 0\u2013120 scale.' }, { period: 'post2026', min: 4, note: 'TOEFL 4.0 on the 1\u20136 scale. The Special Home Edition is accepted; MyBest scores are not.' }], note: 'TOEFL 72 on the old scale or 4.0 on the new one; institutional code 44353.' },
    duolingo: { min: 115, recommended: null, note: 'Duolingo English Test 115.' },
    otherTests: 'Pearson PTE Academic 50, EIKEN Pre-1st, TOEIC L&R 780 (institutional and daily tests not accepted), SAT Evidence-Based Reading and Writing 540, ACT English 22, and IB English A (HL or SL) or English B (HL) at 4.',
    waiver: null,
    note: 'The IELTS, TOEFL, PTE, EIKEN, TOEIC and Duolingo results must have been taken within two years of the application date.',
    source: 'https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'None stated beyond the application documents.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    "breakdown": {
      "tuition": 1100000,
      "tuitionText": "¥1,100,000–¥1,400,000 depending on the major",
      "billed": 1670000,
      "includes": "tuition, the operations fee and, in the first year, the ¥250,000 enrollment fee; a one-time ¥40,000 alumni association fee is added to the first invoice and accommodation is extra",
      "published": true
    },
    "academicYear": "2027–2028",
    "currency": "JPY",
    "headline": "¥1,670,000–¥1,970,000 in the first year",
    "items": [
      {
        "label": "Tuition — Business Economics and International Relations",
        "amount": 1100000
      },
      {
        "label": "Tuition — Digital Business and Innovation",
        "amount": 1300000
      },
      {
        "label": "Tuition — Data Science and AI",
        "amount": 1400000
      },
      {
        "label": "Operations fee (per year)",
        "amount": 320000
      },
      {
        "label": "Enrollment fee (one-time)",
        "amount": 250000
      },
      {
        "label": "Alumni association fee (one-time)",
        "amount": 40000
      }
    ],
    "billedSubtotal": 1670000,
    "totalText": "¥1,670,000 in the first year for Business Economics and International Relations, ¥1,870,000 for Digital Business and Innovation and ¥1,970,000 for Data Science and AI",
    "note": "The official 2027 table separately lists subsequent-year totals of JPY 1,620,000, JPY 1,820,000 and JPY 1,920,000. Those figures are not derived here by subtracting the entrance fee from the first-year total. The one-time JPY 40,000 alumni fee is added to the first invoice. Housing and other living costs remain separate.",
    "source": "https://www.tiu.ac.jp/etrack/admissions/tuition.html",
    "verified": "2026-11-17"
  },
  scholarships: {
    fullRide: { available: true, internationalEligible: true, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: true, competitiveness: 'Awards of 30%, 50%, 80% or 100% are decided on the strength of the application; a 100% award is the top band rather than the norm.', howToApply: 'All E-Track applicants are considered automatically - admission and scholarship screening happen together.', note: 'A 100% TIU Tuition Reduction Scholarship covers tuition only. Housing, food, insurance and travel are not covered. It runs up to four years for first-year students if academic requirements are met.' },
    merit: [
      { name: 'TIU Tuition Reduction Scholarship', amount: '30%, 50%, 80% or 100% of the tuition fee', eligibility: 'All E-Track programme applicants', deadline: 'Same as the admission application', application: 'Automatic with the admission application', renewable: true, note: 'Valid up to four years for first-year entrants, three years for second-year transfers and two years for third-year transfers, subject to academic requirements.' },
      { name: 'Model United Nations scholarship', amount: 'Waiver of the 250,000 yen enrolment fee', eligibility: 'Applicants awarded this scholarship', deadline: null, application: null, renewable: false, note: null }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'E-Track admissions', url: 'https://www.tiu.ac.jp/etrack/admissions/' },
    { label: 'E-Track scholarships', url: 'https://www.tiu.ac.jp/etrack/admissions/reductions/' },
    { label: 'E-Track tuition and fees', url: 'https://www.tiu.ac.jp/etrack/admissions/tuition/' },
    { label: 'About — history and facts', url: 'https://www.tiu.ac.jp/etrack/whytiu/' }
  ],
  verification: { level: 'partial', checked: ['English-taught degrees','scholarship structure','intakes','alumni fee','E-Track tuition for 2027 entry','english (IELTS, TOEFL, Duolingo, PTE, TOEIC, SAT, ACT and IB minimums)','2027 application rounds for both intakes'], unconfirmed: ['application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'akita-international-university',
  name: 'Akita International University',
  shortName: 'AIU',
  country: 'jp',
  city: 'Akita',
  region: 'Akita',
  founded: 2004,
  type: 'Public university (prefectural)',
  brand: { c1: '#0b7a4b', c2: '#054027', initials: 'AIU' },
  description: 'A small public university in northern Japan teaching a four-year Bachelor of International Liberal Arts entirely in English, with a compulsory year abroad and two intakes a year.',
  englishTaught: true,
  languageOfInstruction: 'English',
  programs: ['humanities','social-sciences','business','economics'],
  englishTaughtPrograms: ['humanities','social-sciences','business','economics'],
  programNote: 'AIU teaches its whole undergraduate degree in English and requires a year of study abroad; it also runs intensive Japanese for international students.',
  links: {
    website: 'https://web.aiu.ac.jp/en/',
    admissions: 'https://admission.aiu.ac.jp/en/ug/',
    applicationPortal: 'https://admission.aiu.ac.jp/en/',
    scholarships: 'https://web.aiu.ac.jp/en/undergraduate/tuition/',
    cost: 'https://web.aiu.ac.jp/en/undergraduate/tuition/'
  },
  admissions: {
    platforms: ['AIU admission portal'],
    deadlines: [
      { name: 'International Examination — September 2027 enrolment', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2026-10-09', date: '1–9 October 2026', time: '23:00', timezone: 'JST', binding: true, appliesTo: 'International applicants (5 places)', conditions: 'Binding: admitted applicants agree to cancel all other applications and enrol at AIU. Online application and fee from 10:00 on 1 October to 23:00 on 9 October 2026; documents must arrive by 26 October 2026. Interview 28 November 2026; results 9 December 2026; enrolment procedures 10 December 2026 – 8 January 2027.', status: 'confirmed', source: 'https://admission.aiu.ac.jp/wp/wp-content/uploads/2026/08/2027-International-Admissions-Examination-Guide.pdf', verified: '2026-09-30', note: null },
      { name: 'Required documents', kind: 'documents', entryTerm: 'September', entryYear: '2027', dateISO: '2026-10-26', date: '26 October 2026', binding: true, appliesTo: 'International Examination applicants', conditions: 'Documents must arrive by this date.', status: 'confirmed', source: 'https://admission.aiu.ac.jp/wp/wp-content/uploads/2026/08/2027-International-Admissions-Examination-Guide.pdf', verified: '2026-09-30', note: null }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['Proof of 12 years of school education', 'English proficiency score (TOEFL can be sent directly by ETS)', 'Documents listed in the admission guidelines'],
    recommendations: null,
    essay: null,
    interview: 'Applicants on the international route take an English interview alongside document screening.',
    notes: ['The matriculation fee differs by residence: 282,000 yen for applicants from Akita Prefecture and 423,000 yen for everyone else.']
  },
  english: {
    ielts: { min: 6, recommended: null, note: 'AIU accepts IELTS 6.0 for degree-seeking international admission; an original score report is required, and photocopies or downloaded data are not accepted.' },
    toefl: { min: 61, recommended: null, scales: [{ period: 'pre2026', min: 61, note: 'TOEFL iBT 61, submitted as an original score report. Scores can be sent to AIU directly by ETS.' }], note: 'TOEFL iBT 61 is the published minimum for the international admission route.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    otherTests: 'TOEIC L&R plus S&W 1100, EIKEN Grade Pre-1, GTEC CBT 1000, GTEC Advanced 1000, TEAP 300, TEAP CBT 700 and Cambridge B2 First 170 are also accepted.',
    waiver: 'Native speakers of English, and applicants from education systems where the first language is English and teaching is entirely in English, are exempt on providing an official document proving the medium of instruction.',
    note: 'The score must still be valid within two years of the last day of the application period.',
    source: 'https://admission.aiu.ac.jp/wp/wp-content/uploads/2025/09/E_2026_International_youkou.pdf',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening and an English interview; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'None stated beyond the interview and documents.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 896000, tuitionText: '\u00a5896,000 for students enrolling from April 2027', billed: 1319000, includes: 'annual tuition of \u00a5896,000 plus the one-time matriculation fee of \u00a5423,000 (\u00a5282,000 for Akita Prefecture residents) in the first year; living costs are extra', published: true },
    academicYear: '2027\u20132028',
    currency: 'JPY',
    headline: '\u00a5896,000 tuition a year from April 2027',
    items: [
      { label: 'Tuition (per year, from April 2027 enrolment)', amount: 896000 },
      { label: 'Matriculation fee \u2014 applicants from outside Akita Prefecture (one-time)', amount: 423000 },
      { label: 'Matriculation fee \u2014 Akita Prefecture residents (one-time)', amount: 282000 }
    ],
    billedSubtotal: 1319000,
    totalText: '\u00a5896,000 a year in tuition plus the one-time matriculation fee of \u00a5423,000 in the first year',
    note: 'AIU raised annual tuition from \u00a5696,000 to \u00a5896,000 for students enrolling from April 2027; students who entered in 2026 or earlier keep the old rate. A year abroad is compulsory, so travel and overseas living costs are part of the real budget.',
    source: 'https://web.aiu.ac.jp/en/news/92854/',
    verified: '2026-09-24'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Tuition and fees', url: 'https://web.aiu.ac.jp/en/undergraduate/tuition/' },
    { label: 'Undergraduate admissions', url: 'https://admission.aiu.ac.jp/en/ug/' },
    { label: 'Academic year 2026 admission information for international students (PDF)', url: 'https://admission.aiu.ac.jp/wp/wp-content/uploads/2025/09/E_2026_International_youkou.pdf' },
    { label: 'About — history and facts', url: 'https://web.aiu.ac.jp/en/about/overview/' }
  ],
  verification: { level: 'partial', checked: ['English-taught degree','matriculation fees','selection method','annual tuition from April 2027','english (IELTS, TOEFL and the accepted test list)'], unconfirmed: ['2027 application dates','scholarships'] },
  lastVerified: '2026-09-23'
},

{
  id: 'rikkyo-university',
  name: 'Rikkyo University',
  shortName: 'Rikkyo',
  country: 'jp',
  city: 'Tokyo',
  region: 'Tokyo',
  founded: 1874,
  type: 'Private university',
  brand: { c1: '#5b2b82', c2: '#301545', initials: 'RIK' },
  description: 'A private university in Tokyo whose Global Liberal Arts Program (GLAP) is taught in English and includes a compulsory long-term study-abroad period with tuition waived at the host university.',
  englishTaught: true,
  languageOfInstruction: 'English (GLAP) and Japanese',
  programs: ['humanities','social-sciences','business','economics'],
  englishTaughtPrograms: ['humanities','social-sciences'],
  programNote: 'GLAP is a small English-taught liberal arts degree; most other Rikkyo undergraduate programmes are taught in Japanese.',
  links: {
    website: 'https://english.rikkyo.ac.jp/',
    admissions: 'https://en.admission.rikkyo.ac.jp/',
    applicationPortal: 'https://en.admission.rikkyo.ac.jp/apply/admission-procedure/',
    scholarships: 'https://glap.rikkyo.ac.jp/en/admission/index.html',
    cost: 'https://glap.rikkyo.ac.jp/en/admission/index.html',
    programs: 'https://glap.rikkyo.ac.jp/en/'
  },
  admissions: {
    platforms: ['Rikkyo international admission portal'],
    deadlines: [
      { name: 'PEACE application — April 2027 admission', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-11-20', date: '6–20 November 2026', time: '15:00', timezone: 'JST', binding: false, appliesTo: 'International applicants through the PEACE online application (used for GLAP international admission)', conditions: 'The web system opens on 6 November; the application and fee are due by 15:00 JST on 20 November 2026. Admission notification 15 January 2027; required fees due 22 January 2027 (15:00 JST); admissions documents by 26 January 2027. Enrolment 1 April 2027.', status: 'confirmed', source: 'https://en.admission.rikkyo.ac.jp/schedule/', verified: '2026-09-30', note: null },
      { name: 'PEACE application — September 2027 admission', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2027-02-01', date: '18 January – 1 February 2027', time: '15:00', timezone: 'JST', binding: false, appliesTo: 'International applicants through the PEACE online application (used for GLAP international admission)', conditions: 'The web system opens on 18 January; the application and fee are due by 15:00 JST on 1 February 2027. Admission notification 5 March 2027; required fees due 12 March 2027 (15:00 JST); admissions documents by 25 June 2027. Enrolment 20 September 2027.', status: 'confirmed', source: 'https://en.admission.rikkyo.ac.jp/schedule/', verified: '2026-09-30', note: 'The GLAP page itself still shows the 2026 schedule; the 2027 dates come from Rikkyo’s central international admissions schedule.' }
    ],
    applicationFee: { amount: 15000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Application fee stated on Rikkyo’s international admission fees page.', source: 'https://en.admission.rikkyo.ac.jp/apply/fees/', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'Documents listed in the GLAP application guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['GLAP students pay no tuition at the host university during the compulsory study-abroad period, but travel and accommodation there are their own cost.']
  },
  english: {
    ielts: { min: 5.5, recommended: null, note: 'GLAP asks for an IELTS Academic overall band score of 5.5 or above. Rikkyo\u2019s other international routes publish a higher figure of 6.5.' },
    toefl: {
      min: null,
      recommended: null,
      scales: [],
      note: 'Accepted; the GLAP minimum was not confirmed during this check. Rikkyo’s other international routes publish TOEFL iBT 94 (or 4.5 in each section on the new scale), which does not apply to GLAP.'
    },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    otherTests: 'Cambridge English Qualifications 160 or above, EIKEN 2,600 or above and GTEC 1,180 or above are accepted for GLAP.',
    waiver: null,
    note: 'GLAP publishes its accepted tests and scores on the programme admission page for each entry year.',
    source: 'https://glap.rikkyo.ac.jp/en/admission/index.html',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening and programme assessment; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the GLAP application guide.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 1903500, tuitionText: '\u00a51,903,500 in tuition and other fees', billed: 2103500, includes: 'tuition and other fees of \u00a51,903,500 a year plus the one-time \u00a5200,000 admission fee in the first year; study-abroad travel and accommodation are extra', published: true },
    academicYear: '2026\u20132027',
    currency: 'JPY',
    headline: '\u00a51,903,500 a year in tuition and fees',
    items: [
      { label: 'Tuition and other fees (per year)', amount: 1903500 },
      { label: 'Admission fee (one-time, first year)', amount: 200000 }
    ],
    billedSubtotal: 2103500,
    totalText: '\u00a52,103,500 in the first year (\u00a51,903,500 tuition and fees plus the \u00a5200,000 admission fee)',
    note: 'Rikkyo publishes these as estimates based on the 2026 academic-year fee schedule and states that the 2027 schedule was to be finalised in October 2026. Tuition at the study-abroad host university is waived, but travel and accommodation abroad are extra.',
    source: 'https://en.admission.rikkyo.ac.jp/apply/fees/',
    verified: '2026-09-24'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'GLAP admission and aid', url: 'https://glap.rikkyo.ac.jp/en/admission/index.html' },
    { label: 'Rikkyo international admission', url: 'https://en.admission.rikkyo.ac.jp/' },
    { label: 'Admissions schedule', url: 'https://en.admission.rikkyo.ac.jp/schedule/' },
    { label: 'About — history and facts', url: 'https://english.rikkyo.ac.jp/about/index.html' }
  ],
  verification: { level: 'partial', checked: ['English-taught programme','study-abroad tuition rule','intakes','GLAP tuition and admission fee','english (GLAP IELTS, Cambridge, EIKEN and GTEC minimums)'], unconfirmed: ['2027 dates','scholarships','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'ritsumeikan-university',
  name: 'Ritsumeikan University',
  shortName: 'Ritsumeikan',
  country: 'jp',
  city: 'Kyoto',
  region: 'Kyoto',
  founded: 1900,
  type: 'Private university',
  brand: { c1: '#9e1b32', c2: '#560e1b', initials: 'RIT' },
  description: 'A large private university in Kyoto and Osaka with English-medium undergraduate programmes, including the Global Studies major in International Relations, which takes both April and September entrants.',
  englishTaught: true,
  languageOfInstruction: 'English (English-medium undergraduate programmes) and Japanese',
  programs: ['social-sciences','business','economics','computer-science','humanities'],
  englishTaughtPrograms: ['social-sciences','business','economics'],
  programNote: 'The four-year Global Studies major is taught in English; about half the students in each year group are international.',
  links: {
    website: 'https://en.ritsumei.ac.jp/',
    admissions: 'https://en.ritsumei.ac.jp/e-ug/apply/howto.html/',
    applicationPortal: 'https://en.ritsumei.ac.jp/e-ug/apply/howto.html/',
    scholarships: 'https://en.ritsumei.ac.jp/e-ug/financial_info/scholarships.html/',
    cost: 'https://en.ritsumei.ac.jp/e-ug/financial_info/fees.html/',
    programs: 'https://en.ritsumei.ac.jp/e-ug/programs.html/'
  },
  admissions: {
    platforms: ['Ritsumeikan International Admissions Office online application'],
    deadlines: [
      { name: 'English-medium undergraduate programmes - application round', kind: 'round', entryTerm: 'April or September', entryYear: '2027', dateISO: '2026-09-08', date: '19 August – 8 September 2026', binding: false, appliesTo: 'Applicants to the English-medium undergraduate programmes', conditions: 'One published round for 2027 enrolment; Ritsumeikan states that the remaining 2027 application periods were to be announced', status: 'confirmed', source: 'https://en.ritsumei.ac.jp/e-ug/news/article.html/?id=297', verified: '2026-09-23', note: 'Other rounds for April and September 2027 entry had not been published when this was checked' }
    ],
    applicationFee: { amount: 5000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Stated for the English-medium undergraduate programmes: 5,000 JPY per programme.', source: 'https://en.ritsumei.ac.jp/e-ug/apply/howto.html/', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'Application documents listed in the admission handbook'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Ritsumeikan states that tuition and fees are expected to rise by about 5–7% a year.']
  },
  english: {
    "ielts": {
      "min": null,
      "recommended": null,
      "varies": true,
      "profilesComplete": false,
      "profiles": [
        {
          "name": "Joint Degree Program with American University",
          "overall": 6.5,
          "sections": "6.0 in each component",
          "scope": "Applicants to the Joint Degree Program",
          "source": "https://en.ritsumei.ac.jp/e-ug/apply/howto.html/",
          "verified": "2026-09-24"
        },
        {
          "name": "Global Studies major",
          "overall": 6.0,
          "scope": "Global Studies major",
          "source": "https://en.ritsumei.ac.jp/e-ug/apply/howto.html/",
          "verified": "2026-11-17"
        },
        {
          "name": "Community and Regional Policy Studies",
          "overall": 5.5,
          "scope": "CRPS major",
          "source": "https://en.ritsumei.ac.jp/e-ug/apply/howto.html/",
          "verified": "2026-11-17"
        },
        {
          "name": "Information Systems Science and Engineering",
          "overall": 6.0,
          "scope": "ISSE course",
          "source": "https://en.ritsumei.ac.jp/e-ug/apply/howto.html/",
          "verified": "2026-11-17"
        }
      ],
      "note": "Minimums vary by English-medium programme. IELTS Online and One Skill Retake are not accepted. These are direct programme minima, not Foundation scores."
    },
    "toefl": {
      "min": null,
      "recommended": null,
      "varies": true,
      "profilesComplete": false,
      "profiles": [
        {
          "name": "Joint Degree Program with American University",
          "overall": "80",
          "sections": "20 in each section; TOEFL PBT 550 is also accepted",
          "scope": "Applicants to the Joint Degree Program",
          "source": "https://en.ritsumei.ac.jp/e-ug/apply/howto.html/",
          "verified": "2026-09-24"
        }
      ],
      "note": "Only single-test-date scores count, not MyBest scores.",
      "variants": "TOEFL iBT Home Edition and TOEFL Essentials not accepted; scores from a single test date only, not MyBest."
    },
    "duolingo": {
      "min": null,
      "recommended": null,
      "note": "Not confirmed during this check."
    },
    "waiver": "No English test is required from applicants whose most recent six years of formal education before enrolment were conducted and instructed only in English.",
    "note": "Tests must have been taken within two years before the last day of the application period. Ritsumeikan has published temporary changes to its English proficiency requirements, so check the programme handbook.",
    "source": "https://en.ritsumei.ac.jp/e-ug/apply/howto.html/",
    "verified": "2026-09-24",
    "detailsSource": "https://en.ritsumei.ac.jp/e-ug/apply/howto.html/",
    "detailsVerified": "2026-10-06"
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening against the published admission requirements; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the admission handbook.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    "breakdown": {
      "tuition": 1469200,
      "billed": 1669200,
      "period": "year"
    },
    "academicYear": "2027–2028",
    "currency": "JPY",
    "headline": "Global Studies 2027 tuition: ¥1,469,200 per year",
    "items": [
      {
        "label": "Global Studies annual tuition",
        "amount": 1469200
      },
      {
        "label": "Entrance fee, once",
        "amount": 200000
      }
    ],
    "billedSubtotal": null,
    "totalText": null,
    "note": "Global Studies major at Kinugasa, 2027 entrants. Admission and membership fees are separate from annual tuition; residence and living costs are extra. Joint-degree semesters at American University and GLA study at ANU use their own charges.",
    "source": "https://en.ritsumei.ac.jp/e-ug/financial_info/fees.html/",
    "verified": "2026-11-17",
    "status": "confirmed"
  },
  scholarships: {
    "fullRide": {
      "available": false,
      "internationalEligible": false,
      "basis": null,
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
      "note": "The main scheme is a tuition reduction rather than a full scholarship."
    },
    "merit": [
      {
        "name": "RU Tuition Reduction Scheme",
        "amount": "2027: tuition reductions of 100%, 50% or 20%, by admission ranking",
        "eligibility": "International students admitted to the English-medium programmes",
        "deadline": null,
        "application": "Based on the admission evaluation",
        "renewable": null,
        "note": "The published reductions apply initially to the first year and require Student residence status. Future-year awards use separate criteria. Housing, meals and other fees remain outside the tuition reduction.",
        "internationalEligible": true,
        "firstYearEligible": true,
        "source": "https://en.ritsumei.ac.jp/e-ug/financial_info/scholarships.html/",
        "verified": "2026-11-17"
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "Ritsumeikan also supports applications to external scholarships such as JASSO."
    }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Tuition and fees - English-medium undergraduate programmes', url: 'https://en.ritsumei.ac.jp/e-ug/financial_info/fees.html/' },
    { label: 'Scholarships', url: 'https://en.ritsumei.ac.jp/e-ug/financial_info/scholarships.html/' },
    { label: 'Application round announcement', url: 'https://en.ritsumei.ac.jp/e-ug/news/article.html/?id=297' },
    { label: 'About — history and facts', url: 'https://en.ritsumei.ac.jp/profile-e/charter/' }
  ],
  verification: { level: 'partial', checked: ['tuition','English-medium programmes','one confirmed application round','tuition reduction scheme','english (confirmed Joint Degree Program scores and waiver)'], unconfirmed: ['remaining 2027 rounds','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'doshisha-university',
  name: 'Doshisha University',
  shortName: 'Doshisha',
  country: 'jp',
  city: 'Kyoto',
  region: 'Kyoto',
  founded: 1875,
  type: 'Private university',
  brand: { c1: '#5b0e2d', c2: '#2f0717', initials: 'DOS' },
  description: 'A private university in Kyoto whose Institute for the Liberal Arts offers a Bachelor of Arts taught entirely in English, with an intake of about 50 students a year.',
  englishTaught: true,
  languageOfInstruction: 'English (Institute for the Liberal Arts) and Japanese',
  programs: ['humanities','social-sciences','business','economics'],
  englishTaughtPrograms: ['humanities','social-sciences'],
  programNote: 'The Institute for the Liberal Arts (ILA) teaches its BA exclusively in English; Doshisha also lists other English-based degree programmes on its international pages.',
  links: {
    website: 'https://www.doshisha.ac.jp/en/',
    admissions: 'https://ila.doshisha.ac.jp/en/admissions/index.html',
    applicationPortal: 'https://apply.ila.doshisha.ac.jp/',
    scholarships: 'https://intad.doshisha.ac.jp/intad/en/',
    cost: 'https://ila.doshisha.ac.jp/en/admissions/index.html',
    programs: 'https://intad.doshisha.ac.jp/intad/en/english_program/offered_english.html'
  },
  admissions: {
    platforms: ['Doshisha ILA online application'],
    deadlines: [
      { name: 'Institute for the Liberal Arts — April 2027 entry', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-09-01', date: '3 August – 1 September 2026', binding: false, appliesTo: 'Applicants to the Institute for the Liberal Arts (ILA)', conditions: 'Results announced on 4 November 2026.', status: 'confirmed', source: 'https://ila.doshisha.ac.jp/en/admissions/application.html', verified: '2026-09-30', note: null },
      { name: 'Institute for the Liberal Arts — September 2027 entry', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2027-02-09', date: '12 January – 9 February 2027', binding: false, appliesTo: 'Applicants to the Institute for the Liberal Arts (ILA)', conditions: 'Results announced on 21 April 2027.', status: 'confirmed', source: 'https://ila.doshisha.ac.jp/en/admissions/application.html', verified: '2026-09-30', note: null }
    ],
    applicationFee: { amount: 15000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'One-time application fee listed for the Institute for the Liberal Arts programme. The registration fee is a separate charge.', source: 'https://apply.ila.doshisha.ac.jp/courses/course/11', verified: '2026-10-06', status: 'confirmed' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'Documents listed in the ILA application guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Doshisha states that all incoming international students on a college visa are considered for a tuition reduction.']
  },
  english: {
    ielts: { min: 6.5, recommended: null, note: 'The ILA asks for IELTS Academic 6.5 or above. IELTS on Computer and IELTS for UKVI (Academic) are accepted; IELTS Online is not.' },
    toefl: { min: 85, recommended: null, scales: [{ period: 'pre2026', min: 85, note: 'TOEFL iBT 85 or above, institution code 7078. The Home Edition and Special Home Edition are no longer accepted.' }], note: 'TOEFL iBT 85 or above; Home Edition scores are no longer accepted.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: 'Native speakers of English and applicants with 12 or more years of education in English are exempt from submitting a score.',
    note: 'Official score reports must be sent to the ILA by the testing institution \u2014 electronic reports and photocopies are not accepted \u2014 and scores must be no more than two years old at the deadline.',
    source: 'https://ila.doshisha.ac.jp/ila/en/admissions/requirements.html',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening against the published requirements; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the ILA application guide.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 824000, tuitionText: '\u00a5824,000 tuition in the first year (\u00a51,024,000 from the second year)', billed: 1194000, includes: 'tuition, the facilities fee and, in the first year, the \u00a5200,000 admission fee; living costs in Kyoto are extra', published: true },
    academicYear: '2027\u20132028',
    currency: 'JPY',
    headline: '\u00a51,194,000 a year in tuition and fees',
    items: [
      { label: 'Tuition \u2014 first year', amount: 824000 },
      { label: 'Tuition \u2014 second to fourth year', amount: 1024000 },
      { label: 'Facilities fee (per year)', amount: 170000 },
      { label: 'Admission fee (one-time, first year)', amount: 200000 }
    ],
    billedSubtotal: 1194000,
    totalText: '\u00a51,194,000 a year, both in the first year and in years two to four',
    note: 'Published for students entering the Institute for the Liberal Arts in 2027. All incoming international students on a college visa are considered for a tuition reduction, so the amount actually paid can be lower.',
    source: 'https://ila.doshisha.ac.jp/ila/en/admissions/fees_scholarships.html',
    verified: '2026-09-24'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: true, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: true, competitiveness: null, howToApply: 'No separate application: every applicant is considered and the result is stated in the acceptance letter.', note: 'The top band of the Doshisha Merit Scholarship (Category S) covers the full tuition for each year, but not housing, food or living costs in Kyoto.' },
    merit: [
      { name: 'Doshisha Merit Scholarship \u2014 Category S', amount: 'Equivalent to the full tuition for each year', eligibility: 'Academically qualifying international students holding a student visa', deadline: null, application: 'Automatic with the admission application', renewable: true, note: 'The award is stated in the acceptance letter.' },
      { name: 'Doshisha Merit Scholarship \u2014 Category A', amount: '\u00a5460,000 a year', eligibility: 'Academically qualifying international students holding a student visa', deadline: null, application: 'Automatic with the admission application', renewable: true, note: null },
      { name: 'Doshisha Merit Scholarship \u2014 Category C', amount: '\u00a5190,000 a year', eligibility: 'Academically qualifying international students holding a student visa', deadline: null, application: 'Automatic with the admission application', renewable: true, note: null }
    ],
    needBased: { availableToInternational: true, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Doshisha also states that incoming international students on a college visa are considered for a tuition reduction.' },
    source: 'https://ila.doshisha.ac.jp/ila/en/admissions/fees_scholarships.html',
    verified: '2026-09-24'
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'ILA admissions', url: 'https://ila.doshisha.ac.jp/en/admissions/index.html' },
    { label: 'ILA application requirements', url: 'https://ila.doshisha.ac.jp/en/admissions/requirements.html' },
    { label: 'English-based degree programmes', url: 'https://intad.doshisha.ac.jp/intad/en/english_program/offered_english.html' },
    { label: 'About — history and facts', url: 'https://www.doshisha.ac.jp/en/information/index.html' }
  ],
  verification: { level: 'partial', checked: ['English-taught degree','intake size','tuition reduction for visa holders','ILA tuition for 2027 entry','Doshisha Merit Scholarship bands','english (IELTS and TOEFL minimums, accepted versions and waiver)'], unconfirmed: ['2027 dates','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'hitotsubashi-university',
  name: 'Hitotsubashi University',
  shortName: 'Hitotsubashi',
  country: 'jp',
  city: 'Kunitachi',
  region: 'Tokyo',
  founded: 1875,
  type: 'National university (social sciences)',
  brand: { c1: '#003f6b', c2: '#002139', initials: 'HIT' },
  description: 'A national university near Tokyo specialising in the social sciences — commerce, economics, law and sociology — with an English-taught curriculum (HGP) and a Global Leaders Program in economics.',
  englishTaught: false,
  languageOfInstruction: 'Japanese, with an English-taught curriculum (HGP) and English-heavy tracks',
  programs: ['economics','business','law','social-sciences'],
  englishTaughtPrograms: [],
  programNote: 'Hitotsubashi states that it does not currently offer English-only undergraduate programmes, and that the entrance examination is conducted in Japanese with application documents in Japanese only. The Global Education Program (HGP) is an English-taught curriculum, and the Global Leaders Program in the Faculty of Economics states that 60% or more of required credits can be taken in English, but the degree itself is not English-only.',
  links: {
    website: 'https://www.hit-u.ac.jp/eng/',
    admissions: 'https://www.hit-u.ac.jp/eng/admissions/',
    applicationPortal: 'https://www.hit-u.ac.jp/eng/admissions/',
    scholarships: 'https://www.hit-u.ac.jp/eng/ryugaku/tuition.html',
    cost: 'https://www.hit-u.ac.jp/eng/ryugaku/tuition.html',
    programs: 'https://international.hit-u.ac.jp/en/courses/'
  },
  admissions: {
    platforms: ['Entrance Examination for Privately Financed International Students'],
    deadlines: [
      { name: 'Entrance examination for privately financed international students — application period (April 2027 entry)', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-11-18', date: '9–18 November 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'Privately financed international applicants', conditions: 'Online registration is open from 9:00 on 9 November to 17:00 JST on 18 November 2026, and the posted documents must reach the university within the same period. Applicants need the required EJU and TOEFL scores set out in the guideline.', status: 'confirmed', source: 'https://juken.hit-u.ac.jp/admission/info/guidelines/files/R9ryuugaku_youkou.pdf', verified: '2026-10-05', note: 'From the guideline for the 2027 academic year, which is published in Japanese.' },
      { name: 'Written examination (Japanese)', kind: 'test', entryTerm: 'April', entryYear: '2027', dateISO: '2027-02-01', date: '1 February 2027', time: '10:30', timezone: 'JST', binding: false, appliesTo: 'Applicants who applied in November', conditions: 'Held at the Kunitachi West Campus from 10:30 to 12:30.', status: 'confirmed', source: 'https://juken.hit-u.ac.jp/admission/info/guidelines/files/R9ryuugaku_youkou.pdf', verified: '2026-10-05', note: null },
      { name: 'Results', kind: 'decision', entryTerm: 'April', entryYear: '2027', dateISO: '2027-03-01', date: '1 March 2027', time: '10:00', timezone: 'JST', binding: false, appliesTo: 'All applicants', conditions: 'Published online from 10:00 JST on 1 March 2027.', status: 'confirmed', source: 'https://juken.hit-u.ac.jp/admission/info/guidelines/files/R9ryuugaku_youkou.pdf', verified: '2026-10-05', note: null }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Examination fee in the 2027 guideline; a service charge of JPY 700 is added when paying online.' },
    documents: ['Application through the international student entrance examination', 'School transcripts and graduation certificate', 'Examination results as required by the guidelines'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Applicants who need a fully English-taught degree should confirm with the faculty which share of courses is available in English.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Requirements are set in the entrance examination guidelines, which were not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Entry is by the university entrance examination for international students; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'A written entrance examination in February is part of the process.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { tuition: 535800, billed: 817800, includes: 'the standard national-university tuition and admission fee; Hitotsubashi publishes its current figures on the tuition page' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: '¥535,800 tuition per year (standard national rate)',
    items: [
      { label: 'Tuition (per year, standard national rate)', amount: 535800 },
      { label: 'Admission fee (one-time, standard national rate)', amount: 282000 }
    ],
    billedSubtotal: 817800,
    totalText: '¥535,800 a year plus a ¥282,000 admission fee at the standard national rate',
    note: 'The university publishes its own current figures; these are the standard national-university rates and were not re-read on the Hitotsubashi page during this check.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Admissions', url: 'https://www.hit-u.ac.jp/eng/admissions/' },
    { label: 'Tuition and fees', url: 'https://www.hit-u.ac.jp/eng/ryugaku/tuition.html' },
    { label: 'English-taught courses (HGP)', url: 'https://international.hit-u.ac.jp/en/courses/' },
    { label: 'About — history and facts', url: 'https://www.hit-u.ac.jp/eng/about/outline.html' },
    { label: 'Guideline for privately financed international students, 2027 academic year (PDF, in Japanese)', url: 'https://juken.hit-u.ac.jp/admission/info/guidelines/files/R9ryuugaku_youkou.pdf' }
  ],
  verification: { level: 'partial', checked: ['admission route and its calendar pattern','English-taught curriculum status','language of instruction (no English-only undergraduate programme; the entrance exam is in Japanese)'], unconfirmed: ['exact tuition on the university page','English test scores','2027 dates','scholarships'] },
  lastVerified: '2026-10-05'
},

{
  id: 'temple-university-japan',
  name: 'Temple University, Japan Campus',
  shortName: 'TUJ',
  country: 'jp',
  city: 'Tokyo',
  region: 'Tokyo',
  founded: 1982,
  type: 'Branch campus of a US university',
  brand: { c1: '#9d2235', c2: '#54121d', initials: 'TUJ' },
  description: 'The Tokyo campus of Temple University, teaching American bachelor degrees entirely in English, with rolling admissions and merit scholarships open to any nationality.',
  englishTaught: true,
  languageOfInstruction: 'English',
  programs: ['business','humanities','social-sciences','computer-science','economics','psychology','arts'],
  englishTaughtPrograms: ['business','humanities','social-sciences','computer-science','economics','psychology','arts'],
  programNote: 'TUJ awards Temple University degrees in Japan; classes are entirely in English and students can transfer between the Tokyo and Philadelphia campuses.',
  links: {
    website: 'https://www.tuj.ac.jp/ug',
    admissions: 'https://www.tuj.ac.jp/ug/admissions',
    applicationPortal: 'https://www.tuj.ac.jp/ug/admissions/how-to-apply',
    scholarships: 'https://www.tuj.ac.jp/ug/cost-financial-aid',
    cost: 'https://www.tuj.ac.jp/ug/cost-financial-aid/tuition'
  },
  admissions: {
    platforms: ['TUJ online application'],
    deadlines: [
      { name: 'Rolling admission', kind: 'rolling', entryTerm: 'Multiple semesters', entryYear: '2027', date: 'Rolling — decisions usually within four weeks of a complete application', status: 'confirmed', binding: false, appliesTo: 'Undergraduate applicants', conditions: 'TUJ states that a decision normally follows within four weeks of a complete application', source: 'https://www.tuj.ac.jp/ug/admissions', verified: '2026-09-23', note: null }
    ],
    applicationFee: { amount: 10500, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Non-refundable application fee. Admitted degree-seeking students also pay a non-refundable matriculation fee of ¥434,100, which is a separate charge.', source: 'https://www.tuj.ac.jp/ug/admissions/how-to-apply', verified: '2026-10-06', status: 'confirmed' },
    documents: ['Secondary school transcripts and graduation certificate', 'English proficiency test score taken within two years, unless waived', 'Application form'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['TUJ estimates about ¥3.5 million to cover tuition, fees and living costs for the first two semesters.']
  },
  english: {
    ielts: { min: 6, recommended: null, note: 'TUJ asks for IELTS Academic 6.0 for undergraduate admission. IELTS Indicator and the One Skill Retake are not accepted.' },
    toefl: { min: 79, recommended: null, scales: [{ period: 'pre2026', min: 79, note: 'TOEFL iBT 79 on the previous scale.' }, { period: 'post2026', min: 4, note: 'TOEFL iBT 4 on the scale used from 2026. TOEFL Essentials 8.5 and TOEFL ITP 550 are also accepted.' }], note: 'From the Summer 2024 intake TUJ no longer accepts TOEFL iBT Home Edition scores.' },
    duolingo: { min: 110, recommended: null, note: 'Duolingo 110 is accepted.' },
    otherTests: 'Pearson PTE Academic 53, iTEP Academic-Plus 3.9, and Cambridge C1 Advanced or C2 Proficiency 180.',
    waiver: 'The test can be waived for applicants with 15 or more college-level semester credits in the USA, three or more years of English-medium instruction, or submitted SAT or ACT scores.',
    note: 'Scores must be from a test taken no earlier than two years before the application date. Applicants below the thresholds can be admitted conditionally through the undergraduate Bridge Program.',
    source: 'https://www.tuj.ac.jp/ug/admissions/how-to-apply/eligibility-requirements',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'unknown', note: 'TUJ is a US institution in Japan; its published undergraduate requirements centre on school records and English proficiency, and the SAT/ACT requirement was not confirmed during this check.' },
    act: { policy: 'unknown', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Not confirmed during this check.',
    internationalQualifications: 'Secondary school graduation with transcripts; TUJ also runs an entry-year programme for applicants who need it.'
  },
  costs: {
    "breakdown": {
      "tuition": null,
      "budget": 3500000,
      "budgetText": "About ¥3,500,000 for the first two semesters",
      "includes": "TUJ estimate covering tuition, school fees and living expenses for the first two semesters; the one-time matriculation fee of ¥434,100 is separate"
    },
    "academicYear": "2026–2027",
    "currency": "JPY",
    "headline": "About ¥3,500,000 for the first two semesters",
    "items": [
      {
        "label": "Estimated tuition, fees and living costs (first two semesters)",
        "amount": 3500000,
        "group": "estimate"
      },
      {
        "label": "Matriculation fee (one-time, charged separately)",
        "amount": 434100,
        "group": "extra"
      }
    ],
    "billedSubtotal": null,
    "totalText": "About ¥3,500,000 for the first year including living costs, plus the matriculation fee",
    "note": "This is an estimate published by TUJ, not a tuition-only figure.",
    "status": "previous-cycle"
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: null, competitiveness: 'Awards go up to 100% of tuition and are decided on merit.', howToApply: 'Considered through the admission process.', note: 'A 100% merit award covers tuition only — living costs in Tokyo and the matriculation fee remain payable, so this is not a full ride.' },
    merit: [
      { name: 'TUJ merit scholarships', amount: 'Up to 100% of tuition', eligibility: 'Eligible students regardless of nationality', deadline: null, application: 'Through the admission process', renewable: null, note: 'Coverage is of tuition only.' }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Tuition and fees', url: 'https://www.tuj.ac.jp/ug/cost-financial-aid/tuition' },
    { label: 'Admissions information', url: 'https://www.tuj.ac.jp/ug/admissions' },
    { label: 'Eligibility requirements', url: 'https://www.tuj.ac.jp/ug/admissions/how-to-apply/eligibility-requirements' },
    { label: 'About — history and facts', url: 'https://www.tuj.ac.jp/about/japan-campus/facts' }
  ],
  verification: { level: 'partial', checked: ['language of instruction','matriculation fee','cost estimate','English test rules','rolling admission','english (IELTS, TOEFL, Duolingo, PTE, iTEP and Cambridge minimums and waivers)'], unconfirmed: ['tuition alone','SAT/ACT requirement','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'meiji-university',
  name: 'Meiji University',
  shortName: 'Meiji',
  country: 'jp',
  city: 'Tokyo',
  region: 'Tokyo',
  founded: 1881,
  type: 'Private university',
  brand: { c1: '#4b2e83', c2: '#281844', initials: 'MEI' },
  description: 'A large private university in Tokyo with English Track degree programmes in which all subjects are taught in English, notably in the School of Global Japanese Studies.',
  englishTaught: true,
  languageOfInstruction: 'English (English Track) and Japanese',
  programs: ['social-sciences','business','humanities','law','economics'],
  englishTaughtPrograms: ['social-sciences','humanities'],
  programNote: 'Meiji states that in its Degree Programs in English all subjects are taught in English and Japanese ability is not required. The School of Global Japanese Studies stopped its April intake of English Track students from academic year 2026.',
  links: {
    website: 'https://www.meiji.ac.jp/cip/english/',
    admissions: 'https://www.meiji.ac.jp/cip/english/admissions/degree-programs-in-english/index.html',
    applicationPortal: 'https://www.meiji.ac.jp/cip/english/undergraduate/nippon/englishtrack/admissions.html',
    scholarships: 'https://www.meiji.ac.jp/cip/english/admissions/index.html',
    cost: 'https://www.meiji.ac.jp/cip/english/admissions/tuition/undergraduate.html'
  },
  admissions: {
    platforms: ['Meiji English Track online application'],
    deadlines: [
      { name: 'English Track online application (September 2026 intake)', kind: 'application-window', entryTerm: 'September', entryYear: '2026', dateISO: '2026-03-04', date: '19 February \u2013 4 March 2026', time: '14:59', timezone: 'JST', binding: false, appliesTo: 'English Track applicants to the School of Global Japanese Studies', conditions: 'Supporting documents were due by 11 March 2026 at 16:59 JST', status: 'previous-cycle', source: 'https://www.meiji.ac.jp/cip/english/undergraduate/nippon/englishtrack/admissions.html', verified: '2026-09-24', note: 'Published for the cycle before the one this profile covers; shown as the pattern to expect.' },
      { name: 'English Track admission (September 2027 intake)', kind: 'intake', entryTerm: 'September', entryYear: '2027', date: 'Guidelines expected around December 2026', binding: false, appliesTo: 'English Track applicants', conditions: 'Meiji states that the application guidelines for September 2027 admission are expected around December 2026', status: 'not-confirmed', source: 'https://www.meiji.ac.jp/cip/english/undergraduate/nippon/englishtrack/admissions.html', verified: '2026-10-06', note: 'Meiji states that the Application Guidelines for September 2027 admission are expected on this page around December 2026, and that this may change.' }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence', 'Documents listed in the English Track admission guidelines'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Japanese language ability is not required for the English Track programmes.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Requirements are set in the English Track admission guidelines, which were not read during this check.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening against the English Track requirements; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the admission guidelines.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification such as the IB, A-levels or a recognised national school-leaving certificate.'
  },
  costs: {
    breakdown: { published: false, includes: 'Meiji publishes undergraduate tuition and fees by school; the figures were not read during this check' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: 'Tuition published per school',
    items: [ { label: 'Tuition and fees', text: 'Published on the undergraduate tuition page for each school' } ],
    billedSubtotal: null,
    totalText: 'Not confirmed — see the official tuition page',
    note: 'Living costs in Tokyo are extra.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Degree programs in English', url: 'https://www.meiji.ac.jp/cip/english/admissions/degree-programs-in-english/index.html' },
    { label: 'English Track admissions', url: 'https://www.meiji.ac.jp/cip/english/undergraduate/nippon/englishtrack/admissions.html' },
    { label: 'Undergraduate tuition and fees', url: 'https://www.meiji.ac.jp/cip/english/admissions/tuition/undergraduate.html' },
    { label: 'About — history and facts', url: 'https://www.meiji.ac.jp/cip/english/about/generalinformation.html' }
  ],
  verification: { level: 'partial', checked: ['English-taught degrees','discontinued April intake'], unconfirmed: ['tuition amounts','English scores','2027 dates','scholarships','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'okayama-university',
  name: 'Okayama University',
  shortName: 'Okayama',
  country: 'jp',
  city: 'Okayama',
  region: 'Okayama',
  founded: 1949,
  type: 'National research university',
  brand: { c1: '#00559b', c2: '#002c52', initials: 'OKA' },
  description: 'A national university in western Japan whose Discovery Program for Global Learners is a four-year bachelor that can be completed entirely in English, combining social sciences, humanities and natural sciences.',
  englishTaught: true,
  languageOfInstruction: 'English (Discovery Program) and Japanese',
  programs: ['social-sciences','humanities','biology','mathematics','economics'],
  englishTaughtPrograms: ['social-sciences','humanities','biology'],
  programNote: 'All classes in the Discovery Program for Global Learners are in English and no Japanese is needed; the open curriculum lets students mix disciplines.',
  links: {
    website: 'https://www.okayama-u.ac.jp/eng/',
    admissions: 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/international-application/',
    applicationPortal: 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/',
    scholarships: 'https://discovery.okayama-u.ac.jp/en/prospective_students/s/',
    cost: 'https://discovery.okayama-u.ac.jp/en/prospective_students/tuition_and_fees/'
  },
  admissions: {
    platforms: ['Discovery Program international application'],
    deadlines: [
      { name: 'Discovery Program — Period 1 (April and October 2027 intake)', kind: 'round-1', entryTerm: 'April', entryYear: '2027', dateISO: '2026-10-15', date: '15 October 2026', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'International applicants to the Discovery Program for Global Learners, April or October 2027 entry', conditions: 'All applications and documents, sent by post and online, must reach the Discovery Program admissions division by the deadline. Applicants who need an individual eligibility screening must complete it by 21 August 2026.', status: 'confirmed', source: 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/international-application/', verified: '2026-09-30', note: null },
      { name: 'Discovery Program — Period 2 (October 2027 intake)', kind: 'round-2', entryTerm: 'October', entryYear: '2027', dateISO: '2027-01-08', date: '8 January 2027', time: '17:00', timezone: 'JST', binding: false, appliesTo: 'International applicants to the Discovery Program for Global Learners, October 2027 entry', conditions: 'All applications and documents, sent by post and online, must arrive by the deadline. Individual eligibility screening must be completed by 20 November 2026.', status: 'confirmed', source: 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/international-application/', verified: '2026-09-30', note: null }
    ],
    applicationFee: { amount: 17000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Application fee for the Discovery Program international admission, paid by credit card in the online application system. The admission fee on enrolment is a separate charge.', source: 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/international-application/', verified: '2026-10-06', status: 'confirmed' },
    documents: ['Evidence of 12 years of schooling (or 11 years plus a MEXT-designated preparatory course)', 'English proficiency evidence', 'Documents listed in the application guide'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Tuition is paid in two instalments and the first payment falls due after arrival on campus.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'IELTS is accepted, but Okayama states that the Discovery Program has no minimum required scores: English is assessed from test scores, writing samples and interviews together.' },
    toefl: { min: null, recommended: null, scales: [], note: 'TOEFL iBT is accepted, with no published minimum. Tests taken at home are not accepted.' },
    duolingo: { min: null, recommended: null, note: 'Not listed among the accepted tests.' },
    otherTests: 'Cambridge English, EIKEN, GTEC (Advanced, Basic, Core or CBT), TEAP, TEAP CBT, TOEIC L&R with S&W, and an IB English score including a predicted score, are all accepted.',
    waiver: 'Applicants who received their education primarily in English in the most recent five years do not have to submit an English qualification.',
    note: 'The absence of a minimum does not mean the test is optional: a score must be submitted unless the applicant is exempt, and home-taken certifications are not accepted. No Japanese language proficiency is needed for the Discovery Program.',
    source: 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/international-application/',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening under the international admissions route; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the application guide.',
    internationalQualifications: 'Applicants normally need 12 years of school education completed outside Japan, or an equivalent qualification; Okayama also accepts 11 years plus a MEXT-designated preparatory course.'
  },
  costs: {"breakdown": {"tuition": 642960, "billed": 924960, "includes": "annual tuition of ¥642,960 after the reduction for international Discovery students, plus a one-time admission fee of ¥282,000"}, "academicYear": "2027 entry", "currency": "JPY", "headline": "¥642,960 tuition per year", "items": [{"label": "Tuition per year, after the reduction", "amount": 642960}, {"label": "Admission fee — one-time", "amount": 282000}], "billedSubtotal": 924960, "totalText": "¥642,960 a year plus a one-time ¥282,000 admission fee", "note": "The standard tuition for international students entering in 2027 is ¥1,339,500; the Discovery Scholarship brings it down to the level Japanese students pay.", "source": "https://discovery.okayama-u.ac.jp/en/prospective_students/tuition_and_fees/", "verified": "2026-12-25"},
  scholarships: {
    fullRide: { available: true, internationalEligible: true, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false, stipend: true }, renewable: true, competitiveness: "MEXT places are limited and, in principle, go to applicants from ASEAN and African countries.", source: 'https://discovery.okayama-u.ac.jp/en/prospective_students/s/', verified: '2026-12-25', detailsSource: 'https://discovery.okayama-u.ac.jp/en/prospective_students/s/', detailsVerified: '2026-12-25', howToApply: 'Through the MEXT scholarship route linked from the programme pages.', note: 'The MEXT scholarship covers the admission fee and tuition, pays ¥117,000 a month and includes flights at the start and end of the four-year programme. Housing and food come out of the stipend.' },
    merit: [{"name": "Discovery Scholarship", "amount": "Tuition reduced from ¥1,339,500 to ¥642,960 a year", "eligibility": "All international students of the Discovery Program", "basis": "automatic", "deadline": null, "deadlineScope": "no-separate-application", "application": null, "renewable": null, "note": "A full tuition waiver is given only to outstanding students.", "internationalEligible": true, "firstYearEligible": true, "source": "https://discovery.okayama-u.ac.jp/en/prospective_students/s/", "verified": "2026-12-25"}, {"name": "JASSO scholarship for new arrivals", "amount": "¥48,000 a month for the first six months after arrival", "eligibility": "Students living outside Japan when admitted", "basis": "merit", "deadline": null, "application": "Okayama University applies on behalf of its new students.", "renewable": null, "note": null, "internationalEligible": true, "source": "https://discovery.okayama-u.ac.jp/en/prospective_students/s/", "verified": "2026-12-25", "deadlineScope": "no-separate-application"}],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Discovery Program - tuition and fees', url: 'https://discovery.okayama-u.ac.jp/en/prospective_students/tuition_and_fees/' },
    { label: 'Discovery Program - international application', url: 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/international-application/' },
    { label: 'Discovery Program - scholarships', url: 'https://discovery.okayama-u.ac.jp/en/prospective_students/s/' },
    { label: 'About — history and facts', url: 'https://www.okayama-u.ac.jp/eng/about_okayama_university/History.html' }
  ],
  verification: { level: 'partial', checked: ['English-taught degree','tuition and admission fee','entry qualification routes','MEXT coverage','english (accepted tests and the no-minimum policy)'], unconfirmed: [] },
  lastVerified: '2026-12-25'
},

{
  id: 'kwansei-gakuin-university',
  name: 'Kwansei Gakuin University',
  shortName: 'Kwansei Gakuin',
  country: 'jp',
  city: 'Nishinomiya',
  region: 'Hyogo',
  founded: 1889,
  type: 'Private university',
  brand: { c1: '#003f8a', c2: '#002047', initials: 'KGU' },
  description: 'A private university near Kobe whose International Admission route leads to an English-based degree programme: students can graduate taking courses in English, with one compulsory Japanese language course.',
  englishTaught: true,
  languageOfInstruction: 'English (English-based Degree Program) and Japanese',
  programs: ['social-sciences','business','humanities','economics','law'],
  englishTaughtPrograms: ['social-sciences','humanities'],
  programNote: 'Students admitted through International Admission enrol as English-based International Students and can graduate on English-taught courses, though a Japanese language course taught in Japanese is compulsory.',
  links: {
    website: 'https://www.kwansei.ac.jp/en/',
    admissions: 'https://www.kwansei.ac.jp/en/academics/undergraduate/international-studies/admission.html',
    applicationPortal: 'https://www.kwansei.ac.jp/en/academics/undergraduate/international-studies/admission.html',
    scholarships: 'https://www.kwansei.ac.jp/en/academics/undergraduate/international-studies/admission.html',
    cost: 'https://www.kwansei.ac.jp/en/academics/undergraduate/international-studies/admission.html'
  },
  admissions: {
    platforms: ['Kwansei Gakuin International Admission'],
    deadlines: [
      { name: 'International Admission — First Examination', kind: 'round-1', entryTerm: 'April', entryYear: '2027', dateISO: '2026-09-01', date: '25 August – 1 September 2026', binding: false, appliesTo: 'Applicants to the English-based Degree Program, School of International Studies (in Japan or overseas)', conditions: 'Document screening only; results on 2 October 2026. A minimum level of English proficiency is required.', status: 'confirmed', source: 'https://www.kwansei.ac.jp/en/academics/undergraduate/international-studies/admission.html', verified: '2026-09-30', note: null },
      { name: 'International Admission — Second Examination', kind: 'round-2', entryTerm: 'April', entryYear: '2027', dateISO: '2026-11-12', date: '5–12 November 2026', binding: false, appliesTo: 'Applicants to the English-based Degree Program, School of International Studies (in Japan or overseas)', conditions: 'Document screening only; results on 11 December 2026.', status: 'confirmed', source: 'https://www.kwansei.ac.jp/en/academics/undergraduate/international-studies/admission.html', verified: '2026-09-30', note: 'Kwansei Gakuin publishes these periods under International Admission 2027.' }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'Evidence of English ability', 'Documents listed in the International Admission handbook'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Kwansei Gakuin states that tuition for 2027 entrants had not been finalised when this was checked.']
  },
  english: {
    "ielts": {
      "min": 6,
      "recommended": null,
      "note": "The School of International Studies asks for IELTS 6.0 or higher from applicants whose first language is not English."
    },
    "toefl": {
      "min": 71,
      "recommended": null,
      "scales": [
        {
          "period": "pre2026",
          "min": 71,
          "note": "TOEFL iBT 71 or higher. The TOEFL iBT Home Edition is not accepted."
        }
      ],
      "note": "For SIS International Admission 2027, TOEFL iBT 71 or higher; Home Edition is not accepted. For tests from 21 January 2026, eligibility is determined using the previous scale printed alongside the new score."
    },
    "duolingo": {
      "min": null,
      "recommended": null,
      "note": "Not listed among the accepted tests."
    },
    "otherTests": "TOEIC L&R 730 or higher, and EIKEN pre-first grade or higher.",
    "waiver": "For SIS International Admission 2027, applicants whose first language is English are exempt. Otherwise, graduates or expected graduates need at least three years of education in English at the most recently attended institution, proved by official transcripts or a letter from its principal.",
    "note": "Scores must be from a test taken within two years before the application, except for EIKEN.",
    "source": "https://www.kwansei.ac.jp/en/assets/List_of_Application_Documents2027.pdf",
    "verified": "2026-11-18"
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening under the International Admission route; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the application handbook.',
    internationalQualifications: 'Twelve years of school education or an equivalent qualification.'
  },
  costs: {
    status: 'not-published',
    breakdown: { published: false, includes: 'Kwansei Gakuin publishes tuition for each entry year; the 2027 figures were not finalised when this was checked' },
    academicYear: '2027–2028',
    currency: 'JPY',
    headline: 'Tuition for 2027 entrants not yet finalised',
    items: [ { label: 'Tuition and other expenses', text: 'Published for 2026 entrants; the university states the 2027 figures were not finalised' } ],
    billedSubtotal: null,
    totalText: 'Not confirmed — 2027 figures not yet published',
    note: 'Living costs in the Kobe area are extra.'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: null, basis: null, covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: null, note: 'Not confirmed during this check.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Admission and tuition fees - School of International Studies', url: 'https://www.kwansei.ac.jp/en/academics/undergraduate/international-studies/admission.html' },
    { label: 'International Admission application handbook 2026 (PDF)', url: 'https://www.kwansei.ac.jp/en/assets/List_of_Application_Documents2027.pdf' },
    { label: 'About — history and facts', url: 'https://www.kwansei.ac.jp/en/about/facts.html' }
  ],
  verification: { level: 'partial', checked: ['English-based degree route','compulsory Japanese course','fee publication status','english (IELTS, TOEFL, TOEIC and EIKEN minimums and waiver)'], unconfirmed: ['tuition amounts','2027 dates','scholarships','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'toyo-university',
  name: 'Toyo University',
  shortName: 'Toyo',
  country: 'jp',
  city: 'Tokyo',
  region: 'Tokyo',
  founded: 1887,
  type: 'Private university',
  brand: { c1: '#003580', c2: '#001c44', initials: 'TOY' },
  description: 'A large private university in Tokyo whose Department of Global Innovation Studies teaches an English-based bachelor degree and admits international students through an online application and interview.',
  englishTaught: true,
  languageOfInstruction: 'English (Global Innovation Studies) and Japanese',
  programs: ['business','social-sciences','computer-science','economics','humanities'],
  englishTaughtPrograms: ['business','social-sciences','computer-science'],
  programNote: 'The Department of Global Innovation Studies runs the English-based route for international applicants; most other Toyo programmes are taught in Japanese.',
  links: {
    website: 'https://www.toyo.ac.jp/en/',
    admissions: 'https://www.toyo.ac.jp/nyushi/en/admission/',
    applicationPortal: 'https://www.toyo.ac.jp/nyushi/en/admission/',
    scholarships: 'https://www.toyo.ac.jp/nyushi/en/admission/',
    cost: 'https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/international-student/payment-of-tuition-and-fees_en.pdf'
  },
  admissions: {
    platforms: ['Toyo University online admissions for international students'],
    deadlines: [
      { name: 'Online Entrance Examination, Type A (English Track) — April 2027 admission', kind: 'application-window', entryTerm: 'April', entryYear: '2027', dateISO: '2026-09-25', date: '22–25 September 2026', binding: false, appliesTo: 'International applicants to the English Track (Type A)', conditions: 'All documents must be uploaded and the fee paid by the deadline. Examinee numbers 2 November; exam method notice 13 November; online exam 22 November; results 1 December; admission procedure deadline 11 December 2026. All times are Japan time.', status: 'confirmed', source: 'https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_en.pdf', verified: '2026-09-30', note: null },
      { name: 'Online entrance examination — September 2027 admission (Global Innovation Studies)', kind: 'intake', entryTerm: 'September', entryYear: '2027', date: 'Application guide to be released in November 2026', binding: false, appliesTo: 'International applicants to Global Innovation Studies', conditions: 'Toyo states that the 2027 guide for September enrolment will be released in November; registration, documents and interview are all online.', status: 'not-confirmed', source: 'https://www.toyo.ac.jp/nyushi/en/admission/', verified: '2026-09-30', note: null }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['Evidence of at least 14 years of school education', 'TOEFL iBT score of 79 or higher', 'Online application documents'],
    recommendations: null,
    essay: null,
    interview: 'An online interview through a web conferencing system is part of the selection.',
    notes: ['Toyo notes that published tuition figures are before a 30% tuition reduction applied to this route; the current figures should be checked on its site.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed. The published requirement for the Global Innovation Studies online admission is a TOEFL iBT score of 79 or higher.' },
    toefl: { min: 79, recommended: null, scales: [{ period: 'pre2026', min: 79, recommended: null }], note: 'TOEFL iBT 79 or higher is required for the international online admission route to Global Innovation Studies.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: 'Applicants must be nationals of a country other than Japan for this route.',
    note: 'The requirement is stated in the online admission application guide.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening and an online interview; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'None stated beyond the interview.',
    internationalQualifications: 'At least 14 years of school education is required for this admission route.'
  },
  costs: {
    breakdown: { published: false, includes: 'Toyo publishes tuition and fees for international students separately; the figures quoted in its documents are before a 30% reduction' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: 'Tuition published with a 30% reduction for this route',
    items: [ { label: 'Tuition and fees', text: 'Published in the payment of tuition and fees document; amounts are before a 30% reduction' } ],
    billedSubtotal: null,
    totalText: 'Not confirmed — see the official tuition document',
    note: 'Living costs in Tokyo are extra.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: null, covers: { tuition: false, housing: false, meals: false, insurance: false, books: false }, renewable: null, competitiveness: null, howToApply: null, note: 'The support confirmed here is a tuition reduction rather than a full scholarship.' },
    merit: [ { name: 'Tuition reduction for international students on this route', amount: '30% reduction applied to the published tuition', eligibility: 'International students admitted through the online admission route', deadline: null, application: null, renewable: null, note: 'Stated in Toyo\'s admission documents; the detailed conditions were not read during this check.' } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    {
      "label": "Admissions for international students",
      "url": "https://www.toyo.ac.jp/nyushi/en/admission/"
    },
    {
      "label": "Online entrance examination guide - Global Innovation Studies (PDF)",
      "url": "https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/online-entry-exam_dgis_2026_sep_en.pdf"
    },
    {
      "label": "Payment of tuition and fees (PDF)",
      "url": "https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/international-student/payment-of-tuition-and-fees_en.pdf"
    },
    {
      "label": "About — history and facts",
      "url": "https://www.toyo.ac.jp/about/gakuhou/backnumber/en/268_07/"
    },
    {
      "label": "Current admissions reference — not a replacement confirmation of the unavailable cycle",
      "url": "https://www.toyo.ac.jp/nyushi/admission/admission-data/international-student/application-guide/"
    }
  ],
  verification: {
    "level": "partial",
    "checked": [
      "English-based route",
      "TOEFL requirement",
      "selection method",
      "tuition reduction"
    ],
    "unconfirmed": [
      "tuition amounts",
      "2027 dates",
      "IELTS acceptance",
      "application fee",
      "The September 2026 Global Innovation Studies guide is missing. The current application index covers April 2027 and says the September 2027 guide is pending; it does not verify the old September document."
    ]
  },
  lastVerified: '2026-09-23'
},

{
  id: 'kyoto-university-advanced-science',
  name: 'Kyoto University of Advanced Science',
  shortName: 'KUAS',
  country: 'jp',
  city: 'Kyoto',
  region: 'Kyoto',
  founded: 1969,
  type: 'Private university',
  brand: { c1: '#0b3c7d', c2: '#051f42', initials: 'KUA' },
  description: 'A private university in Kyoto whose Faculty of Engineering runs a four-year bachelor taught entirely in English in mechanical and electrical systems engineering, with project-based learning.',
  englishTaught: true,
  languageOfInstruction: 'English (Faculty of Engineering international programme) and Japanese',
  programs: ['engineering','computer-science','business'],
  englishTaughtPrograms: ['engineering'],
  programNote: 'The English-medium engineering degree is aimed at international students; other faculties teach in Japanese.',
  links: {
    website: 'https://www.kuas.ac.jp/en/',
    admissions: 'https://www.kuas.ac.jp/en/admission/',
    applicationPortal: 'https://www.kuas.ac.jp/en/admission/under-eligibility/',
    scholarships: 'https://www.kuas.ac.jp/en/contact/faq/fees/',
    cost: 'https://www.kuas.ac.jp/en/admission/tuition/',
    programs: 'https://www.kuas.ac.jp/en/academics/eng/'
  },
  admissions: {
    platforms: ['KUAS online application'],
    deadlines: [
      { name: 'September 2027 enrolment — rolling application', kind: 'rolling', entryTerm: 'September', entryYear: '2027', dateISO: '2027-02-26', date: '1 October 2026 – 26 February 2027', time: '12:00', timezone: 'JST', binding: false, appliesTo: 'International applicants to the English-taught undergraduate programmes', conditions: 'Applications open at 00:00 JST on 1 October 2026 and close at 12:00 JST on 26 February 2027, or earlier if capacity is reached. Screening starts once the file is complete; results follow one to four weeks after submission. One application per academic year, with up to two faculties.', status: 'confirmed', source: 'https://www.kuas.ac.jp/en/admission/ug-timeline/', verified: '2026-09-30', note: 'The office is closed from 29 December 2026 to 3 January 2027; no results are released in that period.' },
      { name: 'Enrolment documents', kind: 'documents', entryTerm: 'September', entryYear: '2027', dateISO: '2027-04-30', date: '30 April 2027', binding: false, appliesTo: 'Admitted students', conditions: 'Acceptance and first payment are due two weeks after the result; the second payment three weeks after that.', status: 'confirmed', source: 'https://www.kuas.ac.jp/en/admission/ug-timeline/', verified: '2026-09-30', note: null }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['Evidence of 12 years of school education or an equivalent such as the IB Diploma or GCE A-levels', 'English proficiency evidence', 'KUAS application form'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['KUAS states that tuition and admission fees are the same regardless of nationality; only a scholarship changes what a student pays.']
  },
  english: {
    ielts: { min: 5.5, recommended: null, note: 'The Faculty of Engineering asks for IELTS Academic 5.5 overall.' },
    toefl: { min: 75, recommended: null, scales: [{ period: 'pre2026', min: 75, note: 'TOEFL iBT 75, including the Home Edition and MyBest scores.' }], note: 'TOEFL iBT 75; the Home Edition and MyBest scores are accepted.' },
    duolingo: { min: 105, recommended: null, note: 'Duolingo English Test total of 105.' },
    otherTests: 'Pearson PTE Academic 50.',
    waiver: 'A waiver can be granted when the most recent three years of formal education were conducted entirely in English and the Medium of Instruction letter meets the requirements in the application guidelines.',
    note: 'Standardised testing is mandatory for the Faculty of Engineering: every applicant must submit a score from an accepted test unless they hold a waiver.',
    source: 'https://www.kuas.ac.jp/en/admission/under-faq/',
    verified: '2026-09-24'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: "Selection is by document screening and the university's own assessment; US test-optional categories do not apply." },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the admission guidelines.',
    internationalQualifications: 'Twelve years of school education, or an equivalent such as the IB Diploma or GCE A-levels.'
  },
  costs: {
    breakdown: { tuition: 2045000, tuitionLabel: 'Tuition and fees', tuitionText: '\u00a52,045,000 in school fees (two semesters of \u00a51,022,500)', billed: 2294500, includes: 'school fees for both semesters plus the one-time \u00a5200,000 admission fee and \u00a549,500 association fees in the first year; living costs in Kyoto are extra', published: true },
    academicYear: '2027\u20132028',
    currency: 'JPY',
    headline: '\u00a52,294,500 in the first year',
    items: [
      { label: 'School fees \u2014 first semester', amount: 1022500 },
      { label: 'School fees \u2014 second semester', amount: 1022500 },
      { label: 'Admission fee (one-time)', amount: 200000 },
      { label: 'Association fees (first year)', amount: 49500 }
    ],
    billedSubtotal: 2294500,
    totalText: '\u00a52,294,500 in the first year for students enrolling in or after the 2027 academic year',
    note: 'School fees include tuition and education enhancement fees. KUAS states that fees do not differ by nationality or country of residence, so only a scholarship changes what a student pays.',
    source: 'https://www.kuas.ac.jp/en/admission/tuition/',
    verified: '2026-09-24'
  },
  scholarships: {
    fullRide: { available: null, internationalEligible: true, basis: 'merit', covers: { tuition: null, housing: null, meals: null, insurance: null, books: null }, renewable: null, competitiveness: null, howToApply: 'All applicants to the English-medium international programmes are considered for scholarships.', note: 'KUAS states that all applicants to its English-medium programmes are eligible to be considered for scholarships; the award levels were not read during this check.' },
    merit: [],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Tuition and fees', url: 'https://www.kuas.ac.jp/en/admission/tuition/' },
    { label: 'How to apply (undergraduate)', url: 'https://www.kuas.ac.jp/en/admission/under-eligibility/' },
    { label: 'Faculty of Engineering', url: 'https://www.kuas.ac.jp/en/academics/eng/' },
    { label: 'About — history and facts', url: 'https://www.kuas.ac.jp/en/about/glance/' }
  ],
  verification: { level: 'partial', checked: ['English-medium degree','entry qualifications','fee parity by nationality','scholarship eligibility','school fees from the 2027 academic year','english (IELTS, TOEFL, PTE and Duolingo minimums for engineering)'], unconfirmed: ['2027 dates','application fee'] },
  lastVerified: '2026-09-23'
},

{
  id: 'miyazaki-international-college',
  name: 'Miyazaki International University',
  shortName: 'MIC',
  country: 'jp',
  city: 'Miyazaki',
  founded: 1994,
  region: 'Miyazaki',
  type: 'Private college',
  brand: { c1: '#0a7d6b', c2: '#054239', initials: 'MIC' },
  description: 'A small private college in southern Japan whose Global Liberal Arts course teaches all classes in English apart from career education and Japanese-language subjects, with tuition waivers for international students.',
  englishTaught: true,
  languageOfInstruction: 'English (Global Liberal Arts) and Japanese',
  programs: ['humanities','social-sciences','business'],
  englishTaughtPrograms: ['humanities','social-sciences'],
  programNote: 'In the Global Liberal Arts course all classes are in English except career education and Japanese-related classes. The International Business Management and English Teacher courses mix Japanese and English.',
  links: { website: 'https://www.miu.ac.jp/english/', admissions: 'https://www.miu.ac.jp/english/admissionsinformation/international_liberal_arts/', applicationPortal: 'https://www.miu.ac.jp/english/admissionsinformation/international_liberal_arts/', scholarships: 'https://www.mic.ac.jp/english/Schools/International_Liberal_Arts/Admissions_Information/Fees_and_Scholarships', cost: 'https://www.mic.ac.jp/english/Schools/International_Liberal_Arts/Admissions_Information/Fees_and_Scholarships' },
  admissions: {
    platforms: ['MIC online application'],
    deadlines: [
      { name: 'April 2027 admission — first round', kind: 'round-1', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-09-11', date: '28 August – 11 September 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Applications must arrive within this period. Examination on 25 September, results on 2 October 2026.', status: 'confirmed', source: 'https://www.miu.ac.jp/examination/international/ryugaku/', verified: '2026-10-07', note: null },
      { name: 'April 2027 admission — second round', kind: 'round-2', entryTerm: 'Spring', entryYear: '2027', dateISO: '2026-11-13', date: '30 October – 13 November 2026', binding: false, appliesTo: 'International undergraduate applicants', conditions: 'Applications must arrive within this period. Examination on 27 November, results on 4 December 2026.', status: 'confirmed', source: 'https://www.miu.ac.jp/examination/international/ryugaku/', verified: '2026-10-07', note: null },
      { name: 'April 2027 admission — third round', kind: 'round-3', entryTerm: 'Spring', entryYear: '2027', dateISO: '2027-03-08', date: '18 February – 8 March 2027', binding: false, appliesTo: 'Only applicants who will hold a valid student visa at the time of enrolment', conditions: 'Examination on 13 March, results on 23 March 2027. Not open to applicants who still need a student visa.', status: 'confirmed', source: 'https://www.miu.ac.jp/examination/international/ryugaku/', verified: '2026-10-07', note: null }
    ],
    applicationFee: { amount: 20000, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Stated for Spring 2027 admission candidates; the same page gives 10,000 yen for Fall 2026 candidates.', source: 'https://www.miu.ac.jp/english/admissionsinformation/international_liberal_arts/', verified: '2026-10-07', status: 'confirmed', cycle: 'Spring 2027 admission' },
    documents: ['School transcripts and graduation certificate', 'English test score where used for a scholarship', 'Online application'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['The figures below come from MIC pages that quote 2022–2023 enrolment; current rates should be confirmed on the site.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    toefl: { min: null, recommended: null, scales: [], note: 'Not confirmed during this check.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Standardised English test scores are used to decide first-year tuition waivers of 50% or 100%.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: "Selection is by the college's own examination and documents; US test-optional categories do not apply." },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'MIC holds its own entrance examinations at published test sites.',
    internationalQualifications: 'Secondary school graduation; the detailed requirements are in the admission pages.'
  },
  costs: {
    breakdown: { tuition: 680000, includes: 'tuition quoted at ¥340,000 per semester for the 2022–2023 enrolments cited on the MIC pages; international students receive a 20% tuition waiver and a 50% waiver of the ¥200,000 admission fee' },
    academicYear: '2022–2023 figures published on the MIC pages',
    currency: 'JPY',
    headline: '¥340,000 tuition per semester (2022–23 figures)',
    items: [
      { label: 'Tuition (per semester, 2022–23 figures)', amount: 340000 },
      { label: 'Admission fee', amount: 200000 },
      { label: 'International student waivers', text: '50% off the admission fee and 20% off tuition' }
    ],
    billedSubtotal: null,
    totalText: 'About ¥680,000 a year before the international waivers, based on the published 2022–23 figures',
    note: 'These are the figures published on the pages read; the current year rates should be checked before applying.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: 'merit', covers: { tuition: true, housing: false, meals: false, insurance: false, books: false }, renewable: false, competitiveness: null, howToApply: 'Apply with a qualifying standardised English test score.', note: 'A 100% first-year tuition waiver covers tuition for one year only, not housing, food or later years.' },
    merit: [
      { name: 'English test score tuition waiver', amount: '50% or 100% of first-year tuition', eligibility: 'Applicants with qualifying standardised English test scores or grades', deadline: null, application: 'Applied for with the admission application', renewable: false, note: 'Applies to the first year.' },
      { name: 'International student waivers', amount: '50% of the ¥200,000 admission fee and 20% of tuition', eligibility: 'All international students', deadline: null, application: 'Automatic', renewable: null, note: null }
    ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'MIC also points to the Monbukagakusho Honors Scholarship reservation programme for privately financed international students.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'Fees and scholarships', url: 'https://www.mic.ac.jp/english/Schools/International_Liberal_Arts/Admissions_Information/Fees_and_Scholarships' },
    { label: 'Online application', url: 'https://www.mic.ac.jp/english/Schools/International_Liberal_Arts/Admissions_Information/Online_Application' },
    { label: 'International Liberal Arts', url: 'https://www.mic.ac.jp/english/Schools/International_Liberal_Arts/' }
  ],
  verification: { level: 'partial', checked: ['language of instruction by course','waivers for international students','scholarship structure'], unconfirmed: ['current-year tuition','English score thresholds','2027 test dates','application fee amount'] },
  lastVerified: '2026-09-23'
},

{
  id: 'hosei-university',
  name: 'Hosei University',
  shortName: 'Hosei',
  country: 'jp',
  city: 'Tokyo',
  region: 'Tokyo',
  founded: 1880,
  type: 'Private university',
  brand: { c1: '#003893', c2: '#001c4a', initials: 'HOS' },
  description: 'A private university in central Tokyo with several English-based degree programmes, including Global and Interdisciplinary Studies, which is taught entirely in English and admits students in April and September.',
  englishTaught: true,
  languageOfInstruction: 'English (English-based degree programmes) and Japanese',
  programs: ['humanities','social-sciences','business','economics','engineering'],
  englishTaughtPrograms: ['humanities','social-sciences','business'],
  programNote: 'English-based degree programmes include Global and Interdisciplinary Studies (GIS), the Global Business Program, SCOPE and IGESS; the rest of the university teaches in Japanese.',
  links: {
    website: 'https://www.hosei.ac.jp/english/',
    admissions: 'https://www.hosei.ac.jp/english/admissions/undergraduate/ebdp/',
    applicationPortal: 'https://www.hosei.ac.jp/english/admissions/undergraduate/ebdp/',
    scholarships: 'https://www.hosei.ac.jp/english/admissions/undergraduate/ebdp/',
    cost: 'https://www.hosei.ac.jp/english/admissions/undergraduate/ebdp/',
    programs: 'http://gis.hosei.ac.jp/'
  },
  admissions: {
    platforms: ['Hosei English-based degree programmes application'],
    deadlines: [
      { name: 'English-based degree programmes — September 2027 admission', kind: 'application-window', entryTerm: 'September', entryYear: '2027', dateISO: '2027-03-05', date: '22 February – 5 March 2027', binding: false, appliesTo: 'Applicants to GIS, GBP, SCOPE and IGESS', conditions: 'Hosei publishes this application period for the 2027 intake of its English-based degree programmes; the Fall 2027 application guideline gives the other important dates.', status: 'confirmed', source: 'https://www.hosei.ac.jp/english/admissions/undergraduate/ebdp/news_topics/2027-intake-schedule', verified: '2026-09-30', note: null },
      { name: 'Japanese-taught degrees — April 2027 admission (international student examination)', kind: 'intake', entryTerm: 'April', entryYear: '2027', date: 'Published in the Japanese-language application guidelines', binding: false, appliesTo: 'Applicants to Japanese-taught programmes', conditions: 'Hosei states that its April 2027 guidelines cover the Japanese-taught degrees. The English-based degree programmes take applications once, for September 2027.', status: 'not-confirmed', source: 'https://www.hosei.ac.jp/english/admissions/undergraduate/ebdp/news_topics/application-guidelines-april-2027-intake', verified: '2026-10-06', note: 'The dates inside the Japanese-language guidelines were not read.' }
    ],
    applicationFee: { amount: null, currency: 'JPY', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' },
    documents: ['School transcripts and graduation certificate', 'English proficiency evidence such as TOEFL iBT', 'Application documents listed in the guideline'],
    recommendations: null,
    essay: null,
    interview: null,
    notes: ['Hosei states that the equivalent of 30% of tuition is deducted for all regular international students in the first year.']
  },
  english: {
    ielts: { min: null, recommended: null, note: 'Not confirmed. Hosei publishes demanding English requirements for GIS, giving TOEFL iBT 90 or above as an example.' },
    toefl: { min: 90, recommended: null, scales: [{ period: 'pre2026', min: 90, recommended: null }], note: 'TOEFL iBT 90 or above is given as the level expected for GIS.' },
    duolingo: { min: null, recommended: null, note: 'Not confirmed during this check.' },
    waiver: null,
    note: 'Exact accepted tests and minimums are set in each programme application guideline.'
  },
  academics: {
    gpa: null,
    sat: { policy: 'not-applicable', note: 'Selection is by document screening under the English-based admission route; US test-optional categories do not apply.' },
    act: { policy: 'not-applicable', note: 'The US test-optional classification does not apply to this admission route.' },
    otherTests: 'Set out in the application guidelines.',
    internationalQualifications: 'Twelve years of school education or an equivalent qualification.'
  },
  costs: {
    breakdown: { published: false, includes: 'Hosei publishes tuition for the English-based programmes in the application guidelines; international students receive a first-year deduction equal to 30% of tuition' },
    academicYear: '2026–2027',
    currency: 'JPY',
    headline: 'Tuition published in the programme guidelines',
    items: [
      { label: 'Tuition', text: 'Published in the English-based degree programme guidelines' },
      { label: 'International student deduction', text: 'Equivalent of 30% of tuition in the first year' }
    ],
    billedSubtotal: null,
    totalText: 'Not confirmed — see the official application guideline',
    note: 'Living costs in Tokyo are extra.'
  },
  scholarships: {
    fullRide: { available: false, internationalEligible: false, basis: null, covers: { tuition: false, housing: false, meals: false, insurance: false, books: false }, renewable: null, competitiveness: null, howToApply: null, note: 'The confirmed support is a first-year tuition deduction rather than a full scholarship.' },
    merit: [ { name: 'First-year international student tuition deduction', amount: 'Equivalent to 30% of tuition', eligibility: 'All regular international students', deadline: null, application: 'Automatic', renewable: false, note: 'Applies in the first year.' } ],
    needBased: { availableToInternational: null, meetsFullNeed: false, needBlindInternational: null, forms: [], deadlines: null, note: 'Not confirmed during this check.' }
  },
  photos: { main: null, gallery: [], city: null },
  sources: [
    { label: 'English-based degree programmes', url: 'https://www.hosei.ac.jp/english/admissions/undergraduate/ebdp/' },
    { label: 'GIS programme site', url: 'http://gis.hosei.ac.jp/' },
    { label: 'Admission overview (PDF)', url: 'https://www.hosei.ac.jp/documents/english/for_admission/ebdp/Admission%20Overview_en.pdf' },
    { label: 'About — history and facts', url: 'https://www.en.hosei.ac.jp/LUC2HOSEI/cdata/luc2hosei_8962_jaen.html' }
  ],
  verification: { level: 'partial', checked: ['English-taught programmes','TOEFL level for GIS','first-year tuition deduction','intakes'], unconfirmed: ['tuition amounts','IELTS acceptance','2027 dates','application fee'] },
  lastVerified: '2026-09-23'
},

{
  "id": "nagoya-university-of-commerce-and-business",
  "name": "Nagoya University of Commerce & Business",
  "shortName": "NUCB",
  "country": "jp",
  "city": "Nisshin (Aichi)",
  "region": "Aichi",
  "founded": 1953,
  "type": "Private university",
  "institutionKind": "private",
  "degrees": [
    "bachelor"
  ],
  "brand": {
    "c1": "#00205B",
    "c2": "#001238",
    "initials": "NUCB"
  },
  "description": "A private business university near Nagoya. Its Global BBA is a four-year Bachelor of Business Administration taught 100% in English using the case method, with entry in April and September. Admission scholarships reduce tuition by ¥300,000 to ¥900,000 a year for the strongest applicants.",
  "englishTaught": true,
  "languageOfInstruction": "English",
  "programs": [
    "business",
    "economics"
  ],
  "englishTaughtPrograms": [
    "business"
  ],
  "programNote": "The Global BBA is taught entirely in English. The university’s other undergraduate degrees (BBA, BSc, BA) are on the Japanese track.",
  "links": {
    "website": "https://www.nucba.ac.jp/en/",
    "admissions": "https://www.nucba.ac.jp/en/admission/",
    "internationalAdmissions": "https://www.nucba.ac.jp/en/admission/schedule/",
    "applicationPortal": "https://www.nucba.ac.jp/en/admission/",
    "scholarships": "https://www.nucba.ac.jp/en/scholarship/scholar.html",
    "financialAid": "https://www.nucba.ac.jp/en/scholarship/scholar.html",
    "programs": "https://www.nucba.ac.jp/en/gbba/",
    "cost": "https://www.nucba.ac.jp/en/scholarship/tuition_list.html"
  },
  "admissions": {
    "platforms": [
      "NUCB online application"
    ],
    "deadlines": [
      {
        "name": "Global BBA — stage 4 (spring 2027 entry)",
        "kind": "round",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2026-10-15",
        "date": "5–15 October 2026",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 5–15 October 2026.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-10-02",
        "note": null
      },
      {
        "name": "Global BBA — stage 5 (spring 2027 entry)",
        "kind": "round",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2026-11-12",
        "date": "2–12 November 2026",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 2–12 November 2026. The last stage open to international applicants for spring; later stages are for domestic applicants only.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-10-02",
        "note": null
      },
      {
        "name": "Global BBA — stage 1 (autumn 2027 entry)",
        "kind": "round-1",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2026-10-15",
        "date": "5–15 October 2026",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 5–15 October 2026. Documents are screened and shortlisted applicants are interviewed online.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-11-16",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "source": "https://www.nucba.ac.jp/en/admission/schedule/",
          "verified": "2026-11-16",
          "quote": "Admission for 2027 · Stage · Autumn",
          "entryTerm": "Autumn",
          "entryYear": "2027"
        }
      },
      {
        "name": "Global BBA — stage 2 (autumn 2027 entry)",
        "kind": "round-2",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2026-11-12",
        "date": "2–12 November 2026",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 2–12 November 2026. Documents are screened and shortlisted applicants are interviewed online.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-11-16",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "source": "https://www.nucba.ac.jp/en/admission/schedule/",
          "verified": "2026-11-16",
          "quote": "Admission for 2027 · Stage · Autumn",
          "entryTerm": "Autumn",
          "entryYear": "2027"
        }
      },
      {
        "name": "Global BBA — stage 3 (autumn 2027 entry)",
        "kind": "round-3",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2026-12-03",
        "date": "23 November – 3 December 2026",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 23 November – 3 December 2026. Documents are screened and shortlisted applicants are interviewed online.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-11-16",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "source": "https://www.nucba.ac.jp/en/admission/schedule/",
          "verified": "2026-11-16",
          "quote": "Admission for 2027 · Stage · Autumn",
          "entryTerm": "Autumn",
          "entryYear": "2027"
        }
      },
      {
        "name": "Global BBA — stage 4 (autumn 2027 entry)",
        "kind": "round",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-01-21",
        "date": "11–21 January 2027",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 11–21 January 2027. Documents are screened and shortlisted applicants are interviewed online.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-11-16",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "source": "https://www.nucba.ac.jp/en/admission/schedule/",
          "verified": "2026-11-16",
          "quote": "Admission for 2027 · Stage · Autumn",
          "entryTerm": "Autumn",
          "entryYear": "2027"
        }
      },
      {
        "name": "Global BBA — stage 5 (autumn 2027 entry)",
        "kind": "round",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-02-11",
        "date": "1–11 February 2027",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 1–11 February 2027. Documents are screened and shortlisted applicants are interviewed online.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-11-16",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "source": "https://www.nucba.ac.jp/en/admission/schedule/",
          "verified": "2026-11-16",
          "quote": "Admission for 2027 · Stage · Autumn",
          "entryTerm": "Autumn",
          "entryYear": "2027"
        }
      },
      {
        "name": "Global BBA — stage 6 (autumn 2027 entry)",
        "kind": "round",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-03-11",
        "date": "1–11 March 2027",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 1–11 March 2027. Documents are screened and shortlisted applicants are interviewed online.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-11-16",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "source": "https://www.nucba.ac.jp/en/admission/schedule/",
          "verified": "2026-11-16",
          "quote": "Admission for 2027 · Stage · Autumn",
          "entryTerm": "Autumn",
          "entryYear": "2027"
        }
      },
      {
        "name": "Global BBA — stage 7 (autumn 2027 entry)",
        "kind": "round",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-04-08",
        "date": "29 March – 8 April 2027",
        "binding": false,
        "appliesTo": "International applicants",
        "conditions": "Application period 29 March – 8 April 2027. Documents are screened and shortlisted applicants are interviewed online.",
        "status": "confirmed",
        "source": "https://www.nucba.ac.jp/en/admission/schedule/",
        "verified": "2026-11-16",
        "note": null,
        "cycleEvidence": {
          "basis": "page-context",
          "source": "https://www.nucba.ac.jp/en/admission/schedule/",
          "verified": "2026-11-16",
          "quote": "Admission for 2027 · Stage · Autumn",
          "entryTerm": "Autumn",
          "entryYear": "2027"
        }
      }
    ],
    "applicationFee": {
      "amount": null,
      "currency": "JPY",
      "waiverAvailableToInternational": null,
      "waiver": null,
      "note": "An application fee is paid by credit card; the amount was not found on the pages read."
    },
    "documents": [
      "Online application",
      "Application fee",
      "Documents uploaded to the submission portal",
      "Proof of English unless exempt",
      "Online interview for shortlisted applicants"
    ],
    "recommendations": null,
    "essay": null,
    "interview": "An online interview of about 10–15 minutes with faculty teaching in the Global BBA.",
    "notes": []
  },
  "english": {
    "ielts": {
      "min": 6.0,
      "recommended": null,
      "note": "Overall band with no score less than 5.5. Tests must be taken within two years of applying."
    },
    "toefl": {
      "min": 75,
      "recommended": null,
      "note": "TOEFL iBT or Home Edition 75, sent via ETS (institution code B407). The page does not give a score on the scale used from January 2026."
    },
    "duolingo": {
      "min": 110,
      "recommended": null,
      "note": "110 or higher."
    },
    "waiver": "Not required if year 12 was completed in a listed English-speaking country, if the last three years of schooling were entirely in English (with a school letter), or with an IB Diploma taught in English.",
    "note": "SAT Reading and Writing 540, ACT English 21, PTE 50 and Eiken Grade pre-1 are also accepted."
  },
  "academics": {
    "gpa": null,
    "sat": {
      "policy": "not-applicable",
      "note": "Admission is based on school records, documents and an interview; SAT or ACT scores are accepted only as one way of showing English proficiency."
    },
    "act": {
      "policy": "not-applicable",
      "note": "The US test-optional classification does not apply to this admission route."
    },
    "otherTests": null,
    "internationalQualifications": "Completion of a 12-year curriculum, or an IB Diploma, Abitur, Baccalauréat or GCE A-levels; 11-year curricula from some countries, including Uzbekistan and Kazakhstan, are accepted."
  },
  "costs": {
    "breakdown": {
      "tuition": null,
      "tuitionText": "¥4,874,000 for the whole four-year programme (paid by semester), plus a ¥270,000 entrance fee",
      "includes": "four years of tuition including textbooks and club fees; the entrance fee, housing and living costs are extra",
      "published": true
    },
    "academicYear": "2027",
    "currency": "JPY",
    "headline": "¥4,874,000 tuition for four years, plus a ¥270,000 entrance fee",
    "items": [
      {
        "label": "Four-year total tuition (spring 2027 entrants)",
        "amount": 4874000
      },
      {
        "label": "One-time entrance fee",
        "amount": 270000
      },
      {
        "label": "First payment — spring entrants (entrance fee plus first semester)",
        "amount": 903500
      },
      {
        "label": "First payment — fall entrants",
        "amount": 895000
      }
    ],
    "billedSubtotal": null,
    "totalText": "¥4,874,000 in tuition over four years, excluding the ¥270,000 entrance fee and living costs",
    "note": "Figures for the 2027 intake, correct as of July 2026 according to NUCB. Tuition includes textbooks and club fees and is paid in two instalments a year."
  },
  "scholarships": {
    "fullRide": {
      "available": false,
      "internationalEligible": false,
      "basis": "merit",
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
      "note": "The published admission scholarships are annual tuition reductions of ¥300,000–¥900,000, not full funding."
    },
    "merit": [
      {
        "name": "NUCB Tuition Reduction Scholarship",
        "amount": "¥900,000, ¥600,000 or ¥300,000 a year",
        "internationalEligible": true,
        "deadline": null,
        "note": "Awarded on entrance results. The full amount must still be paid at entry; the scholarship is paid after enrolment and has continuation requirements."
      },
      {
        "name": "International Baccalaureate scholarship",
        "amount": "At least ¥300,000 a year",
        "internationalEligible": true,
        "deadline": null,
        "note": "For IB Diploma holders with 32 points or more; guaranteed for the first two years."
      },
      {
        "name": "International dormitory scholarship",
        "amount": "¥10,000–¥40,000 a month",
        "internationalEligible": true,
        "deadline": null,
        "note": "Housing support for academically outstanding students."
      }
    ],
    "needBased": {
      "availableToInternational": false,
      "meetsFullNeed": false,
      "needBlindInternational": null,
      "forms": [],
      "deadlines": null,
      "note": "Scholarships are merit-based; no need-based aid is described."
    }
  },
  "sources": [
    {
      "label": "Global BBA admission information and deadlines",
      "url": "https://www.nucba.ac.jp/en/admission/schedule/"
    },
    {
      "label": "Tuition",
      "url": "https://www.nucba.ac.jp/en/scholarship/tuition_list.html"
    },
    {
      "label": "Scholarships",
      "url": "https://www.nucba.ac.jp/en/scholarship/scholar.html"
    },
    {
      "label": "About — history and facts",
      "url": "https://www.nucba.ac.jp/en/about"
    }
  ],
  "verification": {
    "level": "partial",
    "checked": [
      "language of instruction",
      "application stages for 2027",
      "English tests",
      "tuition for the 2027 intake",
      "scholarships",
      "founding year"
    ],
    "unconfirmed": [
      "application fee",
      "living costs"
    ]
  },
  "lastVerified": "2026-10-02",
  "photos": {
    "main": null,
    "gallery": [],
    "city": null
  }
},

{
  "id": "yamanashi-gakuin-university",
  "name": "Yamanashi Gakuin University",
  "shortName": "YGU (iCLA)",
  "country": "jp",
  "city": "Kofu",
  "region": "Yamanashi",
  "founded": 1946,
  "type": "Private university",
  "institutionKind": "private",
  "degrees": [
    "bachelor"
  ],
  "brand": {
    "c1": "#7A003C",
    "c2": "#450022",
    "initials": "YGU"
  },
  "description": "A private university in Kofu, Yamanashi. Its International College of Liberal Arts (iCLA) teaches a liberal arts degree in English, with intakes in April and September. iCLA offers merit-based tuition-waiver scholarships from 10% up to 100% of tuition and facility fees to a select number of students each year.",
  "englishTaught": true,
  "languageOfInstruction": "English",
  "programs": [
    "humanities",
    "social-sciences",
    "arts",
    "business"
  ],
  "englishTaughtPrograms": [
    "humanities",
    "social-sciences",
    "arts"
  ],
  "programNote": "The English-taught route is the International College of Liberal Arts (iCLA), one college of the university; the university’s other faculties teach in Japanese. All first-year iCLA students live in the residence halls.",
  "links": {
    "website": "https://www.icla.ygu.ac.jp/en/",
    "admissions": "https://www.icla.ygu.ac.jp/en/admissions/",
    "internationalAdmissions": "https://www.icla.ygu.ac.jp/en/how-to-apply/",
    "applicationPortal": "https://apply.icla.ygu.ac.jp/",
    "scholarships": "https://www.icla.ygu.ac.jp/en/fees-funding/",
    "financialAid": "https://www.icla.ygu.ac.jp/en/fees-funding/",
    "programs": "https://www.icla.ygu.ac.jp/en/",
    "cost": "https://www.icla.ygu.ac.jp/en/fees-funding/"
  },
  "admissions": {
    "platforms": [
      "iCLA online application system"
    ],
    "deadlines": [
      {
        "name": "iCLA — spring 2027 intake, applicants who need a student visa",
        "kind": "application-window",
        "entryTerm": "Spring",
        "entryYear": "2027",
        "dateISO": "2026-11-11",
        "date": "11 November 2026",
        "binding": false,
        "appliesTo": "International degree-seeking applicants who need a student visa",
        "conditions": "Final closing date; applications opened on 1 April 2026. The whole process usually takes at most 40 days.",
        "status": "confirmed",
        "source": "https://www.icla.ygu.ac.jp/en/admissions/",
        "verified": "2026-10-02",
        "note": null
      },
      {
        "name": "iCLA — fall 2027 intake, applicants who need a student visa",
        "kind": "application-window",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-04-12",
        "date": "12 April 2027",
        "binding": false,
        "appliesTo": "International degree-seeking applicants who need a student visa",
        "conditions": "Final closing date; applications opened on 1 September 2026. Enrolment and payment must be completed within a month of the offer.",
        "status": "confirmed",
        "source": "https://www.icla.ygu.ac.jp/en/admissions/",
        "verified": "2026-10-02",
        "note": null
      },
      {
        "name": "iCLA — fall 2027 intake, applicants with residential status in Japan",
        "kind": "application-window",
        "entryTerm": "Autumn",
        "entryYear": "2027",
        "dateISO": "2027-05-28",
        "date": "28 May 2027",
        "binding": false,
        "appliesTo": "Applicants who already have residential status in Japan",
        "conditions": "For applicants holding a Japanese passport, permanent residency or similar status.",
        "status": "confirmed",
        "source": "https://www.icla.ygu.ac.jp/en/admissions/",
        "verified": "2026-10-02",
        "note": null
      }
    ],
    "applicationFee": {
      "amount": 7000,
      "currency": "JPY",
      "waiverAvailableToInternational": null,
      "waiver": null,
      "note": "Application fee stated on the how-to-apply page."
    },
    "documents": [
      "Online application form with uploaded documents",
      "Application fee",
      "Document screening and interview"
    ],
    "recommendations": null,
    "essay": null,
    "interview": "Document screening is followed by an interview.",
    "notes": []
  },
  "english": {
    "ielts": {
      "min": 6,
      "recommended": null,
      "note": "iCLA requires IELTS 6.0 with no band below 5.5 from non-native English speakers.",
      "sections": "No band below 5.5."
    },
    "toefl": {
      "min": 76,
      "recommended": null,
      "note": "TOEFL iBT 76 or an equivalent accepted test. The page does not give a score on the scale used from January 2026."
    },
    "duolingo": {
      "min": 100,
      "recommended": null,
      "note": "iCLA lists a Duolingo score of 100."
    },
    "waiver": null,
    "note": null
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
    "internationalQualifications": null
  },
  "costs": {
    "breakdown": {
      "tuition": 1316000,
      "tuitionLabel": "Tuition and fees",
      "tuitionText": "¥1,316,000 tuition plus a ¥380,000 facility and equipment fee each year; the first year adds a ¥200,000 enrolment fee",
      "includes": "tuition and the facility and equipment fee; the residence hall and meal plan are extra",
      "published": true
    },
    "academicYear": "2027",
    "currency": "JPY",
    "headline": "¥1,896,000 in the first year · ¥1,696,000 in each later year, plus about ¥1,000,000 a year for residence hall and meals",
    "items": [
      {
        "label": "Tuition (per year)",
        "amount": 1316000
      },
      {
        "label": "Facility and equipment fee (per year)",
        "amount": 380000
      },
      {
        "label": "Enrolment fee (first year only)",
        "amount": 200000
      },
      {
        "label": "Residence hall — room and utilities (per year)",
        "amount": 650000
      },
      {
        "label": "Meal plan, three meals on class days (per year, approximate)",
        "amount": 350000
      }
    ],
    "billedSubtotal": null,
    "totalText": "¥1,896,000 in the first year and ¥1,696,000 in each later year for tuition and fees; the residence hall and meal plan add about ¥1,000,000 a year",
    "note": "Tuition figures come from the fee chart on iCLA’s Fees & Funding page. All first-year students must live in the iCLA residence halls and take the meal plan. Fees for academic year 2027 are subject to change."
  },
  "scholarships": {
    "fullRide": {
      "available": false,
      "internationalEligible": true,
      "basis": "merit",
      "covers": {
        "tuition": true,
        "housing": false,
        "meals": false,
        "insurance": null,
        "books": null
      },
      "renewable": null,
      "competitiveness": "A select number of students each year; selection weighs academic and extracurricular achievement and financial need.",
      "howToApply": "Apply for the scholarship through the online application system; the result comes with the admission decision.",
      "note": "The top award covers 100% of tuition, facility and equipment fees and is renewable each year for up to four years based on performance. It does not cover the residence hall or meals."
    },
    "merit": [
      {
        "name": "iCLA tuition-waiver scholarships (Types I–V)",
        "amount": "100%, 75%, 50%, 25% or 10% of tuition, facility and equipment fees",
        "internationalEligible": true,
        "deadline": "With the application",
        "note": "Renewable every year based on overall performance, for a maximum of four years."
      },
      {
        "name": "JASSO scholarship (pre-arrival admission)",
        "amount": null,
        "internationalEligible": true,
        "deadline": null,
        "note": "New international degree-seeking students can apply through iCLA; this is an external scholarship."
      }
    ],
    "needBased": {
      "availableToInternational": null,
      "meetsFullNeed": null,
      "needBlindInternational": null,
      "forms": [
        "Scholarship section of the online application"
      ],
      "deadlines": "With the application",
      "note": "Financial need is one of the selection criteria for the tuition-waiver scholarships."
    }
  },
  "sources": [
    {
      "label": "Admissions and application schedule",
      "url": "https://www.icla.ygu.ac.jp/en/admissions/"
    },
    {
      "label": "How to apply",
      "url": "https://www.icla.ygu.ac.jp/en/how-to-apply/"
    },
    {
      "label": "Fees and funding",
      "url": "https://www.icla.ygu.ac.jp/en/fees-funding/"
    },
    {
      "label": "About — history and facts",
      "url": "https://www.ygu.ac.jp/en/about/history/"
    }
  ],
  "verification": {
    "level": "partial",
    "checked": [
      "application schedule for 2027",
      "application fee",
      "TOEFL requirement",
      "housing and meal costs",
      "scholarship types",
      "founding year",
      "tuition"
    ],
    "unconfirmed": [
      "IELTS and Duolingo equivalents"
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
