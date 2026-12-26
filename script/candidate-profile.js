const profileParams = new URLSearchParams(window.location.search);
const serializedProfile = profileParams.get("profile");
const candidateProfile = serializedProfile ? JSON.parse(serializedProfile) : null;
const requestedName = profileParams.get("candidate") || "Amara Reyes";
const isAmaraProfile = candidateProfile ? candidateProfile.id === "RC-401" : requestedName.toLowerCase() === "amara reyes";
const profileName = candidateProfile ? candidateProfile.name : isAmaraProfile ? "Amara Reyes" : requestedName;
const profileTitle = isAmaraProfile ? "Senior Data Scientist" : candidateProfile ? candidateProfile.title || candidateProfile.skills[0][0] : profileParams.get("title") || "Candidate";
const profileCompany = isAmaraProfile ? "Accenture" : candidateProfile ? candidateProfile.company || candidateProfile.career[0][2] : profileParams.get("company") || "Company not provided";
const profileLocation = isAmaraProfile ? "Austin, Texas, United States" : candidateProfile ? candidateProfile.location : profileParams.get("location") || "Location not provided";
const profileInitials = profileName.trim().split(/\s+/).map(function(part) { return part[0]; }).join("").slice(0, 2).toUpperCase();
const profilePhoto = document.getElementById("profileInitials");

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

document.title = "RCRUTR - " + profileName;
document.getElementById("profileName").textContent = profileName;
document.getElementById("profileBreadcrumbName").textContent = profileName;
profilePhoto.textContent = profileInitials;
if (candidateProfile && candidateProfile.color) profilePhoto.classList.add(candidateProfile.color);
document.getElementById("profileRole").textContent = profileTitle + " at " + profileCompany;
document.getElementById("profileLocation").textContent = profileLocation;
document.getElementById("rejectCandidateName").textContent = profileName;

