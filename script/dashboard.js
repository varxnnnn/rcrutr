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
