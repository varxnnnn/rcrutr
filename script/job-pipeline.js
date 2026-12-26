const shell = document.getElementById("dashboardShell");
const sidebarToggle = document.querySelector(".sidebar-toggle");
const compactLayout = window.matchMedia("(max-width: 1000px)");
let manuallyCollapsed = false;

function updateSidebar() {
    const compact = compactLayout.matches;
    shell.classList.toggle("sidebar-collapsed", compact || manuallyCollapsed);
    sidebarToggle.disabled = compact;
    sidebarToggle.setAttribute("aria-expanded", String(!compact && !manuallyCollapsed));
    sidebarToggle.setAttribute("aria-label", compact ? "Sidebar collapsed on small screens" : manuallyCollapsed ? "Expand sidebar" : "Collapse sidebar");
}

sidebarToggle.addEventListener("click", function() {
    manuallyCollapsed = !manuallyCollapsed;
    updateSidebar();
});
compactLayout.addEventListener("change", updateSidebar);
updateSidebar();

const stageDefinitions = [
    { id: "sourced", title: "AI Pre-Sourced", tone: "ai-pre-sourced" },
    { id: "review", title: "HM Review", tone: "hm-review" },
    { id: "interview", title: "Tech Screen", tone: "tech-screen" },
    { id: "offer", title: "Offer & Closing", tone: "offer-closing" }
];

