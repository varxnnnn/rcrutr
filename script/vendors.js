const vendors = [
    {
        company: "Summit Talent Partners", specialty: "Executive Search", status: "connected",
        contact: "Alicia Boyd", email: "alicia.boyd@summittalent.com", phone: "+1 (512) 555-0148",
        performance: 94, placements: 2, submissions: 3, placementRate: 67, since: "Mar 2024",
        assignments: ["Senior Product Designer", "Lead Data Scientist"],
        recentSubmissions: [
            { candidate: "Naomi Sharp", role: "Lead Data Scientist", date: "Jun 12, 2026", status: "Interviewing" },
            { candidate: "Priya Raman", role: "Senior Product Designer", date: "May 28, 2026", status: "Shortlisted" },
            { candidate: "Owen Delgado", role: "Lead Data Scientist", date: "Apr 09, 2026", status: "Rejected" }
        ],
        placementHistory: [
            { candidate: "Amara Quill", role: "Senior Product Designer", date: "Feb 20, 2026" },
            { candidate: "Theo Marsh", role: "Lead Data Scientist", date: "Nov 07, 2025" }
        ]
    },
    {
        company: "NorthGrid Staffing", specialty: "Engineering", status: "connected",
        contact: "Devon Clark", email: "devon.clark@northgrid.io", phone: "+1 (415) 555-0772",
        performance: 88, placements: 1, submissions: 4, placementRate: 25, since: "Aug 2024",
        assignments: ["Staff Frontend Engineer (React)"],
        recentSubmissions: [
            { candidate: "Mason Bell", role: "Staff Frontend Engineer (React)", date: "Jun 18, 2026", status: "Interviewing" },
            { candidate: "Avery James", role: "Staff Frontend Engineer (React)", date: "May 30, 2026", status: "Shortlisted" },
            { candidate: "Riley Chen", role: "Staff Frontend Engineer (React)", date: "May 12, 2026", status: "Submitted" },
            { candidate: "Jordan Lee", role: "Staff Frontend Engineer (React)", date: "Apr 25, 2026", status: "Rejected" }
        ],
        placementHistory: [{ candidate: "Kendall Park", role: "Staff Frontend Engineer (React)", date: "Jan 16, 2026" }]
    },
    {
        company: "BrightPixel Design Collective", specialty: "Design", status: "connected",
        contact: "Mei Tanaka", email: "mei@brightpixel.design", phone: "+1 (206) 555-0311",
        performance: 82, placements: 0, submissions: 2, placementRate: 0, since: "Jan 2025",
        assignments: ["Senior Product Designer"],
        recentSubmissions: [
            { candidate: "Sasha Reed", role: "Senior Product Designer", date: "Jun 04, 2026", status: "Submitted" },
            { candidate: "Morgan Ellis", role: "Senior Product Designer", date: "May 19, 2026", status: "Interviewing" }
        ],
        placementHistory: []
    },
    {
        company: "Clearline Analytics", specialty: "Data & Analytics", status: "paused",
        contact: "Peter Novak", email: "peter.novak@clearlineanalytics.com", phone: "+1 (646) 555-0918",
        performance: 67, placements: 0, submissions: 2, placementRate: 0, since: "Oct 2024",
        assignments: [],
        recentSubmissions: [
            { candidate: "Casey Morgan", role: "Data Analyst", date: "Mar 14, 2026", status: "Submitted" },
            { candidate: "Jamie Rivera", role: "Analytics Engineer", date: "Feb 26, 2026", status: "Rejected" }
        ],
        placementHistory: []
    },
    {
        company: "Keystone Executive Search", specialty: "Executive Search", status: "review",
        contact: "Maria Castillo", email: "maria.castillo@keystonesearch.com", phone: "+1 (713) 555-0602",
        performance: 71, placements: 0, submissions: 1, placementRate: 0, since: "Dec 2025",
        assignments: ["VP of Product"],
        recentSubmissions: [{ candidate: "Taylor Brooks", role: "VP of Product", date: "Jun 02, 2026", status: "Shortlisted" }],
        placementHistory: []
    },
    {
        company: "Flexwork Crew", specialty: "Contract Staffing", status: "connected",
        contact: "Jonah Adkins", email: "jonah.adkins@flexworkcrew.com", phone: "+1 (305) 555-0854",
        performance: 90, placements: 3, submissions: 5, placementRate: 60, since: "Feb 2024",
        assignments: ["Staff Frontend Engineer (React)", "Senior Product Designer"],
        recentSubmissions: [
            { candidate: "Alex Morgan", role: "Senior Product Designer", date: "Jun 20, 2026", status: "Placed" },
            { candidate: "Sam Carter", role: "Staff Frontend Engineer (React)", date: "Jun 08, 2026", status: "Interviewing" },
            { candidate: "Drew Patel", role: "Senior Product Designer", date: "May 24, 2026", status: "Placed" },
            { candidate: "Robin Scott", role: "Staff Frontend Engineer (React)", date: "May 02, 2026", status: "Shortlisted" },
            { candidate: "Jamie Chen", role: "Senior Product Designer", date: "Apr 16, 2026", status: "Placed" }
        ],
        placementHistory: [
            { candidate: "Alex Morgan", role: "Senior Product Designer", date: "Jun 20, 2026" },
            { candidate: "Drew Patel", role: "Senior Product Designer", date: "May 04, 2026" },
            { candidate: "Jamie Chen", role: "Staff Frontend Engineer (React)", date: "Mar 11, 2026" }
        ]
    },
    {
        company: "PayTrust Compliance Group", specialty: "Payroll Compliance", status: "connected",
        contact: "Grace Obi", email: "grace.obi@paytrustcompliance.com", phone: "+1 (917) 555-0227",
        performance: 85, placements: 0, submissions: 0, placementRate: 0, since: "Nov 2024",
        assignments: [],
        recentSubmissions: [],
        placementHistory: []
    },
    {
        company: "Vantage Health Recruiting", specialty: "Contract Staffing", status: "review",
        contact: "Isaac Weller", email: "isaac.weller@vantagehealth.io", phone: "+1 (832) 555-0435",
        performance: 74, placements: 0, submissions: 1, placementRate: 0, since: "Jun 2026",
        assignments: [],
        recentSubmissions: [{ candidate: "Rory Bennett", role: "Healthcare Recruiter", date: "Jun 22, 2026", status: "Submitted" }],
        placementHistory: []
    }
];

