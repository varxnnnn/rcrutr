const vendors = [
    {
        company: "Summit Talent Partners", specialty: "Executive Search", status: "connected",
        contact: "Alicia Boyd", email: "alicia.boyd@summittalent.com", phone: "+1 (512) 555-0148",
        performance: 94, placements: 2, submissions: 3, placementRate: 67, since: "Mar 2024",
        assignments: ["Senior Product Designer", "Lead Data Scientist"]
    },
    {
        company: "NorthGrid Staffing", specialty: "Engineering", status: "connected",
        contact: "Devon Clark", email: "devon.clark@northgrid.io", phone: "+1 (415) 555-0772",
        performance: 88, placements: 1, submissions: 4, placementRate: 25, since: "Aug 2024",
        assignments: ["Staff Frontend Engineer (React)"]
    },
    {
        company: "BrightPixel Design Collective", specialty: "Design", status: "connected",
        contact: "Mei Tanaka", email: "mei@brightpixel.design", phone: "+1 (206) 555-0311",
        performance: 82, placements: 0, submissions: 2, placementRate: 0, since: "Jan 2025",
        assignments: ["Senior Product Designer"]
    },
    {
        company: "Clearline Analytics", specialty: "Data & Analytics", status: "paused",
        contact: "Peter Novak", email: "peter.novak@clearlineanalytics.com", phone: "+1 (646) 555-0918",
        performance: 67, placements: 0, submissions: 2, placementRate: 0, since: "Oct 2024",
        assignments: []
    },
    {
        company: "Keystone Executive Search", specialty: "Executive Search", status: "review",
        contact: "Maria Castillo", email: "maria.castillo@keystonesearch.com", phone: "+1 (713) 555-0602",
        performance: 71, placements: 0, submissions: 1, placementRate: 0, since: "Dec 2025",
        assignments: ["VP of Product"]
    },
    {
        company: "Flexwork Crew", specialty: "Contract Staffing", status: "connected",
        contact: "Jonah Adkins", email: "jonah.adkins@flexworkcrew.com", phone: "+1 (305) 555-0854",
        performance: 90, placements: 3, submissions: 5, placementRate: 60, since: "Feb 2024",
        assignments: ["Staff Frontend Engineer (React)", "Senior Product Designer"]
    },
    {
        company: "PayTrust Compliance Group", specialty: "Payroll Compliance", status: "connected",
        contact: "Grace Obi", email: "grace.obi@paytrustcompliance.com", phone: "+1 (917) 555-0227",
        performance: 85, placements: 0, submissions: 0, placementRate: 0, since: "Nov 2024",
        assignments: []
    },
    {
        company: "Vantage Health Recruiting", specialty: "Contract Staffing", status: "review",
        contact: "Isaac Weller", email: "isaac.weller@vantagehealth.io", phone: "+1 (832) 555-0435",
        performance: 74, placements: 0, submissions: 1, placementRate: 0, since: "Jun 2026",
        assignments: []
    }
];

const vendorList = document.getElementById("vendorList");
const vendorSearch = document.getElementById("vendorSearch");
const specialtyFilter = document.getElementById("specialtyFilter");
const vendorEmpty = document.getElementById("vendorEmpty");
let selectedVendorStatus = "all";

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function renderVendor(vendor) {
    const statusLabels = { connected: "Connected", paused: "Paused", review: "In Review" };
    const assignments = vendor.assignments.length
        ? vendor.assignments.map(function(assignment) { return `<span class="assignment-tag">${escapeHTML(assignment)}</span>`; }).join("")
        : '<span class="no-assignment">No active assignment</span>';
    const details = `
        <div class="vendor-details" hidden>
            <span><i class="bi bi-person"></i>${escapeHTML(vendor.contact)}</span>
            <a href="mailto:${escapeHTML(vendor.email)}"><i class="bi bi-envelope"></i>${escapeHTML(vendor.email)}</a>
            <a href="tel:${escapeHTML(vendor.phone.replace(/[^\d+]/g, ""))}"><i class="bi bi-telephone"></i>${escapeHTML(vendor.phone)}</a>
        </div>`;

    return `
        <article class="vendor-record" data-status="${vendor.status}" data-specialty="${escapeHTML(vendor.specialty)}">
            <div class="vendor-record-main">
                <div class="vendor-info">
                    <div class="vendor-company-row">
                        <h2>${escapeHTML(vendor.company)}</h2>
                        <span class="vendor-specialty">${escapeHTML(vendor.specialty)}</span>
                        <span class="vendor-status ${vendor.status}"><i class="bi bi-circle-fill"></i>${statusLabels[vendor.status]}</span>
                    </div>
                    <p>${escapeHTML(vendor.contact)} <span>·</span> ${escapeHTML(vendor.email)} <span>·</span> ${escapeHTML(vendor.phone)}</p>
                </div>
                <div class="vendor-stats">
                    <div><span>Performance</span><strong>${vendor.performance}<small>/100</small></strong></div>
                    <div><span>Placements</span><strong>${vendor.placements}</strong></div>
                    <div><span>Submissions</span><strong>${vendor.submissions}</strong></div>
                </div>
            </div>
            <div class="vendor-record-footer">
                <div class="vendor-assignment-summary"><span>${vendor.placementRate}% placement rate</span><i></i><span>since ${escapeHTML(vendor.since)}</span>${assignments}</div>
                <button class="vendor-details-toggle" type="button" aria-expanded="false"><i class="bi bi-pencil"></i><span>View Details</span><i class="bi bi-arrow-right"></i></button>
            </div>
            ${details}
        </article>`;
}

function filterVendors() {
    const query = vendorSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    document.querySelectorAll(".vendor-record").forEach(function(record) {
        const matchesStatus = selectedVendorStatus === "all" || record.dataset.status === selectedVendorStatus;
        const matchesSpecialty = !specialtyFilter.value || record.dataset.specialty === specialtyFilter.value;
        const matchesQuery = record.textContent.toLowerCase().includes(query);
        const visible = matchesStatus && matchesSpecialty && matchesQuery;
        record.hidden = !visible;
        if (visible) visibleCount += 1;
    });
    vendorEmpty.hidden = visibleCount > 0;
}

vendorList.innerHTML = vendors.map(renderVendor).join("");

Array.from(new Set(vendors.map(function(vendor) { return vendor.specialty; })))
    .sort()
    .forEach(function(specialty) {
        const option = document.createElement("option");
        option.value = specialty;
        option.textContent = specialty;
        specialtyFilter.append(option);
    });

document.querySelector(".vendor-tabs").addEventListener("click", function(event) {
    const tab = event.target.closest(".vendor-tab");
    if (!tab) return;
    selectedVendorStatus = tab.dataset.vendorStatus;
    document.querySelectorAll(".vendor-tab").forEach(function(item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
    });
    filterVendors();
});

vendorSearch.addEventListener("input", filterVendors);
specialtyFilter.addEventListener("change", filterVendors);

vendorList.addEventListener("click", function(event) {
    const button = event.target.closest(".vendor-details-toggle");
    if (!button) return;
    const record = button.closest(".vendor-record");
    const details = record.querySelector(".vendor-details");
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    details.hidden = expanded;
    button.querySelector("span").textContent = expanded ? "View Details" : "Hide Details";
    button.querySelector(".bi-arrow-right, .bi-arrow-down").className = `bi ${expanded ? "bi-arrow-right" : "bi-arrow-down"}`;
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
