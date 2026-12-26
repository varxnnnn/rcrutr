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

const jobTabs = document.querySelector(".job-tabs");
const search = document.getElementById("jobSearch");
const locationFilter = document.getElementById("jobLocationFilter");
const cards = Array.from(document.querySelectorAll(".requisition-card"));
const emptyMessage = document.getElementById("jobsEmpty");
let selectedStatus = "all";

function filterJobs() {
    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(function(card) {
        const matchesStatus = selectedStatus === "all" || card.dataset.status.split(" ").includes(selectedStatus);
        const matchesQuery = card.textContent.toLowerCase().includes(query);
        const matchesLocation = !locationFilter.value || card.dataset.location === locationFilter.value;
        const visible = matchesStatus && matchesQuery && matchesLocation;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });
    emptyMessage.hidden = visibleCount > 0;
}

jobTabs.addEventListener("click", function(event) {
    const tab = event.target.closest(".job-tab");
    if (!tab) return;
    selectedStatus = tab.dataset.jobFilter;
    jobTabs.querySelectorAll(".job-tab").forEach(function(item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
    });
    filterJobs();
});

search.addEventListener("input", filterJobs);
locationFilter.addEventListener("change", filterJobs);

document.querySelector(".jobs-export").addEventListener("click", function() {
    const rows = [
        ["Requisition", "Role", "Owner", "Location", "Sourced", "Applied", "Interviews", "Offers"],
        ["REQ-104", "Senior Data Scientist", "Renee Dalton", "Austin, TX", "182", "8", "2", "1"],
        ["REQ-102", "Frontend Engineer - React", "Mark Stevens", "Remote", "405", "42", "12", "3"],
        ["REQ-108", "Director of Marketing", "Sarah Connor", "Austin, TX", "25", "8", "3", "0"]
    ];
    const csv = rows.map(function(row) {
        return row.map(function(value) {
            return '"' + value.replace(/"/g, '""') + '"';
        }).join(",");
    }).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const download = document.createElement("a");
    download.href = url;
    download.download = "rcrutr-pipeline.csv";
    download.click();
    URL.revokeObjectURL(url);
});