const vendorList = document.getElementById("vendorList");
const vendorSearch = document.getElementById("vendorSearch");
const specialtyFilter = document.getElementById("specialtyFilter");
const vendorEmpty = document.getElementById("vendorEmpty");
const vendorDetailsDialog = document.getElementById("vendorDetailsDialog");
const vendorDetailsTitle = document.getElementById("vendorDetailsTitle");
const vendorDetailsSubtitle = document.getElementById("vendorDetailsSubtitle");
const vendorDetailsBody = document.getElementById("vendorDetailsBody");
const vendorEditDialog = document.getElementById("vendorEditDialog");
const vendorEditForm = document.getElementById("vendorEditForm");
const vendorStatusLabels = { connected: "Connected", paused: "Paused", review: "In Review" };
const openRoles = [
    "Senior Product Designer",
    "Lead Data Scientist",
    "Staff Frontend Engineer (React)",
    "VP of Product",
    "Senior Data Scientist",
    "Data Analyst",
    "Analytics Engineer",
    "Healthcare Recruiter"
];
let selectedVendorStatus = "all";
let selectedVendor = null;

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function renderVendor(vendor, index) {
    const assignments = vendor.assignments.length
        ? vendor.assignments.map(function(assignment) { return `<span class="assignment-tag">${escapeHTML(assignment)}</span>`; }).join("")
        : '<span class="no-assignment">No active assignment</span>';

    return `
        <article class="vendor-record" tabindex="0" aria-haspopup="dialog" aria-label="Open details for ${escapeHTML(vendor.company)}" data-vendor-id="${index}" data-status="${vendor.status}" data-specialty="${escapeHTML(vendor.specialty)}">
            <div class="vendor-record-main">
                <div class="vendor-info">
                    <div class="vendor-company-row">
                        <h2>${escapeHTML(vendor.company)}</h2>
                        <span class="vendor-specialty">${escapeHTML(vendor.specialty)}</span>
                        <span class="vendor-status ${vendor.status}"><i class="bi bi-circle-fill"></i>${vendorStatusLabels[vendor.status]}</span>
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
                <button class="vendor-details-toggle" type="button"><i class="bi bi-pencil"></i><span>View Details</span><i class="bi bi-arrow-right"></i></button>
            </div>
        </article>`;
}

