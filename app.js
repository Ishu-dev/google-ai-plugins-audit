const PLUGINS = [
  {
    id: 1,
    name: 'Elephant-Goldfish Model (EGM)',
    repo: 'google/elephant-goldfish-model',
    category: 'Workflow & Specs',
    status: 'installed',
    reelNamed: true,
    desc: 'Splits AI coding into an Elephant (long-memory planner) and Goldfish (fresh, bias-free reviewers) to stop sloppy code.',
    note: 'Already installed in Tool_Lab (egm plugin: /egm, /egm-lite). Named as Plugin #1 in reel DhQYMHcvjAz.',
    install: 'claude plugin marketplace add google/elephant-goldfish-model && claude plugin install egm@egm',
  },
  {
    id: 2,
    name: 'Stitch Skills',
    repo: 'google-labs-code/stitch-skills',
    category: 'UI & Design',
    status: 'skipped',
    reelNamed: true,
    desc: 'Turns prompts into interactive UI screens and DESIGN.md specs using Google Stitch.',
    note: 'Named as Plugin #2 in the reel. Previously tested and removed in Tool_Lab (Item 18 covers DESIGN.md directly).',
    install: 'npx skills add google-labs-code/stitch-skills',
  },
  {
    id: 3,
    name: 'Google Workspace CLI (gws)',
    repo: 'googleworkspace/cli',
    category: 'Workspace & Docs',
    status: 'recommended',
    reelNamed: true,
    desc: 'One CLI for Gmail, Drive, Docs, Sheets, Slides, and Calendar built for both humans and AI agents.',
    note: 'Named as Plugin #7 in the reel. High value for MBA coursework, Drive automation, and daily email/calendar tasks.',
    install: 'npm install -g @googleworkspace/cli',
  },
  {
    id: 4,
    name: 'Addy Osmani Agent Skills',
    repo: 'addyosmani/agent-skills',
    category: 'Workflow & Specs',
    status: 'recommended',
    reelNamed: true,
    desc: 'Full development-cycle agent skills (spec, plan, build, review, ship) created by former Google Cloud AI Engineering Director Addy Osmani.',
    note: 'Named in the reel (120k+ GitHub stars). Worth skimming selectively so it does not duplicate Superpowers or gstack.',
    install: 'npx skills add addyosmani/agent-skills',
  },
  {
    id: 5,
    name: 'Chrome DevTools MCP',
    repo: 'ChromeDevTools/chrome-devtools-mcp',
    category: 'Browser & QA',
    status: 'installed',
    reelNamed: false,
    desc: 'Official Chrome DevTools MCP server for live DOM inspection, network traces, console logs, and Lighthouse performance audits.',
    note: 'Already connected in this Antigravity workspace as chrome-devtools MCP.',
    install: 'npx -y chrome-devtools-mcp@latest',
  },
  {
    id: 6,
    name: 'Gemini CLI Conductor',
    repo: 'gemini-cli-extensions/conductor',
    category: 'Workflow & Specs',
    status: 'installed',
    reelNamed: false,
    desc: 'Spec-driven development extension for planning tracks, specs, and TDD implementation plans.',
    note: 'Already present in ~/.gemini/config/skills (conductor-* skills).',
    install: 'gemini extensions install https://github.com/gemini-cli-extensions/conductor',
  },
  {
    id: 7,
    name: 'Gemini CLI Workspace Extension',
    repo: 'gemini-cli-extensions/workspace',
    category: 'Workspace & Docs',
    status: 'recommended',
    reelNamed: false,
    desc: 'Brings Google Docs, Sheets, Slides, Gmail, and Calendar directly into terminal agent sessions.',
    note: 'Good complement to gws if you run gemini-cli directly.',
    install: 'gemini extensions install https://github.com/gemini-cli-extensions/workspace',
  },
  {
    id: 8,
    name: 'MCP Toolbox for Databases',
    repo: 'googleapis/genai-toolbox',
    category: 'Data & Cloud',
    status: 'recommended',
    reelNamed: false,
    desc: 'Open-source Google MCP server that connects AI agents safely to Postgres, MySQL, BigQuery, AlloyDB, and Spanner.',
    note: 'Useful for SQL/analytics projects with connection pooling and zero raw credential leaks.',
    install: 'brew install mcp-toolbox',
  },
  {
    id: 9,
    name: 'Firebase CLI & MCP',
    repo: 'firebase/firebase-tools',
    category: 'Data & Cloud',
    status: 'installed',
    reelNamed: false,
    desc: 'Official Firebase tools and MCP server for Firestore rules, Auth, Hosting, and App Hosting.',
    note: 'Firebase plugin rules are already installed in ~/.gemini/config/plugins/firebase.',
    install: 'npx -y firebase-tools@latest experimental:mcp',
  },
  {
    id: 10,
    name: 'Agent Development Kit (ADK Python)',
    repo: 'google/adk-python',
    category: 'Agent Frameworks',
    status: 'recommended',
    reelNamed: false,
    desc: 'Google open-source framework for building, evaluating, and deploying multi-agent workflows in Python.',
    note: 'Clean fit if you build custom multi-agent prototypes for hackathons or case comps.',
    install: 'pip install google-adk',
  },
  {
    id: 11,
    name: 'Agent2Agent Protocol (A2A)',
    repo: 'a2aproject/A2A',
    category: 'Agent Frameworks',
    status: 'skipped',
    reelNamed: false,
    desc: 'Open protocol for cross-vendor agent discovery, task delegation, and streaming updates.',
    note: 'Reference spec rather than a daily CLI tool; skip installing unless building multi-vendor agent backends.',
    install: 'git clone https://github.com/a2aproject/A2A',
  },
  {
    id: 12,
    name: 'Google LangExtract',
    repo: 'google/langextract',
    category: 'Data & Cloud',
    status: 'recommended',
    reelNamed: false,
    desc: 'Extracts structured JSON with exact source-span grounding from unstructured PDFs, transcripts, and notes.',
    note: 'Very strong fit for MBA case readings, interviews, and research synthesis.',
    install: 'pip install langextract',
  },
  {
    id: 13,
    name: 'Google SRE / Cloud Run Extension',
    repo: 'GoogleCloudPlatform/cloud-run-mcp',
    category: 'Data & Cloud',
    status: 'recommended',
    reelNamed: false,
    desc: 'Official MCP server for deploying and inspecting Google Cloud Run services directly from an AI agent.',
    note: 'Handy when deploying prototypes live without clicking through GCP Console.',
    install: 'npx -y @google-cloud/cloud-run-mcp',
  },
  {
    id: 14,
    name: 'Google Magika',
    repo: 'google/magika',
    category: 'Security & Audit',
    status: 'recommended',
    reelNamed: false,
    desc: 'Fast deep-learning file-type detector (milliseconds on CPU) used by Gmail and Drive to inspect unknown files.',
    note: 'Tiny footprint and great for cleaning or indexing mixed folders safely.',
    install: 'pip install magika',
  },
  {
    id: 15,
    name: 'OSV-Scanner',
    repo: 'google/osv-scanner',
    category: 'Security & Audit',
    status: 'recommended',
    reelNamed: false,
    desc: 'Google vulnerability scanner that checks package.json, requirements.txt, and lockfiles against the OSV database.',
    note: 'Great pre-push check before publishing prototypes to GitHub.',
    install: 'brew install osv-scanner',
  },
  {
    id: 16,
    name: 'Google zx',
    repo: 'google/zx',
    category: 'Workflow & Specs',
    status: 'skipped',
    reelNamed: false,
    desc: 'Write cleaner shell automation scripts in JavaScript/TypeScript instead of fragile bash.',
    note: 'Nice utility, though Python + zsh already cover most local automation.',
    install: 'npm install -g zx',
  },
  {
    id: 17,
    name: 'Agent Starter Pack',
    repo: 'GoogleCloudPlatform/agent-starter-pack',
    category: 'Agent Frameworks',
    status: 'skipped',
    reelNamed: false,
    desc: 'Production templates for RAG, ReAct, and live multimodal agents with CI/CD and telemetry.',
    note: 'Heavier GCP enterprise template; skip unless deploying a full cloud backend.',
    install: 'uvx agent-starter-pack create my-agent',
  },
  {
    id: 18,
    name: 'Google TimesFM',
    repo: 'google-research/timesfm',
    category: 'Data & Cloud',
    status: 'skipped',
    reelNamed: false,
    desc: 'Pretrained time-series foundation model for forecasting financial, demand, and retail series.',
    note: 'Large model weights (>500 MB); only pull when needed for a forecasting project.',
    install: 'pip install timesfm',
  },
  {
    id: 19,
    name: 'Gemini CLI',
    repo: 'google-gemini/gemini-cli',
    category: 'Workflow & Specs',
    status: 'recommended',
    reelNamed: false,
    desc: 'Open-source terminal AI agent with native extension support, 1M context window, and built-in Google Search grounding.',
    note: 'Useful second-opinion CLI alongside Claude Code and Antigravity.',
    install: 'npm install -g @google/gemini-cli',
  },
  {
    id: 20,
    name: 'Google A2UI (Agent-to-UI)',
    repo: 'google/A2UI',
    category: 'UI & Design',
    status: 'recommended',
    reelNamed: false,
    desc: 'Declarative JSON UI protocol allowing agents to stream safe, native interactive widgets instead of raw HTML.',
    note: 'Worth watching for generative UI apps and agent dashboards.',
    install: 'git clone https://github.com/google/A2UI',
  },
];

