const jobs = [
  {
    id: 1,
    title: "Forward Security Director",
    company: "Lim and Tan Co",
    location: "Singapore, Central",
    category: "Hotels & Tourism",
    type: "Full time",
    salaryMin: 40000,
    salaryMax: 42000,
    postedMinutesAgo: 10,
    experience: "5 Years",
    degree: "Preferred",
    description: "You will manage the security detail and check in for VIP at Orchard Central Hotels.",
    responsibilities: [
      "Provide seamless support for VIP team and coordinate local security detail.",
      "Review incident response plans with operations managers.",
      "Monitor day-to-day hotel access and escalation coverage."
    ],
    skills: ["Attention to detail."],
    tags: ["Full time", "AI Verify Registered Recruiter"],
    verified: true
  },
  {
    id: 2,
    title: "Regional Creative Facilitator",
    company: "Wisozk - Becker Co",
    location: "Singapore, Central",
    category: "Media",
    type: "Part time",
    salaryMin: 28000,
    salaryMax: 32000,
    postedMinutesAgo: 12,
    experience: "3 Years",
    degree: "Diploma",
    description: "Support regional campaign planning while helping teams produce stronger creative concepts and execution rhythms.",
    responsibilities: [
      "Translate briefs into workshop-ready creative direction.",
      "Coordinate campaign reviews across regional teams.",
      "Prepare presentation materials and visual summaries."
    ],
    skills: ["Creative direction.", "Campaign planning."],
    tags: ["Part time", "Creative"],
    verified: false
  },
  {
    id: 3,
    title: "Internal Integration Planner",
    company: "Mraz, Quigley and Feest Inc.",
    location: "Singapore, Central",
    category: "Construction",
    type: "Full time",
    salaryMin: 48000,
    salaryMax: 50000,
    postedMinutesAgo: 15,
    experience: "4 Years",
    degree: "Bachelor",
    description: "Coordinate internal planning milestones and align stakeholders around timelines, dependencies, and risk handling.",
    responsibilities: [
      "Track planning dependencies between internal departments.",
      "Maintain clear documentation for integration checkpoints.",
      "Escalate scheduling risks before launch."
    ],
    skills: ["Planning.", "Documentation."],
    tags: ["Full time", "Planning"],
    verified: true
  },
  {
    id: 4,
    title: "District Intranet Director",
    company: "VonRueden - Weber Co",
    location: "Singapore, Central",
    category: "Commerce",
    type: "Full time",
    salaryMin: 42000,
    salaryMax: 48000,
    postedMinutesAgo: 24,
    experience: "5 Years",
    degree: "Bachelor",
    description: "Own internal digital communication systems and improve the reliability of intranet publishing workflows.",
    responsibilities: [
      "Improve internal information architecture and governance.",
      "Define publishing standards for district teams.",
      "Measure platform adoption and engagement."
    ],
    skills: ["Content systems.", "Leadership."],
    tags: ["Full time", "Operations"],
    verified: false
  },
  {
    id: 5,
    title: "Corporate Tactics Facilitator",
    company: "Comter Turner and Kerluke Inc.",
    location: "Singapore, Central",
    category: "Commerce",
    type: "Contract",
    salaryMin: 30000,
    salaryMax: 40000,
    postedMinutesAgo: 26,
    experience: "2 Years",
    degree: "Diploma",
    description: "Facilitate team planning sessions and support operational execution with clear tactical coordination.",
    responsibilities: [
      "Run tactical planning workshops.",
      "Document key action items after reviews.",
      "Support managers with coordination follow-ups."
    ],
    skills: ["Facilitation.", "Communication."],
    tags: ["Contract", "Operations"],
    verified: true
  },
  {
    id: 6,
    title: "Forward Accounts Consultant",
    company: "Mills Group",
    location: "Singapore, Central",
    category: "Financial Services",
    type: "Full time",
    salaryMin: 45000,
    salaryMax: 48000,
    postedMinutesAgo: 30,
    experience: "3 Years",
    degree: "Bachelor",
    description: "Guide account performance reviews and improve the quality of financial reporting handoffs with clients.",
    responsibilities: [
      "Prepare client-facing financial summaries.",
      "Review recurring account issues and trends.",
      "Coordinate reporting timelines with internal teams."
    ],
    skills: ["Reporting.", "Client advisory."],
    tags: ["Full time", "Finance"],
    verified: true
  }
];

