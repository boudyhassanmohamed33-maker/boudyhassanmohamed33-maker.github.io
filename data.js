/* =====================================================================
   كل محتوى الموقع هنا. عدّل الملف ده بس، ومتلمسش index.html
   - عشان تضيف صورة: ارفعها في فولدر images وبعدين اكتب اسمها جوه photos
     مثال: photos: ["images/philips-1.jpg", "images/philips-2.jpg"]
   - أي حاجة show: false مش هتظهر في الموقع لحد ما تخليها true
   ===================================================================== */
window.SITE = {
  stats: [
    ["5+", "Trainings in hospitals and companies"],
    ["144", "Training hours at Saudi German Hospital"],
    ["4", "Months with Philips"],
    ["8+", "Teaching assistants on my growing academy team"]
  ],

  experience: [
    { role: "Biomedical Engineering Trainee", org: "High Medical Solution", when: "Jan 2026 – Feb 2026",
      points: ["Completed the BMETR301 program on the operating principles and maintenance of medical devices",
               "Inspected, tested and troubleshot patient monitors and ECG machines",
               "Applied medical device safety standards and routine maintenance workflows"],
      tags: ["Patient monitors", "ECG", "Safety testing"], photos: [] },

    { show: false, role: "Biomedical Engineering Trainee", org: "Dar Al Fouad Hospital", when: "DATES",
      points: ["WHAT YOU DID THERE"], tags: [], photos: [] },

    { role: "Biomedical Engineering Intern", org: "Saudi German Hospital, Cairo", when: "Jul 2024 – Aug 2024 · 144 hours",
      points: ["Completed intensive training in the biomedical engineering department",
               "Followed the hospital's medical equipment maintenance workflow"],
      tags: ["Hospital equipment", "Maintenance workflow"], photos: [] },

    { role: "Biomedical Equipment Maintenance Intern", org: "Sedra Company, with MUST", when: "Jan 2024 – Feb 2024",
      points: ["Learned the operation of a range of biomedical devices", "Practised basic troubleshooting techniques"],
      tags: ["Troubleshooting"], photos: [] },

    { show: false, role: "ROLE", org: "Bio-Electronic, Alexandria (university training)", when: "DATES",
      points: ["WHAT YOU DID THERE"], tags: [], photos: [] },

    { role: "Biomedical Engineering Intern (Volunteer)", org: "Philips, Medical Engineering Division, Egypt", when: "2023 · 4 months",
      points: ["Worked with MRI and CT systems", "Assisted a senior engineer in delivering training sessions"],
      tags: ["MRI", "CT", "Training delivery"], photos: [] }
  ],

  projects: [
    { big: true, name: "BoUdy Academy", sub: "Founder",
      text: "I designed the website and launched an online academy while still a student, and brought on a growing team of 8 teaching assistants. Students get recorded lessons, exams and live sessions, with access opened per student, notifications and an Android app.",
      link: "", photos: [] },
    { name: "Mini blood-plasma centrifuge", sub: "Team project, physiology",
      text: "A small centrifuge that separates plasma from blood, presented with my team.", photos: [] },
    { name: "PLC architecture and industrial applications", sub: "Group presentation, control course",
      text: "Our group explained how PLCs are built and where industry uses them.", photos: [] }
  ],

  certificates: [
    { name: "BMETR301 Biomedical Training Program", by: "High Medical Solution · 2026", photos: [] },
    { name: "Biomedical Engineering Training, 144 hours", by: "Saudi German Hospital · 2024", photos: [] },
    { name: "AutoCAD", by: "Misr University for Science and Technology", photos: [] },
    { name: "C++", by: "Misr University for Science and Technology", photos: [] },
    { name: "Java", by: "City of Culture and Science", photos: [] }
  ],

  skills: [
    ["Biomedical", ["Medical equipment maintenance", "Preventive maintenance", "Troubleshooting", "Patient monitors", "ECG", "MRI & CT systems", "Medical device safety standards"]],
    ["Tools and software", ["AutoCAD", "C++", "Java", "Word", "Excel", "PowerPoint", "Technical reporting"]],
    ["People", ["Teamwork", "Communication", "Problem solving", "Teaching", "Presenting"]]
  ]
};
