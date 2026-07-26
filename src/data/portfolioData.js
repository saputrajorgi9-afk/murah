export const skillsData = [
  {
    category: "Network Engineering",
    skills: [
      { name: "MikroTik RouterOS", level: "Mahir" },
      { name: "Routing & Switching", level: "Lanjutan" },
      { name: "BGP , OSPF & EIGRP ", level: "Lanjutan" },
      { name: "Wireshark & Troubleshooting", level: "Mahir" },
    ]
  },
  {
    category: "AI & Network Automation",
    skills: [
      { name: "AI Prompt Engineering", level: "Menengah" },
      { name: "AI-Assisted Network Troubleshooting", level: "Menengah" },
      { name: "REST API Integration", level: "Menengah" },
      { name: "Infrastructure Automation", level: "Menengah" },
    ]
  },
  {
    category: "Security & Cloud Basics",
    skills: [
      { name: "Firewall & VPN Setup", level: "Lanjutan" },
      { name: "Network Security & ACL", level: "Lanjutan" },
      { name: "AWS / Cloud Networking", level: "Dasar" },
      { name: "Linux Administration", level: "Menengah" },
    ]
  }
];

export const experienceData = [
  {
    period: "2026 - Sekarang",
    role: "Network Operations Cable",
    company: "Biznet Networks",
    image: "public/bkn.jpg",
    description: "Bertanggung jawab atas instalasi dan troubleshooting jaringan FTTH, pemeliharaan kabel distribusi dan ODP, serta penyelesaian gangguan jaringan untuk memastikan layanan internet pelanggan tetap optimal."
  },
  {
    period: "2025 ( September - Desember )",
    role: "Fiber Optic Technician",
    company: "ION Network",
    image: "public/ion.jpg  ", // Foto server/infrastruktur representatif ION Network
    description: "Melakukan instalasi, konfigurasi, pemeliharaan, dan troubleshooting jaringan fiber optik untuk memastikan konektivitas serta kualitas layanan jaringan tetap optimal."
  },
  {
    period: "2024 - 2025",
    role: "IT Support",
    company: "Badan Kepegawaian Negara (BKN)",
    image: "public/biznet.jpg",
    description: "Bertanggung jawab dalam instalasi, konfigurasi, pemeliharaan, dan troubleshooting perangkat komputer, sistem operasi, aplikasi, serta jaringan. Memberikan dukungan teknis kepada pengguna, melakukan pemeliharaan berkala, dan memastikan infrastruktur TI beroperasi secara optimal sesuai standar organisasi."
  }
];
export const projectsData = [
  {
    id: 1,
    title: "Enterprise Network Infrastructure Simulation",
    category: "Enterprise Networking",
    image: "https://images.openai.com/static-rsc-4/f6NuAxR96ll0wlaLbhItEyzm6Ar2SYmwjxUDvAbYspm-LCTpGwGDDhaCIZ1HqnI-u17xwtJcY3z4bu0XPU0sgWKFkNpVMkhPYjnUgujwCUD4wfVwpRTzYOEQxynzhq3PbXPR3e6n3FJwMuujEJw3_mpOLbIL2U9iZmiB6QFVA2BhQALJSPimGDcN3ljVxmZy?purpose=fullsize", // atau "/projects/ospf-bgp.jpg"
    description: "Merancang dan mengimplementasikan simulasi jaringan perusahaan berskala enterprise menggunakan teknologi Cisco, mencakup segmentasi VLAN, routing dinamis, layanan jaringan, serta penerapan kebijakan keamanan untuk menghasilkan infrastruktur yang stabil, aman, dan mudah dikelola.",
    tags: ["Cisco IOS", "BGP", "OSPF", "Cisco Packet Tracer","ACL"],
    link: "#"
  },
  {
    id: 2,
    title: "Hybrid Cloud Network Monitoring System",
    category: "Cloud Infrastructure",
    image: "https://images.openai.com/static-rsc-4/WBNLEEebHUilf_7yCeqWHoFp1fjRSpgOwH0Q7rcLoI-5OY7feAE-2-lO9uIi2Clq4duUTroaYzQsb0lPAzfAP-u5-BS5Xyi6xg4I5lHLWOEar1OE4NjJEw3GFOmUmLAI7ZY2n_N210P6qcIdPDFXtHCzNkV0rEaFBlLDB9iISWhAu2YYXTlDOVuIDVv4tWae?purpose=fullsize", // atau "/projects/hybrid-cloud-monitoring.jpg"
    description: "Mengembangkan script Python (Netmiko & Nornir) untuk otomatisasi backup berkala 50+ perangkat Mikrotik & Cisco serta verifikasi kepatuhan firewall.",
    tags: ["Ubuntu server", "Docker", "Nginx", "Prometheus", "Grafana", ],
    link: "#"
  },
  {
    id: 3,
    title: "AI-Powered WhatsApp Automation Platform",
    category: "Artificial Intelligence & Automation",
    image: "/Projek3.png", // atau "/projects/ai-whatsapp.jpg"
    description: "Mengembangkan platform SaaS berbasis Artificial Intelligence untuk mengotomatisasi pengelolaan dan penjadwalan pesan WhatsApp, membantu pelaku usaha meningkatkan efisiensi komunikasi, konsistensi pemasaran, dan produktivitas operasional melalui dashboard berbasis web.",
    tags: ["Next.js", "Docker", "WhatsApp Web.js", "PostgreSQL", "Prisma ORM"],
    link: "#"
  }
];
// Sertifikasi Utama
export const mainCertificates = [
  {
    id: 1,
    title: "Cisco Certified Network Associate (CCNA)",
    issuer: "Cisco",
    status: "Menyusul / Sedang Proses",
    description: "Routing, Switching, Network Fundamentals & Security",
    isPending: true
  },
  {
    id: 2,
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    status: "Menyusul / In Progress",
    description: "RouterOS, Firewall, Bandwidth Management & Wireless",
    isPending: true
  },
  {
    id: 3,
    title: "CompTIA Security+",
    issuer: "CompTIA",
    status: "Menyusul / In Progress",
    description: "Network Security, Threat Analysis & Vulnerability Management",
    isPending: true
  }
];

