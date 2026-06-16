const agents = [
  {
    name: 'Research Agent',
    description: 'Finds, compares, and summarizes information for decisions, market scans, and competitor research.',
    useCase: 'Researching competitors before a sales meeting or strategy session.',
    workflow: ['Define the question', 'Collect sources or notes', 'Summarize key findings', 'Compare options', 'Create a recommendation'],
    difficulty: 'Low',
    risk: 'Medium: sources and facts must be checked'
  },
  {
    name: 'Sales Agent',
    description: 'Drafts outreach, prepares call notes, qualifies leads, and turns sales conversations into follow-up tasks.',
    useCase: 'Writing first drafts of personalized outreach messages.',
    workflow: ['Define ideal customer', 'Add pain points', 'Draft message', 'Human edit', 'Send and track replies'],
    difficulty: 'Low',
    risk: 'Medium: avoid generic or inaccurate personalization'
  },
  {
    name: 'Customer Support Agent',
    description: 'Drafts replies, summarizes tickets, and helps support teams answer repeated customer questions faster.',
    useCase: 'Creating draft replies for repeated customer emails.',
    workflow: ['Receive question', 'AI drafts reply', 'Human reviews', 'Send answer', 'Log repeated issues'],
    difficulty: 'Low',
    risk: 'Medium: wrong answers can damage trust'
  },
  {
    name: 'Marketing Agent',
    description: 'Creates campaign ideas, content calendars, ad drafts, social posts, and email variations.',
    useCase: 'Planning one month of LinkedIn or newsletter content.',
    workflow: ['Choose audience', 'Choose topic', 'Generate ideas', 'Edit tone', 'Schedule content'],
    difficulty: 'Low',
    risk: 'Low: quality and brand voice still need review'
  },
  {
    name: 'Operations Agent',
    description: 'Turns messy processes into checklists, SOPs, onboarding docs, and improvement suggestions.',
    useCase: 'Documenting an internal process that only one person understands.',
    workflow: ['Describe process', 'AI structures steps', 'Team reviews', 'Add ownership', 'Publish SOP'],
    difficulty: 'Medium',
    risk: 'Low: mainly internal quality risk'
  },
  {
    name: 'Data Analysis Agent',
    description: 'Summarizes spreadsheets, identifies patterns, explains numbers, and creates management updates.',
    useCase: 'Creating a weekly performance summary from exported data.',
    workflow: ['Export data', 'Remove sensitive info', 'Ask for trends', 'Check numbers', 'Create report'],
    difficulty: 'Medium',
    risk: 'High: numbers and interpretations must be verified'
  },
  {
    name: 'Meeting Agent',
    description: 'Prepares agendas, summarizes notes, extracts decisions, and creates follow-up task lists.',
    useCase: 'Turning meeting notes into actions and owners.',
    workflow: ['Add notes', 'Extract decisions', 'Assign tasks', 'Set deadlines', 'Share summary'],
    difficulty: 'Low',
    risk: 'Low: check sensitive meeting information'
  },
  {
    name: 'HR Agent',
    description: 'Drafts job posts, onboarding plans, interview questions, policy drafts, and training material.',
    useCase: 'Creating a first draft of an onboarding plan.',
    workflow: ['Define role', 'List responsibilities', 'Draft onboarding plan', 'Manager reviews', 'Improve with feedback'],
    difficulty: 'Medium',
    risk: 'High: avoid biased, unfair, or legally risky outputs'
  }
];

