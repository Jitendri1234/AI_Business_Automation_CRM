// B2B Academia CRM Core Application Logic

// 1. State Management Initialize
let state = {
  salesOwners: [],
  leads: [],
  tasks: [],
  logs: []
};

// Load state from localStorage or initialize with Mock Data
function initStore() {
  const savedState = localStorage.getItem('academia_crm_state');
  if (savedState) {
    try {
      state = JSON.parse(savedState);
    } catch (e) {
      console.error("Failed to parse localStorage, resetting to mock data.", e);
      state = JSON.parse(JSON.stringify(INITIAL_MOCK_DATA));
      saveState();
    }
  } else {
    // Hydrate with Mock Data
    state = JSON.parse(JSON.stringify(INITIAL_MOCK_DATA));
    saveState();
  }
}

function saveState() {
  localStorage.setItem('academia_crm_state', JSON.stringify(state));
}

// 2. AI Intelligence Simulator Engine
function simulateAIIntelligence(lead) {
  // Compute priority score
  let score = 30; // base score
  
  // Student Strength multiplier
  const size = parseInt(lead.studentStrength) || 0;
  if (size > 15000) score += 35;
  else if (size > 5000) score += 25;
  else if (size > 2000) score += 15;
  else score += 5;
  
  // Institution Type weights
  if (lead.type.includes("Deemed") || lead.type.includes("Premium") || lead.type.includes("Ivy")) score += 20;
  else if (lead.type.includes("Private")) score += 15;
  else if (lead.type.includes("Government")) score += 10;
  
  // Program Interest alignment
  if (lead.programInterest.includes("AI & ML") || lead.programInterest.includes("Artificial")) score += 15;
  else if (lead.programInterest.includes("Cloud") || lead.programInterest.includes("Full-Stack")) score += 10;
  else score += 5;

  // Source alignment
  if (lead.source.includes("Referral") || lead.source.includes("Form")) score += 10;
  else if (lead.source.includes("Summit")) score += 8;
  
  // Cap score at 100
  score = Math.min(score, 100);
  
  // Priority Level tag
  let priority = "Low";
  if (score >= 75) priority = "High";
  else if (score >= 50) priority = "Medium";
  
  // Next Best Action generator
  let nextBestAction = "";
  if (lead.status === "New Lead") {
    nextBestAction = `Send AI-generated personalized email to ${lead.contactName} focusing on ${lead.programInterest} for ${lead.type}.`;
  } else if (lead.status === "Contacted") {
    nextBestAction = `Follow up via phone (${lead.phone}) to schedule a 20-minute curriculum alignment video call.`;
  } else if (lead.status === "Meeting Scheduled") {
    nextBestAction = `Prepare a technical deck highlighting labs, sandboxes, and student outcomes for ${lead.name}.`;
  } else if (lead.status === "Proposal Sent") {
    nextBestAction = `Check in with ${lead.contactName} to confirm receipt of proposal and offer a faculty walkthrough webinar.`;
  } else if (lead.status === "Negotiation") {
    nextBestAction = `Submit tier-based discounts (e.g. 10% waiver for >500 students) to align with VC's commercial targets.`;
  } else if (lead.status === "Closed") {
    nextBestAction = "Kickoff implementation! Sync with delivery manager to schedule class roster distribution.";
  }
  
  // Priority Explanation generator
  const explanation = `${lead.name} exhibits a Priority Score of ${score}% due to its student reach of ${size.toLocaleString()} students, high alignment with our ${lead.programInterest} courses, and contact level (${lead.contactName}, ${lead.contactTitle || 'Representative'}).`;

  // Personalized Outreach message template
  const owner = lead.salesOwner || "Diana Prince";
  const outreachMessage = `Dear ${lead.contactName},\n\nI hope this message finds you well. I am reaching out to explore a partnership between our technical training wing and ${lead.name} to deliver hands-on technical initiatives in ${lead.programInterest}.\n\nGiven your student strength of ${size.toLocaleString()} and your focus as a premier ${lead.type}, equipping your students with practical, industry-aligned skillsets is a key differentiator for placement success.\n\nWe recently partnered with VIT Vellore, achieving a 94% curriculum satisfaction rate. I would love to share a custom syllabus outline structured for your semester timelines. Do you have 10 minutes for a brief call next Tuesday at 3:00 PM?\n\nBest regards,\n${owner}\nAcademia Training Initiatives`;

  return {
    priorityScore: score,
    priorityExplanation: explanation,
    nextBestAction: nextBestAction,
    outreachMessage: outreachMessage
  };
}