function renderVendorDetails(vendor) {
    const assignments = vendor.assignments.length
        ? vendor.assignments.map(function(role, index) {
            return `<li><span>${escapeHTML(role)}</span><button type="button" data-remove-assignment="${index}" aria-label="Remove ${escapeHTML(role)}"><i class="bi bi-x-lg"></i></button></li>`;
        }).join("")
        : '<li class="vendor-detail-empty">No roles assigned to this vendor.</li>';
    const unassignedRoles = openRoles.filter(function(role) { return !vendor.assignments.includes(role); });
    const roleOptions = unassignedRoles.map(function(role) {
        return `<option value="${escapeHTML(role)}">${escapeHTML(role)}</option>`;
    }).join("");
    const submissions = vendor.recentSubmissions.length
        ? vendor.recentSubmissions.map(function(submission) {
            const statusClass = submission.status.toLowerCase().replace(/\s+/g, "-");
            return `<li><strong>${escapeHTML(submission.candidate)}</strong><span>${escapeHTML(submission.role)} · ${escapeHTML(submission.date)}</span><b class="vendor-submission-status ${statusClass}">${escapeHTML(submission.status)}</b></li>`;
        }).join("")
        : '<li class="vendor-detail-empty">No recent submissions recorded.</li>';
    const placements = vendor.placementHistory.length
        ? vendor.placementHistory.map(function(placement) {
            return `<li><strong>${escapeHTML(placement.candidate)}</strong><span>${escapeHTML(placement.role)} · ${escapeHTML(placement.date)}</span><b class="vendor-submission-status placed">Placed</b></li>`;
        }).join("")
        : '<li class="vendor-detail-empty">No placement history recorded.</li>';

    vendorDetailsTitle.textContent = vendor.company;
    vendorDetailsSubtitle.textContent = `${vendorStatusLabels[vendor.status]} · Partner since ${vendor.since}`;
    vendorDetailsBody.innerHTML = `
        <section class="vendor-contact-grid" aria-label="Primary contact details">
            <div><span>Primary contact</span><strong>${escapeHTML(vendor.contact)}</strong></div>
            <div><span>Email</span><a href="mailto:${escapeHTML(vendor.email)}">${escapeHTML(vendor.email)}</a></div>
            <div><span>Phone</span><a href="tel:${escapeHTML(vendor.phone.replace(/[^\d+]/g, ""))}">${escapeHTML(vendor.phone)}</a></div>
            <div><span>Specialty</span><strong>${escapeHTML(vendor.specialty)}</strong></div>
        </section>
        <section class="vendor-performance-panel" aria-label="Vendor performance">
            <strong>Performance</strong>
            <div class="vendor-performance-score"><b>${vendor.performance}</b><span>/100</span></div>
            <div class="vendor-performance-track" role="progressbar" aria-label="Performance score" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${vendor.performance}"><span style="width:${vendor.performance}%"></span></div>
            <div class="vendor-performance-stats"><div><strong>${vendor.submissions}</strong><span>Candidates submitted</span></div><div><strong>${vendor.placements}</strong><span>Placements</span></div><div><strong>${vendor.placementRate}%</strong><span>Placement rate</span></div></div>
        </section>
        <section class="vendor-detail-section">
            <h3>Assigned open roles</h3>
            <ul class="vendor-assigned-roles">${assignments}</ul>
            <div class="vendor-assign-role">
                <label><span class="visually-hidden">Assign vendor to a role</span><select id="vendorRoleSelect"><option value="">Assign this vendor to a role...</option>${roleOptions}</select></label>
                <button type="button" data-assign-role ${unassignedRoles.length ? "" : "disabled"}>Assign</button>
            </div>
            <p class="vendor-details-feedback" id="vendorDetailsFeedback" role="status" aria-live="polite"></p>
        </section>
        <section class="vendor-detail-section">
            <h3>Recent submissions</h3>
            <ul class="vendor-history-list">${submissions}</ul>
        </section>
        <section class="vendor-detail-section">
            <h3>Placement history</h3>
            <ul class="vendor-history-list">${placements}</ul>
        </section>`;
}

function showVendorDetails(vendor) {
    selectedVendor = vendor;
    renderVendorDetails(vendor);
    vendorDetailsDialog.showModal();
}

function populateSpecialtyOptions() {
    const currentSpecialty = specialtyFilter.value;
    specialtyFilter.replaceChildren(new Option("All specialties", ""));
    Array.from(new Set(vendors.map(function(vendor) { return vendor.specialty; })))
        .sort()
        .forEach(function(specialty) {
            specialtyFilter.append(new Option(specialty, specialty));
        });
    specialtyFilter.value = currentSpecialty;
}