const grid = document.getElementById('pluginGrid');
const statsBar = document.getElementById('statsBar');
const catFilters = document.getElementById('catFilters');
const searchInput = document.getElementById('searchInput');
const toastEl = document.getElementById('toast');

let activeCat = 'All';
let activeStatus = 'all';
let query = '';
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-shown'), 1900);
}

const categories = ['All', ...Array.from(new Set(PLUGINS.map((p) => p.category)))];
categories.forEach((cat) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `pill ${cat === 'All' ? 'is-active' : ''}`;
  b.textContent = cat;
  b.addEventListener('click', () => {
    activeCat = cat;
    catFilters.querySelectorAll('.pill').forEach((x) => x.classList.toggle('is-active', x === b));
    render();
  });
  catFilters.appendChild(b);
});

document.querySelectorAll('#statusFilters .pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeStatus = btn.dataset.status;
    document.querySelectorAll('#statusFilters .pill').forEach((x) => x.classList.toggle('is-active', x === btn));
    render();
  });
});

searchInput.addEventListener('input', () => {
  query = searchInput.value.trim().toLowerCase();
  render();
});

function renderStats() {
  const installed = PLUGINS.filter((p) => p.status === 'installed').length;
  const rec = PLUGINS.filter((p) => p.status === 'recommended').length;
  const skip = PLUGINS.filter((p) => p.status === 'skipped').length;
  statsBar.innerHTML = `
    <div class="stat-box"><strong>${PLUGINS.length}</strong><span>Audited tools</span></div>
    <div class="stat-box"><strong>${rec}</strong><span>Worth trying</span></div>
    <div class="stat-box"><strong>${installed}</strong><span>Already have</span></div>
    <div class="stat-box"><strong>${skip}</strong><span>Tested / skip</span></div>
  `;
}