// 3. Sales Automation Flow
function runLeadAutomation(lead) {
  // A. Auto Assign Owner based on Location or Type
  if (!lead.salesOwner) {
    if (lead.location.match(/(UP|Delhi|Noida|Jaipur|North)/i)) {
      lead.salesOwner = "Sarah Connor";
    } else if (lead.location.match(/(Mumbai|MH|Jaipur|Gujarat|West)/i)) {
      lead.salesOwner = "Alex Mercer";
    } else {
      lead.salesOwner = "Diana Prince";
    }
  }

  // B. AI intelligence Generation
  const aiData = simulateAIIntelligence(lead);
  lead.aiAnalysis = aiData;
  lead.priority = aiData.priorityScore >= 75 ? "High" : (aiData.priorityScore >= 50 ? "Medium" : "Low");
  
  // C. Schedule Automated Follow-up Task
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toISOString().split('T')[0];
  
  const newTask = {
    id: `task-${Date.now()}`,
    leadId: lead.id,
    leadName: lead.name,
    title: `AI Action: ${aiData.nextBestAction.substring(0, 50)}...`,
    dueDate: dateStr,
    status: "Pending",
    assignedTo: lead.salesOwner,
    notes: `AI Recommendation: ${aiData.nextBestAction}`
  };
  
  state.tasks.push(newTask);
  
  // D. Create Logs
  const logTimestamp = new Date().toISOString();
  state.logs.unshift({
    id: `log-${Date.now()}-1`,
    timestamp: logTimestamp,
    type: "System",
    leadName: lead.name,
    message: `Lead added. System assigned Sales Owner: ${lead.salesOwner} based on region/type rules.`
  });
  
  state.logs.unshift({
    id: `log-${Date.now()}-2`,
    timestamp: logTimestamp,
    type: "AI Engine",
    leadName: lead.name,
    message: `AI Lead priority generated: Score ${aiData.priorityScore}% (${lead.priority}). Next Best Action scheduled: "${aiData.nextBestAction.substring(0, 45)}..."`
  });
  
  saveState();
}

// 4. UI Rendering Functions

// Global Navigation Router
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove active from all nav items
      document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
      // Add active to current parent li
      link.parentElement.classList.add('active');
      
      const targetTab = link.getAttribute('data-tab');
      
      // Toggle tab views
      document.querySelectorAll('.tab-section').forEach(tab => {
        tab.classList.remove('active');
      });
      document.getElementById(`${targetTab}-tab`).classList.add('active');
      
      // Close split view when navigating away
      if (targetTab !== 'leads') {
        closeLeadDrawer();
      }
      
      // Trigger rendering for active tab
      renderTab(targetTab);
    });
  });
}

function renderTab(tabName) {
  if (tabName === 'dashboard') {
    renderDashboard();
  } else if (tabName === 'leads') {
    renderLeads();
  } else if (tabName === 'tasks') {
    renderTasks();
  } else if (tabName === 'logs') {
    renderLogs();
  }
}

