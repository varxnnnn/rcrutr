const searchCandidates = [
    {
        name: "Amara Reyes", initials: "AR", color: "avatar-rose", id: "RC-401", title: "Senior Data Scientist",
        company: "Accenture", location: "Austin, Texas, United States", years: 3.3, source: "LinkedIn", score: 100,
        status: "Open to work",
        skills: [["Data Scientist", true], ["3yr 3mo total experience", true], ["US Citizen", true], ["Texas (Hybrid)", true], ["Python & Machine Learning", true]],
        career: [["A", "Data Scientist", "Accenture", "May 2025 - Present (2yr 4mo) · Full-time", "career-purple"], ["D", "Data Analyst", "Deloitte", "Jun 2023 - Apr 2024 (11mo) · Contractor", "career-dark"]],
        education: [["F", "M.S. Computer Science", "Florida State University", "2022 - 2024"], ["F", "B.S. Computer Science", "Florida State University", "2017 - 2021"]]
    },
    {
        name: "Daniel Kim", initials: "DK", color: "avatar-blue", id: "RC-402", title: "Data Analyst",
        company: "Viridian Analytics", location: "Dallas, Texas, United States", years: 3.3, source: "Your ATS", score: 92,
        status: "Open to work",
        skills: [["Data Scientist", true], ["3yr 3mo total experience", true], ["US Citizen", true], ["Texas (Hybrid)", true], ["Python & Machine Learning", false]],
        career: [["V", "Data Analyst", "Viridian Analytics", "Jan 2023 - Present (2yr 8mo) · Full-time", "career-green"], ["P", "Junior Data Scientist", "Planter", "Jun 2021 - Dec 2022 (1yr 6mo) · Full-time", "career-orange"]],
        education: [["B", "B.S. Computer Science", "UC Berkeley", "2017 - 2021"]]
    },
    {
        name: "Maya Patel", initials: "MP", color: "avatar-coral", id: "RC-403", title: "Staff Machine Learning Engineer",
        company: "Acme AI", location: "Austin, Texas, United States", years: 7.6, source: "Indeed", score: 96,
        status: "Interview completed",
        skills: [["Staff ML Engineer", true], ["7+ years experience", true], ["US Citizen", true], ["Austin (Hybrid)", true], ["Distributed ML systems", true]],
        career: [["A", "Staff Machine Learning Engineer", "Acme AI", "Feb 2022 - Present (3yr 7mo) · Full-time", "career-purple"], ["N", "Senior Software Engineer", "Northstar Labs", "Jul 2018 - Jan 2022 (3yr 7mo) · Full-time", "career-green"]],
        education: [["T", "M.S. Computer Science", "The University of Texas at Austin", "2016 - 2018"]]
    },
    {
        name: "Sofia Martinez", initials: "SM", color: "avatar-violet", id: "RC-408", title: "Lead Data Scientist",
        company: "Acme AI", location: "Austin, Texas, United States", years: 8.2, source: "LinkedIn", score: 97,
        status: "HR review passed",
        skills: [["Lead Data Scientist", true], ["8+ years experience", true], ["US Citizen", true], ["Austin (Hybrid)", true], ["Python & Machine Learning", true]],
        career: [["A", "Lead Data Scientist", "Acme AI", "Mar 2021 - Present (4yr 7mo) · Full-time", "career-purple"], ["O", "Senior Data Scientist", "Orbit Systems", "Aug 2017 - Feb 2021 (3yr 7mo) · Full-time", "career-green"]],
        education: [["F", "M.S. Computer Science", "Florida State University", "2017 - 2019"]]
    },
    {
        name: "Elena Brooks", initials: "EB", color: "avatar-aqua", id: "RC-405", title: "Data Scientist",
        company: "Accenture", location: "Austin, Texas, United States", years: 3.3, source: "LinkedIn", score: 100,
        status: "Executive clearance",
        skills: [["Senior Data Scientist", true], ["3yr 3mo total experience", true], ["US Citizen", true], ["Austin, TX Market", true], ["Python & Machine Learning", true]],
        career: [["A", "Data Scientist", "Accenture", "May 2025 - Present (2yr 4mo) · Full-time", "career-purple"], ["D", "Data Analyst", "Deloitte", "Jun 2023 - Apr 2024 (11mo) · Contractor", "career-dark"]],
        education: [["F", "M.S. Computer Science", "Florida State University", "2022 - 2024"]]
    },
    {
        name: "Priya Shah", initials: "PS", color: "avatar-mint", id: "RC-406", title: "Lead Data Scientist",
        company: "Accenture", location: "Austin, Texas, United States", years: 8.5, source: "Google Drive", score: 98,
        status: "Offer package ready",
        skills: [["Lead Data Scientist", true], ["8+ years experience", true], ["US Citizen", true], ["Austin, TX", true], ["Python & Machine Learning", true]],
        career: [["A", "Lead Data Scientist", "Accenture", "Apr 2021 - Present (4yr 6mo) · Full-time", "career-purple"], ["O", "Senior Data Scientist", "Orbit Systems", "Sep 2017 - Mar 2021 (3yr 7mo) · Full-time", "career-green"]],
        education: [["I", "M.S. Data Science", "Illinois Institute of Technology", "2015 - 2017"]]
    },
    {
        name: "Nina Foster", initials: "NF", color: "avatar-gold", id: "RC-407", title: "Applied Scientist",
        company: "Nova Research", location: "Austin, Texas, United States", years: 6.8, source: "Notion", score: 94,
        status: "Offer package ready",
        skills: [["Applied Scientist", true], ["6yr 8mo total experience", true], ["US Citizen", true], ["Austin (Hybrid)", true], ["Python & Deep Learning", true]],
        career: [["N", "Applied Scientist", "Nova Research", "Jan 2022 - Present · Full-time", "career-green"], ["C", "Research Engineer", "Cobalt", "Jun 2019 - Dec 2021 · Full-time", "career-dark"]],
        education: [["G", "M.S. Computer Science", "Georgia Institute of Technology", "2017 - 2019"]]
    },
    {
        name: "Omar Lewis", initials: "OL", color: "avatar-blue", id: "RC-404", title: "Machine Learning Engineer",
        company: "Meridian AI", location: "Seattle, Washington, United States", years: 6, source: "Dice", score: 89,
        status: "Interview completed",
        skills: [["Machine Learning Engineer", true], ["6 years experience", true], ["US Citizen", true], ["Pacific Northwest", false], ["Large language models", false]],
        career: [["M", "ML Engineer", "Meridian AI", "Mar 2022 - Present · Full-time", "career-purple"], ["S", "Data Engineer", "Summit Labs", "Aug 2019 - Feb 2022 · Full-time", "career-dark"]],
        education: [["W", "B.S. Computer Science", "University of Washington", "2015 - 2019"]]
    }
];