function render() {
  const list = PLUGINS.filter((p) => {
    if (activeCat !== 'All' && p.category !== activeCat) return false;
    if (activeStatus !== 'all' && p.status !== activeStatus) return false;
    if (query) {
      const hay = `${p.name} ${p.repo} ${p.category} ${p.desc} ${p.note} ${p.install}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const labelMap = {
    installed: 'Already have',
    recommended: 'Worth trying',
    skipped: 'Tested / skip',
  };

  grid.innerHTML = '';
  list.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-top">
        <div>
          <span class="card-num">#${String(p.id).padStart(2, '0')} · ${p.category}${p.reelNamed ? ' · NAMED IN REEL' : ''}</span>
          <h2>${p.name}</h2>
        </div>
        <span class="tag ${p.status}">${labelMap[p.status]}</span>
      </div>
      <p class="desc">${p.desc}</p>
      <p class="why">${p.note}</p>
      <div class="cmd-row">
        <div class="cmd-box" title="${p.install}">${p.install}</div>
        <button class="btn copy-btn" type="button">Copy</button>
        <a class="btn" href="https://github.com/${p.repo}" target="_blank" rel="noopener">Repo</a>
      </div>
    `;
    card.querySelector('.copy-btn').addEventListener('click', () => {
      navigator.clipboard?.writeText(p.install).catch(() => {});
      showToast(`Copied install command for ${p.name}`);
    });
    grid.appendChild(card);
  });
}

renderStats();
render();
