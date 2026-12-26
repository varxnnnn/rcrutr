const offers = [
    {
        id: 1, candidate: "Nina Patel", role: "Senior Data Scientist", department: "Data",
        type: "Full-time", payPeriod: "Annual", salary: 158000, bonus: 12000, rsu: 0.05,
        equityNote: "0.05% RSUs vesting over 4 years", approver: "Sarah Jenkins",
        draftedDate: "2026-09-18", status: "accepted",
        notes: "Start date Nov 2. Signing bonus not requested for this requisition.",
        history: [
            { title: "Offer drafted", date: "Sep 18, 2026" },
            { title: "Submitted to Sarah Jenkins for approval", date: "Sep 19, 2026" },
            { title: "Approved and marked sent to candidate", date: "Sep 20, 2026" },
            { title: "Candidate accepted (recorded locally)", date: "Sep 24, 2026" }
        ]
    },
    {
        id: 2, candidate: "Priya Shah", role: "Frontend Engineer - React", department: "Engineering",
        type: "Full-time", salary: 142000, bonus: 8000, rsu: 0.03, approver: "Ravi Chandra",
        draftedDate: "2026-10-05", status: "awaiting", notes: ""
    },
    {
        id: 3, candidate: "Elena Brooks", role: "Director of Marketing", department: "Marketing",
        type: "Full-time", salary: 176000, bonus: 15000, rsu: 0.08, approver: "David Morgan",
        draftedDate: "2026-10-20", status: "approval", pendingSince: "Oct 20, 2026", notes: ""
    },
    {
        id: 4, candidate: "Maya Patel", role: "Senior Data Scientist", department: "Data",
        type: "Full-time", salary: 152000, bonus: 10000, rsu: 0.04, approver: "Sarah Jenkins",
        draftedDate: "2026-10-21", status: "draft", notes: ""
    },
    {
        id: 5, candidate: "Sofia Martinez", role: "Senior Data Scientist", department: "Data",
        type: "Contract", hourlyRate: 135, bonus: 0, rsu: 0, approver: "Ana Petrova",
        draftedDate: "2026-09-02", status: "declined", notes: "Contract-to-hire conversion clause attached"
    }
];

const offerList = document.getElementById("offerList");
const searchInput = document.getElementById("offerSearch");
const emptyMessage = document.getElementById("offerEmpty");
const offerDialog = document.getElementById("offerDialog");
const offerForm = document.getElementById("offerForm");
const detailsDialog = document.getElementById("offerDetailsDialog");
let selectedStatus = "all";
let editingOfferId = null;
let nextOfferId = 6;
let toastTimer;
let detailsOfferId = null;

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function formatMoney(amount) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
    }).format(amount);
}

function formatDraftedDate(dateString) {
    const parts = dateString.split("-").map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "2-digit" }).format(date);
}

function compensationSummary(offer) {
    if (offer.hourlyRate) {
        return `${formatMoney(offer.hourlyRate)}/hr · ${offer.notes ? escapeHTML(offer.notes) : "Hourly contract rate"}`;
    }
    const salary = `${formatMoney(offer.salary)}/${offer.payPeriod === "Monthly" ? "mo" : "yr"}`;
    const bonus = offer.bonus ? ` + ${formatMoney(offer.bonus)} bonus` : "";
    const rsu = offer.equityNote ? ` · ${escapeHTML(offer.equityNote)}` : offer.rsu ? ` · ${Number(offer.rsu).toLocaleString("en-US", { maximumFractionDigits: 2 })}% RSUs vesting over 4 years` : "";
    return `${salary}${bonus}${rsu}`;
}

function offerActions(offer) {
    const editButton = `<button class="offer-icon-action" type="button" aria-label="Edit ${escapeHTML(offer.candidate)} offer" data-offer-action="edit" data-offer-id="${offer.id}"><i class="bi bi-pencil"></i></button>`;
    if (offer.status === "draft") {
        return `${editButton}<button class="offer-action primary-action" type="button" data-offer-action="submit" data-offer-id="${offer.id}">Submit for Approval</button>`;
    }
    if (offer.status === "approval") {
        return `<button class="nudge-action" type="button" data-offer-action="nudge" data-offer-id="${offer.id}"><i class="bi bi-bell"></i> Nudge</button><span class="offer-action-note">· pending since ${escapeHTML(offer.pendingSince || "today")}</span><div class="offer-actions-spacer"></div>${editButton}<button class="offer-action" type="button" data-offer-action="approve" data-offer-id="${offer.id}">Approve</button>`;
    }
    if (offer.status === "awaiting") {
        return `${editButton}<button class="offer-action" type="button" data-offer-action="accept" data-offer-id="${offer.id}">Accepted</button><button class="offer-action" type="button" data-offer-action="decline" data-offer-id="${offer.id}">Declined</button>`;
    }
    return `${editButton}<button class="offer-details-action" type="button" data-offer-action="details" data-offer-id="${offer.id}">View Details <i class="bi bi-arrow-right"></i></button>`;
}