// Toast Notification utility
function showToast(title, desc, type = "success") {
  const container = document.getElementById('toast-container');
  const toastId = `toast-${Date.now()}`;
  
  const toastHtml = `
    <div class="toast" id="${toastId}">
      <div class="toast-icon ${type}">
        ${type === 'success' ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:16px;height:16px"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>` : ''}
        ${type === 'info' ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:16px;height:16px"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.063.852l-.708 2.836a.75.75 0 001.063.852l.041-.028M12 9h.008v.008H12V9zm9 3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>` : ''}
        ${type === 'warning' ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:16px;height:16px"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>` : ''}
      </div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-desc">${desc}</div>
      </div>
    </div>
  `;
  
  container.insertAdjacentHTML('beforeend', toastHtml);
  
  // Set timeout to fade out and remove
  setTimeout(() => {
    const el = document.getElementById(toastId);
    if (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      setTimeout(() => el.remove(), 300);
    }
  }, 4000);
}

// A. RENDER DASHBOARD
function renderDashboard() {
  const leads = state.leads;
  
  // Compute metrics
  const totalCounted = leads.filter(l => l.status !== 'New Lead').length;
  const activeLeads = leads.filter(l => ['Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Negotiation'].includes(l.status)).length;
  const meetingsScheduled = leads.filter(l => l.status === 'Meeting Scheduled').length;
  const closedDeals = leads.filter(l => l.status === 'Closed').length;
  const conversionRate = leads.length > 0 ? Math.round((closedDeals / leads.length) * 100) : 0;
  
  // Update UI KPI Text values
  document.getElementById('kpi-total-contacted').innerText = totalCounted;
  document.getElementById('kpi-active-leads').innerText = activeLeads;
  document.getElementById('kpi-meetings-scheduled').innerText = meetingsScheduled;
  document.getElementById('kpi-conversion-rate').innerText = `${conversionRate}%`;

  // Draw Pipeline bars
  const stages = [
    { key: 'New Lead', label: 'New Lead', class: 'new' },
    { key: 'Contacted', label: 'Contacted', class: 'contacted' },
    { key: 'Meeting Scheduled', label: 'Meeting Scheduled', class: 'meeting' },
    { key: 'Proposal Sent', label: 'Proposal Sent', class: 'proposal' },
    { key: 'Negotiation', label: 'Negotiation', class: 'negotiation' },
    { key: 'Closed', label: 'Closed', class: 'closed' }
  ];
  
  const pipelineContainer = document.getElementById('pipeline-visualization');
  pipelineContainer.innerHTML = '';
  
  // Find max count of any stage to scale bars
  const stageCounts = stages.map(s => {
    return {
      stage: s,
      count: leads.filter(l => l.status === s.key).length
    };
  });
  const maxCount = Math.max(...stageCounts.map(sc => sc.count), 1);
  
  stageCounts.forEach(sc => {
    const percentage = (sc.count / maxCount) * 100;
    const stageHtml = `
      <div class="pipeline-stage">
        <div class="stage-label">${sc.stage.label}</div>
        <div class="stage-bar-outer">
          <div class="stage-bar-inner ${sc.stage.class}" style="width: ${percentage}%"></div>
        </div>
        <div class="stage-count">${sc.count}</div>
      </div>
    `;
    pipelineContainer.insertAdjacentHTML('beforeend', stageHtml);
  });

  // Render Program Interest Donut Chart
  // Count frequency of program interest categories
  const interestCounts = {};
  leads.forEach(l => {
    const interest = l.programInterest || 'Other';
    interestCounts[interest] = (interestCounts[interest] || 0) + 1;
  });
  
  const totalLeads = leads.length || 1;
  
  // Colors mapped to legend
  const interestColors = {
    'AI & ML Technical Training': '#8b5cf6', // purple
    'Full-Stack Web Dev Bootcamps': '#3b82f6', // blue
    'Cloud Computing Initiatives': '#ec4899', // pink
    'Faculty Development Workshops': '#fbbf24', // amber
    'Workshops': '#64748b' // slate
  };
  
  const defaultColors = ['#8b5cf6', '#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#64748b'];

  const legendContainer = document.getElementById('donut-chart-legend');
  legendContainer.innerHTML = '';
  
  // Build SVG Dashboard Donut segments
  let cumPercent = 0;
  const donutSvg = document.getElementById('donut-svg');
  // Clear previous segment paths
  donutSvg.innerHTML = '<circle class="donut-base" cx="65" cy="65" r="40"></circle>';
  
  let index = 0;
  for (const [interest, count] of Object.entries(interestCounts)) {
    const pct = count / totalLeads;
    const percentDisplay = Math.round(pct * 100);
    const color = interestColors[interest] || defaultColors[index % defaultColors.length];
    
    // Add Legend Entry
    const legendItemHtml = `
      <div class="legend-item">
        <div class="legend-dot" style="background-color: ${color}"></div>
        <span>${interest} (${count})</span>
      </div>
    `;
    legendContainer.insertAdjacentHTML('beforeend', legendItemHtml);
    
    // SVG Donut Circle segment calculations
    // Circumference = 2 * PI * r = 2 * 3.14159 * 40 = 251.3
    const c = 251.3;
    const strokeDash = pct * c;
    const strokeOffset = c - strokeDash + (cumPercent * c);
    
    const segment = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    segment.setAttribute("class", "donut-segment");
    segment.setAttribute("cx", "65");
    segment.setAttribute("cy", "65");
    segment.setAttribute("r", "40");
    segment.setAttribute("stroke", color);
    segment.setAttribute("stroke-dasharray", `${strokeDash} ${c - strokeDash}`);
    segment.setAttribute("stroke-dashoffset", -strokeOffset);
    donutSvg.appendChild(segment);
    
    cumPercent -= pct;
    index++;
  }
  
  // Center Text value
  document.getElementById('donut-center-value').innerText = leads.length;
}

// B. RENDER LEADS
let currentFilters = {
  search: '',
  status: 'All',
  priority: 'All'
};

function renderLeads() {
  const tableBody = document.getElementById('leads-table-body');
  tableBody.innerHTML = '';
  
  // Filter leads based on currentFilters
  const filteredLeads = state.leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
                          lead.location.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
                          lead.contactName.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
                          lead.email.toLowerCase().includes(currentFilters.search.toLowerCase());
                          
    const matchesStatus = currentFilters.status === 'All' || lead.status === currentFilters.status;
    const matchesPriority = currentFilters.priority === 'All' || lead.priority === currentFilters.priority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });
  
  if (filteredLeads.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 2rem;">No matching leads found.</td></tr>`;
    return;
  }
  
  filteredLeads.forEach(lead => {
    const statusClass = lead.status.toLowerCase().replace(/\s+/g, '-');
    const priorityClass = lead.priority.toLowerCase();
    
    const row = document.createElement('tr');
    row.setAttribute('data-id', lead.id);
    row.id = `row-${lead.id}`;
    
    row.innerHTML = `
      <td>
        <div class="institution-cell">
          <span class="institution-name">${lead.name}</span>
          <span class="institution-loc">${lead.location}</span>
        </div>
      </td>
      <td>${lead.type}</td>
      <td>
        <div class="contact-cell">
          <span class="contact-name">${lead.contactName}</span>
          <span class="contact-email">${lead.email}</span>
        </div>
      </td>
      <td>${parseInt(lead.studentStrength).toLocaleString()}</td>
      <td>
        <span class="badge badge-status-${statusClass}">${lead.status}</span>
      </td>
      <td>
        <span class="badge badge-priority-${priorityClass}">${lead.priority}</span>
      </td>
      <td>
        <select class="select-custom status-row-select" data-id="${lead.id}" style="padding: 0.35rem 1.75rem 0.35rem 0.5rem; font-size: 0.8rem;">
          <option value="New Lead" ${lead.status === 'New Lead' ? 'selected' : ''}>New Lead</option>
          <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
          <option value="Meeting Scheduled" ${lead.status === 'Meeting Scheduled' ? 'selected' : ''}>Meeting Scheduled</option>
          <option value="Proposal Sent" ${lead.status === 'Proposal Sent' ? 'selected' : ''}>Proposal Sent</option>
          <option value="Negotiation" ${lead.status === 'Negotiation' ? 'selected' : ''}>Negotiation</option>
          <option value="Closed" ${lead.status === 'Closed' ? 'selected' : ''}>Closed</option>
        </select>
      </td>
    `;
    
    // Row Click handler (excluding status selector changes)
    row.addEventListener('click', (e) => {
      if (e.target.classList.contains('status-row-select')) return;
      openLeadDrawer(lead.id);
    });
    
    tableBody.appendChild(row);
  });
  
  // Attach status change events
  document.querySelectorAll('.status-row-select').forEach(select => {
    select.addEventListener('change', (e) => {
      const id = e.target.getAttribute('data-id');
      const newStatus = e.target.value;
      updateLeadStatus(id, newStatus);
    });
  });
}

