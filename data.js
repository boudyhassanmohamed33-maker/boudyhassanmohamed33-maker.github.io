/* =====================================================================
   كل محتوى الموقع هنا. عدّل الملف ده بس.
   - صورة جديدة: ارفعها في images/training (أو certificates أو projects)
     وبعدين ضيفها جوه photos بالشكل ده:
       { src: "images/training/new-photo.jpg", caption: "وصف الصورة بالإنجليزي" }
   - شهادة جديدة: ضيفها في honors وحط مسارها في photo
   - أي حاجة show: false مش بتظهر لحد ما تخليها true
   - بودي أكاديمي دايما آخر قسم في الموقع
   ===================================================================== */
window.SITE = {
  linkedin: "https://www.linkedin.com/in/abdullah-hassan-b52775311",
  email: "boudy.hassan.mohamed33@gmail.com",
  phone: "+20 114 689 0572",
  portrait: "images/training/philips-portrait.jpg",

  lead: "I keep medical equipment running safely. I have trained hands-on with CT, MRI, X-ray, cath lab and dialysis water systems at Philips, Saudi German Hospital, Dar Al Fouad Hospital and more, and I founded an online academy while still a student.",

  stats: [
    [6, "", "Hospital and industry trainings"],
    [144, "", "Training hours at Saudi German Hospital"],
    [4, "", "Months with Philips"],
    [8, "+", "Teaching assistants on my academy team"]
  ],

  marquee: ["CT", "MRI", "X-RAY", "CATH LAB", "HYPERBARIC OXYGEN", "DIALYSIS WATER", "ECG", "PATIENT MONITORS", "PREVENTIVE MAINTENANCE", "TROUBLESHOOTING", "SAFETY STANDARDS", "AUTOCAD"],

  /* التدريبات العملية: كل كارت بيتقلب، وزرار See photos بيفتح الصور بالمعلومات */
  training: [
    { place: "Dar Al Fouad Hospital, Nasr City", role: "Biomedical Engineering Intern", when: "Aug 2026 · 1 month",
      points: ["Completed a one-month internship in the Biomedical Engineering Department",
               "Took part in replacing the X-ray tube of a Philips CT scanner",
               "Learned the water purification and sterilization system that prepares water for dialysis",
               "Received my certificate from Eng. Mohamed Helmy, Biomedical Engineering Manager"],
      tags: ["CT", "Dialysis water", "Hospital workflow"],
      photos: [
        { src: "images/training/daf-certificate-helmy.jpg", caption: "Receiving my certificate from Eng. Mohamed Helmy, Biomedical Engineering Manager" },
        { src: "images/training/daf-certificate-team.jpg", caption: "With the Biomedical Engineering team on certificate day" },
        { src: "images/training/daf-ct-console.jpg", caption: "Philips CT control room (patient details hidden)" },
        { src: "images/training/daf-water-dialysis.jpg", caption: "Water purification and sterilization plant that supplies the dialysis unit" },
        { src: "images/training/daf-elneny.jpg", caption: "Meeting footballer Mohamed Elneny during his visit to the hospital" },
        { src: "images/training/daf-entrance.jpg", caption: "First day at Dar Al Fouad Hospital" },
        { src: "images/certificates/dar-al-fouad.webp", caption: "Certificate of attendance, Aug 2026" }
      ] },

    { place: "Philips CT · Tube replacement", role: "Hands-on at Dar Al Fouad Hospital, Nasr City", when: "Dar Al Fouad Hospital",
      points: ["Took part in replacing the X-ray tube of the hospital's Philips CT scanner",
               "Worked alongside Eng. Ehab and Eng. Mohamed Hassan"],
      tags: ["CT", "X-ray tube", "Field service"],
      photos: [
        { src: "images/training/ct-tube-1.jpg", caption: "The opened CT gantry during the tube replacement" },
        { src: "images/training/ct-tube-3.jpg", caption: "With Eng. Ehab and Eng. Mohamed Hassan" },
        { src: "images/training/ct-tube-2.jpg", caption: "Beside the Philips CT scanner at Dar Al Fouad Hospital" }
      ] },

    { place: "ElectroMedical, Sadat City", role: "Biomedical Engineering Trainee", when: "Jun 2026",
      points: ["Trained at the company's site in Sadat City",
               "Saw X-ray equipment up close on the workbench"],
      tags: ["X-ray", "Medical equipment industry"],
      photos: [
        { src: "images/training/em-xray-bench.jpg", caption: "At the X-ray workbench" },
        { src: "images/training/em-team.jpg", caption: "At ElectroMedical" },
        { src: "images/training/em-office.jpg", caption: "ElectroMedical, Sadat City" }
      ] },

    { place: "High Medical Solution", role: "Biomedical Engineering Trainee", when: "Jan 2026 – Feb 2026",
      points: ["Completed the BMETR301 biomedical training program (26 Jan – 9 Feb 2026)",
               "Inspected, tested and troubleshot patient monitors and ECG machines",
               "Applied medical device safety standards and routine maintenance workflows"],
      tags: ["Patient monitors", "ECG", "Safety testing"],
      photos: [{ src: "images/certificates/high-medical.webp", caption: "Certificate of completion, BMETR301" }] },

    { place: "Sedra Medical Training Center", role: "Biomedical Equipment Maintenance Trainee", when: "Jan 2025 – Feb 2025",
      points: ["Passed the training course on electronics and dental unit medical devices",
               "Practised device operation and basic troubleshooting"],
      tags: ["Electronics", "Dental units", "Troubleshooting"],
      photos: [{ src: "images/certificates/sedra.webp", caption: "Sedra Medical certificate" }] },

    { place: "Saudi German Hospital, Cairo", role: "Biomedical Engineering Intern", when: "Jul 2024 – Aug 2024 · 144 hours",
      points: ["Completed 144 hours in the Biomedical Engineering Department",
               "Trained on the Philips cath lab and operating room equipment",
               "Studied the hyperbaric oxygen therapy chamber"],
      tags: ["Cath lab", "Operating room", "Hyperbaric oxygen"],
      photos: [
        { src: "images/training/sgh-cath-lab.jpg", caption: "Philips cath lab control room" },
        { src: "images/training/sgh-operating-room.jpg", caption: "Operating room equipment" },
        { src: "images/training/sgh-hbot-chamber.jpg", caption: "Hyperbaric oxygen therapy chamber" },
        { src: "images/training/sgh-hbot-inside.jpg", caption: "Inside the hyperbaric chamber" },
        { src: "images/certificates/saudi-german.webp", caption: "Certificate of attendance, 144 hours" }
      ] },

    { show: false, place: "Bio-Electronic, Alexandria", role: "ROLE", when: "DATES",
      points: ["WHAT YOU DID THERE"], tags: [], photos: [] },

    { place: "Philips, Medical Engineering Division", role: "Biomedical Engineering Intern (Volunteer)", when: "2023 · 4 months",
      points: ["My first training: worked with MRI and CT systems",
               "Trained on MRI with Eng. Mohamed Abdelsalam",
               "Assisted a senior engineer in delivering training sessions"],
      tags: ["MRI", "CT", "Training delivery"],
      photos: [
        { src: "images/training/philips-ct-open-gantry.jpg", caption: "Inside an opened Philips CT gantry" },
        { src: "images/training/philips-gantry-work.jpg", caption: "Working on the gantry" },
        { src: "images/training/philips-ct-selfie.jpg", caption: "First week next to a Philips CT scanner" },
        { src: "images/training/philips-scanner-1.jpg", caption: "With a colleague beside a Philips scanner" },
        { src: "images/training/philips-mri-team.jpg", caption: "With Eng. Mohamed Abdelsalam of Philips during MRI training" },
        { src: "images/training/philips-mri-coil.jpg", caption: "Eng. Mohamed Abdelsalam holding the MRI coil ring that was due for replacement" }
      ] }
  ],

  /* قسم الصدارة: جهاز الأكسجين المضغوط في السعودي الألماني */
  spotlight: {
    title: "Hyperbaric oxygen therapy",
    place: "Saudi German Hospital, Cairo",
    text: [
      "During my training at Saudi German Hospital I studied the hospital's hyperbaric oxygen therapy chamber, one of the most impressive systems I have worked around.",
      "Inside the chamber the patient breathes 100% oxygen at a pressure higher than normal atmospheric pressure. This raises the amount of oxygen the blood carries to the tissues, which supports healing.",
      "It is used for approved indications such as chronic diabetic wounds, carbon monoxide poisoning and certain burns, always under medical supervision. For me it showed how far engineering can take patient care."
    ],
    photos: ["images/training/sgh-hbot-chamber.jpg", "images/training/sgh-hbot-inside.jpg"]
  },

  /* الشهادات والتكريمات والتوثيقات */
  honors: [
    { title: "Leaders Preparation Conference", by: "Gave the Biomedical Engineering speech for Misr University", photo: "images/honors/leaders-conference-speech.jpg" },
    { title: "Dar Al Fouad Hospital, Nasr City", by: "Certificate of attendance · Aug 2026", photo: "images/certificates/dar-al-fouad.webp" },
    { title: "BMETR301 Biomedical Training", by: "High Medical Solution · 2026", photo: "images/certificates/high-medical.webp" },
    { title: "Electronics and Dental Unit Devices", by: "Sedra Medical · 2025", photo: "images/certificates/sedra.webp" },
    { title: "Biomedical Engineering Internship, 144 hours", by: "Saudi German Hospital · 2024", photo: "images/certificates/saudi-german.webp" },
    { title: "Africa Health Exhibition", by: "At the Philips booth", photo: "images/honors/africa-health-philips.jpg" },
    { title: "My certificates together", by: "Every training, one table", photo: "images/honors/all-certificates.jpg" },
    { title: "AutoCAD & MATLAB", by: "Misr University for Science and Technology", photo: "" },
    { title: "C++ and Java", by: "MUST · City of Culture and Science", photo: "" }
  ],

  /* المشاريع (من غير الأكاديمية، هي ليها قسم لوحدها في الآخر) */
  projects: [
    { name: "Mini blood-plasma centrifuge", sub: "Team project · Physiology",
      text: "A small centrifuge that separates plasma from blood. I presented it with my team in front of our professors.",
      photos: [
        { src: "images/projects/centrifuge-3.jpg", caption: "Presenting the centrifuge" },
        { src: "images/projects/centrifuge-2.jpg", caption: "Showing the device components" },
        { src: "images/projects/centrifuge-1.jpg", caption: "Our team during the presentation" }
      ] },
    { name: "8085 microprocessor interface", sub: "Course project · Interfacing",
      text: "An interfacing project built around the Intel 8085 microprocessor, wired by hand on a breadboard.",
      photos: [
        { src: "images/projects/8085-1.jpg", caption: "Wiring the 8085 circuit" },
        { src: "images/projects/8085-2.jpg", caption: "Testing the connections" }
      ] },
    { name: "PLC architecture and industrial applications", sub: "Group presentation · Control course",
      text: "Our group explained how PLCs are built and where industry uses them.", photos: [] }
  ],

  skills: [
    ["Biomedical", ["Medical equipment maintenance", "Preventive maintenance", "Troubleshooting", "CT", "MRI", "X-ray", "Cath lab", "Patient monitors", "ECG", "Dialysis water systems", "Medical device safety standards"]],
    ["Tools", ["AutoCAD", "MATLAB", "C++", "Java", "8085 microprocessor", "Word", "Excel", "PowerPoint", "Technical reporting"]],
    ["People", ["Teamwork", "Communication", "Problem solving", "Teaching", "Public speaking"]]
  ],

  academy: {
    text: "An online academy I designed and launched while still a student. Recorded lessons, notes, exams with marks, live sessions and direct support, run with a growing team of teaching assistants.",
    link: "https://boudy-academy.vercel.app",
    stats: [[8, "+", "Teaching assistants"], [3, "", "Tracks: university, preparatory, secondary"], [6, "", "Ways to learn"], [1, "", "Android app"]],
    tags: ["Recorded lessons", "Exams with marks", "Live sessions", "Per-student access", "BoUdy Quest game", "Notifications"],
    shots: ["images/academy/academy-home.jpg", "images/academy/academy-features.jpg"],
    floats: ["Live sessions", "Exams with marks", "8+ TAs"]
  }
};
