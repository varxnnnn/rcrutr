const campaigns = [
    {
        title: "Senior Software Engineer", type: "AI Generated", status: "active",
        description: "Senior Fullstack & Backend engineers across San Francisco & remote tech hubs.",
        sourced: "234 candidates", touchpoints: "4 emails", replyRate: "28.5%",
        activity: "Last active 2h ago", ownerLabel: "Sourced by David K.",
        steps: [["Email 1", "Personalized introduction", "Sent"], ["Email 2", "Role and team overview", "Sent"], ["Email 3", "Follow-up with candidate highlights", "Scheduled"], ["Email 4", "Final check-in", "Scheduled"]]
    },
    {
        title: "Product Design - Summer Cohort", type: "Template", status: "active",
        description: "UI/UX & Product Design university recruiting stream across top design schools.",
        sourced: "112 candidates", touchpoints: "3 emails", replyRate: "31.2%",
        activity: "Last active 1d ago", ownerLabel: "Sourced by Sarah C.",
        steps: [["Email 1", "Summer cohort introduction", "Sent"], ["Email 2", "Portfolio and role details", "Scheduled"], ["Email 3", "Application reminder", "Scheduled"]]
    },
    {
        title: "Sales Development Rep Prospecting", type: "Scratch", status: "paused",
        description: "Enterprise Account Executives and outbound sales closers.",
        sourced: "45 candidates", touchpoints: "5 steps", replyRate: "15.9%",
        activity: "Last active 5d ago", ownerLabel: "Sourced by Mike R.",
        steps: [["Step 1", "Personalized email", "Sent"], ["Step 2", "LinkedIn connection", "Paused"], ["Step 3", "Value proposition", "Paused"], ["Step 4", "Follow-up email", "Paused"], ["Step 5", "Final check-in", "Paused"]]
    },
    {
        title: "Technical Lead - EMEA Region", type: "Template", status: "draft",
        description: "Engineering leadership and director candidates across London & Berlin.",
        sourced: "78 queued", touchpoints: "4 steps", replyRate: "0%",
        activity: "Last active 12m ago", ownerLabel: "Owner: Jessica L.",
        steps: [["Step 1", "Draft introduction", "Draft"], ["Step 2", "Team and role overview", "Draft"], ["Step 3", "Candidate follow-up", "Draft"], ["Step 4", "Final check-in", "Draft"]]
    }
];

const outreachList = document.getElementById("outreachList");
const outreachSearch = document.getElementById("outreachSearch");
const typeFilter = document.getElementById("outreachTypeFilter");
const emptyMessage = document.getElementById("outreachEmpty");
const dialog = document.getElementById("newOutreachDialog");
const outreachForm = document.getElementById("outreachForm");
let selectedStatus = "all";

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function renderCampaign(campaign, index) {
    const statusLabels = { active: "Active", paused: "Paused", draft: "Draft" };
    const actionText = campaign.status === "paused" ? "Resume Outreach" : campaign.status === "draft" ? "Publish sequence" : "View Touch Point Steps";
    const steps = campaign.steps.map(function(step, stepIndex) {
        return `<li><span class="step-number">${stepIndex + 1}</span><div><strong>${escapeHTML(step[0])}: ${escapeHTML(step[1])}</strong><small>${escapeHTML(step[2])}</small></div></li>`;
    }).join("");

    return `
        <article class="outreach-card" data-status="${campaign.status}" data-type="${escapeHTML(campaign.type)}">
            <div class="outreach-card-main">
                <div class="campaign-info">
                    <div class="campaign-title-row"><h2>${escapeHTML(campaign.title)}</h2><span class="campaign-type ${campaign.type.toLowerCase().replace(" ", "-")}">${escapeHTML(campaign.type)}</span><span class="campaign-status ${campaign.status}"><i class="bi bi-circle-fill"></i>${statusLabels[campaign.status]}</span></div>
                    <p>${escapeHTML(campaign.description)}</p>
                </div>
                <div class="campaign-metrics">
                    <div><span>${campaign.status === "draft" ? "Matched" : "Sourced"}</span><strong>${escapeHTML(campaign.sourced)}</strong></div>
                    <div><span>Touch points</span><strong>${escapeHTML(campaign.touchpoints)}</strong></div>
                    <div><span>Reply Rate</span><strong>${escapeHTML(campaign.replyRate)}</strong></div>
                </div>
            </div>
            <footer class="outreach-card-footer">
                <div><span>${escapeHTML(campaign.activity)}</span><i></i><span>${escapeHTML(campaign.ownerLabel)}</span></div>
                <button class="campaign-action" type="button" data-index="${index}" aria-expanded="false">${actionText}<i class="bi bi-arrow-right"></i></button>
            </footer>
            <ol class="touchpoint-steps" hidden>${steps}</ol>
        </article>`;
}