// Open Detail Drawer Side panel
let selectedLeadId = null;

function openLeadDrawer(leadId) {
  selectedLeadId = leadId;
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;
  
  // Highlight row in table
  document.querySelectorAll('#leads-table-body tr').forEach(row => {
    row.classList.remove('selected');
  });
  const rowEl = document.getElementById(`row-${leadId}`);
  if (rowEl) rowEl.classList.add('selected');
  
  // Open Split Pane View
  document.getElementById('leads-split-view').classList.add('panel-open');
  const drawer = document.getElementById('detail-drawer');
  drawer.classList.add('active');
  
  // Populate Drawer Lead Details
  document.getElementById('drawer-lead-name').innerText = lead.name;
  document.getElementById('drawer-lead-type').innerText = lead.type;
  
  // Badges
  const statusClass = lead.status.toLowerCase().replace(/\s+/g, '-');
  const priorityClass = lead.priority.toLowerCase();
  
  document.getElementById('drawer-lead-status-badge').className = `badge badge-status-${statusClass}`;
  document.getElementById('drawer-lead-status-badge').innerText = lead.status;
  
  document.getElementById('drawer-lead-priority-badge').className = `badge badge-priority-${priorityClass}`;
  document.getElementById('drawer-lead-priority-badge').innerText = lead.priority;
  
  // Meta grid details
  document.getElementById('lbl-location').innerText = lead.location;
  document.getElementById('lbl-contact').innerText = `${lead.contactName} (${lead.contactTitle || 'Primary'})`;
  document.getElementById('lbl-email').innerText = lead.email;
  document.getElementById('lbl-phone').innerText = lead.phone;
  document.getElementById('lbl-strength').innerText = parseInt(lead.studentStrength).toLocaleString();
  document.getElementById('lbl-interest').innerText = lead.programInterest;
  document.getElementById('lbl-source').innerText = lead.source;
  document.getElementById('lbl-owner').innerText = lead.salesOwner || 'Unassigned';
  document.getElementById('lbl-notes').innerText = lead.notes || 'No historical notes.';
  
  // AI Intelligence Panel hydration
  const ai = lead.aiAnalysis || simulateAIIntelligence(lead);
  
  // Score Dial SVG
  const score = ai.priorityScore || 50;
  document.getElementById('drawer-ai-score-number').innerText = score;
  
  // Circumference of score circle = 2 * PI * r = 2 * 3.14159 * 28 = 175.9
  const c = 175.9;
  const strokeDash = (score / 100) * c;
  const circleFill = document.getElementById('priority-circle-fill');
  circleFill.setAttribute("stroke-dasharray", `${strokeDash} ${c - strokeDash}`);
  
  // Set Dial stroke color
  if (score >= 75) circleFill.style.stroke = "var(--priority-high)";
  else if (score >= 50) circleFill.style.stroke = "var(--priority-medium)";
  else circleFill.style.stroke = "var(--priority-low)";
  
  document.getElementById('drawer-ai-explanation').innerText = ai.priorityExplanation;
  document.getElementById('drawer-ai-action').innerText = ai.nextBestAction;
  
  // Outreach Message Copy
  const emailArea = document.getElementById('drawer-ai-outreach');
  emailArea.value = ai.outreachMessage;
  
  // Render Lead History Timeline (activities)
  renderLeadHistory(lead);
}