const jobs = {
    "102": {
        title: "Frontend Engineer - React",
        total: 449,
        sla: { percent: 81, onTrack: 12, overdue: 1 },
        summary: [
            { title: "Sourced", count: 405, delta: "9%", detail: "100% Volume", progress: 100, icon: "bi-search" },
            { title: "Screening", count: 32, delta: "15%", detail: "12% Pass", progress: 68, icon: "bi-person-bounding-box", tone: "screening" },
            { title: "Interview", count: 9, delta: "27%", detail: "26.0% Pass", progress: 42, icon: "bi-person", tone: "interview" },
            { title: "Offer & Closing", count: 2, delta: "", detail: "76% Acceptance", progress: 30, icon: "bi-cash-coin", tone: "offer" }
        ],
        counts: ["52 Ready", "3 Overdue", "9 Active", "2 On track"],
        candidates: [
            { id: "liam-orlando", stage: "sourced", name: "Liam Orlando", initials: "LO", title: "Frontend Engineer", company: "Vercel", location: "Remote, US", track: "React Server Components & RSC Pipelines", score: 95, alert: "Batch #FE-118 · AI High Affinity", alertTone: "", action: "Add to Outreach" },
            { id: "tara-moore", stage: "sourced", name: "Tara Moore", initials: "TM", title: "UI Engineer", company: "Linear", location: "Austin, TX", track: "Design Systems & Runtime Perf", score: 92, alert: "Batch #FE-118 · AI High Affinity", alertTone: "", action: "Add to Outreach" },
            { id: "noah-bergen", stage: "review", name: "Noah Bergen", initials: "NB", title: "Staff Engineer", company: "Ramp", location: "Remote, US", track: "TypeScript Architecture & Tooling", score: 97, alert: "Sent HM Reminder | 6h Overdue", alertTone: "red", action: "Review Profile" },
            { id: "iris-nakamura", stage: "review", name: "Iris Nakamura", initials: "IN", title: "Senior Frontend Engineer", company: "Notion", location: "Austin, TX", track: "React Query & State Machines", score: 93, alert: "Batch #FE-118 · AI High Efficiency", alertTone: "purple", action: "Review Profile" },
            { id: "felix-grant", stage: "interview", name: "Felix Grant", initials: "FG", title: "Frontend Engineer", company: "Stripe", location: "Remote, US", track: "Bundle Perf & Core Web Vitals", score: 90, alert: "Pairing Session · Thursday 10:30 AM", alertTone: "green", action: "Advance Candidate" },
            { id: "nora-vega", stage: "interview", name: "Nora Vega", initials: "NV", title: "Frontend Engineer II", company: "Loom", location: "Austin, TX", track: "Accessibility & Interaction Layer", score: 87, alert: "Tech Deep-Dive · Tomorrow 4:00 PM", alertTone: "", action: "Advance Candidate" },
            { id: "elias-ward", stage: "offer", name: "Elias Ward", initials: "EW", title: "Senior Frontend Engineer", company: "Snowflake", location: "Remote, US", track: "Design Tokens & Build Tooling", score: 96, alert: "$186k Offer · 91% Acceptance", alertTone: "green", action: "Send Offer" },
            { id: "maya-collins", stage: "offer", name: "Maya Collins", initials: "MC", title: "Product Engineer", company: "Attio", location: "Austin, TX", track: "Product Surface & Runtime DX", score: 89, alert: "Comp Review Scheduled · Wed 2:30 PM", alertTone: "purple", action: "Send Offer" }
        ]
    },
    "104": {
        title: "Senior Data Scientist",
        total: 193,
        sla: { percent: 86, onTrack: 7, overdue: 1 },
        summary: [
            { title: "Sourced", count: 182, delta: "9%", detail: "100% Volume", progress: 100, icon: "bi-search" },
            { title: "Screening", count: 8, delta: "15%", detail: "4% Pass", progress: 58, icon: "bi-person-bounding-box", tone: "screening" },
            { title: "Interview", count: 2, delta: "27%", detail: "25% Pass", progress: 35, icon: "bi-person", tone: "interview" },
            { title: "Offer & Closing", count: 1, delta: "", detail: "74% Acceptance", progress: 24, icon: "bi-cash-coin", tone: "offer" }
        ],
        counts: ["24 Ready", "2 Overdue", "2 Active", "1 On track"],
        candidates: [
            { id: "ava-patel", stage: "sourced", name: "Ava Patel", initials: "AP", title: "ML Engineer", company: "Google", location: "Austin, TX", track: "Python & Applied Machine Learning", score: 96, alert: "AI High Affinity · #DS-204", alertTone: "", action: "Add to Outreach" },
            { id: "john-lee", stage: "review", name: "John Lee", initials: "JL", title: "Senior Data Scientist", company: "Snowflake", location: "Remote, US", track: "Forecasting & Experiment Design", score: 94, alert: "Hiring manager review requested", alertTone: "red", action: "Review Profile" },
            { id: "mike-chen", stage: "interview", name: "Mike Chen", initials: "MC", title: "Data Scientist", company: "Dell", location: "Austin, TX", track: "Model Evaluation & Feature Stores", score: 91, alert: "Technical interview · Thursday 2:00 PM", alertTone: "green", action: "Advance Candidate" },
            { id: "emily-davis", stage: "offer", name: "Emily Davis", initials: "ED", title: "Principal Data Scientist", company: "Oracle", location: "Austin, TX", track: "Applied AI & Data Platforms", score: 97, alert: "Offer package ready for review", alertTone: "purple", action: "Send Offer" }
        ]
    },
    "108": {
        title: "Director of Marketing",
        total: 25,
        sla: { percent: 75, onTrack: 3, overdue: 1 },
        summary: [
            { title: "Sourced", count: 25, delta: "9%", detail: "100% Volume", progress: 100, icon: "bi-search" },
            { title: "Screening", count: 8, delta: "15%", detail: "32% Pass", progress: 68, icon: "bi-person-bounding-box", tone: "screening" },
            { title: "Interview", count: 3, delta: "27%", detail: "37.5% Pass", progress: 42, icon: "bi-person", tone: "interview" },
            { title: "Offer & Closing", count: 0, delta: "", detail: "76% Acceptance", progress: 0, icon: "bi-cash-coin", tone: "offer" }
        ],
        counts: ["8 Ready", "1 Overdue", "3 Active", "0 On track"],
        candidates: [
            { id: "lena-fortier", stage: "sourced", name: "Lena Fortier", initials: "LF", title: "Growth Marketing Lead", company: "Duolingo", location: "Remote, US", track: "Lifecycle Marketing & LTV Loops", score: 94, alert: "Batch #MK-303 · AI High Affinity", alertTone: "", avatarTone: "avatar-rose" },
            { id: "joseph-ryder", stage: "sourced", name: "Joseph Ryder", initials: "JR", title: "Brand Strategist", company: "Cash App", location: "Austin, TX", track: "Narrative Systems & Positioning", score: 90, alert: "Batch #MK-303 · AI High Affinity", alertTone: "", avatarTone: "avatar-blue" },
            { id: "camila-ortiz", stage: "review", name: "Camila Ortiz", initials: "CO", title: "Performance Marketing Lead", company: "Rappi", location: "Remote, US", track: "Paid Acquisition & Incrementality", score: 91, alert: "Sent HM Reminder | 9h Overdue", alertTone: "red", avatarTone: "avatar-coral" },
            { id: "ruth-adler", stage: "interview", name: "Ruth Adler", initials: "RA", title: "Marketing Analytics Lead", company: "Fivetran", location: "Austin, TX", track: "Attribution Modeling & MMM", score: 84, alert: "Case Study Review · Tomorrow 11:00 AM", alertTone: "green", avatarTone: "avatar-blue" }
        ]
    }
};

