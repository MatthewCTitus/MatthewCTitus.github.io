/*
  EDIT THIS FILE to update your portfolio.
  Add new credentials, skills or projects by copying an existing item.
  Use only accurate claims. Leave links blank ("") until you have a public URL.
*/
const portfolio = {
  email: "your-email@example.com",

  intro: "I'm Matthew Titus, an aspiring cybersecurity professional with an interest in security, automation and software development. I enjoy learning how systems work, identifying weaknesses and building practical solutions.",

  about: "I’m developing my technical skills through certifications, hands-on labs and project work. My interests span cybersecurity, networking, Python automation and web development. I value clear documentation, continuous learning and understanding why a solution works—not just following steps.",

  strengths: [
    "Analytical problem-solving",
    "Independent learning",
    "Technical research",
    "Documentation",
    "Security-minded thinking"
  ],

  credentials: [
    {
      name: "CompTIA Security+",
      issuer: "CompTIA",
      status: "Certified",
      detail: "Foundational knowledge of cybersecurity concepts, threats, risk management and security operations.",
      date: ""
    },
    {
      name: "Microsoft Security, Compliance, and Identity Fundamentals (SC-900)",
      issuer: "Microsoft",
      status: "Completed",
      detail: "Training and assessment covering Microsoft's security, compliance and identity fundamentals.",
      date: ""
    }
  ],

  toolkit: [
    { title: "Cybersecurity", items: ["Security fundamentals", "Incident response", "Email security", "Vulnerability research"] },
    { title: "Programming & automation", items: ["Python", "JavaScript", "HTML & CSS", "Node.js"] },
    { title: "Infrastructure", items: ["Networking", "Linux / Kali Linux", "Microsoft Azure", "Windows security"] },
    { title: "Tools", items: ["Git & GitHub", "Wireshark", "Packet Tracer", "Microsoft Defender"] }
  ],

  projects: [
    {
      title: "OnlyCars — Parking Safety Checker",
      category: "Programming",
      type: "Design thinking · Web application",
      description: "A prototype that helps users assess vehicle-related safety around a parking precinct. It presents crime-related information and a map to help users explore safer parking options.",
      skills: ["HTML", "CSS", "JavaScript", "Node.js", "Python", "Leaflet"],
      status: "Prototype",
      link: ""
    },
    {
      title: "Email Security & Incident Response",
      category: "Cybersecurity",
      type: "Security analysis · Documentation",
      description: "Analysed suspicious email samples, investigated sender infrastructure and lookalike domains, identified indicators of compromise, and developed an employee reporting procedure and management incident-response playbook.",
      skills: ["Email headers", "SPF / DKIM / DMARC", "Threat analysis", "Incident response"],
      status: "Completed coursework",
      link: ""
    },
    {
      title: "AI Chatbot Security Assessment",
      category: "Cybersecurity",
      type: "Security research · Report",
      description: "Researched safe testing approaches for AI chatbots and documented a tool-disclosure issue, including its potential impact and practical prevention and remediation measures.",
      skills: ["Security testing", "AI security", "Risk analysis", "Technical reporting"],
      status: "Research project",
      link: ""
    },
    {
      title: "Networking & Infrastructure Labs",
      category: "Automation",
      type: "Hands-on lab",
      description: "Built and tested small network environments, working with IP addressing, routing, VLAN concepts, access controls and security configurations.",
      skills: ["Cisco Packet Tracer", "TCP/IP", "Routing", "Network security"],
      status: "Ongoing learning",
      link: ""
    }
  ]
};