function updateVendorMetrics() {
    const metrics = document.querySelectorAll(".vendor-metric > b");
    const statusCounts = {
        all: vendors.length,
        connected: vendors.filter(function(vendor) { return vendor.status === "connected"; }).length,
        paused: vendors.filter(function(vendor) { return vendor.status === "paused"; }).length,
        review: vendors.filter(function(vendor) { return vendor.status === "review"; }).length
    };
    document.querySelectorAll(".vendor-tab").forEach(function(tab) {
        tab.querySelector("span").textContent = statusCounts[tab.dataset.vendorStatus];
    });
    metrics[0].textContent = vendors.length;
    metrics[1].textContent = statusCounts.connected;
    metrics[2].textContent = Math.round(vendors.reduce(function(total, vendor) { return total + vendor.performance; }, 0) / vendors.length);
    metrics[3].textContent = vendors.reduce(function(total, vendor) { return total + vendor.placements; }, 0);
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
populateSpecialtyOptions();
updateVendorMetrics();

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
    const record = event.target.closest(".vendor-record");
    if (!record) return;
    const button = event.target.closest(".vendor-details-toggle");
    if (!button && event.target.closest("button, a, input, select, textarea, [contenteditable='true']")) return;
    const vendorId = Number(record.dataset.vendorId);
    const vendor = vendors[vendorId];
    if (!vendor) return;
    showVendorDetails(vendor);
});

vendorList.addEventListener("keydown", function(event) {
    const record = event.target.closest(".vendor-record");
    if (!record || event.target !== record || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    const vendor = vendors[Number(record.dataset.vendorId)];
    if (vendor) showVendorDetails(vendor);
});

vendorDetailsBody.addEventListener("click", function(event) {
    if (!selectedVendor) return;
    const removeButton = event.target.closest("[data-remove-assignment]");
    if (removeButton) {
        selectedVendor.assignments.splice(Number(removeButton.dataset.removeAssignment), 1);
        vendorList.innerHTML = vendors.map(renderVendor).join("");
        filterVendors();
        renderVendorDetails(selectedVendor);
        return;
    }

    const assignButton = event.target.closest("[data-assign-role]");
    if (assignButton) {
        const roleSelect = document.getElementById("vendorRoleSelect");
        if (!roleSelect.value) {
            roleSelect.focus();
            return;
        }
        selectedVendor.assignments.push(roleSelect.value);
        vendorList.innerHTML = vendors.map(renderVendor).join("");
        filterVendors();
        renderVendorDetails(selectedVendor);
    }
});

document.getElementById("editVendorButton").addEventListener("click", function() {
    if (!selectedVendor) return;
    vendorEditForm.elements.company.value = selectedVendor.company;
    vendorEditForm.elements.contact.value = selectedVendor.contact;
    vendorEditForm.elements.email.value = selectedVendor.email;
    vendorEditForm.elements.phone.value = selectedVendor.phone;
    vendorEditForm.elements.specialty.replaceChildren();
    Array.from(new Set(openRoles.length ? vendors.map(function(vendor) { return vendor.specialty; }).concat(selectedVendor.specialty) : [selectedVendor.specialty]))
        .sort()
        .forEach(function(specialty) {
            vendorEditForm.elements.specialty.append(new Option(specialty, specialty, false, specialty === selectedVendor.specialty));
        });
    vendorEditForm.elements.status.value = selectedVendor.status;
    vendorDetailsDialog.close();
    vendorEditDialog.showModal();
});

vendorEditForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!selectedVendor || !vendorEditForm.reportValidity()) return;
    const formData = new FormData(vendorEditForm);
    selectedVendor.company = formData.get("company").trim();
    selectedVendor.contact = formData.get("contact").trim();
    selectedVendor.email = formData.get("email").trim();
    selectedVendor.phone = formData.get("phone").trim();
    selectedVendor.specialty = formData.get("specialty");
    selectedVendor.status = formData.get("status");
    vendorList.innerHTML = vendors.map(renderVendor).join("");
    populateSpecialtyOptions();
    updateVendorMetrics();
    filterVendors();
    vendorEditDialog.close();
    showVendorDetails(selectedVendor);
});

document.querySelectorAll(".vendor-dialog-close, [data-close-vendor-details], .vendor-dialog-cancel").forEach(function(button) {
    button.addEventListener("click", function() {
        const dialog = button.closest("dialog");
        dialog.close();
        if (dialog === vendorEditDialog && selectedVendor) {
            renderVendorDetails(selectedVendor);
            vendorDetailsDialog.showModal();
        }
    });
});

[vendorDetailsDialog, vendorEditDialog].forEach(function(dialog) {
    dialog.addEventListener("click", function(event) {
        if (event.target === dialog) {
            dialog.close();
            if (dialog === vendorEditDialog && selectedVendor) {
                renderVendorDetails(selectedVendor);
                vendorDetailsDialog.showModal();
            }
        }
    });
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
