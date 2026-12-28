export const me = {
  name: 'Vaishnav Sreekumar',
  email: 'vaishnavsreekumar301@gmail.com',
  github: 'https://github.com/VaishnavSreekumar',
  linkedin: 'https://www.linkedin.com/in/vaishnav-sreekumar-065691228/',
  blog: 'https://thebackendlogs.hashnode.dev/how-i-prevented-race-conditions-in-aws-lambda-using-dynamodb-conditional-writes',
};

/*
  Each project carries a small system diagram.
  nodes: x/y are grid cells. edges: [from, to]. marks sit on a node:
  kind 'broke' = something failed there and I fixed it, kind 'check' = how I proved it works.
  Each line in `did` names the node it is about, so hovering the line lights up that box.
*/
export const work = [
  {
    id: 'bondforge',
    name: 'BondForge',
    year: '2026',
    stack: 'Python, Decimal, NumPy, QuantLib, Docker',
    what: 'A bond pricing engine for the VIT x Yubi engineering challenge. An AI coding agent did a lot of the typing. My job was to plan it and to catch what it got wrong.',
    did: [
      { text: 'Split the brief into 9 phases and gave the agent one at a time, each with an expected output.', node: 'plan' },
      { text: 'Found a test the agent wrote that called a 1.67 price gap against QuantLib a "pass", and replaced it with exact pricing identities.', node: 'tests' },
      { text: 'Chased an end-to-end test that passed on Windows but failed in Linux CI. Cause: a Docker user ID mismatch.', node: 'ci' },
    ],
    proof: '16 AI mistakes caught and logged with cause and fix. 131 tests. mypy --strict.',
    links: [{ label: 'Code', href: 'https://github.com/VaishnavSreekumar/yubi-challenge-bondforge' }],
    steps: [
        { node: 'brief', say: 'Brief arrives: price bonds exactly, prove it.' },
        { node: 'plan', say: 'I split it into 9 phases, one at a time.' },
        { node: 'agent', say: 'Agent writes the next phase.' },
        { node: 'engine', say: 'Engine prices with 34-digit Decimal.' },
        { node: 'tests', kind: 'broke', say: "Agent's QuantLib check marks a 1.67 gap as PASS." },
        { node: 'tests', kind: 'fix', say: 'Replaced with exact pricing identities, error around 1e-12.' },
        { node: 'ci', kind: 'broke', say: 'Green on Windows. Linux CI: PermissionError.' },
        { node: 'ci', kind: 'fix', say: 'Container now runs with the host user ID. Green.' },
        { node: 'log', say: 'Logged with cause and fix. 16 mistakes in total.' },
        { node: 'plan', kind: 'check', say: 'Next phase starts with the lesson in the prompt.' },
      ],
    diagram: {
      cols: 4, rows: 2,
      nodes: [
        { id: 'brief', label: 'Brief', x: 0, y: 0 },
        { id: 'plan', label: '9 phases', sub: 'my plan', x: 1, y: 0 },
        { id: 'agent', label: 'AI agent', sub: 'writes code', x: 2, y: 0 },
        { id: 'engine', label: 'Pricing engine', sub: 'Decimal, 34 digits', x: 3, y: 0 },
        { id: 'tests', label: 'Tests', sub: '131', x: 3, y: 1 },
        { id: 'ci', label: 'Linux CI', sub: 'Docker', x: 2, y: 1 },
        { id: 'log', label: 'Audit log', sub: '16 mistakes', x: 1, y: 1 },
      ],
      edges: [['brief', 'plan'], ['plan', 'agent'], ['agent', 'engine'], ['engine', 'tests'], ['tests', 'ci'], ['ci', 'log'], ['log', 'plan']],
      marks: [
        { node: 'tests', kind: 'broke', note: 'Agent\'s QuantLib check passed a 1.67 gap' },
        { node: 'ci', kind: 'broke', note: 'Passed on Windows, failed on Linux: Docker UID' },
      ],
    },
  },
  {
    id: 'prefix',
    name: 'PREFIX',
    year: '2026',
    stack: 'Python, FastMCP, FastAPI, Tree-sitter, SQLite FTS5, React',
    what: 'A tool for finding your way around a codebase you have never seen. It also runs as an MCP server, so AI agents can ask it the same questions.',
    did: [
      { text: 'Every file read goes through a guard first: no path traversal, no symlink escapes, no .env or key files.', node: 'guard' },
      { text: 'Parses Python with the standard AST and JS/TS with Tree-sitter, builds a dependency graph and flags import cycles.', node: 'graph' },
      { text: 'Answers "what breaks if I change this file?" and shows the exact import line behind each answer.', node: 'impact' },
    ],
    proof: 'Three MCP tools: search_codebase, analyze_change_impact, get_repository_health. 39 backend tests.',
    links: [{ label: 'Code', href: 'https://github.com/VaishnavSreekumar/Prefix' }],
    steps: [
        { node: 'repo', say: 'Point it at a repo it has never seen.' },
        { node: 'guard', kind: 'broke', say: 'Request for ../../.env' },
        { node: 'guard', kind: 'fix', say: 'Blocked: outside the repo and a secret file.' },
        { node: 'parse', say: 'Python through AST, JS/TS through Tree-sitter.' },
        { node: 'graph', say: 'Dependency graph built, import cycles flagged.' },
        { node: 'impact', kind: 'check', say: 'Change one file: every importer listed with its line.' },
        { node: 'search', say: 'Full-text search ranked with BM25.' },
        { node: 'mcp', say: 'Exposed as 3 MCP tools.' },
        { node: 'ai', kind: 'check', say: 'An AI agent asks, and gets answers with evidence.' },
      ],
    diagram: {
      cols: 4, rows: 2,
      nodes: [
        { id: 'repo', label: 'Any repo', x: 0, y: 0 },
        { id: 'guard', label: 'Path guard', x: 1, y: 0 },
        { id: 'parse', label: 'Parsers', sub: 'AST, Tree-sitter', x: 2, y: 0 },
        { id: 'graph', label: 'Dependency graph', sub: 'cycles', x: 3, y: 0 },
        { id: 'impact', label: 'Change impact', x: 3, y: 1 },
        { id: 'search', label: 'Search', sub: 'FTS5, BM25', x: 2, y: 1 },
        { id: 'mcp', label: 'MCP server', sub: '3 tools', x: 1, y: 1 },
        { id: 'ai', label: 'AI agent', x: 0, y: 1 },
      ],
      edges: [['repo', 'guard'], ['guard', 'parse'], ['parse', 'graph'], ['graph', 'impact'], ['parse', 'search'], ['impact', 'mcp'], ['search', 'mcp'], ['mcp', 'ai']],
      marks: [
        { node: 'guard', kind: 'check', note: 'Blocks traversal, symlinks and secret files' },
        { node: 'impact', kind: 'check', note: 'Every answer cites its import line' },
      ],
    },
  },
  {
    id: 'cretif',
    name: 'CRETIF',
    year: '2026',
    stack: 'C++17, CUDA, CMake, Google Test',
    what: 'A language model inference engine written from scratch in C++ and CUDA. I wanted to know what actually happens between a model file and a generated sentence.',
    did: [
      { text: 'Wrote the GGUF file parser and the BPE tokenizer myself, no ML libraries.', node: 'gguf' },
      { text: 'Wrote the CUDA kernels: quantised matrix multiply, attention, KV cache.', node: 'kernels' },
      { text: 'Runs Llama 3.2 1B on a laptop GPU, and every output is compared against PyTorch.', node: 'check' },
    ],
    proof: 'Largest difference from PyTorch: 0.000024. Vectorised kernels 1.57 to 1.67 times faster than tiled ones. 221 tests.',
    links: [{ label: 'Code', href: 'https://github.com/VaishnavSreekumar/CRETIF' }],
    steps: [
        { node: 'gguf', say: 'Model file mapped into memory.' },
        { node: 'tok', say: 'Prompt split into BPE tokens.' },
        { node: 'kernels', say: 'Quantised matmul and attention on the GPU.' },
        { node: 'kv', say: 'Keys and values cached for the next token.' },
        { node: 'kernels', say: 'Next layer reuses the cache.' },
        { node: 'out', say: 'Next token comes out.' },
        { node: 'check', kind: 'check', say: 'Compared with PyTorch: max difference 0.000024.' },
      ],
    diagram: {
      cols: 4, rows: 2,
      nodes: [
        { id: 'gguf', label: 'GGUF parser', sub: 'mmap', x: 0, y: 0 },
        { id: 'tok', label: 'Tokenizer', sub: 'BPE', x: 1, y: 0 },
        { id: 'kernels', label: 'CUDA kernels', sub: 'matmul, attention', x: 2, y: 0 },
        { id: 'kv', label: 'KV cache', x: 2, y: 1 },
        { id: 'out', label: 'Text out', x: 3, y: 0 },
        { id: 'check', label: 'PyTorch', sub: 'reference', x: 3, y: 1 },
      ],
      edges: [['gguf', 'tok'], ['tok', 'kernels'], ['kernels', 'out'], ['kernels', 'kv'], ['kv', 'kernels'], ['out', 'check']],
      marks: [{ node: 'check', kind: 'check', note: 'Max difference 0.000024' }],
    },
  },
  {
    id: 'sentinelx',
    name: 'SentinelX',
    year: '2025',
    stack: 'Go, Kafka, PostgreSQL, Prometheus, Grafana, Docker',
    what: 'A log monitoring system that spots attacks in server logs while they are being written, for several teams at once.',
    did: [
      { text: 'Go agents tail SSH and web server logs and push them into Kafka.', node: 'kafka' },
      { text: 'Three workers write batches of 500 logs, or whatever arrived in 2 seconds, to PostgreSQL.', node: 'workers' },
      { text: 'Raises an alert on 5 failed logins from one address in a minute, or on web scanning, without repeating itself.', node: 'detect' },
    ],
    proof: 'API-key auth, 100 requests a minute per IP, every row tagged by tenant. Monitored in Prometheus and Grafana.',
    links: [{ label: 'Code', href: 'https://github.com/VaishnavSreekumar/multi-tenant-siem' }],
    steps: [
        { node: 'logs', say: 'sshd: Failed password for root' },
        { node: 'agent', say: 'Go agent tails the file and ships the line.' },
        { node: 'kafka', say: 'Queued in Kafka.' },
        { node: 'workers', say: 'Worker waits for 500 lines or 2 seconds.' },
        { node: 'db', say: 'Batch written, tagged with the tenant.' },
        { node: 'detect', kind: 'broke', say: '5th failed login from one address within 60s.' },
        { node: 'alert', kind: 'check', say: 'One brute-force alert. Not five.' },
      ],
    diagram: {
      cols: 4, rows: 2,
      nodes: [
        { id: 'logs', label: 'Server logs', sub: 'SSH, nginx', x: 0, y: 0 },
        { id: 'agent', label: 'Go agent', x: 1, y: 0 },
        { id: 'kafka', label: 'Kafka', x: 2, y: 0 },
        { id: 'workers', label: '3 workers', sub: 'batch 500 / 2s', x: 3, y: 0 },
        { id: 'db', label: 'PostgreSQL', sub: 'per tenant', x: 3, y: 1 },
        { id: 'detect', label: 'Detectors', sub: 'brute force, scans', x: 2, y: 1 },
        { id: 'alert', label: 'Alerts', x: 1, y: 1 },
      ],
      edges: [['logs', 'agent'], ['agent', 'kafka'], ['kafka', 'workers'], ['workers', 'db'], ['workers', 'detect'], ['detect', 'alert']],
      marks: [{ node: 'detect', kind: 'check', note: 'Same alert is not raised twice' }],
    },
  },
  {
    id: 'deliverytracker',
    name: 'DeliveryTracker',
    year: '2026',
    stack: 'C#, ASP.NET Core, React, PostgreSQL, Twilio, Resend',
    what: 'A delivery booking and tracking app with separate views for customers, drivers and admins. It is live and you can use it.',
    did: [
      { text: 'Started from 18 written requirements and mapped each one to the tests that prove it.', node: 'api' },
      { text: 'Customers can only ever see their own orders. Passwords are hashed with PBKDF2.', node: 'auth' },
      { text: 'Every status change is logged with who made it and why.', node: 'db' },
      { text: 'If Twilio or Resend goes down, the order still goes through.', node: 'notify' },
    ],
    proof: '18 requirements, 103 tests, all passing.',
    links: [
      { label: 'Live', href: 'https://delivery-tracker-weld.vercel.app/' },
      { label: 'Code', href: 'https://github.com/VaishnavSreekumar/DeliveryTracker' },
    ],
    steps: [
        { node: 'users', say: 'Customer signs in.' },
        { node: 'auth', kind: 'broke', say: "Asks for someone else's order." },
        { node: 'auth', kind: 'fix', say: 'Refused. Customers only see their own orders.' },
        { node: 'api', say: 'Driver marks the order delivered.' },
        { node: 'db', kind: 'check', say: 'Audit row: who changed it and why.' },
        { node: 'notify', kind: 'broke', say: 'What if Twilio is down?' },
        { node: 'notify', kind: 'fix', say: 'Order still saved. The failed SMS is logged, nothing else breaks.' },
      ],
    diagram: {
      cols: 4, rows: 2,
      nodes: [
        { id: 'users', label: 'Three roles', sub: 'customer, driver, admin', x: 0, y: 0 },
        { id: 'auth', label: 'Role check', sub: 'PBKDF2', x: 1, y: 0 },
        { id: 'api', label: 'ASP.NET API', x: 2, y: 0 },
        { id: 'db', label: 'PostgreSQL', sub: 'audit trail', x: 3, y: 0 },
        { id: 'notify', label: 'SMS + email', sub: 'Twilio, Resend', x: 2, y: 1 },
      ],
      edges: [['users', 'auth'], ['auth', 'api'], ['api', 'db'], ['api', 'notify']],
      marks: [
        { node: 'auth', kind: 'check', note: 'Customers see only their own orders' },
        { node: 'notify', kind: 'check', note: 'Provider outage never fails an order' },
      ],
    },
  },
];