const state = {
  search: "",
  location: "all",
  categories: new Set(),
  types: new Set(),
  maxSalary: 120000,
  sort: "latest",
  selectedJobId: null,
  view: "list",
  returnView: "list"
};

const filterSections = {
  categories: ["Commerce", "Telecommunications", "Hotels & Tourism", "Education", "Financial Services"],
  types: ["Full time", "Part time", "Freelance", "Seasonal", "Fixed-Price"],
  levels: ["No-experience", "Fresher", "Intermediate", "Expert"],
  dates: ["All", "Last Hour", "Last 24 Hours", "Last 7 Days", "Last 30 Days"]
};

const app = document.getElementById("app");
const elements = {};

function money(value) {
  return `$${value.toLocaleString()}`;
}

function iconMarkup(name) {
  return `<span class="meta-icon meta-icon--${name}" aria-hidden="true"></span>`;
}

function getSelectedJob() {
  return jobs.find(job => job.id === state.selectedJobId) ?? null;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function getFilteredJobs() {
  return jobs
    .filter(job => {
      const searchMatch =
        state.search === "" ||
        `${job.title} ${job.company}`.toLowerCase().includes(state.search.toLowerCase());
      const locationMatch = state.location === "all" || job.location === state.location;
      const categoryMatch = state.categories.size === 0 || state.categories.has(job.category);
      const typeMatch = state.types.size === 0 || state.types.has(job.type);
      const salaryMatch = job.salaryMax <= state.maxSalary;
      return searchMatch && locationMatch && categoryMatch && typeMatch && salaryMatch;
    })
    .sort((a, b) => {
      if (state.sort === "salary-high") return b.salaryMax - a.salaryMax;
      if (state.sort === "salary-low") return a.salaryMin - b.salaryMin;
      if (state.sort === "company") return a.company.localeCompare(b.company);
      return a.postedMinutesAgo - b.postedMinutesAgo;
    });
}

function mountShell() {
  app.innerHTML = `
    <div class="app-shell">
      <div id="mainView"></div>
      <div id="toast" class="toast" role="status" aria-live="polite"></div>
    </div>
  `;
}

function renderListView() {
  const filteredJobs = getFilteredJobs();

  document.getElementById("mainView").innerHTML = `
    <div class="jobs-page">
      <aside class="sidebar">
        <div class="filter-panel">
          <div class="filter-field">
            <label for="searchInput">Search by Job Title</label>
            <div class="input-shell">
              <span class="input-icon input-icon--search" aria-hidden="true"></span>
              <input id="searchInput" type="search" placeholder="Job title or company" value="${escapeHtml(state.search)}" />
            </div>
          </div>

          <div class="filter-field">
            <label for="locationFilter">Location</label>
            <div class="input-shell">
              <span class="input-icon input-icon--pin" aria-hidden="true"></span>
              <select id="locationFilter"></select>
            </div>
          </div>

          <div class="filter-group">
            <h3>Category</h3>
            <div id="categoryFilters" class="filter-options"></div>
            <button class="show-more-button" type="button">Show More</button>
          </div>

          <div class="filter-group">
            <h3>Job Type</h3>
            <div id="typeFilters" class="filter-options"></div>
          </div>

          <div class="filter-group">
            <h3>Experience Level</h3>
            <div class="filter-options" id="levelFilters"></div>
          </div>

          <div class="filter-group">
            <h3>Date Posted</h3>
            <div class="filter-options" id="dateFilters"></div>
          </div>

          <div class="filter-group">
            <div class="filter-group__row">
              <h3>Salary</h3>
              <span id="salaryValue">$0 - $${Math.round(state.maxSalary / 1000)}k</span>
            </div>
            <input id="salaryFilter" type="range" min="0" max="120000" step="5000" value="${state.maxSalary}" />
          </div>
        </div>
      </aside>

      <section class="results">
        <div class="results__top">
          <p>Showing ${filteredJobs.length ? 1 : 0}-${filteredJobs.length} of ${filteredJobs.length} results</p>
          <select id="sortSelect" class="sort-select" aria-label="Sort jobs">
            <option value="latest">Sort by latest</option>
            <option value="salary-high">Sort by highest salary</option>
            <option value="salary-low">Sort by lowest salary</option>
            <option value="company">Sort by company</option>
          </select>
        </div>
        <div id="jobList" class="job-list"></div>
      </section>
    </div>
  `;

  captureListElements();
  populateLocationSelect();
  renderStaticFilters();
  elements.sortSelect.value = state.sort;
  renderJobs(filteredJobs);
  attachListEvents();
}

function renderDetailView(job) {
  document.getElementById("mainView").innerHTML = `
    <div class="detail-page">
      <div class="detail-page__top">
        <button id="backToJobs" class="back-link" type="button">&larr; Back to jobs</button>
      </div>

      <div class="detail-layout">
        <section class="detail-main">
          <div class="detail-header">
            <div class="job-card__logo detail-logo" aria-hidden="true"></div>
            <div>
              <div class="job-card__topline">
                <span class="job-card__badge">${job.postedMinutesAgo} min ago</span>
                ${
                  job.verified
                    ? `<button id="openVerifyFromDetail" class="verified-pill verified-pill--button" type="button">AI Verify Registered Recruiter</button>`
                    : ""
                }
              </div>
              <h1>${job.title}</h1>
              <p class="detail-company">${job.company}</p>
              ${
                job.verified
                  ? `<div class="detail-verified">Click to find out more</div>`
                  : ""
              }
            </div>
          </div>

          <div class="detail-meta-row">
            <span>${iconMarkup("briefcase")}${job.category}</span>
            <span>${iconMarkup("clock")}${job.type}</span>
            <span>${iconMarkup("wallet")}${money(job.salaryMin)}-${money(job.salaryMax)}</span>
            <span>${iconMarkup("pin")}${job.location}</span>
          </div>

          <section class="detail-section">
            <h2>Job Description</h2>
            <p>${job.description}</p>
          </section>

          <section class="detail-section">
            <h2>Key Responsibilities</h2>
            <ul class="check-list">
              ${job.responsibilities.map(item => `<li>${item}</li>`).join("")}
            </ul>
          </section>

          <section class="detail-section">
            <h2>Professional Skills</h2>
            <ul class="check-list">
              ${job.skills.map(skill => `<li>${skill}</li>`).join("")}
            </ul>
          </section>

          <section class="detail-section">
            <h2>Tags</h2>
            <div class="tag-list">
              ${job.tags
                .map(tag => `<span class="tag-pill${tag.includes("AI Verify") ? " tag-pill--verified" : ""}">${tag}</span>`)
                .join("")}
            </div>
          </section>

          <section class="share-row">
            <span>Share Job:</span>
            <span class="share-icon">f</span>
            <span class="share-icon">X</span>
            <span class="share-icon">in</span>
          </section>
        </section>

        <aside class="detail-side">
          <button class="apply-button" type="button">Apply Job</button>

          <div class="overview-card">
            <h3>Job Overview</h3>
            <div class="overview-list">
              <div><span class="overview-bullet"></span><div><strong>Job Title</strong><small>${job.title}</small></div></div>
              <div><span class="overview-bullet"></span><div><strong>Job Type</strong><small>${job.type}</small></div></div>
              <div><span class="overview-bullet"></span><div><strong>Category</strong><small>${job.category}</small></div></div>
              <div><span class="overview-bullet"></span><div><strong>Experience</strong><small>${job.experience}</small></div></div>
              <div><span class="overview-bullet"></span><div><strong>Degree</strong><small>${job.degree}</small></div></div>
              <div><span class="overview-bullet"></span><div><strong>Offered Salary</strong><small>${money(job.salaryMin)}-${money(job.salaryMax)}</small></div></div>
              <div><span class="overview-bullet"></span><div><strong>Location</strong><small>${job.location}</small></div></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  document.getElementById("backToJobs")?.addEventListener("click", () => {
    state.view = "list";
    render();
  });

  document.getElementById("openVerifyFromDetail")?.addEventListener("click", () => {
    state.returnView = "detail";
    state.view = "verify";
    render();
  });

  document.querySelector(".apply-button")?.addEventListener("click", () => {
    showToast(`Prototype only: "${job.title}" is not connected to an application backend.`);
  });
}

function renderVerifyView() {
  const job = getSelectedJob();
  const recruiterName = job?.company ?? "this recruiter";

  document.getElementById("mainView").innerHTML = `
    <div class="verify-page">
      <div class="verify-page__top">
        <button id="backFromVerify" class="back-link" type="button">&larr; Back</button>
      </div>

      <section class="verify-hero">
        <p class="verify-hero__eyebrow">Trust & Transparency</p>
        <h1>What is an AI Verify Registered Recruiter?</h1>
      </section>

      <section class="verify-layout">
        <section class="verify-content">
          <h2>At Job Reach, your trust matters.</h2>
          <p>
            We're introducing a verified recruiter badge to highlight recruiters who use AI tools
            responsibly and transparently. This supports fairer hiring experiences while keeping
            modern recruiting efficient.
          </p>
          <p class="verify-highlight">
            When you see the AI Verify badge next to ${escapeHtml(recruiterName)}, it means:
          </p>

          <div class="verify-points">
            <article>
              <span class="verify-check">&#10003;</span>
              <p><strong>Bias-free:</strong> Their AI tools have been independently evaluated for fairness, accountability, and accuracy.</p>
            </article>
            <article>
              <span class="verify-check">&#10003;</span>
              <p><strong>Transparent:</strong> You'll always be informed when AI is used in the application process, including what it does and how it influences decisions.</p>
            </article>
            <article>
              <span class="verify-check">&#10003;</span>
              <p><strong>Human-first:</strong> AI assists the hiring process, but final decisions are always made by people. Your application is assessed fairly, never filtered out by hidden algorithms.</p>
            </article>
          </div>
        </section>

        <aside class="verify-contact">
          <h2>Questions?</h2>
          <p>Send Us A Message!</p>
          <form id="verifyContactForm" class="verify-form">
            <input type="text" placeholder="Full name" aria-label="Full name" />
            <input type="email" placeholder="Email Address" aria-label="Email Address" />
            <input type="tel" placeholder="Phone Number" aria-label="Phone Number" />
            <textarea placeholder="Your Message" aria-label="Your Message"></textarea>
            <button class="verify-form__button" type="submit">Send Message</button>
          </form>
        </aside>
      </section>
    </div>
  `;

  document.getElementById("backFromVerify")?.addEventListener("click", () => {
    state.view = state.returnView;
    render();
  });

  document.getElementById("verifyContactForm")?.addEventListener("submit", event => {
    event.preventDefault();
    showToast("Message captured in the prototype. No backend is connected.");
    event.currentTarget.reset();
  });
}

function captureListElements() {
  elements.searchInput = document.getElementById("searchInput");
  elements.locationFilter = document.getElementById("locationFilter");
  elements.categoryFilters = document.getElementById("categoryFilters");
  elements.typeFilters = document.getElementById("typeFilters");
  elements.levelFilters = document.getElementById("levelFilters");
  elements.dateFilters = document.getElementById("dateFilters");
  elements.salaryFilter = document.getElementById("salaryFilter");
  elements.salaryValue = document.getElementById("salaryValue");
  elements.sortSelect = document.getElementById("sortSelect");
  elements.jobList = document.getElementById("jobList");
}

function populateLocationSelect() {
  const locations = ["all", ...new Set(jobs.map(job => job.location))];
  elements.locationFilter.innerHTML = locations
    .map(location => {
      const label = location === "all" ? "Choose city" : location;
      return `<option value="${location}"${state.location === location ? " selected" : ""}>${label}</option>`;
    })
    .join("");
}

function renderStaticFilters() {
  elements.categoryFilters.innerHTML = "";
  elements.typeFilters.innerHTML = "";
  elements.levelFilters.innerHTML = "";
  elements.dateFilters.innerHTML = "";

  filterSections.categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-option${state.categories.has(category) ? " is-active" : ""}`;
    button.innerHTML = `
      <span class="checkbox"></span>
      <span class="filter-option__label">${category}</span>
      <span class="filter-count">10</span>
    `;
    button.addEventListener("click", () => {
      if (state.categories.has(category)) {
        state.categories.delete(category);
      } else {
        state.categories.add(category);
      }
      render();
    });
    elements.categoryFilters.append(button);
  });

  filterSections.types.forEach(type => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-option${state.types.has(type) ? " is-active" : ""}`;
    button.innerHTML = `
      <span class="checkbox"></span>
      <span class="filter-option__label">${type}</span>
      <span class="filter-count">10</span>
    `;
    button.addEventListener("click", () => {
      if (state.types.has(type)) {
        state.types.delete(type);
      } else {
        state.types.add(type);
      }
      render();
    });
    elements.typeFilters.append(button);
  });

  filterSections.levels.forEach(level => {
    const row = document.createElement("div");
    row.className = "filter-option filter-option--static";
    row.innerHTML = `
      <span class="checkbox"></span>
      <span class="filter-option__label">${level}</span>
      <span class="filter-count">10</span>
    `;
    elements.levelFilters.append(row);
  });

  filterSections.dates.forEach(date => {
    const row = document.createElement("div");
    row.className = "filter-option filter-option--static";
    row.innerHTML = `
      <span class="checkbox"></span>
      <span class="filter-option__label">${date}</span>
      <span class="filter-count">10</span>
    `;
    elements.dateFilters.append(row);
  });
}

function renderJobs(filteredJobs) {
  if (filteredJobs.length === 0) {
    elements.jobList.innerHTML = `
      <div class="empty-state">
        <h3>No jobs found</h3>
        <p>Try changing your filters.</p>
      </div>
    `;
    return;
  }

  elements.jobList.innerHTML = "";

  filteredJobs.forEach(job => {
    const card = document.createElement("article");
    card.className = "job-card";
    card.innerHTML = `
      <div class="job-card__bookmark" aria-hidden="true"></div>
      <div class="job-card__body">
        <div class="job-card__topline">
          <span class="job-card__badge">${job.postedMinutesAgo} min ago</span>
          ${
            job.verified
              ? `<button class="verify-bar verify-bar--inline" type="button">AI Verify Registered Recruiter</button>`
              : ""
          }
        </div>

        <div class="job-card__identity">
          <div class="job-card__logo" aria-hidden="true"></div>
          <div class="job-card__title-block">
            <h2>${job.title}</h2>
            <p>${job.company}</p>
          </div>
        </div>

        <div class="job-card__footer">
          <div class="job-card__meta">
            <span>${iconMarkup("briefcase")}${job.category}</span>
            <span>${iconMarkup("clock")}${job.type}</span>
            <span>${iconMarkup("wallet")}${money(job.salaryMin)}-${money(job.salaryMax)}</span>
            <span>${iconMarkup("pin")}${job.location}</span>
          </div>
          <button class="details-button" type="button">Job Details</button>
        </div>
      </div>
    `;

    card.querySelector(".details-button").addEventListener("click", () => {
      state.selectedJobId = job.id;
      state.view = "detail";
      render();
    });

    card.querySelector(".verify-bar")?.addEventListener("click", () => {
      state.selectedJobId = job.id;
      state.returnView = "list";
      state.view = "verify";
      render();
    });

    elements.jobList.append(card);
  });
}

function attachListEvents() {
  elements.searchInput.addEventListener("input", event => {
    state.search = event.target.value.trim();
    render();
  });

  elements.locationFilter.addEventListener("change", event => {
    state.location = event.target.value;
    render();
  });

  elements.salaryFilter.addEventListener("input", event => {
    state.maxSalary = Number(event.target.value);
    render();
  });

  elements.sortSelect.addEventListener("change", event => {
    state.sort = event.target.value;
    render();
  });
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function render() {
  if (state.view === "verify") {
    renderVerifyView();
    return;
  }

  const selectedJob = getSelectedJob();
  if (state.view === "detail" && selectedJob) {
    renderDetailView(selectedJob);
    return;
  }

  renderListView();
}

mountShell();
render();