const recommendations = {
  Sales: {
    agent: 'Sales Agent',
    workflow: 'Create personalized outreach drafts for a specific customer segment.',
    prompt: 'Act as a B2B sales assistant. Draft three short outreach emails for [target customer] who struggles with [pain point]. Keep the tone helpful, specific, and non-pushy.',
    risk: 'Review personalization carefully. Do not invent facts about the prospect.'
  },
  Marketing: {
    agent: 'Marketing Agent',
    workflow: 'Create a four-week content calendar from one business theme.',
    prompt: 'Create a four-week LinkedIn content calendar for a company that helps [audience] solve [problem]. Include post topic, hook, format, and call to action.',
    risk: 'Edit for brand voice and avoid exaggerated claims.'
  },
  Operations: {
    agent: 'Operations Agent',
    workflow: 'Turn a repeated internal task into a simple SOP.',
    prompt: 'Turn this messy process description into a clear SOP with steps, owner, inputs, outputs, quality checks, and common mistakes.',
    risk: 'Have the person who owns the process review the final SOP.'
  },
  Finance: {
    agent: 'Data Analysis Agent',
    workflow: 'Summarize weekly revenue, cost, and cash-flow notes.',
    prompt: 'Summarize this weekly finance update. Identify trends, risks, unusual changes, and three questions management should ask.',
    risk: 'Never rely on AI alone for financial decisions. Verify every number.'
  },
  'Customer service': {
    agent: 'Customer Support Agent',
    workflow: 'Draft replies to repeated customer questions.',
    prompt: 'Summarize this customer email and draft a helpful reply using our policy: [paste policy]. Keep it clear, friendly, and honest.',
    risk: 'Use human review before sending customer-facing replies.'
  },
  Management: {
    agent: 'Meeting Agent',
    workflow: 'Turn meeting notes into decisions, tasks, owners, and deadlines.',
    prompt: 'Turn these meeting notes into a management summary with decisions, open questions, tasks, owners, and deadlines.',
    risk: 'Check that decisions and responsibilities are not misrepresented.'
  },
  HR: {
    agent: 'HR Agent',
    workflow: 'Draft onboarding material for a new employee.',
    prompt: 'Create a 30-day onboarding plan for a new [role]. Include learning goals, meetings, tasks, and success criteria.',
    risk: 'Review for fairness, accuracy, and local legal requirements.'
  }
};

const prompts = [
  ['Research summary', 'Summarize the key points from this material. Separate facts, assumptions, risks, and recommended next steps.'],
  ['Customer reply', 'Draft a helpful customer reply to this message. Use a calm professional tone and list anything a human must verify before sending.'],
  ['Sales outreach', 'Write three short outreach messages for this target customer. Make each version specific, useful, and not too salesy.'],
  ['SOP builder', 'Turn this process into a step-by-step SOP with owner, inputs, outputs, quality checks, and mistakes to avoid.'],
  ['Meeting summary', 'Turn these meeting notes into decisions, action items, owners, deadlines, and unresolved questions.'],
  ['Weekly report', 'Create a weekly management update from this information. Include wins, problems, metrics, risks, and next actions.']
];

function renderAgents() {
  const container = document.getElementById('agentCards');
  container.innerHTML = agents.map(agent => `
    <article class="agent-card">
      <h3>${agent.name}</h3>
      <p>${agent.description}</p>
      <ul class="card-list">
        <li><strong>Best first use:</strong> ${agent.useCase}</li>
        <li><strong>Workflow:</strong> ${agent.workflow.join(' → ')}</li>
      </ul>
      <div class="meta">
        <span class="badge">Difficulty: ${agent.difficulty}</span>
        <span class="badge">${agent.risk}</span>
      </div>
    </article>
  `).join('');
}

function renderWorkflowButtons() {
  const container = document.getElementById('workflowButtons');
  container.innerHTML = Object.keys(recommendations).map(area => `
    <button class="finder-button" type="button" data-area="${area}">${area}</button>
  `).join('');

  container.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    document.querySelectorAll('.finder-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const data = recommendations[button.dataset.area];
    document.getElementById('recommendation').innerHTML = `
      <p class="eyebrow">Recommended starting point</p>
      <h3>${data.agent}</h3>
      <p><strong>Workflow:</strong> ${data.workflow}</p>
      <p><strong>Starter prompt:</strong></p>
      <p>${data.prompt}</p>
      <p><strong>Risk note:</strong> ${data.risk}</p>
    `;
  });
}

function renderPrompts() {
  const container = document.getElementById('promptGrid');
  container.innerHTML = prompts.map(([title, prompt]) => `
    <article class="prompt-card">
      <h3>${title}</h3>
      <code>${prompt}</code>
    </article>
  `).join('');
}

function setupMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

renderAgents();
renderWorkflowButtons();
renderPrompts();
setupMenu();