const sourceRecords = [
    { name: "LinkedIn", count: 84, logo: "in", brand: "linkedin" },
    { name: "Your ATS", count: 22, logo: "▤", brand: "ats" },
    { name: "Indeed", count: 31, logo: "i", brand: "indeed" },
    { name: "Google Drive", count: 14, logo: "▲", brand: "drive" },
    { name: "Notion", count: 18, logo: "N", brand: "notion" },
    { name: "Dice", count: 13, logo: "D", brand: "dice" }
];

const queryParams = new URLSearchParams(window.location.search);
const currentQuery = queryParams.get("q") || "";
const searchMode = queryParams.get("mode") || "describe";
const candidateResults = document.getElementById("candidateResults");
const matchedResults = document.getElementById("matchedResults");
const marketInsights = document.getElementById("marketInsights");
const profileDialog = document.getElementById("candidateProfileDialog");
const outreachDialog = document.getElementById("outreachDialog");
const shortlist = new Set();
let toastTimer;
let activeLocation = "";

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function initialsAvatar(candidate) {
    return `<span class="candidate-avatar ${candidate.color}" aria-hidden="true">${escapeHTML(candidate.initials)}</span>`;
}

function renderSourceProgress(completedCount) {
    document.getElementById("progressSources").innerHTML = sourceRecords.map(function(source, index) {
        const isComplete = index < completedCount;
        const isSearching = index === completedCount && completedCount < sourceRecords.length;
        const stateClass = isComplete ? "is-complete" : isSearching ? "is-searching" : "is-waiting";
        const state = isComplete
            ? `<i class="bi bi-check-lg"></i><strong>${source.count} candidates</strong>`
            : isSearching
                ? `<span class="source-spinner" aria-label="Scanning"></span>`
                : `<strong class="queued-label">Queued</strong>`;
        return `<div class="progress-source ${stateClass}"><span class="source-brand ${source.brand}">${source.logo}</span><span>${escapeHTML(source.name)}</span>${state}</div>`;
    }).join("");

    const found = sourceRecords.slice(0, completedCount).reduce(function(total, source) { return total + source.count; }, 0);
    document.getElementById("progressText").textContent = `${completedCount} of ${sourceRecords.length} sources complete`;
    document.getElementById("scanProgressBar").style.width = `${(completedCount / sourceRecords.length) * 100}%`;
    document.getElementById("scanCount").textContent = `${found} candidates found so far`;
    document.getElementById("resultsQuery").textContent = `${found} candidates found so far · new candidates are added as each source finishes.`;
}