function closeLeadDrawer() {
  selectedLeadId = null;
  document.getElementById('leads-split-view').classList.remove('panel-open');
  document.getElementById('detail-drawer').classList.remove('active');
  document.querySelectorAll('#leads-table-body tr').forEach(row => {
    row.classList.remove('selected');
  });
}

function renderLeadHistory(lead) {
  const container = document.getElementById('drawer-lead-timeline');
  container.innerHTML = '';
  
  // Filter activities for this lead
  const leadLogs = state.logs.filter(l => l.leadName === lead.name);
  
  if (leadLogs.length === 0) {
    container.innerHTML = `<div style="font-size:0.8rem;color:var(--text-muted);">No activity recorded.</div>`;
    return;
  }
  
  leadLogs.forEach(log => {
    const formattedTime = new Date(log.timestamp).toLocaleString();
    let typeClass = 'system';
    if (log.type === 'AI Engine') typeClass = 'ai';
    if (log.type === 'Status Change') typeClass = 'status';
    
    const itemHtml = `
      <div class="timeline-item">
        <div class="timeline-dot ${typeClass}"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-title">${log.type}</span>
            <span class="timeline-time">${formattedTime}</span>
          </div>
          <div class="timeline-message">${log.message}</div>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', itemHtml);
  });
}

// Update Lead Status & Trigger automation logs
function updateLeadStatus(leadId, newStatus) {
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;
  
  const oldStatus = lead.status;
  if (oldStatus === newStatus) return;
  
  lead.status = newStatus;
  
  // Re-run AI analysis recommendations based on new status
  const aiData = simulateAIIntelligence(lead);
  lead.aiAnalysis = aiData;
  
  // Log change
  const logTimestamp = new Date().toISOString();
  state.logs.unshift({
    id: `log-${Date.now()}-status`,
    timestamp: logTimestamp,
    type: "Status Change",
    leadName: lead.name,
    message: `Status updated from '${oldStatus}' to '${newStatus}' by sales owner.`
  });
  
  // Create follow-up tasks depending on new stage
  let taskTitle = "";
  if (newStatus === "Meeting Scheduled") {
    taskTitle = `Prepare syllabus slide deck & custom proposal`;
  } else if (newStatus === "Proposal Sent") {
    taskTitle = `Follow up on VC budget approval details`;
  } else if (newStatus === "Negotiation") {
    taskTitle = `Revise commercial tiers & signoff agreement`;
  } else if (newStatus === "Closed") {
    taskTitle = `Deliver operations handbook & list roster`;
  }
  
  if (taskTitle) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    const dateStr = tomorrow.toISOString().split('T')[0];
    
    state.tasks.push({
      id: `task-${Date.now()}-automation`,
      leadId: lead.id,
      leadName: lead.name,
      title: taskTitle,
      dueDate: dateStr,
      status: "Pending",
      assignedTo: lead.salesOwner || "Diana Prince",
      notes: `Automated task created in response to pipeline advancement to '${newStatus}'.`
    });
    
    state.logs.unshift({
      id: `log-${Date.now()}-auto-task`,
      timestamp: logTimestamp,
      type: "System",
      leadName: lead.name,
      message: `Status automation triggered: Created follow-up task "${taskTitle}" assigned to ${lead.salesOwner || 'Diana Prince'}.`
    });
  }
  
  saveState();
  
  // If drawer is open, re-render drawer content
  if (selectedLeadId === leadId) {
    openLeadDrawer(leadId);
  }
  
  // Render views
  renderLeads();
  showToast("Lead Status Updated", `${lead.name} moved to '${newStatus}'`, "info");
}

// C. RENDER TASKS
function renderTasks() {
  const listContainer = document.getElementById('tasks-list-container');
  listContainer.innerHTML = '';
  
  // Sort: Pending first, then due date
  const sortedTasks = [...state.tasks].sort((a, b) => {
    if (a.status === b.status) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return a.status === 'Pending' ? -1 : 1;
  });
  
  if (sortedTasks.length === 0) {
    listContainer.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:2rem;">No follow-up tasks currently listed.</div>`;
    return;
  }
  
  sortedTasks.forEach(task => {
    const isCompleted = task.status === 'Completed';
    const isPastDue = new Date(task.dueDate) < new Date(new Date().toISOString().split('T')[0]) && !isCompleted;
    
    const taskHtml = `
      <div class="task-item ${isCompleted ? 'completed' : ''}" id="task-item-${task.id}">
        <div class="task-checkbox-container">
          <div class="task-checkbox ${isCompleted ? 'checked' : ''}" data-id="${task.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div class="task-info-block">
            <div class="task-title-text">${task.title}</div>
            <div class="task-meta-text">
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:12px;height:12px"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21h10.5V6.75H6.75V21zm4.5-9.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75" /></svg>
                ${task.leadName}
              </span>
              <span style="${isPastDue ? 'color: var(--rose); font-weight: 600;' : ''}">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:12px;height:12px"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                Due: ${task.dueDate} ${isPastDue ? '(OVERDUE)' : ''}
              </span>
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:12px;height:12px"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                Owner: ${task.assignedTo}
              </span>
            </div>
          </div>
        </div>
        
        <div class="task-actions">
          <button class="btn btn-secondary btn-icon delete-task-btn" data-id="${task.id}" title="Remove Task">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="var(--rose)" style="width:16px;height:16px"><path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
          </button>
        </div>
      </div>
    `;
    listContainer.insertAdjacentHTML('beforeend', taskHtml);
  });
  
  // Attach task checkbox toggles
  document.querySelectorAll('.task-checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
      const taskId = cb.getAttribute('data-id');
      toggleTaskComplete(taskId);
    });
  });

  // Attach task delete buttons
  document.querySelectorAll('.delete-task-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const taskId = btn.getAttribute('data-id');
      deleteTask(taskId);
    });
  });
}