export const alsoBuilt = [
  { name: 'SentinelFinOps', note: 'An AI agent that suggests cloud cost fixes. A person approves each one in Slack before anything changes.', href: 'https://github.com/VaishnavSreekumar/sentinelfinops' },
  { name: 'LeadPilot', note: 'Sorts real-estate inquiries by how ready the buyer is, using a scoring formula you can read instead of an LLM guess.', href: 'https://github.com/VaishnavSreekumar/leadpilot-ai' },
  { name: 'Agent Forge', note: 'Our four-person capstone: a visual builder for multi-agent workflows in Spring Boot and React.', href: 'https://github.com/1AGENTFORGE/AGENT_FORGE' },
];

export const outside = [
  {
    kicker: 'Kubernetes',
    title: 'Pull request #24, merged',
    text: 'Added the permissions a node-local driver needs for the new status authorization in Kubernetes v1.36, so it stops hitting 403 errors, and fixed a wrong API group. Checked with kubectl auth can-i before and after.',
    href: 'https://github.com/kubernetes-sigs/kubernetes-network-drivers/pull/24',
  },
  {
    kicker: 'TCS HackQuest S11',
    title: '8 of 8 solved, into round 2',
    text: 'A JWT algorithm-confusion attack, a covert channel hidden in IP fragment offsets, and an intrusion traced across three sets of logs. 2,300 points.',
  },
  {
    kicker: 'Blog',
    title: 'How I stopped two Lambda workers doing the same job',
    text: 'The race condition in SentinelFinOps and the DynamoDB conditional write that fixed it: 10 workers, exactly 1 acts.',
    href: 'https://thebackendlogs.hashnode.dev/how-i-prevented-race-conditions-in-aws-lambda-using-dynamodb-conditional-writes',
  },
];

export const school = 'B.Tech Computer Science, VIT Bhopal, 2023 to 2027. CGPA 8.19. AWS Certified Cloud Practitioner. Adobe Hackathon finalist.';