function renderCandidate(candidate) {
    const isShortlisted = shortlist.has(candidate.id);
    const skills = candidate.skills.map(function(skill) {
        const label = escapeHTML(skill[0]);
        return `<li class="${skill[1] ? "skill-match" : "skill-missing"}"><i class="bi ${skill[1] ? "bi-check-circle" : "bi-circle"}"></i>${label}</li>`;
    }).join("");
    const career = candidate.career.map(function(job) {
        return `<li><span class="history-icon ${job[4]}">${escapeHTML(job[0])}</span><div><strong>${escapeHTML(job[1])} at <a href="#">${escapeHTML(job[2])}</a></strong><small>${escapeHTML(job[3])}</small></div></li>`;
    }).join("");
    const education = candidate.education.map(function(school) {
        return `<li><span class="history-icon education-icon">${escapeHTML(school[0])}</span><div><strong>${escapeHTML(school[1])} at <a href="#">${escapeHTML(school[2])}</a></strong><small>${escapeHTML(school[3])}</small></div></li>`;
    }).join("");

    return `
        <article class="candidate-card" data-candidate-id="${candidate.id}" data-location="${escapeHTML(candidate.location)}">
            <header class="candidate-card-header">
                <label class="candidate-select"><input type="checkbox" aria-label="Select ${escapeHTML(candidate.name)}"></label>
                ${initialsAvatar(candidate)}
                <div class="candidate-identity">
                    <div class="candidate-name-row"><h2>${escapeHTML(candidate.name)}</h2><span class="linkedin-badge" aria-label="LinkedIn profile">in</span><span class="candidate-status"><i class="bi bi-circle-fill"></i>${escapeHTML(candidate.status)}</span></div>
                    <p><i class="bi bi-geo-alt"></i>${escapeHTML(candidate.location)} <span>| #${escapeHTML(candidate.id)}</span></p>
                </div>
                <div class="candidate-actions">
                    <button class="shortlist-button ${isShortlisted ? "is-shortlisted" : ""}" type="button" data-result-action="shortlist" data-candidate-id="${candidate.id}" aria-pressed="${isShortlisted}"><i class="bi ${isShortlisted ? "bi-star-fill" : "bi-star"}"></i> ${isShortlisted ? "Shortlisted" : "Shortlist"}</button>
                    <button class="outreach-button" type="button" data-result-action="outreach" data-candidate-id="${candidate.id}"><i class="bi bi-envelope"></i> Outreach</button>
                    <button class="profile-button" type="button" data-result-action="profile" data-candidate-id="${candidate.id}">View Profile <i class="bi bi-arrow-right"></i></button>
                </div>
            </header>
            <div class="candidate-card-body">
                <div class="match-panel"><div class="match-ring" style="--match:${candidate.score}%"><span>${candidate.score}%</span></div><strong>${candidate.skills.every(function(skill) { return skill[1]; }) ? "5/5" : "4/5"} Match</strong></div>
                <section class="skills-panel"><h3>Skill &amp; Experience Matching</h3><ul>${skills}</ul></section>
                <div class="candidate-history">
                    <section><h3>CAREER</h3><ul>${career}</ul></section>
                    <section><h3>EDUCATION</h3><ul>${education}</ul></section>
                </div>
            </div>
        </article>`;
}

