const funnel = [
    { name: "Sourced", count: 7, detail: "in pipeline" },
    { name: "AI Screen", count: 6 },
    { name: "HR / HM Review", count: 5 },
    { name: "VP Review", count: 3 },
    { name: "Offer", count: 2 },
    { name: "Hired", count: 1 }
];

const activityByRange = {
    "7": {
        applications: [52, 64, 71, 81],
        interviews: [9, 11, 12, 14],
        hires: 2
    },
    "30": {
        applications: [214, 189, 236, 268],
        interviews: [30, 32, 36, 40],
        hires: 6
    },
    "90": {
        applications: [488, 562, 651, 736],
        interviews: [79, 88, 102, 113],
        hires: 17
    }
};

const sources = [
    { name: "LinkedIn", count: 84 },
    { name: "Your ATS", count: 22 },
    { name: "Indeed", count: 31 },
    { name: "Google Drive", count: 14 },
    { name: "Notion", count: 18 },
    { name: "Dice", count: 13 }
];

const vendors = [
    { name: "Summit Talent Partners", specialty: "Executive Search", submissions: 3, placements: 2, score: 94 },
    { name: "Flexwork Crew", specialty: "Contract Staffing", submissions: 5, placements: 3, score: 90 },
    { name: "NorthGrid Staffing", specialty: "Engineering", submissions: 4, placements: 1, score: 88 },
    { name: "PayTrust Compliance Group", specialty: "Payroll Compliance", submissions: 0, placements: 0, score: 85 },
    { name: "BrightPixel Design Collective", specialty: "Design", submissions: 2, placements: 0, score: 82 },
    { name: "Vantage Health Recruiting", specialty: "Contract Staffing", submissions: 1, placements: 0, score: 74 },
    { name: "Keystone Executive Search", specialty: "Executive Search", submissions: 1, placements: 0, score: 71 },
    { name: "Clearline Analytics", specialty: "Data & Analytics", submissions: 2, placements: 0, score: 67 }
];

const dateRange = document.getElementById("dateRange");
const trendMetric = document.getElementById("trendMetric");
const trendChart = document.getElementById("trendChart");

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function renderFunnel() {
    const maxCount = funnel[0].count;
    document.getElementById("funnelStages").innerHTML = funnel.map(function(stage, index) {
        const previousCount = index === 0 ? 0 : funnel[index - 1].count;
        const conversion = index === 0 ? null : Math.round((stage.count / previousCount) * 100);
        const detail = index === 0 ? stage.detail : `${conversion}% from previous stage`;
        const width = Math.max((stage.count / maxCount) * 100, 5);
        return `
            <div class="funnel-stage">
                <div class="funnel-stage-heading"><span>${escapeHTML(stage.name)}</span><strong>${stage.count}</strong></div>
                <div class="funnel-track" role="img" aria-label="${escapeHTML(stage.name)}: ${stage.count} candidates">
                    <span style="width:${width}%"></span>
                </div>
                <small>${detail}</small>
            </div>`;
    }).join("");

    const lastTransition = Math.round((funnel[funnel.length - 1].count / funnel[funnel.length - 2].count) * 100);
    document.getElementById("bottleneckNote").textContent =
        `Bottleneck: only ${lastTransition}% advance from Offer to Hired.`;
}

function renderActivity() {
    const rangeData = activityByRange[dateRange.value];
    const metric = trendMetric.value;
    const values = rangeData[metric];
    const maxValue = Math.max.apply(null, values);
    const labels = ["Week 1", "Week 2", "Week 3", "Week 4"];
    const metricName = metric === "applications" ? "application" : "interview";
    trendChart.setAttribute("aria-label", `Weekly ${metric} activity trend for the last ${dateRange.value} days`);
    trendChart.innerHTML = values.map(function(value, index) {
        const height = Math.max((value / maxValue) * 100, 4);
        return `
            <div class="trend-bar-group">
                <div class="trend-bar-space"><span class="trend-bar" style="height:${height}%" title="${value} ${metricName}${value === 1 ? "" : "s"}"></span></div>
                <span class="trend-week">${labels[index]}</span>
                <strong>${value.toLocaleString("en-US")}</strong>
            </div>`;
    }).join("");

    const applicationTotal = rangeData.applications.reduce(function(sum, value) { return sum + value; }, 0);
    document.getElementById("applicationCount").textContent = applicationTotal.toLocaleString("en-US");
    if (metric === "applications") {
        document.getElementById("applicationCaption").textContent =
            `${rangeData.interviews.reduce(function(sum, value) { return sum + value; }, 0)} interviews · ${rangeData.hires} hires (same series)`;
    } else {
        document.getElementById("applicationCaption").textContent =
            `${applicationTotal.toLocaleString("en-US")} applications · ${rangeData.hires} hires (same series)`;
    }
}