const requestedJob = new URLSearchParams(window.location.search).get("req") || "102";
const job = jobs[requestedJob] || jobs["102"];
const title = document.getElementById("pipelineTitle");
const breadcrumbTitle = document.getElementById("pipelineBreadcrumbTitle");
const stageSummary = document.getElementById("stageSummary");
const board = document.getElementById("pipelineBoard");
const search = document.getElementById("pipelineSearch");
const sort = document.getElementById("pipelineSort");
const toast = document.getElementById("pipelineToast");
let toastTimer;

title.textContent = job.title;
breadcrumbTitle.textContent = job.title;
document.title = "RCRUTR - " + job.title + " Pipeline";
document.getElementById("pipelineTotal").textContent = job.total;

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function renderSummary() {
    stageSummary.innerHTML = job.summary.map(function(stage) {
        const tone = stage.tone || "";
        const delta = stage.delta ? '<small><i class="bi bi-graph-up-arrow"></i> +' + escapeHtml(stage.delta) + '</small>' : "";
        return '<article class="stage-summary-card ' + tone + '">' +
            '<span class="stage-icon"><i class="bi ' + escapeHtml(stage.icon) + '"></i></span>' +
            '<h3>' + escapeHtml(stage.title) + '</h3>' +
            '<div><strong>' + escapeHtml(stage.count) + '</strong>' + delta + '</div>' +
            '<p>' + escapeHtml(stage.detail) + '</p>' +
            '<span class="stage-progress"><span style="--stage-progress:' + stage.progress + '%"></span></span>' +
            '</article>';
    }).join("");
}

function renderSla() {
    document.getElementById("slaPercent").textContent = job.sla.percent + "%";
    document.getElementById("slaRing").setAttribute("aria-label", job.sla.percent + " percent on track");
    document.getElementById("slaOnTrackCount").textContent = job.sla.onTrack + " On track";
    document.getElementById("slaOverdueCount").textContent = job.sla.overdue + " Overdue";
}

function actionFor(candidate) {
    if (candidate.stage === "sourced") return { label: candidate.outreachAdded ? "Added to Outreach" : "Add to Outreach", icon: candidate.outreachAdded ? "bi-check" : "bi-star", primary: false };
    if (candidate.stage === "review") return { label: "Review Profile", icon: "bi-arrow-right", primary: true };
    if (candidate.stage === "interview") return { label: "Advance Candidate", icon: "bi-arrow-right", primary: true };
    return { label: "Send Offer", icon: "bi-arrow-right", primary: true };
}