function updateTabCounts() {
    const counts = {
        all: campaigns.length,
        active: campaigns.filter(function(campaign) { return campaign.status === "active"; }).length,
        paused: campaigns.filter(function(campaign) { return campaign.status === "paused"; }).length,
        draft: campaigns.filter(function(campaign) { return campaign.status === "draft"; }).length
    };
    document.querySelectorAll(".outreach-tab").forEach(function(tab) {
        tab.querySelector("span").textContent = counts[tab.dataset.outreachStatus];
    });
}

function renderCampaigns() {
    outreachList.innerHTML = campaigns.map(renderCampaign).join("");
    updateTabCounts();
    filterCampaigns();
}

function filterCampaigns() {
    const query = outreachSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    document.querySelectorAll(".outreach-card").forEach(function(card) {
        const matchesStatus = selectedStatus === "all" || card.dataset.status === selectedStatus;
        const matchesType = !typeFilter.value || card.dataset.type === typeFilter.value;
        const matchesSearch = card.textContent.toLowerCase().includes(query);
        const visible = matchesStatus && matchesType && matchesSearch;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });
    emptyMessage.hidden = visibleCount > 0;
}

renderCampaigns();

document.querySelector(".outreach-tabs").addEventListener("click", function(event) {
    const tab = event.target.closest(".outreach-tab");
    if (!tab) return;
    selectedStatus = tab.dataset.outreachStatus;
    document.querySelectorAll(".outreach-tab").forEach(function(item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
    });
    filterCampaigns();
});

outreachSearch.addEventListener("input", filterCampaigns);
typeFilter.addEventListener("change", filterCampaigns);

outreachList.addEventListener("click", function(event) {
    const action = event.target.closest(".campaign-action");
    if (!action) return;
    const campaign = campaigns[Number(action.dataset.index)];
    if (campaign.status !== "active") {
        campaign.status = "active";
        campaign.activity = "Last active just now";
        renderCampaigns();
        return;
    }
    const card = action.closest(".outreach-card");
    const steps = card.querySelector(".touchpoint-steps");
    const expanded = action.getAttribute("aria-expanded") === "true";
    action.setAttribute("aria-expanded", String(!expanded));
    steps.hidden = expanded;
    action.innerHTML = `${expanded ? "View Touch Point Steps" : "Hide Touch Point Steps"}<i class="bi bi-arrow-${expanded ? "right" : "up"}"></i>`;
});

document.querySelector(".outreach-filter-menu").addEventListener("toggle", function() {
    if (!this.open) return;
    typeFilter.focus();
});

document.querySelector(".new-outreach").addEventListener("click", function() {
    dialog.showModal();
});
document.querySelector(".dialog-close").addEventListener("click", function() { dialog.close(); });
document.querySelector(".dialog-cancel").addEventListener("click", function() { dialog.close(); });
dialog.addEventListener("click", function(event) {
    if (event.target === dialog) dialog.close();
});
outreachForm.addEventListener("submit", function() {
    const formData = new FormData(outreachForm);
    campaigns.unshift({
        title: formData.get("title").trim(),
        type: "Scratch",
        status: "draft",
        description: formData.get("description").trim(),
        sourced: "0 queued",
        touchpoints: "0 steps",
        replyRate: "0%",
        activity: "Created just now",
        ownerLabel: "Owner: " + formData.get("owner").trim(),
        steps: []
    });
    outreachForm.reset();
    selectedStatus = "draft";
    outreachSearch.value = "";
    typeFilter.value = "";
    document.querySelectorAll(".outreach-tab").forEach(function(tab) {
        const active = tab.dataset.outreachStatus === selectedStatus;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
    });
    renderCampaigns();
});

document.querySelector(".export-outreach").addEventListener("click", function() {
    const rows = [["Campaign", "Type", "Status", "Description", "Sourced", "Touch points", "Reply rate", "Owner"]]
        .concat(campaigns.map(function(campaign) {
            return [campaign.title, campaign.type, campaign.status, campaign.description, campaign.sourced, campaign.touchpoints, campaign.replyRate, campaign.ownerLabel];
        }));
    const csv = rows.map(function(row) {
        return row.map(function(value) {
            return '"' + value.replace(/"/g, '""') + '"';
        }).join(",");
    }).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const download = document.createElement("a");
    download.href = url;
    download.download = "rcrutr-outreach-report.csv";
    download.click();
    URL.revokeObjectURL(url);
});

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