function toggleTaskComplete(taskId) {
  const task = state.tasks.find(t => t.id === taskId);
  if (!task) return;
  
  const isPending = task.status === 'Pending';
  task.status = isPending ? 'Completed' : 'Pending';
  
  // Create Log
  state.logs.unshift({
    id: `log-${Date.now()}-task-toggle`,
    timestamp: new Date().toISOString(),
    type: "System",
    leadName: task.leadName,
    message: `Follow-up task "${task.title}" marked as ${task.status === 'Completed' ? 'Completed' : 'Pending'}.`
  });
  
  saveState();
  renderTasks();
  
  // Check if lead drawer is open and update timeline
  const activeLead = state.leads.find(l => l.id === task.leadId);
  if (activeLead && selectedLeadId === activeLead.id) {
    renderLeadHistory(activeLead);
  }
  
  showToast("Task Status Updated", `Task marked as ${task.status.toLowerCase()}`, "success");
}

function deleteTask(taskId) {
  const taskIndex = state.tasks.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return;
  
  const task = state.tasks[taskIndex];
  state.tasks.splice(taskIndex, 1);
  
  saveState();
  renderTasks();
  showToast("Task Removed", `Task deleted successfully`, "info");
}

// D. RENDER LOGS
function renderLogs() {
  const timelineContainer = document.getElementById('logs-timeline-container');
  timelineContainer.innerHTML = '';
  
  if (state.logs.length === 0) {
    timelineContainer.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:2rem;">No system automation records.</div>`;
    return;
  }
  
  state.logs.forEach(log => {
    const formattedTime = new Date(log.timestamp).toLocaleString();
    let typeClass = 'system';
    if (log.type === 'AI Engine') typeClass = 'ai';
    if (log.type === 'Status Change') typeClass = 'status';
    
    const logHtml = `
      <div class="timeline-item">
        <div class="timeline-dot ${typeClass}"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-title">${log.type} <span style="color: var(--text-muted); font-weight: normal; margin-left: 0.5rem;">(${log.leadName})</span></span>
            <span class="timeline-time">${formattedTime}</span>
          </div>
          <div class="timeline-message">${log.message}</div>
        </div>
      </div>
    `;
    timelineContainer.insertAdjacentHTML('beforeend', logHtml);
  });
}

