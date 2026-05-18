export const personalInfo = {
  name: "Vaishnav Sreekumar",
  title: "Backend Infrastructure and Security Systems Engineer",
  email: "vaishnavsreekumar301@gmail.com",
  phone: "9037350803",
  github: "https://github.com/VaishnavSreekumar",
  linkedin: "https://linkedin.com/in/vaishnav-sreekumar",
  summary: "Aspiring Backend Infrastructure and Security Systems Engineer focused on distributed systems, observability engineering, Linux systems administration, and telemetry-driven security platforms. Experienced in building event-driven backend systems, network analysis workflows, SIEM pipelines, and real-time monitoring infrastructure.",
};

export const skills = {
  languages: ["Go", "Java", "Python", "Bash", "SQL", "JavaScript", "TypeScript"],
  infrastructure: ["Linux", "Docker", "Kubernetes", "Apache Kafka", "Prometheus", "Grafana", "ELK Stack", "AWS"],
  systems: ["PostgreSQL", "Redis", "Distributed Systems", "Event Streaming", "SIEM Pipelines", "Observability"],
  networking: ["TCP/IP", "DNS", "ICMP", "HTTP", "Routing Analysis", "VPN Analysis", "Packet Inspection"],
  tools: ["Wireshark", "Git", "traceroute", "iperf3"]
};

export const experience = [
  {
    role: "Cloud Infrastructure Security Analyst Intern",
    company: "Exposys Data Labs",
    type: "Remote",
    period: "Jan 2025 - Mar 2025",
    responsibilities: [
      "Worked on cloud infrastructure management, deployment workflows, system monitoring, and infrastructure troubleshooting tasks.",
      "Collaborated on optimizing backend performance, monitoring operational health, and implementing cloud and security best practices.",
      "Assisted with Linux-based environments, networking workflows, and infrastructure debugging across deployment and monitoring pipelines."
    ]
  }
];

export const achievements = [
  "Contributed to Kubernetes networking ecosystem projects involving Helm, CNI plugins, and low-level Linux networking and container networking workflows.",
  "Merged Kubernetes PR improving DRA RBAC authorization workflows: kubernetes-network-drivers #24",
  "Implemented multicast forwarding support in a CNI bridge plugin using Linux sysfs and Go-based systems programming.",
  "Conducted research on VPN overhead, routing instability, latency behavior, and packet-level network validation."
];

export const education = {
  institution: "Vellore Institute of Technology, Bhopal",
  degree: "B.Tech in Computer Science",
  period: "Aug 2023 - Dec 2027",
  cgpa: "7.88 / 10",
  coursework: ["Computer Networks", "Operating Systems", "Data Structures", "Distributed Systems"]
};

export const projects = [
  {
    id: "sentinelx",
    title: "SentinelX: Enterprise Distributed SIEM Platform",
    github: "https://github.com/VaishnavSreekumar/SentinelX",
    link: "https://multi-tenant-siem-1un6z0s9e-vaish123-fullstcks-projects.vercel.app/",
    description: "A production-grade Security Information and Event Management (SIEM) platform designed for high-volume log ingestion, real-time threat correlation, and comprehensive security operations visibility.",
    tags: ["Go", "Kafka", "PostgreSQL", "React", "Prometheus"],
    keyFeatures: [
      "Decoupled, asynchronous event-processing architecture handling 10,000+ logs/second per worker",
      "Kafka-backed telemetry ingestion pipelines processing Linux SSH and NGINX events with sub-second latency",
      "Behavioral threat detection engines for SSH brute-force attacks and malicious web scanning",
      "Real-time alert broadcasting via WebSocket hub to a React-based SOC dashboard",
      "Multi-tenant data isolation and API key authentication for secure operations"
    ],
    architecture: {
      collection: "Tail system logs → Parse with regex → Structured events",
      transport: "Events serialized → Published to topic → Persisted in KRaft",
      processing: "3 concurrent Go workers process batches (500 logs/2s) maintaining ACID compliance",
      detection: "In-memory tracking for Brute Force & Web Scans, 5-min alert deduplication window"
    }
  },
  {
    id: "netinsight",
    title: "NetInsight: Network Performance Analysis System",
    github: "https://github.com/VaishnavSreekumar/NetInsight-Network-Analysis",
    description: "A research-oriented network analysis platform to evaluate latency, routing paths, VPN overhead, and packet-level behavior under real-world conditions.",
    tags: ["Python", "Flask", "Wireshark", "Network Analysis", "Matplotlib"],
    keyFeatures: [
      "Analyzed routing behavior, latency variance, and packet characteristics across VPN and distributed networks",
      "Evaluated 100+ network traces, detecting routing instability and VPN encryption overhead",
      "Correlated traceroute path changes with latency spikes through telemetry analysis",
      "Integrated system-level analysis with packet-level validation using Wireshark"
    ],
    architecture: {
      metrics: "Latency (ping), Packet Loss, Routing Paths (traceroute), Bandwidth (iperf3)",
      validation: "Wireshark used externally for packet delay/retransmission observation",
      insights: "Explains performance changes, detects congestion, correlates routing with latency"
    }
  },
  {
    id: "zero-trust",
    title: "Zero Trust Access Platform",
    github: "https://github.com/VaishnavSreekumar/zero-trust-access-platform",
    description: "A full-stack security console demonstrating policy-driven access control, MFA-backed identity, just-in-time AWS access, and audit logging.",
    tags: ["Go", "Node.js", "PostgreSQL", "AWS STS", "JWT"],
    keyFeatures: [
      "Implemented RBAC and MFA-based authentication workflows (TOTP) with strict JWT lifecycle",
      "Developed policy engine evaluating user role, resource sensitivity, and MFA state for access decisions",
      "Just-in-time AWS console access via STS AssumeRole generating short-lived URLs",
      "Comprehensive audit trail providing full visibility into every access decision"
    ],
    architecture: {
      auth: "Email + password -> MFA Token -> TOTP Verification -> JWT issuance",
      authorization: "Dynamic policy engine (NOT static RBAC) evaluating context before granting access",
      audit: "Automatic logging of all protected requests with full context and decision reason"
    }
  }
];
