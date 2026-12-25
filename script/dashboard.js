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

document.querySelector(".search-tabs").addEventListener("click", function(event) {
    const selected = event.target.closest(".search-tab");
    if (!selected) return;

    document.querySelectorAll(".search-tab").forEach(function(tab) {
        const active = tab === selected;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
    });
});

document.querySelector(".role-grid").addEventListener("click", function(event) {
    const role = event.target.closest(".role-card");
    if (!role) return;
    const query = document.getElementById("candidateQuery");
    query.value = role.dataset.prompt;
    query.focus();
});

const pages = {
    offers: {
        title: "Offers",
        eyebrow: "CLOSING",
        icon: "gift",
        action: "Create offer",
        stats: [["Pending", "8"], ["Accepted", "21"], ["Declined", "3"]],
        body: `
            <div class="section-card">
                <div class="card-toolbar"><h2>Offer pipeline</h2><button type="button" class="filter-button"><i class="bi bi-sliders"></i> Filter</button></div>
                <div class="data-table">
                    <div class="table-row table-head"><span>Candidate</span><span>Role</span><span>Salary</span><span>Status</span></div>
                    <div class="table-row"><strong>Emma Wilson</strong><span>Data Platform Lead</span><span>$205k</span><span class="status-pill review">Reviewing</span></div>
                    <div class="table-row"><strong>Michael Chen</strong><span>Staff Engineer</span><span>$218k</span><span class="status-pill active">Accepted</span></div>
                    <div class="table-row"><strong>Nina Patel</strong><span>ML Manager</span><span>$195k</span><span class="status-pill pending">Pending</span></div>
                </div>
            </div>`
    },
    analytics: {
        title: "AI Analytics",
        eyebrow: "INTELLIGENCE",
        icon: "bar-chart",
        action: "Generate report",
        stats: [["Time saved", "86 hrs"], ["Pipeline health", "92%"], ["Forecast accuracy", "89%"]],
        body: `
            <div class="analytics-grid">
                <article class="section-card chart-card"><div class="card-toolbar"><h2>Hiring velocity</h2><span class="trend-up"><i class="bi bi-arrow-up"></i> 18%</span></div><div class="bar-chart" aria-label="Monthly hiring velocity"><span style="height:38%"></span><span style="height:52%"></span><span style="height:46%"></span><span style="height:68%"></span><span style="height:61%"></span><span style="height:82%"></span><span style="height:92%"></span></div><div class="chart-labels"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span></div></article>
                <article class="section-card insight-card"><div class="card-toolbar"><h2>AI insights</h2><i class="bi bi-stars"></i></div><p>Data Scientist pipeline is moving <strong>18% faster</strong> than last month.</p><p>Three high-match candidates need outreach today.</p></article>
            </div>`
    }
};

const homeContent = document.querySelector(".home-content");
const pageContent = document.getElementById("pageContent");
const mainContent = document.querySelector(".main-content");

function renderPage(pageName) {
    const page = pages[pageName];
    document.querySelectorAll(".nav-item[data-page]").forEach(function(link) {
        const active = link.dataset.page === pageName;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });

    if (!page) {
        homeContent.hidden = false;
        pageContent.hidden = true;
        mainContent.classList.remove("is-page");
        document.title = "RCRUTR - Dashboard";
        return;
    }

    homeContent.hidden = true;
    pageContent.hidden = false;
    mainContent.classList.add("is-page");
    document.title = "RCRUTR - " + page.title;
    pageContent.classList.remove("jobs-page");
    pageContent.innerHTML = `
        <header class="page-header">
            <div><span class="page-eyebrow">${page.eyebrow}</span><h1><i class="bi bi-${page.icon}"></i>${page.title}</h1></div>
            <button type="button" class="page-primary-action">${page.action}<i class="bi bi-plus-lg"></i></button>
        </header>
        <section class="stat-grid">${page.stats.map(function(stat) { return '<article class="stat-card"><span>' + stat[0] + '</span><strong>' + stat[1] + '</strong></article>'; }).join("")}</section>
        ${page.body}`;
}

function routeFromUrl() {
    const pageName = new URLSearchParams(window.location.search).get("page") || "home";
    if (pageName === "jobs" || pageName === "candidates" || pageName === "vendors" || pageName === "outreach" || pageName === "interviews") {
        window.location.replace(pageName + ".html");
        return;
    }
    renderPage(pageName);
}

document.querySelectorAll(".nav-item[data-page]").forEach(function(link) {
    link.addEventListener("click", function(event) {
        const pageName = link.dataset.page;
        if (pageName === "home" && window.location.protocol !== "file:") {
            event.preventDefault();
            history.pushState({}, "", "?page=home");
            renderPage("home");
        }
    });
});

window.addEventListener("popstate", routeFromUrl);
routeFromUrl();
