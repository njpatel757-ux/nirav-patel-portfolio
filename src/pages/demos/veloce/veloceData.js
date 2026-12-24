export const WORKFLOW_TRACES = {
  lead: {
    name: 'Lead Qualification Agent',
    latency: '1.18s',
    cost: '$0.004',
    model: 'veloce-agent-v3',
    input: {
      email: 'vp.ops@acme-logistics.io',
      message: 'Looking to automate 400+ daily shipment exception emails across 3 hubs.',
      source: 'enterprise_form',
    },
    steps: [
      { id: 's1', name: 'enrich.company', ms: '240ms', status: '200 OK', detail: 'Matched Acme Logistics (240 employees, Series B, HubSpot CRM).' },
      { id: 's2', name: 'score.intent', ms: '310ms', status: '200 OK', detail: 'Computed fit score 94/100 (High Priority · Enterprise).' },
      { id: 's3', name: 'draft.response', ms: '420ms', status: '200 OK', detail: 'Generated tailored reply citing freight-ops benchmark case study.' },
      { id: 's4', name: 'crm.sync', ms: '210ms', status: '200 OK', detail: 'Created Deal #8841 in HubSpot & notified #sales-enterprise.' },
    ],
    output: { qualified: true, score: 94, owner: 'enterprise-ae', next_action: 'calendar_link_sent' },
  },
  support: {
    name: 'Autonomous Support Triage',
    latency: '0.94s',
    cost: '$0.003',
    model: 'veloce-agent-v3',
    input: {
      ticket_id: 'TKT-48219',
      customer_tier: 'Pro Annual',
      subject: 'Duplicate charge on renewal invoice',
    },
    steps: [
      { id: 's1', name: 'rag.policy_lookup', ms: '180ms', status: '200 OK', detail: 'Retrieved billing policy §4.2 (duplicate capture SLA < 2 hrs).' },
      { id: 's2', name: 'stripe.verify', ms: '290ms', status: '200 OK', detail: 'Detected 2 identical $1,200 captures within 14 minutes.' },
      { id: 's3', name: 'refund.prepare', ms: '260ms', status: '200 OK', detail: 'Prepared reversal payload for secondary charge ch_3Q9x.' },
      { id: 's4', name: 'ticket.resolve', ms: '210ms', status: '200 OK', detail: 'Posted customer update & flagged finance approval queue.' },
    ],
    output: { resolved: true, refund_amount_usd: 1200, confidence: 0.99, escalation: false },
  },
  invoice: {
    name: 'Document & Invoice Parser',
    latency: '1.42s',
    cost: '$0.006',
    model: 'veloce-vision-v2',
    input: {
      filename: 'vendor_inv_8814.pdf',
      pages: 2,
      line_items: 14,
    },
    steps: [
      { id: 's1', name: 'ocr.extract', ms: '480ms', status: '200 OK', detail: 'Extracted vendor tax ID, PO #8814, subtotal, and 14 line items.' },
      { id: 's2', name: 'erp.match_po', ms: '340ms', status: '200 OK', detail: 'Matched approved PO #8814 with 0.00% variance.' },
      { id: 's3', name: 'compliance.check', ms: '290ms', status: '200 OK', detail: 'Validated GST/VAT code and vendor banking checksum.' },
      { id: 's4', name: 'ledger.queue', ms: '310ms', status: '200 OK', detail: 'Posted draft journal entry queued for Net-30 payout.' },
    ],
    output: { matched_po: 'PO-8814', variance: 0, total_usd: 18450, confidence: 0.996 },
  },
};

export const CASE_STUDIES = [
  {
    id: 'kestrel',
    company: 'Kestrel Freight',
    industry: 'Logistics',
    headline: 'Cut shipment exception triage time by 82%',
    metric: '1,400 hrs/mo saved',
    before: 'Manual email routing took 4.5 hours per delayed container.',
    after: 'Autonomous triage reads carrier PDFs, notifies consignees, and updates TMS in under 90 seconds.',
  },
  {
    id: 'novapay',
    company: 'NovaPay Systems',
    industry: 'FinTech',
    headline: 'Automated 76% of L1 billing & KYC tickets',
    metric: '99.2% audit accuracy',
    before: 'Support backlog spiked to 18 hours during monthly renewal cycles.',
    after: 'Grounded RAG agents verify Stripe ledger state and draft compliant resolutions 24/7.',
  },
  {
    id: 'meridian',
    company: 'Meridian Health',
    industry: 'Healthcare',
    headline: 'Zero-touch prior authorization intake pipeline',
    metric: '3.8× faster approvals',
    before: 'Clinical coordinators re-keyed faxed referral packets manually.',
    after: 'Vision extraction parses referrals directly into EHR queues with human-in-the-loop review.',
  },
  {
    id: 'linearis',
    company: 'Linearis Cloud',
    industry: 'SaaS',
    headline: 'Enriched & routed 12,000+ inbound enterprise leads',
    metric: '+34% qualified pipeline',
    before: 'SDR team took 2 business days to research demo requests.',
    after: 'Instant enrichment, ICP scoring, and personalized outreach sent within 60 seconds.',
  },
];