function renderCandidates() {
    const filtered = searchCandidates.filter(function(candidate) {
        return !activeLocation || candidate.location.includes(activeLocation);
    });
    candidateResults.innerHTML = filtered.map(renderCandidate).join("");
    document.getElementById("noCandidateResults").hidden = filtered.length > 0;
    document.getElementById("candidateCount").textContent = activeLocation ? `${filtered.length} shown` : "182";
}

function renderSkeletons() {
    candidateResults.innerHTML = Array.from({ length: 4 }, function() {
        return `<article class="candidate-skeleton" aria-hidden="true"><span></span><div><i></i><i></i><i></i></div><b></b></article>`;
    }).join("");
}

function renderSummary() {
    document.getElementById("searchProgress").hidden = true;
    document.getElementById("matchSummary").hidden = false;
    document.querySelector(".results-toolbar").hidden = false;
    document.getElementById("matchSummaryCount").textContent = "182";
    document.getElementById("insightMatchedCount").textContent = "182";
    document.getElementById("candidateCount").textContent = "182";
    document.getElementById("keyInsights").innerHTML = `
        <li><i></i><span><strong>24 candidates</strong> have strong Python experience and current Texas presence.</span></li>
        <li><i></i><span><strong>18 candidates</strong> are currently open to work.</span></li>`;
    document.getElementById("queryText").textContent = currentQuery;
    document.getElementById("refineQuery").value = currentQuery;
    document.getElementById("resultsQuery").textContent = "182 candidates found so far · new candidates are added as each source finishes.";
    renderCandidates();
    document.title = `RCRUTR - Results for ${currentQuery.slice(0, 40) || "candidate search"}`;
}

function switchResultsView(view) {
    document.querySelectorAll(".results-tab").forEach(function(tab) {
        const active = tab.dataset.resultsView === view;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
    });
    matchedResults.hidden = view !== "matched";
    marketInsights.hidden = view !== "insights";
    document.getElementById("resultsTitle").textContent = view === "insights" ? "Candidate Market Insights" : "Matched Candidates";
}

function showToast(message) {
    let toast = document.querySelector(".search-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.className = "search-toast";
        toast.setAttribute("role", "status");
        document.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function() { toast.classList.remove("is-visible"); }, 2600);
}

function openProfile(candidate) {
    const career = candidate.career.map(function(job) {
        return `<div class="profile-dialog-detail"><span>${escapeHTML(job[1])}</span><strong>${escapeHTML(job[2])} · ${escapeHTML(job[3])}</strong></div>`;
    }).join("");
    const education = candidate.education.map(function(school) {
        return `<div class="profile-dialog-detail"><span>${escapeHTML(school[1])}</span><strong>${escapeHTML(school[2])} · ${escapeHTML(school[3])}</strong></div>`;
    }).join("");
    document.getElementById("profileDialogTitle").textContent = candidate.name;
    document.getElementById("candidateProfileDetails").innerHTML = `
        <div class="profile-dialog-heading">${initialsAvatar(candidate)}<div><strong>${escapeHTML(candidate.title)}</strong><span>${escapeHTML(candidate.company)} · ${escapeHTML(candidate.location)}</span></div><b>${candidate.score}% Match</b></div>
        <p>Candidate profile from the local demo dataset.</p>
        <div class="profile-dialog-detail"><span>Experience</span><strong>${candidate.years} years</strong></div>${career}${education}`;
    profileDialog.showModal();
}

