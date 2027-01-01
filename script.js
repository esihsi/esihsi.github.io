/* ==========================================================================
   Anshuman Upadhyay — Multi-Page Portfolio Interactions
   Home · Work & Architecture · Experience · AI Lab · Comments (Giscus)
   ========================================================================== */

(function () {
  'use strict';

  const EMAIL = 'anshumanupadhyay1@gmail.com';
  const TWITTER_URL = 'https://x.com/humourbot';
  const LINKEDIN_URL = 'https://linkedin.com/in/esihsi';
  const GITHUB_URL = 'https://github.com/esihsi';
  const COLAB_URL = 'https://github.com/esihsi/colab-ML';
  const RESUME_URL = './AnshumanUpadhyayResume.pdf';
  // Live Cloudflare Worker + KV public visitor counter (aggregated city/country only)
  const VISITORS_API_URL = 'https://tight-cell-55ff.anshumanupadhyay1.workers.dev/visitors';

  /* ---------- Verified Production Case Study Data (AnshumanUpadhyayResume.pdf) ---------- */
  const PROJECTS = [
    {
      id: 'global-resiliency',
      index: 0,
      eyebrow: '01 · Active-Active Resiliency · American Express (NeMo)',
      title: 'Global Active-Active Data Resiliency',
      stats: [
        { value: '7 DCs', label: 'Global active-active' },
        { value: '< 15 min', label: 'RPO target' },
        { value: '24K QPS', label: 'Peak API load' },
        { value: '99.999%', label: 'Availability' },
        { value: '15 eng', label: 'Led (50+ impacted)' },
        { value: '10+ ADRs', label: '15+ teams adopting' }
      ],
      challenge:
        'Core payment authorization and settlement cannot endure single-region failure or prolonged data drift across continents. The platform needed active-active replication across seven global datacenters while scaling engineering alignment across dozens of dependent teams.',
      approach: [
        'Spearheaded architecture and multi-quarter roadmap, directly leading 15 engineers and impacting 50+ engineers across Network Modernization (NeMo).',
        'Designed active-active Apache Kafka replication across 7 global datacenters targeting under 15-minute Recovery Point Objective (RPO).',
        'Authored 10+ Architecture Decision Records (ADRs) standardizing resiliency, replication, and failover patterns across 15+ engineering teams.'
      ],
      impact:
        'Supported $60B+ in annual revenue at 24k QPS and 99.999% availability with durable multi-continent failover readiness.',
      stack: ['Apache Kafka', 'Go', 'Java 25', 'Cassandra', 'Consul', 'Envoy', '10+ ADRs']
    },
    {
      id: 'clearing-auth',
      index: 1,
      eyebrow: '02 · High-Throughput Settlement · American Express (NeMo)',
      title: 'Clearing-to-Auth Matching Engine',
      stats: [
        { value: '100K w/s', label: '15ms P90 write' },
        { value: '20K r/s', label: '20ms P90 read' },
        { value: '60M / day', label: 'Transactions (240M msgs)' },
        { value: '99%', label: 'Matching accuracy' },
        { value: '1h → 5m', label: 'MTTR reduction' },
        { value: 'YCQL', label: 'YugabyteDB backed' }
      ],
      challenge:
        'Correlating clearing settlement records to originating authorization events in near real time across 240M daily messages — hitting strict millisecond tail latencies while meeting end-to-end PCI-DSS and RBI mandates.',
      approach: [
        'Architected a Java 25 / Vert.x fuzzy-matching settlement engine backed by YugabyteDB (YCQL) sustaining 100k writes/sec (15ms P90) and 20k reads/sec (20ms P90).',
        'Championed org-wide flow-level observability standards using Prometheus and Grafana across core settlement paths.',
        'Built end-to-end PCI-DSS and RBI compliance guardrails directly into the matching and ingestion path.'
      ],
      impact:
        'Achieved 99% matching accuracy at 60M daily transactions while collapsing Mean Time To Recovery (MTTR) from 1 hour to 5 minutes across core settlement flows.',
      stack: ['Java 25', 'Vert.x', 'YugabyteDB (YCQL)', 'Apache Kafka', 'Prometheus', 'Grafana']
    },
    {
      id: 'ai-knowledge-base',
      index: 2,
      eyebrow: '03 · Production AI Platform · American Express',
      title: 'Internal AI Knowledge Base Platform',
      stats: [
        { value: '500+ devs', label: 'Engineers adopted' },
        { value: '100+ repos', label: 'Microservices indexed' },
        { value: 'Hybrid RAG', label: 'BM25 + Dense' },
        { value: 'Reranking', label: 'Cross-encoder pass' }
      ],
      challenge:
        'With architecture knowledge scattered across 100+ microservice repositories, engineers lost significant time tracing ownership, API contracts, and operational behavior — while enterprise adoption demanded zero hallucinated answers or sensitive data leaks.',
      approach: [
        'Built a Python-based versioned code-to-knowledge indexing platform ingesting 100+ microservice repositories.',
        'Implemented hybrid retrieval combining BM25 lexical matching with dense semantic embeddings, followed by cross-encoder reranking.',
        'Engineered multi-step RAG (question decomposition, synthesis, and self-validation), deduplication, and sensitive-data guardrails.'
      ],
      impact:
        'Adopted organically by 500+ engineers at American Express as a trusted internal engineering intelligence layer.',
      stack: ['Python', 'Hybrid RAG', 'BM25 + Dense Embeddings', 'Cross-Encoder Reranking', 'PyTorch']
    },
    {
      id: 'global-migration',
      index: 3,
      eyebrow: '04 · Zero-Disruption Migration · CPnS',
      title: 'Global CPnS Migration',
      stats: [
        { value: '60M / day', label: 'Transactions migrated' },
        { value: '60M < 5m', label: 'Spark auth sync' },
        { value: '$60B+ / yr', label: 'Annual revenue' },
        { value: '+10% YoY', label: 'Revenue growth' }
      ],
      challenge:
        'Migrating the Clearing, Pricing, and Settlement (CPnS) platform processing 60M daily transactions demanded near-instantaneous authorization replication and flawless reconciliation with zero customer disruption.',
      approach: [
        'Led technical migration strategy, parallel validation, and staged cutover for 60M daily CPnS transactions.',
        'Orchestrated Apache Spark pipelines replicating 60M daily authorization records in under 5 minutes to preserve live consistency.',
        'Verified parity continuously across legacy and modernized clusters prior to each cutover gate.'
      ],
      impact:
        'Safeguarded $60B+ in annual network revenue growing 10% YoY while accelerating platform modernization.',
      stack: ['Apache Spark', 'Apache Kafka', 'Couchbase', 'OpenShift', 'Kubernetes']
    },
    {
      id: 'india-localization',
      index: 4,
      eyebrow: '05 · RBI Data Localization · Disputes Platform',
      title: 'India Disputes Resolution System',
      stats: [
        { value: '$30B / yr', label: 'Disputes settled' },
        { value: 'India + Global', label: 'Local & cross-border' },
        { value: 'Cloud-Native', label: 'Resident architecture' },
        { value: 'Portal', label: 'Customer tracker' }
      ],
      challenge:
        'RBI data localization mandates required a dedicated India-resident cloud-native disputes subsystem supporting all domestic and cross-border financial and non-financial disputes alongside transparent customer tracking.',
      approach: [
        'Led architecture and deployment of a cloud-native, horizontally scalable disputes resolution platform on containerized infrastructure.',
        'Delivered a customer-facing dispute lifecycle tracking portal allowing cardholders to follow status and upload supporting context.',
        'Embedded secrets management, infrastructure automation, and indexed search/auditability.'
      ],
      impact:
        'Achieved full RBI localization compliance while handling disputes representing $30B settled annually.',
      stack: ['Kubernetes', 'OpenShift', 'Terraform', 'Vault', 'ElasticSearch', 'Spring Boot']
    },
    {
      id: 'daily-limits',
      index: 5,
      eyebrow: '06 · Regulatory Streaming · RBI Mandate',
      title: 'Real-Time Daily Transaction Limits',
      stats: [
        { value: '100ms P90', label: 'Latency target' },
        { value: '6K TPS', label: 'Sustained traffic' },
        { value: '$20M / mo', label: 'India volume guarded' },
        { value: 'Cassandra', label: 'Backing store' }
      ],
      challenge:
        'Issuers needed authoritative, real-time daily spend totals at authorization time to approve or decline transactions breaching RBI-mandated limits without adding checkout latency.',
      approach: [
        'Engineered real-time Java 25 / Vert.x issuer verification streaming to evaluate spend rules synchronously in the auth path.',
        'Backed high-write limit counters with Apache Cassandra tuned for predictable low-latency reads and writes.',
        'Paired with flow-level metrics and safe operational guardrails for peak transaction windows.'
      ],
      impact:
        'Delivered 100ms P90 latency at 6k TPS while safeguarding $20M/month in India transaction volume.',
      stack: ['Java 25', 'Vert.x', 'Cassandra', 'Redis', 'Prometheus', 'gRPC']
    }
  ];

  /* ---------- Interactive Architecture Blueprints ---------- */
  const ARCH_BLUEPRINTS = {
    resiliency: {
      badge: '24,000 QPS · 99.999% uptime',
      nodes: [
        { id: 'gw', x: 20, y: 98, w: 130, h: 74, kicker: 'Edge', title: 'Global API Mesh', sub: '24K QPS', sla: '99.999% availability target', desc: 'Health-aware edge routing distributes traffic across active regions so isolated site degradation never drops authorization traffic.', tech: ['Envoy', 'Consul', 'Go'] },
        { id: 'dc1', x: 200, y: 26, w: 136, h: 68, kicker: 'Region A', title: 'Primary DCs', sub: 'Active read/write', sla: 'Low-latency local writes', desc: 'Serves live authorization & settlement traffic locally while streaming ordered mutation events to Kafka.', tech: ['Java 25', 'Vert.x', 'Cassandra'] },
        { id: 'dc2', x: 200, y: 174, w: 136, h: 68, kicker: 'Region B', title: 'Peer DCs (×7)', sub: '7 global sites', sla: 'Active-active warm peers', desc: 'All seven global datacenters stay continuously synchronized and capable of absorbing traffic on regional failover.', tech: ['Kubernetes', 'OpenShift'] },
        { id: 'rep', x: 386, y: 98, w: 134, h: 74, kicker: 'Replication', title: 'Kafka Sync Bus', sub: '< 15 min RPO', sla: '7-DC convergence < 15m RPO', desc: 'Active-active Kafka replication bus synchronizes state across continents while absorbing transient network partitions.', tech: ['Apache Kafka', 'Vault'] },
        { id: 'adr', x: 552, y: 98, w: 112, h: 74, kicker: 'Governance', title: 'SLO & ADRs', sub: '15+ teams', sla: '10+ ADRs · $60B+ revenue', desc: 'Continuous lag monitoring plus 10+ cross-org ADRs align 50+ engineers around shared resiliency guarantees.', tech: ['Prometheus', 'Grafana'] }
      ],
      edges: [
        { from: 'gw', to: 'dc1', path: 'M150 120 L175 120 L175 60 L200 60' },
        { from: 'gw', to: 'dc2', path: 'M150 150 L175 150 L175 208 L200 208' },
        { from: 'dc1', to: 'rep', path: 'M336 60 L360 60 L360 122 L386 122' },
        { from: 'rep', to: 'dc2', path: 'M386 148 L360 148 L360 208 L336 208' },
        { from: 'rep', to: 'adr', path: 'M520 135 L552 135' }
      ]
    },
    matching: {
      badge: '100K w/s · 15ms P90 write · 99% acc',
      nodes: [
        { id: 'auth', x: 18, y: 40, w: 124, h: 72, kicker: 'Ingress', title: 'Auth & Clearing', sub: '60M tx / day', sla: 'PCI-DSS & RBI compliant', desc: 'Authorization events and clearing settlements flow through encrypted, authenticated gateways with strict compliance controls.', tech: ['Envoy', 'REST / gRPC'] },
        { id: 'kafka', x: 184, y: 40, w: 124, h: 72, kicker: 'Stream', title: 'Kafka Backbone', sub: '240M msgs / day', sla: 'Partitioned burst absorption', desc: 'Durable event topics decouple upstream spikes from matching compute across 240M daily internal messages.', tech: ['Apache Kafka'] },
        { id: 'matcher', x: 350, y: 40, w: 136, h: 72, kicker: 'Engine', title: 'Java 25 Matcher', sub: '99% accuracy', sla: 'Fuzzy settlement matching', desc: 'Reactive Java 25 / Vert.x engine performs fuzzy matching between clearing and auth records in near real time.', tech: ['Java 25', 'Vert.x'] },
        { id: 'yb', x: 528, y: 40, w: 130, h: 72, kicker: 'Storage', title: 'YugabyteDB', sub: '100K w/s · 20K r/s', sla: '15ms P90 w · 20ms P90 r', desc: 'Distributed YCQL database sustains 100k writes/sec and 20k reads/sec with consistent, low-latency settlement state.', tech: ['YugabyteDB (YCQL)'] },
        { id: 'obs', x: 250, y: 180, w: 230, h: 70, kicker: 'Observability', title: 'Flow-Level Telemetry', sub: 'MTTR: 1 hr → 5 min', sla: 'Org-wide standard', desc: 'Prometheus & Grafana flow-level observability pinpoint bottlenecks instantly, cutting MTTR from 1 hour to 5 minutes.', tech: ['Prometheus', 'Grafana'] }
      ],
      edges: [
        { from: 'auth', to: 'kafka', path: 'M142 76 L184 76' },
        { from: 'kafka', to: 'matcher', path: 'M308 76 L350 76' },
        { from: 'matcher', to: 'yb', path: 'M486 76 L528 76' },
        { from: 'kafka', to: 'obs', path: 'M246 112 L246 146 L310 146 L310 180' },
        { from: 'matcher', to: 'obs', path: 'M418 112 L418 180' }
      ]
    },
    rag: {
      badge: '100+ repos · 500+ Amex engineers',
      nodes: [
        { id: 'ingest', x: 18, y: 98, w: 128, h: 74, kicker: 'Indexing', title: 'Repo Indexer', sub: '100+ repos', sla: 'Versioned + deduplicated', desc: 'Parses and versions 100+ microservice repositories with deduplication so answers track live codebase changes.', tech: ['Python', 'S3'] },
        { id: 'hybrid', x: 188, y: 26, w: 138, h: 68, kicker: 'Lexical + Vector', title: 'Hybrid Retrieval', sub: 'BM25 + Dense', sla: 'High-recall candidate fetch', desc: 'Combines exact identifier matching (BM25) with semantic dense embeddings so code symbols and intent both retrieve cleanly.', tech: ['BM25', 'Dense Embeddings'] },
        { id: 'rerank', x: 188, y: 174, w: 138, h: 68, kicker: 'Precision', title: 'Cross-Encoder', sub: 'Reranking', sla: 'Precision-ordered context', desc: 'Cross-encoder reranking scores top candidates jointly against the query to eliminate irrelevant repo noise.', tech: ['PyTorch', 'Reranking'] },
        { id: 'agent', x: 374, y: 98, w: 146, h: 74, kicker: 'Synthesis', title: 'Multi-Step RAG', sub: 'Self-validation', sla: 'Decompose → Synthesize → Verify', desc: 'Decomposes complex engineering questions, synthesizes grounded citations, and self-validates before responding.', tech: ['Multi-Step RAG', 'Python'] },
        { id: 'guard', x: 556, y: 98, w: 108, h: 74, kicker: 'Trust', title: 'Guardrails', sub: '500+ devs', sla: 'Sensitive data filtering', desc: 'Redacts sensitive data and enforces safe enterprise boundaries for 500+ internal engineering users.', tech: ['Guardrails', 'Vault'] }
      ],
      edges: [
        { from: 'ingest', to: 'hybrid', path: 'M146 120 L166 120 L166 60 L188 60' },
        { from: 'hybrid', to: 'rerank', path: 'M257 94 L257 174' },
        { from: 'rerank', to: 'agent', path: 'M326 208 L350 208 L350 148 L374 148' },
        { from: 'hybrid', to: 'agent', path: 'M326 60 L350 60 L350 122 L374 122' },
        { from: 'agent', to: 'guard', path: 'M520 135 L556 135' }
      ]
    },
    limits: {
      badge: '6,000 TPS · 100ms P90 SLA',
      nodes: [
        { id: 'issuer', x: 20, y: 96, w: 126, h: 74, kicker: 'Stream', title: 'Issuer Auth Path', sub: '6K TPS live', sla: 'Zero-lag checkout window', desc: 'Real-time transaction streams evaluate daily spend totals synchronously before approving or declining per RBI guidelines.', tech: ['REST / gRPC'] },
        { id: 'engine', x: 194, y: 96, w: 142, h: 74, kicker: 'Compute', title: 'Java 25 Stream', sub: '100ms P90 SLA', sla: 'Deterministic breach checks', desc: 'Non-blocking Vert.x streaming layer enforces RBI daily transaction thresholds deterministically under burst traffic.', tech: ['Java 25', 'Vert.x'] },
        { id: 'cass', x: 394, y: 26, w: 138, h: 68, kicker: 'Store', title: 'Apache Cassandra', sub: 'Write-optimized', sla: 'Low-latency durable counters', desc: 'Horizontally scalable NoSQL ledger stores accurate rolling spend state for real-time issuer lookups.', tech: ['Cassandra'] },
        { id: 'cache', x: 394, y: 174, w: 138, h: 68, kicker: 'Observability', title: 'Telemetry & Alerts', sub: 'Latency SLOs', sla: 'P90 & error-budget tracking', desc: 'Monitors tail latency and limit-breach rates continuously to keep issuer decisions well inside 100ms P90.', tech: ['Prometheus', 'Grafana'] },
        { id: 'audit', x: 562, y: 96, w: 102, h: 74, kicker: 'Impact', title: 'RBI Guard', sub: '$20M / mo', sla: 'India volume safeguarded', desc: 'Enforces regulatory transaction caps protecting $20M/month in India business volume.', tech: ['RBI Mandate'] }
      ],
      edges: [
        { from: 'issuer', to: 'engine', path: 'M146 133 L194 133' },
        { from: 'engine', to: 'cass', path: 'M336 118 L365 118 L365 60 L394 60' },
        { from: 'engine', to: 'cache', path: 'M336 148 L365 148 L365 208 L394 208' },
        { from: 'cass', to: 'audit', path: 'M532 60 L548 60 L548 120 L562 120' },
        { from: 'cache', to: 'audit', path: 'M532 208 L548 208 L548 148 L562 148' }
      ]
    }
  };

  /* ---------- Interactive Tech Stack Cross-Reference ---------- */
  const STACK_MAP = {
    'Java 25': { note: 'Core backend runtime powering high-throughput Clearing-to-Auth matching (100k w/s) and real-time Daily Limits streaming (6k TPS), plus earlier Oracle Cloud REST APIs.', projects: ['clearing-auth', 'daily-limits'] },
    Golang: { note: 'Used for high-concurrency distributed infrastructure services and cloud networking paths.', projects: ['global-resiliency'] },
    Python: { note: 'Powered the internal AI Knowledge Base Platform (500+ Amex engineers) and IISc DDPM generative modeling experiments.', projects: ['ai-knowledge-base'], external: { label: 'Open colab-ML ↗', href: COLAB_URL } },
    'Vert.x': { note: 'Non-blocking reactive JVM toolkit driving 100k write/sec settlement matching and 100ms P90 issuer limit streaming.', projects: ['clearing-auth', 'daily-limits'] },
    'Spring Boot': { note: 'Production microservice framework used across enterprise APIs and the India Disputes Resolution subsystem.', projects: ['india-localization'] },
    'Apache Spark': { note: 'Orchestrated pipelines replicating 60M daily authorization records in under 5 minutes during the Global CPnS Migration.', projects: ['global-migration'] },
    'REST / gRPC': { note: 'Service-to-service and external API contracts spanning Oracle Cloud LBaaS provisioning (Java REST API) and Amex payment microservices.', projects: ['daily-limits'] },
    'Apache Kafka': { note: 'Active-active event backbone spanning 7 global datacenters (<15 min RPO) and 240M daily internal messages.', projects: ['global-resiliency', 'clearing-auth', 'global-migration'] },
    YugabyteDB: { note: 'Distributed SQL (YCQL) database backing Clearing-to-Auth matching at 100k write/sec (15ms P90) and 20k read/sec (20ms P90).', projects: ['clearing-auth'] },
    Cassandra: { note: 'Write-optimized NoSQL store backing Real-Time Daily Transaction Limits at 6k TPS / 100ms P90 and resilient payment state.', projects: ['daily-limits', 'global-resiliency'] },
    Redis: { note: 'Low-latency in-memory caching accelerating hot transaction lookups and real-time guardrails.', projects: ['daily-limits'] },
    Couchbase: { note: 'Operational NoSQL data store used across the Global CPnS Migration.', projects: ['global-migration'] },
    ElasticSearch: { note: 'Indexed search and auditability supporting dispute investigation and operational visibility.', projects: ['india-localization'] },
    S3: { note: 'Durable object storage for versioned artifacts, snapshots, and reconciliation records.', projects: ['ai-knowledge-base'] },
    Kubernetes: { note: 'Container orchestration for scalable, cloud-native payment and disputes deployments.', projects: ['india-localization', 'global-migration'] },
    OpenShift: { note: 'Enterprise Kubernetes platform hosting modernized CPnS and India localization workloads.', projects: ['global-migration', 'india-localization'] },
    Docker: { note: 'Consistent container packaging across CI/CD pipelines and production clusters.', projects: ['india-localization'] },
    Terraform: { note: 'Infrastructure-as-code used extensively for OCI auto-provisioning at Oracle (LB, DNS, SSL, VMs) and cloud-native deployments at Amex.', projects: ['india-localization'] },
    Envoy: { note: 'Service proxy enabling health-aware routing, TLS termination, and resilient traffic management.', projects: ['global-resiliency'] },
    Nginx: { note: 'Load-balancer data plane at Oracle Cloud with automated health checks, SSL expiry alerts, and config-drift auditing.', projects: [] },
    Consul: { note: 'Distributed service discovery and health coordination across multi-region environments.', projects: ['global-resiliency'] },
    Vault: { note: 'Secrets management and encryption hygiene across localized and regulated payment systems.', projects: ['india-localization'] },
    Prometheus: { note: 'Org-wide flow-level metrics standard that reduced MTTR from 1 hour to 5 minutes across core settlement paths.', projects: ['clearing-auth', 'daily-limits'] },
    Grafana: { note: 'Real-time dashboards giving on-call engineers end-to-end settlement visibility and instant bottleneck isolation.', projects: ['clearing-auth', 'daily-limits'] },
    'Hybrid RAG': { note: 'BM25 + dense embeddings, cross-encoder reranking, multi-step decomposition/synthesis/self-validation, and data guardrails serving 500+ engineers.', projects: ['ai-knowledge-base'] },
    PyTorch: { note: 'Deep learning framework powering reranking research and IISc Applied AI diffusion model projects.', projects: ['ai-knowledge-base'], external: { label: 'Open colab-ML ↗', href: COLAB_URL } },
    DDPMs: { note: 'Denoising Diffusion Probabilistic Models capstone completed under IISc Bengaluru Applied AI (Dec 2025, top 0.1%).', projects: [], external: { label: 'Open colab-ML ↗', href: COLAB_URL } }
  };

  /* ---------- Contact Intent Drafts ---------- */
  const INTENTS = {
    role: {
      subject: 'Staff / Principal Engineering Opportunity — Distributed Systems & AI',
      body: 'Hi Anshuman,\n\nI saw your portfolio and recent work leading 15 engineers across Amex NeMo (99.999% active-active, 100k w/s matching) and your Hybrid RAG platform (500+ devs). We are exploring a Staff/Principal role and would love to connect.\n\nBest,'
    },
    arch: {
      subject: 'Quick chat on active-active payment architecture',
      body: 'Hi Anshuman,\n\nLoved your 7-DC Kafka resiliency and Java 25/Vert.x + YugabyteDB blueprints on esihsi.github.io. Would love to exchange notes on replication lag, flow-level observability, and ADRs.\n\nBest,'
    },
    ai: {
      subject: 'Production Hybrid RAG / DDPM Collaboration',
      body: 'Hi Anshuman,\n\nImpressive seeing both your 500-engineer Hybrid RAG platform and IISc Applied AI DDPM work. I would love to chat about production AI retrieval and diffusion models.\n\nBest,'
    }
  };

  /* ---------- Helpers ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  let toastHovered = false;
  if (toastEl) {
    toastEl.addEventListener('mouseenter', () => { toastHovered = true; clearTimeout(toastTimer); });
    toastEl.addEventListener('mouseleave', () => {
      toastHovered = false;
      if (toastEl.classList.contains('show')) {
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2000);
      }
    });
  }

  function showToast(msg, duration = 2200) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    if (!toastHovered) toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
  }

  function showEmailToast(mailtoHref, copied) {
    if (!toastEl) return;
    const raw = mailtoHref.replace(/^mailto:/i, '');
    const qIdx = raw.indexOf('?');
    const addr = decodeURIComponent(qIdx >= 0 ? raw.slice(0, qIdx) : raw) || EMAIL;
    const params = new URLSearchParams(qIdx >= 0 ? raw.slice(qIdx + 1) : '');
    const gmailParams = new URLSearchParams({ view: 'cm', fs: '1', to: addr });
    if (params.get('subject')) gmailParams.set('su', params.get('subject'));
    if (params.get('body')) gmailParams.set('body', params.get('body'));
    const gmailUrl = 'https://mail.google.com/mail/?' + gmailParams.toString();

    toastEl.innerHTML = '';
    const label = document.createElement('span');
    label.textContent = (copied ? 'Copied: ' : 'Email: ') + addr;
    const actions = document.createElement('span');
    actions.className = 'toast-actions';

    const gmailLink = document.createElement('a');
    gmailLink.className = 'toast-link';
    gmailLink.href = gmailUrl;
    gmailLink.target = '_blank';
    gmailLink.rel = 'noopener';
    gmailLink.textContent = 'Open Gmail ↗';

    const mailAppLink = document.createElement('a');
    mailAppLink.className = 'toast-link';
    mailAppLink.href = mailtoHref;
    mailAppLink.textContent = 'Mail app';

    actions.appendChild(gmailLink);
    actions.appendChild(mailAppLink);
    toastEl.appendChild(label);
    toastEl.appendChild(actions);

    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    if (!toastHovered) toastTimer = setTimeout(() => toastEl.classList.remove('show'), 6000);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
        document.body.removeChild(ta);
        return true;
      } catch {
        document.body.removeChild(ta);
        showToast('Copy manually: ' + text);
        return false;
      }
    }
  }

  async function handleEmailClick(e, mailtoHref) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const raw = mailtoHref.replace(/^mailto:/i, '');
    const addr = decodeURIComponent(raw.split('?')[0]) || EMAIL;
    let copied = false;
    try {
      await navigator.clipboard.writeText(addr);
      copied = true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = addr;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { copied = document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    }
    showEmailToast(mailtoHref, copied);
  }

  /* ---------- Giscus Theme Sync (comments.html) ---------- */
  function syncGiscusTheme(theme) {
    const iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: theme === 'dark' ? 'dark' : 'light' } } },
      'https://giscus.app'
    );
  }

  /* ---------- Theme Toggle ---------- */
  const themeToggle = document.getElementById('theme-toggle');
  const iconMoon = document.getElementById('icon-moon');
  const iconSun = document.getElementById('icon-sun');

  function syncThemeIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (iconMoon) iconMoon.style.display = isDark ? 'none' : 'block';
    if (iconSun) iconSun.style.display = isDark ? 'block' : 'none';
  }
  syncThemeIcons();

  let drawDDPMRef = null;
  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('au-theme', next); } catch {}
    syncThemeIcons();
    syncGiscusTheme(next);
    if (drawDDPMRef) drawDDPMRef();
    showToast(next === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
  }
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

  /* ---------- Load Giscus on comments.html with matching initial theme ---------- */
  const giscusMount = document.getElementById('giscus-mount');
  if (giscusMount) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.setAttribute('data-repo', 'esihsi/esihsi.github.io');
    script.setAttribute('data-repo-id', 'R_kgDOQuXYwg');
    script.setAttribute('data-category', 'General');
    script.setAttribute('data-category-id', 'DIC_kwDOQuXYws4DOMbj');
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'top');
    script.setAttribute('data-theme', isDark ? 'dark' : 'light');
    script.setAttribute('data-lang', 'en');
    script.setAttribute('crossorigin', 'anonymous');
    script.async = true;
    giscusMount.appendChild(script);
  }

  /* ---------- Mobile Nav ---------- */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll Progress Bar ---------- */
  const progressBar = document.getElementById('scroll-progress');
  function onScroll() {
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Copy Email, Smart Mailto & Back-to-Top ---------- */
  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', () => copyText(EMAIL, 'Email copied: ' + EMAIL));
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="mailto:"]');
    if (!link || (toastEl && toastEl.contains(link))) return;
    handleEmailClick(e, link.getAttribute('href'));
  });
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Scroll Reveal & Count-Up ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.querySelectorAll('[data-count-target]').forEach(animateNumber);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04 });
    reveals.forEach(el => io.observe(el));
  }

  function animateNumber(el) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.dataset.animated) return;
    el.dataset.animated = '1';
    const target = parseFloat(el.dataset.countTarget);
    const decimals = parseInt(el.dataset.countDecimals || '0', 10);
    const prefix = el.dataset.countPrefix || '';
    const suffix = el.dataset.countSuffix || '';
    const duration = 850;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = prefix + target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Case Studies & Drawer (work.html) ---------- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');
  const drawer = document.getElementById('case-drawer');
  const drawerBody = document.getElementById('drawer-body');
  const drawerEyebrow = document.getElementById('drawer-eyebrow');
  const drawerCounter = document.getElementById('drawer-counter');
  let activeProjectIdx = 0;
  let lastFocused = null;

  function openProject(id) {
    if (!drawer) {
      window.location.href = './work.html?project=' + encodeURIComponent(id);
      return;
    }
    const idx = PROJECTS.findIndex(p => p.id === id);
    if (idx === -1) return;
    activeProjectIdx = idx;
    renderProject(PROJECTS[idx]);
    if (!drawer.classList.contains('open')) {
      lastFocused = document.activeElement;
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const closeBtn = document.getElementById('drawer-close');
      if (closeBtn) closeBtn.focus();
    }
  }

  function renderProject(p) {
    drawerEyebrow.textContent = p.eyebrow;
    drawerCounter.textContent = `${p.index + 1} / ${PROJECTS.length}`;
    drawerBody.innerHTML = `
      <h2 id="drawer-title">${p.title}</h2>
      <div class="drawer-stats">
        ${p.stats.map(s => `<div class="drawer-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}
      </div>
      <div class="drawer-section">
        <h4>The Challenge</h4>
        <p>${p.challenge}</p>
      </div>
      <div class="drawer-section">
        <h4>Engineering Approach</h4>
        <ul>${p.approach.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
      <div class="drawer-section">
        <h4>Measured Impact</h4>
        <p>${p.impact}</p>
      </div>
      <div class="drawer-section">
        <h4>Technologies &amp; Standards</h4>
        <div class="project-tags">${p.stack.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
    `;
    drawerBody.scrollTop = 0;
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  if (filterTabs.length && projectCards.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        filterTabs.forEach(t => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        projectCards.forEach(card => {
          const cats = card.dataset.category.split(' ');
          const show = filter === 'all' || cats.includes(filter);
          card.hidden = !show;
          if (show) card.classList.add('visible');
        });
      });
    });
  }

  if (drawer && projectCards.length) {
    projectCards.forEach(card => {
      card.addEventListener('click', () => openProject(card.dataset.projectId));
    });
    document.querySelectorAll('[data-open-project]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openProject(btn.dataset.openProject);
      });
    });
    document.getElementById('drawer-close').addEventListener('click', closeDrawer);
    drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
    });
    document.getElementById('drawer-prev').addEventListener('click', () => {
      activeProjectIdx = (activeProjectIdx - 1 + PROJECTS.length) % PROJECTS.length;
      renderProject(PROJECTS[activeProjectIdx]);
    });
    document.getElementById('drawer-next').addEventListener('click', () => {
      activeProjectIdx = (activeProjectIdx + 1) % PROJECTS.length;
      renderProject(PROJECTS[activeProjectIdx]);
    });

    // Deep link: work.html?project=<id>
    const params = new URLSearchParams(window.location.search);
    const linked = params.get('project');
    if (linked && PROJECTS.some(p => p.id === linked)) {
      setTimeout(() => openProject(linked), 100);
    }
  }

  /* ---------- Interactive Architecture Explorer (work.html) ---------- */
  const archSvg = document.getElementById('arch-svg');
  if (archSvg) {
    const archTabs = document.querySelectorAll('.arch-tab');
    const inspTitle = document.getElementById('insp-title');
    const inspKicker = document.getElementById('insp-kicker');
    const inspDesc = document.getElementById('insp-desc');
    const inspSla = document.getElementById('insp-sla');
    const inspTags = document.getElementById('insp-tags');
    const archThroughputBadge = document.getElementById('arch-throughput-badge');

    let currentArchKey = 'resiliency';
    let selectedNodeId = 'rep';

    function renderArch(key) {
      currentArchKey = key;
      const bp = ARCH_BLUEPRINTS[key];
      archThroughputBadge.textContent = bp.badge;
      if (!bp.nodes.some(n => n.id === selectedNodeId)) {
        selectedNodeId = bp.nodes[Math.min(3, bp.nodes.length - 1)].id;
      }

      const ns = 'http://www.w3.org/2000/svg';
      archSvg.innerHTML = '';

      const defs = document.createElementNS(ns, 'defs');
      const marker = document.createElementNS(ns, 'marker');
      marker.setAttribute('id', 'arch-arrow');
      marker.setAttribute('viewBox', '0 0 10 10');
      marker.setAttribute('refX', '8');
      marker.setAttribute('refY', '5');
      marker.setAttribute('markerWidth', '6');
      marker.setAttribute('markerHeight', '6');
      marker.setAttribute('orient', 'auto-start-reverse');
      const arrowPath = document.createElementNS(ns, 'path');
      arrowPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
      arrowPath.setAttribute('fill', 'currentColor');
      arrowPath.style.color = 'var(--border-strong)';
      marker.appendChild(arrowPath);
      defs.appendChild(marker);
      archSvg.appendChild(defs);

      bp.edges.forEach((edge, i) => {
        const isConnected = edge.from === selectedNodeId || edge.to === selectedNodeId;
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', edge.path);
        p.setAttribute('class', 'arch-edge' + (isConnected ? ' active' : ''));
        p.setAttribute('marker-end', 'url(#arch-arrow)');
        archSvg.appendChild(p);

        const pulse = document.createElementNS(ns, 'path');
        pulse.setAttribute('d', edge.path);
        pulse.setAttribute('class', 'arch-pulse');
        pulse.style.animationDelay = (i * 0.42) + 's';
        archSvg.appendChild(pulse);
      });

      bp.nodes.forEach(node => {
        const g = document.createElementNS(ns, 'g');
        g.setAttribute('class', 'arch-node' + (node.id === selectedNodeId ? ' selected' : ''));
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', `${node.title}: ${node.sub}`);

        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', node.x);
        rect.setAttribute('y', node.y);
        rect.setAttribute('width', node.w);
        rect.setAttribute('height', node.h);
        g.appendChild(rect);

        const k = document.createElementNS(ns, 'text');
        k.setAttribute('x', node.x + 12);
        k.setAttribute('y', node.y + 19);
        k.setAttribute('class', 'node-kicker');
        k.textContent = node.kicker;
        g.appendChild(k);

        const t = document.createElementNS(ns, 'text');
        t.setAttribute('x', node.x + 12);
        t.setAttribute('y', node.y + 39);
        t.setAttribute('class', 'node-title');
        t.textContent = node.title;
        g.appendChild(t);

        const s = document.createElementNS(ns, 'text');
        s.setAttribute('x', node.x + 12);
        s.setAttribute('y', node.y + 56);
        s.setAttribute('class', 'node-sub');
        s.textContent = node.sub;
        g.appendChild(s);

        const select = () => {
          selectedNodeId = node.id;
          renderArch(currentArchKey);
        };
        g.addEventListener('click', select);
        g.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            select();
          }
        });
        archSvg.appendChild(g);
      });

      const active = bp.nodes.find(n => n.id === selectedNodeId) || bp.nodes[0];
      inspKicker.textContent = active.kicker;
      inspTitle.textContent = active.title;
      inspDesc.textContent = active.desc;
      inspSla.textContent = active.sla;
      inspTags.innerHTML = active.tech.map(t => `<span class="tag">${t}</span>`).join('');
    }

    archTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        archTabs.forEach(t => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        selectedNodeId = '';
        renderArch(tab.dataset.arch);
      });
    });

    // Optional deep link ?arch=rag
    const params = new URLSearchParams(window.location.search);
    const archParam = params.get('arch');
    if (archParam && ARCH_BLUEPRINTS[archParam]) {
      archTabs.forEach(t => {
        const match = t.dataset.arch === archParam;
        t.classList.toggle('active', match);
        t.setAttribute('aria-selected', String(match));
      });
      selectedNodeId = '';
      renderArch(archParam);
    } else {
      renderArch('resiliency');
    }
  }

  /* ---------- Interactive Stack Cross-Reference (work.html) ---------- */
  const stackChips = document.querySelectorAll('.stack-chip');
  const stackDetailText = document.getElementById('stack-detail-text');
  const stackDetailLinks = document.getElementById('stack-detail-links');
  if (stackChips.length && stackDetailText && stackDetailLinks) {
    function selectTech(tech) {
      const info = STACK_MAP[tech];
      if (!info) return;
      stackChips.forEach(c => c.classList.toggle('active', c.dataset.tech === tech));
      stackDetailText.innerHTML = `<strong>${tech}:</strong> ${info.note}`;
      stackDetailLinks.innerHTML = '';

      info.projects.forEach(pid => {
        const proj = PROJECTS.find(p => p.id === pid);
        if (!proj) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-link';
        b.textContent = proj.title.split('—')[0].trim() + ' →';
        b.addEventListener('click', () => openProject(pid));
        stackDetailLinks.appendChild(b);
      });
      if (info.external) {
        const a = document.createElement('a');
        a.href = info.external.href;
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'filter-link';
        a.textContent = info.external.label;
        stackDetailLinks.appendChild(a);
      }
    }
    stackChips.forEach(c => c.addEventListener('click', () => selectTech(c.dataset.tech)));
    selectTech('Apache Kafka');
  }

  /* ---------- Interactive DDPM Conceptual Scrubber (ai.html) ---------- */
  const ddpmCanvas = document.getElementById('ddpm-canvas');
  if (ddpmCanvas) {
    const ddpmCtx = ddpmCanvas.getContext('2d');
    const ddpmSlider = document.getElementById('ddpm-slider');
    const ddpmPlayBtn = document.getElementById('ddpm-play-btn');
    const ddpmT = document.getElementById('ddpm-t');
    const ddpmAlpha = document.getElementById('ddpm-alpha');
    const ddpmNoise = document.getElementById('ddpm-noise');
    const ddpmPhase = document.getElementById('ddpm-phase-label');

    const W = ddpmCanvas.width;
    const H = ddpmCanvas.height;
    const particles = [];
    let seed = 4219;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    function gauss() {
      const u1 = Math.max(1e-6, rand());
      const u2 = rand();
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    }

    for (let i = 0; i < 950; i++) {
      let tx, ty, kind;
      const rChoice = rand();
      if (rChoice < 0.45) {
        const ang = rand() * Math.PI * 2;
        const rad = 58 + (i % 3) * 28 + gauss() * 1.4;
        tx = W * 0.5 + Math.cos(ang) * rad;
        ty = H * 0.5 + Math.sin(ang) * rad;
        kind = i % 3 === 0 ? 'accent' : 'ink';
      } else if (rChoice < 0.72) {
        const ang = rand() * Math.PI * 2;
        const rad = rand() * 34;
        tx = W * 0.5 + Math.cos(ang) * rad;
        ty = H * 0.5 + Math.sin(ang) * rad;
        kind = 'brass';
      } else {
        const side = rand() < 0.5 ? -1 : 1;
        tx = W * 0.5 + side * (145 + rand() * 95);
        ty = H * 0.5 + (Math.floor(rand() * 7) - 3) * 22 + gauss() * 0.8;
        kind = 'muted';
      }
      particles.push({
        tx, ty,
        nx: W * 0.5 + gauss() * (W * 0.25),
        ny: H * 0.5 + gauss() * (H * 0.29),
        size: 1.5 + rand() * 1.9,
        kind
      });
    }

    function alphaBarCosine(tNorm) {
      const s = 0.008;
      const f = Math.cos(((tNorm + s) / (1 + s)) * Math.PI * 0.5);
      const f0 = Math.cos((s / (1 + s)) * Math.PI * 0.5);
      return Math.max(0, Math.min(1, (f * f) / (f0 * f0)));
    }

    function drawDDPM(tVal) {
      const tNorm = tVal / 1000;
      const aBar = alphaBarCosine(tNorm);
      const sigW = Math.sqrt(aBar);
      const noiW = Math.sqrt(Math.max(0, 1 - aBar));

      ddpmCtx.fillStyle = '#f7f7f5';
      ddpmCtx.fillRect(0, 0, W, H);

      if (sigW > 0.35) {
        ddpmCtx.save();
        ddpmCtx.strokeStyle = `rgba(23,114,208,${(sigW - 0.35) * 0.22})`;
        ddpmCtx.lineWidth = 1;
        [58, 86, 114].forEach(r => {
          ddpmCtx.beginPath();
          ddpmCtx.arc(W * 0.5, H * 0.5, r, 0, Math.PI * 2);
          ddpmCtx.stroke();
        });
        ddpmCtx.restore();
      }

      const colors = { accent: '#1772d0', brass: '#f09228', ink: '#111111', muted: 'rgba(85,85,85,0.45)' };

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const x = p.tx * sigW + p.nx * noiW;
        const y = p.ty * sigW + p.ny * noiW;
        ddpmCtx.fillStyle = colors[p.kind];
        ddpmCtx.globalAlpha = 0.48 + sigW * 0.44;
        ddpmCtx.beginPath();
        ddpmCtx.arc(x, y, p.size * (0.85 + (1 - sigW) * 0.25), 0, Math.PI * 2);
        ddpmCtx.fill();
      }
      ddpmCtx.globalAlpha = 1;

      ddpmT.textContent = `${Math.round(tVal)} / 1000`;
      ddpmAlpha.textContent = sigW.toFixed(2);
      ddpmNoise.textContent = noiW.toFixed(2);

      if (tVal < 120) ddpmPhase.textContent = 'Clean signal (x₀)';
      else if (tVal < 480) ddpmPhase.textContent = 'Refining structure';
      else if (tVal < 820) ddpmPhase.textContent = 'Partial noise (xₜ)';
      else ddpmPhase.textContent = 'Isotropic noise (xₜ)';
    }

    drawDDPMRef = () => drawDDPM(Number(ddpmSlider.value));

    let ddpmAnim = null;
    function playReverseDenoise() {
      if (ddpmAnim) {
        cancelAnimationFrame(ddpmAnim);
        ddpmAnim = null;
        ddpmPlayBtn.textContent = 'Play Denoise';
        return;
      }
      let current = Number(ddpmSlider.value);
      if (current < 80) current = 1000;
      ddpmPlayBtn.textContent = 'Pause';
      function step() {
        current = Math.max(0, current - 8);
        ddpmSlider.value = String(current);
        drawDDPM(current);
        if (current > 0) ddpmAnim = requestAnimationFrame(step);
        else { ddpmAnim = null; ddpmPlayBtn.textContent = 'Play Denoise'; }
      }
      ddpmAnim = requestAnimationFrame(step);
    }

    ddpmSlider.addEventListener('input', () => {
      if (ddpmAnim) { cancelAnimationFrame(ddpmAnim); ddpmAnim = null; ddpmPlayBtn.textContent = 'Play Denoise'; }
      drawDDPM(Number(ddpmSlider.value));
    });
    ddpmPlayBtn.addEventListener('click', playReverseDenoise);
    drawDDPM(Number(ddpmSlider.value));
  }

  /* ---------- Contact Intent Composer (experience.html) ---------- */
  const intentTabs = document.querySelectorAll('.intent-tab');
  const intentSubject = document.getElementById('intent-subject');
  const intentBody = document.getElementById('intent-body');
  const intentMailto = document.getElementById('intent-mailto');
  const intentCopyDraft = document.getElementById('intent-copy-draft');
  if (intentTabs.length && intentSubject && intentBody && intentMailto) {
    let activeIntent = 'role';
    function selectIntent(key) {
      activeIntent = key;
      const d = INTENTS[key];
      intentTabs.forEach(t => {
        t.classList.toggle('active', t.dataset.intent === key);
        t.setAttribute('aria-selected', String(t.dataset.intent === key));
      });
      intentSubject.textContent = 'Subject: ' + d.subject;
      intentBody.textContent = d.body.replace(/\n\n/g, ' ');
      intentMailto.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
    }
    intentTabs.forEach(t => t.addEventListener('click', () => selectIntent(t.dataset.intent)));
    if (intentCopyDraft) {
      intentCopyDraft.addEventListener('click', () => {
        const d = INTENTS[activeIntent];
        copyText(`To: ${EMAIL}\nSubject: ${d.subject}\n\n${d.body}`, 'Email draft copied to clipboard');
      });
    }
    selectIntent('role');
  }

  /* ---------- Command Palette (All Pages) ---------- */
  const cmdPalette = document.getElementById('cmd-palette');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdOpenBtn = document.getElementById('cmd-open-btn');

  if (cmdPalette && cmdInput && cmdList && cmdOpenBtn) {
    const COMMANDS = [
      { label: 'Home — Personal Intro', type: 'Page', run: () => { window.location.href = './index.html'; } },
      { label: 'Work & Architecture (6 Systems)', type: 'Page', run: () => { window.location.href = './work.html'; } },
      { label: 'Experience & Education', type: 'Page', run: () => { window.location.href = './experience.html'; } },
      { label: 'AI Lab (Hybrid RAG & DDPM Demo)', type: 'Page', run: () => { window.location.href = './ai.html'; } },
      { label: 'VaniStream — Expressive TTS Runtime (Sarvam Hackathon)', type: 'Page', run: () => { window.location.href = './vanistream.html'; } },
      { label: 'Comments / Guestbook (Giscus)', type: 'Page', run: () => { window.location.href = './comments.html'; } },
      { label: 'Visitors — Public World Map', type: 'Page', run: () => { window.location.href = './visitors.html'; } },
      { label: 'Global Active-Active Data Resiliency (7 DCs)', type: 'Case Study', run: () => openProject('global-resiliency') },
      { label: 'Clearing-to-Auth Matching (Java 25 / YugabyteDB)', type: 'Case Study', run: () => openProject('clearing-auth') },
      { label: 'Internal AI Knowledge Base Platform (500+ devs)', type: 'Case Study', run: () => openProject('ai-knowledge-base') },
      { label: 'Global CPnS Migration (Apache Spark)', type: 'Case Study', run: () => openProject('global-migration') },
      { label: 'India Disputes Resolution System (RBI)', type: 'Case Study', run: () => openProject('india-localization') },
      { label: 'Real-Time Daily Transaction Limits (Cassandra)', type: 'Case Study', run: () => openProject('daily-limits') },
      { label: 'Copy Email (' + EMAIL + ')', type: 'Action', run: () => copyText(EMAIL, 'Email copied: ' + EMAIL) },
      { label: 'Open Twitter / X (@humourbot)', type: 'Link', run: () => window.open(TWITTER_URL, '_blank', 'noopener') },
      { label: 'Open LinkedIn (linkedin.com/in/esihsi)', type: 'Link', run: () => window.open(LINKEDIN_URL, '_blank', 'noopener') },
      { label: 'Open GitHub (github.com/esihsi)', type: 'Link', run: () => window.open(GITHUB_URL, '_blank', 'noopener') },
      { label: 'Download Resume (PDF)', type: 'Action', run: () => window.open(RESUME_URL, '_blank', 'noopener') },
      { label: 'Toggle Light / Dark Theme', type: 'Action', run: toggleTheme }
    ];

    let cmdMatches = [];
    let cmdSelected = 0;

    function renderCmdList(query) {
      const q = query.trim().toLowerCase();
      cmdMatches = COMMANDS.filter(c => !q || c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q));
      cmdSelected = 0;
      if (!cmdMatches.length) {
        cmdList.innerHTML = '<div class="cmd-empty">No matching actions found.</div>';
        return;
      }
      cmdList.innerHTML = '';
      cmdMatches.forEach((cmd, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd-item' + (idx === 0 ? ' selected' : '');
        btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-type">${cmd.type}</span>`;
        btn.addEventListener('click', () => { closeCmd(); cmd.run(); });
        cmdList.appendChild(btn);
      });
    }

    function openCmd() {
      cmdPalette.classList.add('open');
      cmdPalette.setAttribute('aria-hidden', 'false');
      cmdInput.value = '';
      renderCmdList('');
      setTimeout(() => cmdInput.focus(), 20);
    }
    function closeCmd() {
      cmdPalette.classList.remove('open');
      cmdPalette.setAttribute('aria-hidden', 'true');
    }

    cmdOpenBtn.addEventListener('click', openCmd);
    cmdPalette.addEventListener('click', e => { if (e.target === cmdPalette) closeCmd(); });
    cmdInput.addEventListener('input', () => renderCmdList(cmdInput.value));
    cmdInput.addEventListener('keydown', e => {
      const items = cmdList.querySelectorAll('.cmd-item');
      if (e.key === 'ArrowDown' && items.length) {
        e.preventDefault();
        cmdSelected = (cmdSelected + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === cmdSelected));
      } else if (e.key === 'ArrowUp' && items.length) {
        e.preventDefault();
        cmdSelected = (cmdSelected - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === cmdSelected));
      } else if (e.key === 'Enter' && cmdMatches[cmdSelected]) {
        e.preventDefault();
        const target = cmdMatches[cmdSelected];
        closeCmd();
        target.run();
      }
    });

    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdPalette.classList.contains('open')) closeCmd();
        else openCmd();
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && !(drawer && drawer.classList.contains('open'))) {
        e.preventDefault();
        openCmd();
      } else if (e.key === 'Escape') {
        if (cmdPalette.classList.contains('open')) closeCmd();
        else if (drawer && drawer.classList.contains('open')) closeDrawer();
        else if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  /* ---------- Anonymous Public Visitor Locations (visitors.html) ---------- */
  function recordSessionVisit() {
    if (!VISITORS_API_URL) return;
    try {
      if (sessionStorage.getItem('au-visit-recorded')) return;
      sessionStorage.setItem('au-visit-recorded', '1');
    } catch {}
    fetch(VISITORS_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: window.location.pathname }),
      keepalive: true
    }).catch(() => {});
  }

  const worldMapSvg = document.getElementById('world-map-svg');
  if (worldMapSvg) {
    const mapWrap = document.getElementById('visitors-map-wrap');
    const tooltip = document.getElementById('map-tooltip');
    const statusEl = document.getElementById('vis-status');
    const bannerEl = document.getElementById('vis-setup-banner');
    const totalEl = document.getElementById('vis-total');
    const countriesEl = document.getElementById('vis-countries');
    const citiesEl = document.getElementById('vis-cities');
    const updatedEl = document.getElementById('vis-updated');
    const tbody = document.getElementById('visitors-tbody');
    const colName = document.getElementById('vis-col-name');
    const modeTabs = document.querySelectorAll('[data-vis-mode]');

    let mapMeta = null;
    let rawLocations = [];
    let activeKey = null;
    let viewMode = 'cities';

    function escHtml(str) {
      return String(str).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    }

    function countryName(code) {
      try {
        if (Intl && Intl.DisplayNames && code && code.length === 2) {
          return new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase()) || code;
        }
      } catch {}
      return code || 'Unknown';
    }

    function drawBaseMap(meta) {
      const ns = 'http://www.w3.org/2000/svg';
      worldMapSvg.setAttribute('viewBox', `0 0 ${meta.width} ${meta.height}`);
      worldMapSvg.innerHTML = '';

      // Subtle latitude reference hairlines (equator & tropics)
      [66.5, 23.5, 0, -23.5].forEach(lat => {
        const y = (meta.latMax - lat) * (meta.height / (meta.latMax - meta.latMin));
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', '0');
        line.setAttribute('x2', String(meta.width));
        line.setAttribute('y1', y.toFixed(1));
        line.setAttribute('y2', y.toFixed(1));
        line.setAttribute('class', 'map-graticule');
        worldMapSvg.appendChild(line);
      });

      const land = document.createElementNS(ns, 'path');
      land.setAttribute('d', meta.path);
      land.setAttribute('class', 'map-land');
      worldMapSvg.appendChild(land);

      const pinsLayer = document.createElementNS(ns, 'g');
      pinsLayer.setAttribute('id', 'map-pins-layer');
      worldMapSvg.appendChild(pinsLayer);
    }

    function showTooltip(text, xPct, yPct) {
      if (!tooltip) return;
      tooltip.textContent = text;
      tooltip.style.left = xPct + '%';
      tooltip.style.top = yPct + '%';
      tooltip.hidden = false;
    }

    function hideTooltip() {
      if (tooltip) tooltip.hidden = true;
    }

    function setActiveKey(key) {
      activeKey = key;
      worldMapSvg.querySelectorAll('.map-pin-group').forEach(g => {
        g.classList.toggle('active', g.dataset.key === key);
      });
      if (tbody) {
        tbody.querySelectorAll('tr[data-key]').forEach(tr => {
          tr.classList.toggle('active', tr.dataset.key === key);
        });
      }
    }

    function renderPins() {
      if (!mapMeta) return;
      const layer = worldMapSvg.querySelector('#map-pins-layer');
      if (!layer) return;
      layer.innerHTML = '';
      const ns = 'http://www.w3.org/2000/svg';
      const maxCount = rawLocations.reduce((m, l) => Math.max(m, l.count || 0), 1);

      rawLocations.forEach(loc => {
        const lat = Number(loc.lat);
        const lon = Number(loc.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
        const x = (lon + 180) * (mapMeta.width / 360);
        const y = (mapMeta.latMax - lat) * (mapMeta.height / (mapMeta.latMax - mapMeta.latMin));
        const r = 3.5 + Math.sqrt((loc.count || 1) / maxCount) * 6.5;
        const key = `${loc.city}|${loc.countryCode || loc.country}`;
        const label = `${loc.city}, ${countryName(loc.countryCode || loc.country)} · ${loc.count} ${loc.count === 1 ? 'view' : 'views'}`;

        const g = document.createElementNS(ns, 'g');
        g.setAttribute('class', 'map-pin-group' + (activeKey === key ? ' active' : ''));
        g.dataset.key = key;
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', label);

        const halo = document.createElementNS(ns, 'circle');
        halo.setAttribute('cx', x.toFixed(1));
        halo.setAttribute('cy', y.toFixed(1));
        halo.setAttribute('r', (r * 1.9).toFixed(1));
        halo.setAttribute('class', 'map-pin-halo');
        g.appendChild(halo);

        const dot = document.createElementNS(ns, 'circle');
        dot.setAttribute('cx', x.toFixed(1));
        dot.setAttribute('cy', y.toFixed(1));
        dot.setAttribute('r', r.toFixed(1));
        dot.setAttribute('class', 'map-pin');
        g.appendChild(dot);

        const show = () => {
          setActiveKey(key);
          const svgRect = worldMapSvg.getBoundingClientRect();
          const wrapRect = mapWrap.getBoundingClientRect();
          const px = ((x / mapMeta.width) * svgRect.width + (svgRect.left - wrapRect.left)) / wrapRect.width * 100;
          const py = ((y / mapMeta.height) * svgRect.height + (svgRect.top - wrapRect.top)) / wrapRect.height * 100;
          showTooltip(label, px, py);
        };
        g.addEventListener('mouseenter', show);
        g.addEventListener('focus', show);
        g.addEventListener('mouseleave', () => { setActiveKey(null); hideTooltip(); });
        g.addEventListener('blur', () => { setActiveKey(null); hideTooltip(); });
        layer.appendChild(g);
      });
    }

    function renderTable() {
      if (!tbody) return;
      if (colName) colName.textContent = viewMode === 'countries' ? 'Country' : 'City, Country';
      if (!rawLocations.length) {
        tbody.innerHTML = '<tr><td colspan="4" class="visitors-empty">' +
          (VISITORS_API_URL ? 'No public visits recorded yet.' : 'No live data yet — connect a backend endpoint to populate real visitor locations.') +
          '</td></tr>';
        return;
      }

      let rows = [];
      if (viewMode === 'countries') {
        colName.textContent = 'Country';
        const agg = new Map();
        rawLocations.forEach(l => {
          const code = l.countryCode || l.country || 'XX';
          agg.set(code, (agg.get(code) || 0) + (l.count || 0));
        });
        rows = Array.from(agg.entries())
          .map(([code, count]) => ({ key: code, primary: countryName(code), secondary: code, count }))
          .sort((a, b) => b.count - a.count);
      } else {
        colName.textContent = 'City, Country';
        rows = rawLocations
          .slice()
          .sort((a, b) => (b.count || 0) - (a.count || 0))
          .map(l => {
            const code = l.countryCode || l.country || '';
            return { key: `${l.city}|${code}`, primary: l.city || 'Unknown', secondary: countryName(code), count: l.count || 0 };
          });
      }

      const maxCount = rows.reduce((m, r) => Math.max(m, r.count), 1);
      tbody.innerHTML = rows.map((r, i) => `
        <tr data-key="${escHtml(r.key)}">
          <td class="col-rank">${i + 1}</td>
          <td><strong>${escHtml(r.primary)}</strong><span class="vis-country-sub">${escHtml(r.secondary)}</span></td>
          <td class="col-bar"><div class="share-track"><div class="share-fill" style="width:${Math.max(4, Math.round((r.count / maxCount) * 100))}%"></div></div></td>
          <td class="col-num">${r.count.toLocaleString()}</td>
        </tr>
      `).join('');

      tbody.querySelectorAll('tr[data-key]').forEach(tr => {
        tr.addEventListener('mouseenter', () => {
          if (viewMode === 'cities') setActiveKey(tr.dataset.key);
        });
        tr.addEventListener('mouseleave', () => setActiveKey(null));
      });
    }

    modeTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        viewMode = tab.dataset.visMode;
        modeTabs.forEach(t => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        renderTable();
      });
    });

    fetch('./assets/world-map.json')
      .then(r => r.json())
      .then(meta => {
        mapMeta = meta;
        drawBaseMap(meta);
        if (rawLocations.length) renderPins();
      })
      .catch(() => {
        statusEl.textContent = 'Map unavailable';
      });

    if (!VISITORS_API_URL) {
      statusEl.textContent = 'Not connected';
      if (bannerEl) bannerEl.hidden = false;
      renderTable();
    } else {
      statusEl.textContent = 'Loading…';
      fetch(VISITORS_API_URL, { method: 'GET' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(data => {
          rawLocations = Array.isArray(data.locations) ? data.locations : [];
          const countries = new Set(rawLocations.map(l => l.countryCode || l.country).filter(Boolean));
          totalEl.textContent = (data.total || 0).toLocaleString();
          countriesEl.textContent = countries.size.toLocaleString();
          citiesEl.textContent = rawLocations.length.toLocaleString();
          updatedEl.textContent = data.updatedAt ? 'Updated ' + new Date(data.updatedAt).toLocaleDateString() : 'Live public data';
          statusEl.textContent = 'Live';
          renderPins();
          renderTable();
        })
        .catch(() => {
          statusEl.textContent = 'Unavailable';
          if (bannerEl) {
            bannerEl.innerHTML = '<strong>Visitor data is temporarily unavailable.</strong> Please refresh in a moment — ad blockers can also block the counter request.';
            bannerEl.hidden = false;
          }
          renderTable();
        });
    }
  }

  recordSessionVisit();
})();
