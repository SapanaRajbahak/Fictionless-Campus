(function () {
  const students = [
    {
      studentId: "S101",
      name: "Aisha Rahman",
      major: "Computer Science",
      bio: "Full-stack builder focused on student-facing startup tools.",
      skills: ["JavaScript", "React", "Node.js", "UI/UX", "Firebase"],
      interests: ["Startups", "EdTech", "Campus Innovation", "AI"],
      availability: 88,
      portfolio: "https://portfolio.example.com/aisha",
      github: "https://github.com/aisha-rahman",
      linkedin: "https://linkedin.com/in/aisha-rahman"
    },
    {
      studentId: "S102",
      name: "Ethan Cole",
      major: "Electrical Engineering",
      bio: "Hardware + firmware hacker, active in robotics hackathons.",
      skills: ["Embedded C", "IoT", "Arduino", "Python", "Rapid Prototyping"],
      interests: ["Robotics", "Hackathons", "Mobility", "IoT"],
      availability: 79,
      portfolio: "https://portfolio.example.com/ethan",
      github: "https://github.com/ethan-cole",
      linkedin: "https://linkedin.com/in/ethan-cole"
    },
    {
      studentId: "S103",
      name: "Maya Das",
      major: "Data Science",
      bio: "Interested in AI for healthcare and research data pipelines.",
      skills: ["Python", "Machine Learning", "Data Visualization", "SQL", "Statistics"],
      interests: ["AI", "Research", "Healthcare", "Data Science"],
      availability: 84,
      portfolio: "https://portfolio.example.com/maya",
      github: "https://github.com/maya-das",
      linkedin: "https://linkedin.com/in/maya-das"
    },
    {
      studentId: "S104",
      name: "Lucas Nguyen",
      major: "Business Analytics",
      bio: "Product strategy, validation interviews, and startup operations.",
      skills: ["Market Research", "Pitching", "Product Management", "Figma", "No-Code"],
      interests: ["Startups", "Product Strategy", "Venture Building", "Innovation"],
      availability: 76,
      portfolio: "https://portfolio.example.com/lucas",
      github: "https://github.com/lucas-ng",
      linkedin: "https://linkedin.com/in/lucas-nguyen"
    },
    {
      studentId: "S105",
      name: "Nadia Yusuf",
      major: "Mechanical Engineering",
      bio: "Builds assistive devices and leads interdisciplinary project teams.",
      skills: ["CAD", "3D Printing", "Prototyping", "Team Leadership", "Project Planning"],
      interests: ["Assistive Tech", "Prototyping", "Hardware", "Research"],
      availability: 81,
      portfolio: "https://portfolio.example.com/nadia",
      github: "https://github.com/nadia-yusuf",
      linkedin: "https://linkedin.com/in/nadia-yusuf"
    },
    {
      studentId: "S106",
      name: "Ravi Menon",
      major: "Information Systems",
      bio: "Cloud-native developer and DevOps enthusiast.",
      skills: ["AWS", "Docker", "Node.js", "CI/CD", "System Design"],
      interests: ["Cloud", "Scalable Systems", "Hackathons", "Startups"],
      availability: 73,
      portfolio: "https://portfolio.example.com/ravi",
      github: "https://github.com/ravi-menon",
      linkedin: "https://linkedin.com/in/ravi-menon"
    }
  ];

  const projects = [
    {
      projectId: "P201",
      ownerStudentId: "S101",
      title: "Campus Startup Match",
      description: "A platform to connect student founders with technical and business partners.",
      requiredSkills: ["React", "Node.js", "Product Management", "Pitching"],
      opportunityType: "startup",
      createdAt: "2026-03-12T09:00:00Z"
    },
    {
      projectId: "P202",
      ownerStudentId: "S103",
      title: "AI Research Assistant",
      description: "Tool to summarize and organize thesis papers for fast literature reviews.",
      requiredSkills: ["Python", "Machine Learning", "Data Visualization", "UI/UX"],
      opportunityType: "research",
      createdAt: "2026-03-13T12:30:00Z"
    },
    {
      projectId: "P203",
      ownerStudentId: "S105",
      title: "Smart Mobility Prototype",
      description: "Low-cost smart mobility hardware prototype for student innovation challenge.",
      requiredSkills: ["IoT", "Arduino", "CAD", "Rapid Prototyping"],
      opportunityType: "hackathon",
      createdAt: "2026-03-14T08:15:00Z"
    }
  ];

  const invitations = [
    {
      invitationId: "I301",
      fromStudentId: "S101",
      toStudentId: "S104",
      projectId: "P201",
      status: "pending",
      roleRequested: "Business Lead"
    },
    {
      invitationId: "I302",
      fromStudentId: "S103",
      toStudentId: "S102",
      projectId: "P202",
      status: "accepted",
      roleRequested: "Research Assistant"
    },
    {
      invitationId: "I303",
      fromStudentId: "S105",
      toStudentId: "S106",
      projectId: "P203",
      status: "pending",
      roleRequested: "ML Engineer"
    }
  ];

  const skillCatalog = [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "Machine Learning",
    "Data Visualization",
    "SQL",
    "UI/UX",
    "IoT",
    "Arduino",
    "Embedded C",
    "AWS",
    "Docker",
    "CI/CD",
    "CAD",
    "3D Printing",
    "Rapid Prototyping",
    "Product Management",
    "Pitching",
    "Market Research",
    "Project Planning",
    "Figma",
    "No-Code",
    "System Design",
    "Team Leadership",
    "Statistics"
  ];

  window.UINData = {
    students,
    projects,
    invitations,
    skillCatalog
  };
})();
