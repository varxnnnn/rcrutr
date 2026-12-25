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

let selectedSearchMode = "describe";

document.querySelector(".search-tabs").addEventListener("click", function(event) {
    const selected = event.target.closest(".search-tab");
    if (!selected) return;

    document.querySelectorAll(".search-tab").forEach(function(tab) {
        const active = tab === selected;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
    });
    selectedSearchMode = selected.dataset.mode;
});

document.querySelector(".role-grid").addEventListener("click", function(event) {
    const role = event.target.closest(".role-card");
    if (!role) return;
    const query = document.getElementById("candidateQuery");
    query.value = role.dataset.prompt;
    query.focus();
});

document.getElementById("candidateSearchForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const query = document.getElementById("candidateQuery").value.trim();
    if (!query) {
        document.getElementById("candidateQuery").focus();
        return;
    }
    const searchParams = new URLSearchParams({ q: query, mode: selectedSearchMode });
    window.location.href = "search.html?" + searchParams.toString();
});

const pages = {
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
    if (pageName === "jobs" || pageName === "candidates" || pageName === "vendors" || pageName === "outreach" || pageName === "interviews" || pageName === "offers" || pageName === "analytics") {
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
