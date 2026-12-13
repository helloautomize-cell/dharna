export const site = {
  domain: "drdharnagupta.com",
  url: "https://drdharnagupta.com",
  clinicName: "Women Care Clinic",
  clinicSameAs: [
    "https://www.facebook.com/WomenCareClinicDwarka/",
    "https://www.practo.com/delhi/clinic/women-care-clinic-dwarka",
    "https://www.hexahealth.com/delhi/hospital/dr-dharna-gupta-women-care-clinic-sector-22-dwarka",
    "https://kivihealth.com/clinic/women-care-clinic",
  ],
  doctor: {
    coreMessage: "Helping women understand their health and make informed decisions.",
    patientLine: "Aapki doctor, jo samjhaaye, sune, aur saath chale.",
    sameAs: [
      "https://www.youtube.com/@drdharnaguptagynecologist",
      "https://www.linkedin.com/in/dr-dharna-gupta-205069150",
      "https://www.quora.com/profile/Dr-Dharna-Gupta",
      "https://www.practo.com/delhi/doctor/dharna-gupta-gynecologist-obstetrician",
      "https://www.hexahealth.com/delhi/doctor/dr-dharna-gupta-obstetrician-and-gynaecologist",
      "https://kivihealth.com/iam/dharna.gupta.29294",
    ],
    name: "Dr. Dharna Gupta",
    firstName: "Dharna",
    lastName: "Gupta",
    degrees: ["MBBS", "DGO", "DNB (Obstetrics and Gynaecology)", "MNAMS", "FMAS", "FICOG", "CIMP (Credentialed IMS Menopause Practitioner)"],
    degreesShort: "MBBS, DGO, DNB, MNAMS, FMAS, FICOG, CIMP",
    registration: { council: "Delhi Medical Council", number: "22969", year: 2005 },
    experienceYears: 20,
    roleNow: "Associate Director, Obstetrics and Gynaecology, Venkateshwar Hospital, Dwarka",
  },
  phones: [
    { label: "Clinic", display: "+91 95821 65964", tel: "+919582165964" },
    { label: "Venkateshwar Hospital", display: "+91 11 4855 5555", tel: "+911148555555" },
  ],
  whatsappNumber: "919582165964",
  email: { user: "drdharna.gupta", host: "gmail.com" },
  address: {
    line1: "F 10, 1st Floor, Manish Global Mall",
    line2: "Sector 22, Dwarka",
    city: "New Delhi",
    postcode: "110077",
    landmark: "Opposite Mount Carmel School",
    lat: 28.560203,
    lng: 77.05964,
  },
  hospital: {
    name: "Venkateshwar Hospital",
    address: "Sector 18A, Dwarka, New Delhi",
    postcode: "110075",
    url: "https://www.venkateshwarhospitals.com/",
    doctorProfileUrl: "https://www.venkateshwarhospitals.com/doctor-profile/dr-dharna-gupta",
    opd: {
      walkIn: "Tuesday, 9:00 am to 4:00 pm",
      appointments: "Monday to Saturday",
      display: "Tue, 9 am to 4 pm · appointments Mon to Sat",
    },
  },
  hours: {
    slots: [
      { days: [1, 2, 3, 4, 5, 6], open: "18:30", close: "20:30", label: "6:30 to 8:30 pm" },
      { days: [0], open: "11:30", close: "12:30", label: "11:30 am to 12:30 pm, by appointment" },
    ],
    display: "Monday to Saturday, 6:30 pm to 8:30 pm. Sunday 11:30 am to 12:30 pm, by appointment only",
    displayShort: "Mon to Sat, 6:30 to 8:30 pm · Sun by appointment",
  },
  mapsQuery: "Women Care Clinic, Dr. Dharna Gupta, Manish Global Mall, Sector 22, Dwarka, New Delhi 110077",
  agency: { name: "Automize Media Labs", url: "https://www.automizemedialabs.com/" },
  legalLastUpdated: "2026-12-12",
};

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;