function renderSources() {
    const total = sources.reduce(function(sum, source) { return sum + source.count; }, 0);
    document.getElementById("sourceList").innerHTML = sources.map(function(source) {
        const percentage = Math.round((source.count / total) * 100);
        return `
            <div class="source-item">
                <div class="source-heading"><span>${escapeHTML(source.name)}</span><strong>${source.count}</strong></div>
                <div class="source-track" role="img" aria-label="${escapeHTML(source.name)}: ${percentage}% of connected-source pool"><span style="width:${percentage}%"></span></div>
                <small>${percentage}% of connected-source pool</small>
            </div>`;
    }).join("");
}

function renderVendors() {
    document.getElementById("vendorTableBody").innerHTML = vendors.map(function(vendor) {
        const rate = vendor.submissions ? Math.round((vendor.placements / vendor.submissions) * 100) : 0;
        return `
            <tr>
                <td>${escapeHTML(vendor.name)}</td>
                <td>${escapeHTML(vendor.specialty)}</td>
                <td>${vendor.submissions}</td>
                <td>${vendor.placements}</td>
                <td><strong>${rate}%</strong></td>
                <td>${vendor.score}</td>
            </tr>`;
    }).join("");
}

function renderInsights() {
    const hiredRate = Math.round((funnel[funnel.length - 1].count / funnel[funnel.length - 2].count) * 100);
    const decidedOffers = 2;
    const acceptedOffers = 1;
    const acceptanceRate = Math.round((acceptedOffers / decidedOffers) * 100);
    const topVendor = vendors.reduce(function(best, vendor) {
        return vendor.score > best.score ? vendor : best;
    }, vendors[0]);
    document.getElementById("insightCards").innerHTML = `
        <article class="insight-card">
            <span class="insight-icon"><i class="bi bi-stars"></i></span>
            <h3>Focus on Hired</h3>
            <p>Only ${hiredRate}% of candidates clear the Hired stage in your local data. Smoothing this stage adds more hires than top-of-funnel volume.</p>
        </article>
        <article class="insight-card">
            <span class="insight-icon"><i class="bi bi-clipboard2-check"></i></span>
            <h3>${escapeHTML(topVendor.name)} leads vendor quality</h3>
            <p>${escapeHTML(topVendor.name)} converts ${Math.round((topVendor.placements / topVendor.submissions) * 100)}% of submissions with a ${topVendor.score}/100 performance score. Assign more requisitions before scaling spend.</p>
        </article>
        <article class="insight-card">
            <span class="insight-icon"><i class="bi bi-check-circle"></i></span>
            <h3>Offer acceptance is ${acceptanceRate}%</h3>
            <p>${acceptanceRate}% of decided offers in this workspace were accepted. Keep "Awaiting Response" offers nudged to hold this rate.</p>
        </article>`;
}

function downloadWeeklyReport() {
    const range = dateRange.value;
    const metric = trendMetric.value;
    const metricLabel = metric === "applications" ? "Applications" : "Interviews";
    const values = activityByRange[range][metric];
    const rows = [
        ["RCRUTR Local Analytics Report"],
        ["Date range", `Last ${range} days`],
        ["Activity", metricLabel],
        [],
        ["Week", metricLabel],
        ...values.map(function(value, index) { return [`Week ${index + 1}`, value]; }),
        [],
        ["Funnel stage", "Candidates"],
        ...funnel.map(function(stage) { return [stage.name, stage.count]; }),
        [],
        ["Source", "Candidates"],
        ...sources.map(function(source) { return [source.name, source.count]; })
    ];
    const csv = rows.map(function(row) {
        return row.map(function(value) {
            return `"${String(value === undefined ? "" : value).replace(/"/g, '""')}"`;
        }).join(",");
    }).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const download = document.createElement("a");
    download.href = url;
    download.download = `rcrutr-analytics-${range}-days.csv`;
    download.click();
    window.setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
}

dateRange.addEventListener("change", renderActivity);
trendMetric.addEventListener("change", renderActivity);
document.getElementById("weeklyReport").addEventListener("click", downloadWeeklyReport);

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
renderFunnel();
renderActivity();
renderSources();
renderVendors();
renderInsights();