function renderCandidate(candidate) {
    const action = actionFor(candidate);
    const alertTone = candidate.alertTone ? " " + candidate.alertTone : "";
    return '<article class="pipeline-candidate-card" data-candidate-id="' + escapeHtml(candidate.id) + '">' +
        '<div class="pipeline-candidate-top">' +
            '<div class="pipeline-avatar ' + escapeHtml(candidate.avatarTone || "") + '" aria-hidden="true">' + escapeHtml(candidate.initials) + '</div>' +
            '<div class="pipeline-candidate-identity">' +
                '<h4>' + escapeHtml(candidate.name) + ' <a href="candidates.html" aria-label="Open ' + escapeHtml(candidate.name) + ' in Candidates"><i class="bi bi-linkedin"></i></a></h4>' +
                '<p>' + escapeHtml(candidate.title) + ' at <span class="company-link">' + escapeHtml(candidate.company) + '</span></p>' +
            '</div>' +
            '<span class="match-score" aria-label="' + candidate.score + ' percent match">' + candidate.score + '%</span>' +
        '</div>' +
        '<div class="pipeline-candidate-meta">' +
            '<span><i class="bi bi-geo-alt"></i>' + escapeHtml(candidate.location) + '</span>' +
            '<span><i class="bi bi-person-badge"></i>Track: ' + escapeHtml(candidate.track) + '</span>' +
        '</div>' +
        '<div class="candidate-alert' + alertTone + '"><i class="bi bi-' + (candidate.alertTone === "red" ? "envelope" : candidate.alertTone === "green" ? "check-circle" : candidate.alertTone === "purple" ? "people" : "stars") + '"></i><span>' + escapeHtml(candidate.alert) + '</span></div>' +
        '<div class="pipeline-card-actions">' +
            '<button type="button" class="pipeline-card-action' + (action.primary ? " primary" : "") + '" data-candidate-action="' + action.label + '">' +
                '<i class="bi ' + action.icon + '"></i>' + action.label +
            '</button>' +
            (candidate.stage === "sourced" ? '<button type="button" class="pipeline-card-menu" aria-label="More options for ' + escapeHtml(candidate.name) + '" data-candidate-menu><i class="bi bi-three-dots-vertical"></i></button>' : "") +
        '</div>' +
        '</article>';
}

function renderBoard() {
    const query = search.value.trim().toLowerCase();
    const sortedCandidates = job.candidates.slice();
    if (sort.value === "score") sortedCandidates.sort(function(a, b) { return b.score - a.score; });
    if (sort.value === "name") sortedCandidates.sort(function(a, b) { return a.name.localeCompare(b.name); });

    board.innerHTML = stageDefinitions.map(function(stage, index) {
        const candidates = sortedCandidates.filter(function(candidate) {
            const matchesStage = candidate.stage === stage.id;
            const matchesQuery = (candidate.name + " " + candidate.title + " " + candidate.company + " " + candidate.track).toLowerCase().includes(query);
            return matchesStage && matchesQuery;
        });
        const emptyText = query ? "No candidates match your search." : "No candidates in this stage yet.";
        return '<section class="pipeline-column ' + stage.tone + '" data-stage="' + stage.id + '">' +
            '<header class="pipeline-column-header"><h3>' + stage.title + '</h3><span class="column-count">' + escapeHtml(job.counts[index]) + '</span></header>' +
            '<div class="pipeline-candidate-list">' + candidates.map(renderCandidate).join("") + '</div>' +
            '<p class="pipeline-empty"' + (candidates.length ? " hidden" : "") + '>' + emptyText + '</p>' +
            '</section>';
    }).join("");
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function() { toast.classList.remove("is-visible"); }, 2600);
}

renderSummary();
renderSla();
renderBoard();
search.addEventListener("input", renderBoard);
sort.addEventListener("change", renderBoard);

document.addEventListener("click", function(event) {
    const noticeButton = event.target.closest("[data-notice]");
    if (noticeButton) {
        showToast(noticeButton.dataset.notice);
        return;
    }

    const actionButton = event.target.closest("[data-candidate-action]");
    if (!actionButton) {
        const menuButton = event.target.closest("[data-candidate-menu]");
        if (menuButton) showToast("More candidate options are not connected in this local demo.");
        return;
    }
    const card = actionButton.closest(".pipeline-candidate-card");
    const candidate = job.candidates.find(function(item) { return item.id === card.dataset.candidateId; });
    if (!candidate) return;

    if (candidate.stage === "sourced") {
        if (candidate.outreachAdded) {
            showToast(candidate.name + " is already in outreach.");
            return;
        }
        candidate.outreachAdded = true;
        candidate.alert = "Added to outreach list";
        candidate.alertTone = "green";
        showToast(candidate.name + " added to outreach.");
        renderBoard();
        return;
    }
    if (candidate.stage === "interview") {
        candidate.stage = "offer";
        candidate.alert = "Advanced from technical screen";
        candidate.alertTone = "green";
        showToast(candidate.name + " moved to Offer & Closing.");
        renderBoard();
        return;
    }
    if (candidate.stage === "review") {
        showToast("Profile review opened for " + candidate.name + ".");
        return;
    }
    showToast("Offer workflow opened for " + candidate.name + ".");
});