// Sertifikasi Pendukung
// Sertifikasi Pendukung
// Sertifikasi Pendukung (6 Sertifikat)
export const supportingCertificates = [
  {
    id: 1,
    title: "Network Engineer Career Path Certificate",
    issuer: "ID-Networkers / Dicoding",
    date: "2024",
    credentialId: "IDN-NET-2024-001",
    imageSrc: "/Projek3.png", // atau "/certificates/network-engineer.jpg"
    tags: ["TCP/IP", "VLAN", "Mikrotik Dasar"]
  },
  {
    id: 2,
    title: "Python for Network Automation",
    issuer: "Coursera / Cisco Networking Academy",
    date: "2024",
    credentialId: "NET-AUTO-8891",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=1000&auto=format&fit=crop",
    tags: ["Python", "Netmiko", "Automation"]
  },
  {
    id: 3,
    title: "Linux System Administration & Networking",
    issuer: "Digitalent / Linux Foundation",
    date: "2023",
    credentialId: "LF-LINUX-5521",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop",
    tags: ["Linux CLI", "DNS", "DHCP Server"]
  },
  {
    id: 4,
    title: "Wireshark Packet Analysis & Troubleshooting",
    issuer: "Udemy Certified",
    date: "2023",
    credentialId: "UC-PACKET-990",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop",
    tags: ["Wireshark", "Packet Capture", "Troubleshooting"]
  },
  {
    id: 5,
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-ESS-10293",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop",
    tags: ["Cloud Infrastructure", "VPC"]
  },
  {
    id: 6,
    title: "Network Security & Firewall Fundamentals",
    issuer: "Fortinet Training Institute",
    date: "2023",
    credentialId: "FT-SEC-77102",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop",
    tags: ["Firewall", "NAT", "VPN Policies"]
  }
];