function offerCard(offer) {
    const statusLabels = {
        draft: "Draft",
        approval: "In Approval",
        awaiting: "Awaiting Response",
        accepted: "Accepted",
        declined: "Declined"
    };
    const statusClass = offer.status === "awaiting" ? "awaiting" : offer.status;
    const base = offer.hourlyRate ? formatMoney(offer.hourlyRate) : formatMoney(offer.salary);
    const bonus = offer.bonus ? formatMoney(offer.bonus) : "—";
    return `
        <article class="offer-card ${offer.status === "accepted" ? "is-accepted" : ""}" data-status="${offer.status}">
            <div class="offer-card-main">
                <div class="offer-summary">
                    <div class="offer-title-row">
                        <h2>${escapeHTML(offer.candidate)}</h2>
                        <span class="offer-role">${escapeHTML(offer.role)}</span>
                        <span class="offer-status ${statusClass}"><i class="bi bi-circle-fill"></i>${statusLabels[offer.status]}</span>
                    </div>
                    <p>${compensationSummary(offer)}</p>
                </div>
                <div class="offer-values">
                    <div><span>Base</span><strong>${base}</strong></div>
                    <div><span>Bonus</span><strong>${bonus}</strong></div>
                    <div><span>Approver</span><strong>${escapeHTML(offer.approver)}</strong></div>
                </div>
            </div>
            <footer class="offer-card-footer">
                <span>Drafted ${formatDraftedDate(offer.draftedDate)}</span>
                <div class="offer-card-actions">${offerActions(offer)}</div>
            </footer>
        </article>`;
}

function updateMetrics() {
    const counts = {
        all: offers.length,
        draft: offers.filter(function(offer) { return offer.status === "draft"; }).length,
        approval: offers.filter(function(offer) { return offer.status === "approval"; }).length,
        awaiting: offers.filter(function(offer) { return offer.status === "awaiting"; }).length,
        accepted: offers.filter(function(offer) { return offer.status === "accepted"; }).length,
        declined: offers.filter(function(offer) { return offer.status === "declined"; }).length
    };
    document.getElementById("draftMetric").textContent = counts.draft;
    document.getElementById("approvalMetric").textContent = counts.approval;
    document.getElementById("awaitingMetric").textContent = counts.awaiting;
    document.getElementById("acceptedMetric").textContent = counts.accepted;
    document.querySelectorAll(".offer-tab").forEach(function(tab) {
        tab.querySelector("span").textContent = counts[tab.dataset.offerStatus];
    });
}

function renderOffers() {
    const query = searchInput.value.trim().toLowerCase();
    const matching = offers.filter(function(offer) {
        const statusMatches = selectedStatus === "all" || offer.status === selectedStatus;
        const searchMatches = !query || [offer.candidate, offer.role, offer.department, offer.approver].join(" ").toLowerCase().includes(query);
        return statusMatches && searchMatches;
    });
    offerList.innerHTML = matching.map(offerCard).join("");
    emptyMessage.hidden = matching.length > 0;
    updateMetrics();
}