// 5. EVENT LISTENERS & MODAL HANDLERS
document.addEventListener('DOMContentLoaded', () => {
  // Init state store
  initStore();
  
  // Init side navigation tabs
  initNavigation();
  
  // Initial renders
  renderDashboard();
  renderLeads();
  renderTasks();
  renderLogs();
  
  // Lead Toolbar Filters hook
  const searchInput = document.getElementById('search-leads-input');
  const statusFilter = document.getElementById('filter-status-select');
  const priorityFilter = document.getElementById('filter-priority-select');
  
  const triggerFilters = () => {
    currentFilters.search = searchInput.value;
    currentFilters.status = statusFilter.value;
    currentFilters.priority = priorityFilter.value;
    renderLeads();
  };
  
  if (searchInput) searchInput.addEventListener('input', triggerFilters);
  if (statusFilter) statusFilter.addEventListener('change', triggerFilters);
  if (priorityFilter) priorityFilter.addEventListener('change', triggerFilters);
  
  // Drawer close trigger
  const drawerCloseBtn = document.getElementById('detail-drawer-close');
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeLeadDrawer);
  
  // Modal togglers
  const addLeadBtn = document.getElementById('btn-add-lead');
  const modalOverlay = document.getElementById('add-lead-modal-overlay');
  const modalCloseBtn = document.getElementById('add-lead-modal-close');
  const cancelLeadBtn = document.getElementById('btn-cancel-lead');
  const formAddLead = document.getElementById('form-add-lead');
  
  if (addLeadBtn) {
    addLeadBtn.addEventListener('click', () => {
      // Hydrate sales owners selection list in form
      const ownerSelect = document.getElementById('lead-owner');
      ownerSelect.innerHTML = '<option value="">Auto-Assign (AI Recommended)</option>';
      state.salesOwners.forEach(o => {
        ownerSelect.innerHTML += `<option value="${o.name}">${o.name}</option>`;
      });
      modalOverlay.classList.add('active');
    });
  }
  
  const closeModal = () => {
    modalOverlay.classList.remove('active');
    formAddLead.reset();
  };
  
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (cancelLeadBtn) cancelLeadBtn.addEventListener('click', closeModal);
  
  // Add Lead Form Submit logic
  if (formAddLead) {
    formAddLead.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const newLead = {
        id: `lead-${Date.now()}`,
        name: document.getElementById('lead-name').value,
        location: document.getElementById('lead-location').value,
        contactName: document.getElementById('lead-contact-name').value,
        contactTitle: document.getElementById('lead-contact-title').value || "Representative",
        email: document.getElementById('lead-email').value,
        phone: document.getElementById('lead-phone').value,
        type: document.getElementById('lead-type').value,
        studentStrength: parseInt(document.getElementById('lead-strength').value) || 0,
        programInterest: document.getElementById('lead-interest').value,
        source: document.getElementById('lead-source').value,
        status: "New Lead",
        priority: "Low", // Computed by AI automation below
        salesOwner: document.getElementById('lead-owner').value || null,
        createdAt: new Date().toISOString(),
        notes: document.getElementById('lead-notes').value || ""
      };
      
      // Inject lead into global array
      state.leads.unshift(newLead);
      
      // Trigger Automation: Owner Assignment, AI Insights calculations, Logs, Follow-ups
      runLeadAutomation(newLead);
      
      // Save and re-draw dashboards/leads
      saveState();
      
      closeModal();
      renderDashboard();
      renderLeads();
      
      showToast("Institution Lead Created", `${newLead.name} successfully registered. Automation running.`, "success");
    });
  }
  
  // Add Task Modal & logic
  const addTaskBtn = document.getElementById('btn-add-task');
  const taskModalOverlay = document.getElementById('add-task-modal-overlay');
  const taskModalClose = document.getElementById('add-task-modal-close');
  const cancelTaskBtn = document.getElementById('btn-cancel-task');
  const formAddTask = document.getElementById('form-add-task');
  
  if (addTaskBtn) {
    addTaskBtn.addEventListener('click', () => {
      // Hydrate lead selection
      const leadSelect = document.getElementById('task-lead-select');
      leadSelect.innerHTML = '';
      state.leads.forEach(l => {
        leadSelect.innerHTML += `<option value="${l.id}">${l.name}</option>`;
      });
      
      // Hydrate owner selection
      const ownerSelect = document.getElementById('task-owner-select');
      ownerSelect.innerHTML = '';
      state.salesOwners.forEach(o => {
        ownerSelect.innerHTML += `<option value="${o.name}">${o.name}</option>`;
      });
      
      // Pre-fill tomorrow's date
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      document.getElementById('task-due-date').value = tomorrow.toISOString().split('T')[0];
      
      taskModalOverlay.classList.add('active');
    });
  }
  
  const closeTaskModal = () => {
    taskModalOverlay.classList.remove('active');
    formAddTask.reset();
  };
  
  if (taskModalClose) taskModalClose.addEventListener('click', closeTaskModal);
  if (cancelTaskBtn) cancelTaskBtn.addEventListener('click', closeTaskModal);
  
  if (formAddTask) {
    formAddTask.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const leadId = document.getElementById('task-lead-select').value;
      const lead = state.leads.find(l => l.id === leadId);
      
      const newTask = {
        id: `task-${Date.now()}`,
        leadId: leadId,
        leadName: lead ? lead.name : "Unlinked Institution",
        title: document.getElementById('task-title').value,
        dueDate: document.getElementById('task-due-date').value,
        status: "Pending",
        assignedTo: document.getElementById('task-owner-select').value,
        notes: document.getElementById('task-notes').value || ""
      };
      
      state.tasks.push(newTask);
      
      // Log task manual creation
      state.logs.unshift({
        id: `log-${Date.now()}-manual-task`,
        timestamp: new Date().toISOString(),
        type: "System",
        leadName: newTask.leadName,
        message: `Manual follow-up task added: "${newTask.title}" assigned to ${newTask.assignedTo}.`
      });
      
      saveState();
      closeTaskModal();
      renderTasks();
      
      showToast("Follow-up Task Created", "Successfully scheduled.", "success");
    });
  }
  
  // Copy AI outreach copy clipboard hook
  const copyBtn = document.getElementById('btn-copy-outreach');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const textarea = document.getElementById('drawer-ai-outreach');
      textarea.select();
      navigator.clipboard.writeText(textarea.value)
        .then(() => {
          showToast("Copied to Clipboard", "AI outreach draft is ready to send.", "success");
        })
        .catch(err => {
          console.error("Could not copy outreach text", err);
          showToast("Copy Failed", "Please manually select and copy.", "warning");
        });
    });
  }
  
  // Simulated Send Outreach email button click
  const sendEmailBtn = document.getElementById('btn-send-outreach');
  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      if (!selectedLeadId) return;
      const lead = state.leads.find(l => l.id === selectedLeadId);
      if (!lead) return;
      
      // Log email delivery
      state.logs.unshift({
        id: `log-${Date.now()}-email-send`,
        timestamp: new Date().toISOString(),
        type: "Status Change",
        leadName: lead.name,
        message: `Personalized AI outreach email sent to ${lead.contactName} (${lead.email}) by ${lead.salesOwner || 'Sales Representative'}.`
      });
      
      // Auto advance status to "Contacted" if it was "New Lead"
      if (lead.status === "New Lead") {
        updateLeadStatus(lead.id, "Contacted");
      } else {
        saveState();
        openLeadDrawer(lead.id); // Refresh history list
      }
      
      showToast("Email Outreach Dispatched", `Message delivered to ${lead.email}`, "success");
    });
  }
});
