/* Project #22: SmartTuition — Unified School Management Platform
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). */
SITE_DATA.projectsData.push({
  id: 22,
  slug: "smarttuition",
  category: "ERP",
  categories: ["ERP", "Web Applications"],
  industry: "Education",
  challenge: "Schools and tuition centres often run students, teachers, classes, exams and attendance on separate sheets and chat groups. Records go out of date, announcements are missed, and each role needs to see only the data meant for it.",
  solution: "I built SmartTuition, a unified school management platform with a React and Vite frontend and a Node.js and Express backend on MongoDB. It uses an MVC and service-layer design, JWT authentication and role-based access, so admins, teachers and students each work from one shared system.",
  features: [
      "<strong>Student Management:</strong> Create and maintain student records and class placement.",
      "<strong>Teacher Management:</strong> Manage teachers and their teaching assignments.",
      "<strong>Classes, Sections and Subjects:</strong> Organise the academic structure and timetables.",
      "<strong>Examinations:</strong> Create exams, record marks and manage grades.",
      "<strong>Attendance:</strong> Track daily attendance per class and student.",
      "<strong>Study Materials:</strong> Share learning resources with students.",
      "<strong>Announcements:</strong> Publish notices to the right audience.",
      "<strong>Notifications:</strong> Keep users informed of updates in the system.",
      "<strong>Secure Access:</strong> JWT authentication with role-based permissions and validation middleware."
  ],
  /* optional: duration: "4 Months", results: [{ value: "70%", label: "Operational Efficiency" }] */
  title: "SmartTuition — Unified School Management Platform",
  description: "A full-stack school management platform covering students, teachers, classes, exams, attendance, study materials, announcements and notifications, built with React, Node.js, Express and MongoDB.",
  image: "assets/img/projects/new/cover-smarttuition.webp",
  tags: ["React", "Vite", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Mongoose"],
  caseStudyContent: `
<h1>SmartTuition: Manage Better. Communicate Faster. Teach Smarter.</h1>
<p>SmartTuition is a unified school management platform built for COREPRO TECHNO. It brings students, teachers, classes, exams, attendance and communication into one system.</p>
<h2>What I Built</h2>
<ul>
<li><strong>Student, teacher, class, section and subject management</strong> with teaching assignments and timetables.</li>
<li><strong>Exams, marks and grades</strong> for academic tracking.</li>
<li><strong>Attendance, study materials, announcements and notifications</strong> for daily school life.</li>
<li><strong>Secure REST API</strong> with JWT authentication, role-based access control and request validation.</li>
</ul>
<h2>Tech Stack</h2>
<p>React 19, Vite, Redux Toolkit and Axios on the frontend; Node.js, Express 5 and Mongoose on MongoDB, organised as MVC with a service layer.</p>
`
});