if (candidateProfile && candidateProfile.workflow && !isAmaraProfile) {
    document.getElementById("profileStatus").textContent = candidateProfile.status;
    document.getElementById("profileEmail").textContent = candidateProfile.email || "Contact details not provided";
    const profilePhone = document.getElementById("profilePhone");
    profilePhone.textContent = candidateProfile.phone || "";
    profilePhone.parentElement.hidden = !candidateProfile.phone;
    document.querySelector(".reject-dialog form > header p").textContent = "This action will archive " + profileName + " from this candidate's current requisition.";
    const actions = {
        "ai-screen": ["Dispatch AI Screen Invite", "AI screen invite is not connected in this local demo."],
        interview: ["Launch Live Evaluation Room", "Evaluation room launch is not connected in this local demo."],
        review: ["Approve & Send to VP Review", "VP review routing is not connected in this local demo."],
        executive: ["Approve Offer Package", "Offer approval is not connected in this local demo."],
        counteroffer: ["Send Offer via DocuSign", "DocuSign is not connected in this local demo."],
        onboarding: ["Complete & Archive Candidate", "Candidate archive is not connected in this local demo."]
    };
    const action = actions[candidateProfile.workflow] || ["Candidate Action", "This workflow is not connected in this local demo."];
    const primaryAction = document.querySelector(".profile-primary-button");
    primaryAction.innerHTML = escapeHTML(action[0]) + ' <i class="bi bi-arrow-right"></i>';
    primaryAction.dataset.profileNotice = action[1];
    document.querySelector(".candidate-profile-content").innerHTML = renderCandidateOperations(candidateProfile);
} else if (candidateProfile && !isAmaraProfile) {
    document.getElementById("profileStatus").textContent = candidateProfile.status;
    document.getElementById("profileEmail").textContent = "Contact details not provided";
    document.getElementById("profilePhone").parentElement.hidden = true;
    document.querySelector(".reject-dialog form > header p").textContent = "This action will archive " + profileName + " from this candidate's current requisition.";

    const criteria = candidateProfile.skills;
    const score = candidateProfile.score;
    const overviewParagraphs = document.querySelectorAll(".overview-copy > p:not(.full-summary)");
    overviewParagraphs[0].textContent = profileName + " is being considered for " + criteria[0][0] + " with " + criteria[1][0] + ".";
    overviewParagraphs[1].innerHTML = "<strong>Role:</strong> " + escapeHTML(criteria[0][0]);
    overviewParagraphs[2].innerHTML = "<strong>Experience:</strong> " + escapeHTML(criteria[1][0]);
    overviewParagraphs[3].innerHTML = "<strong>Location:</strong> " + escapeHTML(candidateProfile.location);
    document.querySelector(".full-summary").textContent = profileName + " is located in " + candidateProfile.location + " and is currently marked as " + candidateProfile.status.toLowerCase() + ".";
    document.querySelector(".overview-match-ring strong").textContent = score + "%";
    document.querySelector(".overview-match-ring").style.background = "conic-gradient(#13a574 0 " + score + "%, #cfeddf " + score + "%)";
    document.querySelector(".overview-match > strong").textContent = candidateProfile.matchCount;
    document.querySelector(".match-accuracy-card > div b").textContent = score + "% match";
    document.querySelector(".match-accuracy-card > h2").textContent = "Candidate Profile Matched";
    document.querySelector(".match-accuracy-card > p").textContent = "Profile scored " + score + "% against the current requisition criteria.";
    document.querySelector(".resume-file strong").textContent = profileName.replace(/\s+/g, "_") + "_Resume.pdf";
    document.querySelector(".resume-file small").textContent = "Candidate document";
    document.querySelector(".experience-stats").hidden = true;

    document.querySelector(".career-timeline").innerHTML = candidateProfile.career.map(function(job) {
        return '<li><span class="timeline-icon ' + escapeHTML(job[4]) + '">' + escapeHTML(job[0]) + '</span><div><strong>' + escapeHTML(job[1]) + ' at <a href="#experienceTitle">' + escapeHTML(job[2]) + '</a></strong><small>' + escapeHTML(job[3]) + '</small></div></li>';
    }).join("");
    document.querySelector(".education-list").innerHTML = candidateProfile.education.map(function(school) {
        return '<article><span><i class="bi bi-mortarboard"></i></span><div><strong>' + escapeHTML(school[1]) + '</strong><a href="#educationTitle">' + escapeHTML(school[2]) + '</a><small>' + escapeHTML(school[3]) + '</small></div></article>';
    }).join("");
    document.querySelector(".skills-card > h3").textContent = "MATCHED CANDIDATE CRITERIA";
    document.querySelector(".core-skills").innerHTML = criteria.map(function(skill) {
        return '<article><span class="skill-logo"><i class="bi ' + (skill[1] ? "bi-check-circle" : "bi-circle") + '"></i></span><div><strong>' + escapeHTML(skill[0]) + '</strong><small>' + (skill[1] ? "Matched" : "Needs review") + '</small></div></article>';
    }).join("");
    document.querySelector(".skills-card > h3:nth-of-type(2)").hidden = true;
    document.querySelector(".skill-tags").hidden = true;
    document.querySelector(".competencies").innerHTML = criteria.map(function(skill) {
        return '<li>' + escapeHTML(skill[0]) + '</li>';
    }).join("");
    document.querySelector(".briefing-note blockquote").textContent = profileName + " is listed for " + profileTitle + " in " + candidateProfile.location + ".";
    const stageDetails = {
        screening: {
            currentStep: 1,
            label: "AI Screening",
            panelStage: "STAGE 2 REVIEW",
            panelTitle: "AI Screening Review",
            panelDescription: "Review the candidate's screening status and matched criteria before advancing.",
            action: "Dispatch AI Screen Invite",
            actionNotice: "AI screen invite is not connected in this local demo.",
            checkbox: "Initial outreach is ready to send once the screening invite is confirmed."
        },
        technical: {
            currentStep: 2,
            label: "Hiring Manager Review",
            panelStage: "STAGE 3 REVIEW",
            panelTitle: "Technical Interview Review",
            panelDescription: "Review the candidate's skills, experience, and interview status before moving to the next stage.",
            action: "Review Technical Interview",
            actionNotice: "Interview review is not connected in this local demo.",
            checkbox: "Confirm technical feedback is ready before moving the candidate to the next stage."
        },
        offer: {
            currentStep: 4,
            label: "Offer",
            panelStage: "STAGE 5 REVIEW",
            panelTitle: "Offer Package Review",
            panelDescription: "Review the candidate's offer status and matched criteria before finalizing.",
            action: "Review Offer Package",
            actionNotice: "Offer review is not connected in this local demo.",
            checkbox: "Verify the offer package before sending it to the candidate."
        }
    }[candidateProfile.stage];

    if (stageDetails) {
        document.querySelector(".activity-card > p").innerHTML = "<strong>Current stage</strong><br>" + escapeHTML(stageDetails.label);
        document.querySelector(".sourcing-card-labels > span").textContent = stageDetails.panelStage;
        document.querySelector(".sourcing-card-labels > b").innerHTML = "<i></i> " + escapeHTML(candidateProfile.status);
        document.querySelector(".sourcing-match-card > h2").textContent = stageDetails.panelTitle;
        document.querySelector(".sourcing-match-card > p").textContent = stageDetails.panelDescription;
        document.querySelector(".sourcing-lead > span").textContent = "RECRUITER OWNER";
        document.querySelector(".sourcing-lead em").textContent = "Owner";
        document.querySelector(".outreach-check").lastChild.textContent = " " + stageDetails.checkbox;

        const primaryAction = document.querySelector(".profile-primary-button");
        primaryAction.innerHTML = escapeHTML(stageDetails.action) + ' <i class="bi bi-arrow-right"></i>';
        primaryAction.dataset.profileNotice = stageDetails.actionNotice;
        const sideAction = document.querySelector(".side-invite-button");
        sideAction.innerHTML = escapeHTML(stageDetails.action) + ' <i class="bi bi-arrow-right"></i>';
        sideAction.dataset.profileNotice = stageDetails.actionNotice;

        document.querySelectorAll(".profile-journey li").forEach(function(step, index) {
            const complete = index < stageDetails.currentStep;
            const active = index === stageDetails.currentStep;
            step.classList.toggle("is-complete", complete);
            step.classList.toggle("is-current", active);
            if (active) step.setAttribute("aria-current", "step");
            else step.removeAttribute("aria-current");
            if (complete) step.querySelector("i").className = "bi bi-check-lg";
            step.querySelector("small").textContent = complete ? "Completed" : active ? "In progress" : "Upcoming";
        });
    }
} else if (!isAmaraProfile) {
    document.getElementById("profileStatus").textContent = "Candidate profile";
    document.getElementById("profileEmail").textContent = "Contact details not provided";
    document.getElementById("profilePhone").hidden = true;
    document.querySelector(".candidate-overview").hidden = true;
    document.querySelector(".experience-card").hidden = true;
    document.querySelector(".education-card").hidden = true;
    document.querySelector(".skills-card").hidden = true;
    document.querySelector(".profile-side-column").innerHTML = '<section class="profile-card profile-unavailable"><span class="section-icon"><i class="bi bi-person-lines-fill"></i></span><h2>Profile details unavailable</h2><p>This local demo does not include a complete profile for ' + profileName.replace(/[&<>"']/g, function(character) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]; }) + '.</p><a href="candidates.html">Back to Candidates</a></section>';
}

const rejectDialog = document.getElementById("rejectDialog");
const toast = document.getElementById("profileToast");
let toastTimer;

function showProfileToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function() { toast.classList.remove("is-visible"); }, 2600);
}