function openOfferForm(offer) {
    editingOfferId = offer ? offer.id : null;
    offerForm.reset();
    const roleSelect = offerForm.elements.role;
    if (offer) {
        if (!Array.from(roleSelect.options).some(function(option) { return option.value === offer.role; })) {
            roleSelect.add(new Option(offer.role, offer.role));
        }
        offerForm.elements.candidate.value = offer.candidate;
        roleSelect.value = offer.role;
        offerForm.elements.payPeriod.value = offer.payPeriod || (offer.hourlyRate ? "Hourly" : "Annual");
        offerForm.elements.baseAmount.value = offer.hourlyRate || offer.salary || "";
        offerForm.elements.bonus.value = offer.bonus || "";
        offerForm.elements.equityNote.value = offer.equityNote || (offer.rsu ? `${Number(offer.rsu).toLocaleString("en-US", { maximumFractionDigits: 2 })}% RSUs vesting over 4 years` : "");
        offerForm.elements.department.value = offer.department;
        offerForm.elements.type.value = offer.type;
        offerForm.elements.approver.value = offer.approver;
        offerForm.elements.draftedDate.value = offer.draftedDate;
        offerForm.elements.notes.value = offer.notes || "";
    } else {
        offerForm.elements.draftedDate.value = new Date().toISOString().slice(0, 10);
        offerForm.elements.payPeriod.value = "Annual";
        offerForm.elements.type.value = "Full-time";
    }
    offerDialog.classList.toggle("is-editing", Boolean(offer));
    document.getElementById("offerDialogTitle").textContent = offer ? "Edit Offer" : "Create offer";
    document.getElementById("offerDialogSubtitle").textContent = offer ? "Update the terms of this offer." : "";
    offerForm.querySelector(".dialog-submit").textContent = offer ? "Save Changes" : "Save as draft";
    updateCustomRoleField();
    offerDialog.showModal();
}

function updateCustomRoleField() {
    const isCustomRole = offerForm.elements.role.value === "__other";
    const customRoleField = offerForm.querySelector(".offer-field-custom-role");
    customRoleField.hidden = !isCustomRole;
    offerForm.elements.customRole.required = isCustomRole;
    if (!isCustomRole) offerForm.elements.customRole.value = "";
}

function openOfferDetails(offer) {
    detailsOfferId = offer.id;
    const statusLabel = offer.status === "awaiting" ? "Awaiting Response" : offer.status.charAt(0).toUpperCase() + offer.status.slice(1);
    const baseAmount = offer.hourlyRate ? `${formatMoney(offer.hourlyRate)}/hr` : `${formatMoney(offer.salary)}/yr`;
    const bonus = offer.bonus ? ` + ${formatMoney(offer.bonus)} bonus` : "";
    const equity = offer.equityNote || (offer.rsu ? `${Number(offer.rsu).toLocaleString("en-US", { maximumFractionDigits: 2 })}% RSUs vesting over 4 years` : "");
    const compensationDetails = `${offer.hourlyRate ? `${formatMoney(offer.hourlyRate)} hourly rate` : `${formatMoney(offer.salary)} base`}${offer.bonus ? ` + ${formatMoney(offer.bonus)} bonus` : ""}${equity ? ` · ${equity}` : ""}`;
    const history = offer.history || [{ title: "Offer drafted", date: formatDraftedDate(offer.draftedDate) }];
    document.getElementById("detailsTitle").textContent = `${offer.candidate} — Offer`;
    document.getElementById("detailsSubtitle").textContent = `${offer.role} · ${statusLabel}`;
    document.getElementById("offerDetailsBody").innerHTML = `
        <section class="offer-compensation-banner">
            <span class="offer-compensation-icon"><i class="bi bi-cash-coin"></i></span>
            <span class="offer-compensation-copy"><strong>${baseAmount}${bonus}</strong><small>${escapeHTML(compensationDetails)}</small></span>
            <button type="button" class="offer-candidate-button" data-offer-action="view-candidate">View Candidate</button>
        </section>
        <div class="offer-detail-meta">
            <div><span>APPROVER</span><strong>${escapeHTML(offer.approver)}</strong></div>
            <div><span>CREATED</span><strong>${formatDraftedDate(offer.draftedDate)}</strong></div>
        </div>
        ${offer.notes ? `<section class="offer-detail-notes"><h3>Notes</h3><p>${escapeHTML(offer.notes)}</p></section>` : ""}
        <p class="offer-local-notice">${offer.status === "accepted" ? "Accepted locally — no e-sign, onboarding, or HCM integration is connected." : "Offer activity is recorded locally — no e-sign or email integration is connected."}</p>
        <section class="offer-history"><h3>History</h3><ol>${history.map(function(item) {
            return `<li><span>${escapeHTML(item.title)}</span><time>${escapeHTML(item.date)}</time></li>`;
        }).join("")}</ol></section>`;
    detailsDialog.showModal();
}

function showOfferToast(message) {
    let toast = document.querySelector(".offer-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.className = "offer-toast";
        toast.setAttribute("role", "status");
        document.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function() { toast.classList.remove("is-visible"); }, 2600);
}

function closeDialogFromButton(button) {
    button.addEventListener("click", function() {
        button.closest("dialog").close();
    });
}