function openOutreach(candidate) {
    document.getElementById("outreachCandidateLabel").textContent = `${candidate.name} · ${candidate.title}`;
    const form = document.getElementById("outreachComposeForm");
    form.elements.subject.value = `Opportunity: ${candidate.title}`;
    form.elements.message.value = `Hi ${candidate.name.split(" ")[0]},\n\nI came across your experience and thought you might be interested in a ${candidate.title} opportunity. Would you be open to a brief conversation?\n\nBest,\nRenee`;
    outreachDialog.showModal();
}

document.querySelectorAll(".results-tab").forEach(function(tab) {
    tab.addEventListener("click", function() {
        switchResultsView(tab.dataset.resultsView);
    });
});

document.getElementById("candidateResults").addEventListener("click", function(event) {
    const action = event.target.closest("[data-result-action]");
    if (!action) return;
    const candidate = searchCandidates.find(function(item) { return item.id === action.dataset.candidateId; });
    if (!candidate) return;
    if (action.dataset.resultAction === "shortlist") {
        if (shortlist.has(candidate.id)) shortlist.delete(candidate.id);
        else shortlist.add(candidate.id);
        renderCandidates();
        showToast(shortlist.has(candidate.id) ? `${candidate.name} added to shortlist.` : `${candidate.name} removed from shortlist.`);
    } else if (action.dataset.resultAction === "profile") {
        openProfile(candidate);
    } else if (action.dataset.resultAction === "outreach") {
        openOutreach(candidate);
    }
});

document.getElementById("outreachComposeForm").addEventListener("submit", function(event) {
    event.preventDefault();
    outreachDialog.close();
    showToast("Outreach saved as a local draft; no email was sent.");
});

document.querySelectorAll("[data-close-dialog]").forEach(function(button) {
    button.addEventListener("click", function() {
        document.getElementById(button.dataset.closeDialog).close();
    });
});

document.querySelectorAll("dialog").forEach(function(dialog) {
    dialog.addEventListener("click", function(event) {
        if (event.target === dialog) dialog.close();
    });
});

document.getElementById("viewLocationCandidates").addEventListener("click", function() {
    activeLocation = "Austin";
    switchResultsView("matched");
    renderCandidates();
    document.querySelector(".matched-results").scrollTop = 0;
});

document.getElementById("refineSearchForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const query = document.getElementById("refineQuery").value.trim();
    if (!query) {
        document.getElementById("refineQuery").focus();
        return;
    }
    const params = new URLSearchParams({ q: query, mode: searchMode });
    window.location.href = "search.html?" + params.toString();
});

document.querySelector(".context-composer .add-source-button").addEventListener("click", function() {
    showToast("Source connections are simulated in this local demo.");
});

document.getElementById("queryText").textContent = currentQuery;
document.getElementById("refineQuery").value = currentQuery;
document.querySelector(".results-toolbar").hidden = true;
renderSourceProgress(3);
renderSkeletons();
window.setTimeout(function() { renderSourceProgress(4); }, 900);
window.setTimeout(function() { renderSourceProgress(5); }, 1800);
window.setTimeout(function() {
    renderSourceProgress(sourceRecords.length);
    renderSummary();
}, 2800);

const shell = document.getElementById("dashboardShell");
const sidebarToggle = document.querySelector(".sidebar-toggle");
const compactLayout = window.matchMedia("(max-width: 1000px)");
function updateSidebar() {
    shell.classList.add("sidebar-collapsed");
    sidebarToggle.disabled = true;
}

compactLayout.addEventListener("change", updateSidebar);
updateSidebar();