document.addEventListener("click", function(event) {
    const openRejectButton = event.target.closest("[data-open-reject]");
    if (openRejectButton) {
        rejectDialog.showModal();
        return;
    }

    const closeRejectButton = event.target.closest("[data-close-reject]");
    if (closeRejectButton) {
        rejectDialog.close();
        return;
    }

    const noticeButton = event.target.closest("[data-profile-notice]");
    if (noticeButton) {
        showProfileToast(noticeButton.dataset.profileNotice);
        return;
    }

    const tab = event.target.closest(".profile-tabs a");
    if (tab) {
        document.querySelectorAll(".profile-tabs a").forEach(function(item) {
            const active = item === tab;
            item.classList.toggle("is-active", active);
            if (active) item.setAttribute("aria-current", "location");
            else item.removeAttribute("aria-current");
        });
        return;
    }

    const readSummaryButton = event.target.closest(".read-summary-button");
    if (readSummaryButton) {
        const expanded = readSummaryButton.getAttribute("aria-expanded") === "true";
        readSummaryButton.setAttribute("aria-expanded", String(!expanded));
        document.querySelector(".full-summary").hidden = expanded;
        readSummaryButton.innerHTML = expanded ? 'Read full summary <i class="bi bi-chevron-right"></i>' : 'Show less <i class="bi bi-chevron-up"></i>';
        return;
    }

    if (event.target === rejectDialog) rejectDialog.close();
});

document.getElementById("rejectForm").addEventListener("submit", function(event) {
    event.preventDefault();
    if (!this.reportValidity()) return;
    rejectDialog.close();
    showProfileToast("Rejection is a local demo action; " + profileName + " has not been archived.");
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