document.querySelectorAll(".dialog-close, .dialog-cancel").forEach(closeDialogFromButton);
document.querySelectorAll(".offer-dialog").forEach(function(dialog) {
    dialog.addEventListener("click", function(event) {
        if (event.target === dialog) dialog.close();
    });
});

document.querySelector(".create-offer").addEventListener("click", function() { openOfferForm(null); });
offerForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const values = new FormData(offerForm);
    const selectedRole = values.get("role");
    const role = selectedRole === "__other" ? values.get("customRole").trim() : selectedRole;
    if (!role) {
        offerForm.elements.role.focus();
        return;
    }
    const isNewOffer = editingOfferId === null;
    const offer = isNewOffer
        ? { id: nextOfferId++, status: "draft" }
        : offers.find(function(item) { return item.id === editingOfferId; });
    offer.candidate = values.get("candidate").trim();
    offer.role = role.trim();
    offer.department = values.get("department").trim() || (offer.role.includes("Engineer") ? "Engineering" : offer.role.includes("Marketing") ? "Marketing" : "Data");
    offer.type = values.get("type") || "Full-time";
    offer.payPeriod = values.get("payPeriod");
    const baseAmount = Number(values.get("baseAmount")) || 0;
    offer.salary = offer.payPeriod === "Hourly" ? 0 : baseAmount;
    offer.hourlyRate = offer.payPeriod === "Hourly" ? baseAmount : 0;
    offer.bonus = Number(values.get("bonus")) || 0;
    offer.equityNote = values.get("equityNote").trim();
    const rsuMatch = offer.equityNote.match(/^\s*(\d+(?:\.\d+)?)\s*%/);
    offer.rsu = rsuMatch ? Number(rsuMatch[1]) : 0;
    offer.approver = values.get("approver").trim();
    offer.draftedDate = values.get("draftedDate");
    offer.notes = values.get("notes").trim();
    if (!offers.some(function(item) { return item.id === offer.id; })) offers.unshift(offer);
    offerDialog.close();
    if (isNewOffer) {
        selectedStatus = "all";
        document.querySelectorAll(".offer-tab").forEach(function(tab) {
            const active = tab.dataset.offerStatus === "all";
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
        });
    }
    renderOffers();
});

document.querySelector(".offer-tabs").addEventListener("click", function(event) {
    const tab = event.target.closest(".offer-tab");
    if (!tab) return;
    selectedStatus = tab.dataset.offerStatus;
    document.querySelectorAll(".offer-tab").forEach(function(item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
    });
    renderOffers();
});

searchInput.addEventListener("input", renderOffers);
offerForm.elements.role.addEventListener("change", updateCustomRoleField);
offerList.addEventListener("click", function(event) {
    const button = event.target.closest("[data-offer-action]");
    if (!button) return;
    const offer = offers.find(function(item) { return item.id === Number(button.dataset.offerId); });
    if (!offer) return;
    const action = button.dataset.offerAction;
    if (action === "edit") openOfferForm(offer);
    else if (action === "details") openOfferDetails(offer);
    else if (action === "submit") {
        offer.status = "approval";
        offer.pendingSince = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date());
        renderOffers();
        showOfferToast("Offer submitted for approval.");
    } else if (action === "approve") {
        offer.status = "awaiting";
        offer.sentDate = new Date().toISOString().slice(0, 10);
        renderOffers();
        showOfferToast("Offer approved and marked as sent locally.");
    } else if (action === "accept" || action === "decline") {
        offer.status = action === "accept" ? "accepted" : "declined";
        renderOffers();
        showOfferToast(action === "accept" ? "Offer acceptance recorded locally." : "Offer declined locally.");
    } else if (action === "nudge") {
        offer.pendingSince = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date());
        renderOffers();
        showOfferToast("Approver nudge recorded locally; no message was sent.");
    }
});

document.getElementById("detailsEditButton").addEventListener("click", function() {
    const offer = offers.find(function(item) { return item.id === detailsOfferId; });
    if (!offer) return;
    detailsDialog.close();
    openOfferForm(offer);
});

document.getElementById("offerDetailsBody").addEventListener("click", function(event) {
    if (!event.target.closest("[data-offer-action='view-candidate']")) return;
    const offer = offers.find(function(item) { return item.id === detailsOfferId; });
    if (!offer) return;
    window.location.href = `candidate-profile.html?${new URLSearchParams({ candidate: offer.candidate, title: offer.role })}`;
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
renderOffers();