export const DOC_SECTIONS = {
  quickstart: {
    title: 'Quickstart',
    desc: 'Initialize your first Veloce autonomous workflow in under three minutes using our typed SDK or REST endpoint.',
    snippets: {
      curl: `curl -X POST https://api.veloce.ai/v1/agents/run \\
  -H "Authorization: Bearer $VELOCE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent": "lead-qualifier",
    "input": { "email": "vp.ops@acme.io", "source": "web" }
  }'`,
      ts: `import { VeloceClient } from '@veloce/sdk';

const client = new VeloceClient({ apiKey: process.env.VELOCE_API_KEY });

const run = await client.agents.run({
  agent: 'lead-qualifier',
  input: { email: 'vp.ops@acme.io', source: 'web' },
  trace: true,
});

console.log(run.output.score); // 94`,
      python: `from veloce import Veloce

client = Veloce()
run = client.agents.run(
    agent="lead-qualifier",
    input={"email": "vp.ops@acme.io", "source": "web"},
    trace=True,
)
print(run.output["score"])  # 94`,
    },
  },
  webhooks: {
    title: 'Webhooks & Guardrails',
    desc: 'Verify signed webhook callbacks and pause high-risk tool executions automatically for human approval.',
    snippets: {
      curl: `curl -X POST https://api.veloce.ai/v1/webhooks \\
  -H "Authorization: Bearer $VELOCE_API_KEY" \\
  -d '{
    "url": "https://your-app.com/hooks/veloce",
    "events": ["run.completed", "approval.required"]
  }'`,
      ts: `app.post('/hooks/veloce', (req, res) => {
  const sig = req.headers['x-veloce-signature'];
  const event = client.webhooks.verify(req.rawBody, sig);

  if (event.type === 'approval.required') {
    await notifySlackChannel(event.data.runId);
  }
  res.sendStatus(200);
});`,
      python: `@app.post("/hooks/veloce")
def handle_webhook(request):
    event = client.webhooks.verify(
        request.body, request.headers["x-veloce-signature"]
    )
    if event.type == "approval.required":
        notify_slack(event.data["run_id"])
    return {"ok": True}`,
    },
  },
  evals: {
    title: 'Evaluation Harness',
    desc: 'Run deterministic regression suites against golden datasets before deploying prompt or model updates to production.',
    snippets: {
      curl: `curl -X POST https://api.veloce.ai/v1/evals \\
  -H "Authorization: Bearer $VELOCE_API_KEY" \\
  -d '{ "suite": "support-triage-golden-500" }'`,
      ts: `const report = await client.evals.run({
  suite: 'support-triage-golden-500',
  thresholds: { accuracy: 0.96, p95LatencyMs: 1500 },
});

if (!report.passed) throw new Error('Eval gate failed');`,
      python: `report = client.evals.run(
    suite="support-triage-golden-500",
    thresholds={"accuracy": 0.96, "p95_latency_ms": 1500},
)
assert report.passed, "Eval gate failed"`,
    },
  },
};

export const PRICING_PLANS = [
  {
    name: 'Starter',
    monthly: 2400,
    annual: 1900,
    desc: 'Ship your first production AI agent with full observability.',
    features: ['1 Production Agent', '50,000 runs / mo', 'Slack & CRM Webhooks', 'Email Support'],
  },
  {
    name: 'Scale',
    monthly: 5800,
    annual: 4600,
    desc: 'Multi-agent workflows with private RAG and regression evals.',
    featured: true,
    features: ['Up to 6 Agents', '500,000 runs / mo', 'Private Vector RAG', 'Eval Harness & Guardrails', 'Dedicated Solutions Engineer'],
  },
  {
    name: 'Enterprise',
    monthly: 11500,
    annual: 9200,
    desc: 'Dedicated VPC deployment, custom model routing, and SOC 2 SLA.',
    features: ['Unlimited Agents', 'Custom Volume', 'VPC / Self-Hosted Option', '99.95% Uptime SLA', '24/7 Incident Desk'],
  },
];

export const FAQS = [
  {
    q: 'Do you train foundation models on our proprietary data?',
    a: 'Never. All customer payloads, embeddings, and evaluation logs remain isolated in your tenant with zero data retention agreements across upstream providers.',
  },
  {
    q: 'How long does it take to move from audit to production?',
    a: 'Most single-workflow agents deploy to staging within 5 business days and enter production with human-in-the-loop guardrails inside 14 days.',
  },
  {
    q: 'Can we plug in our own API keys or OpenAI/Anthropic/Gemini models?',
    a: 'Yes. Veloce supports BYOK (Bring Your Own Key) and automatic fallback routing across frontier and open-weight models.',
  },
  {
    q: 'How does human-in-the-loop approval work?',
    a: 'Any sensitive tool call (refunds, database writes, external emails) can pause execution and emit a signed approval request to Slack or your internal dashboard.',
  },
];
