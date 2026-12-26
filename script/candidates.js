const candidates = [
    {
        name: "Amara Reyes", initials: "AR", color: "avatar-rose", stage: "screening", status: "Open to work", id: "RC-401",
        location: "Austin, Texas, United States", score: 100, matchCount: "5/5 Match",
        skills: [["Data Scientist", true], ["3yr 3mo total experience", true], ["US Citizen", true], ["Texas (Hybrid)", true], ["Python & Machine Learning", true]],
        career: [["A", "Data Scientist", "Accenture", "May 2025 - Present (2yr 4mo) · Full-time", "career-purple"], ["D", "Data Analyst", "Deloitte", "Jun 2023 - Apr 2024 (11mo) · Contractor", "career-dark"]],
        education: [["F", "M.S. Computer Science", "Florida State University", "2022 - 2024"], ["F", "B.S. Computer Science", "Florida State University", "2017 - 2021"]]
    },
    {
        name: "Daniel Kim", initials: "DK", color: "avatar-blue", stage: "screening", status: "Open to work", id: "RC-402",
        location: "Dallas, Texas, United States", score: 92, matchCount: "4/5 Match",
        workflow: "ai-screen", title: "Data Analyst", company: "Viridian Analytics", email: "daniel.kim@gmail.com", phone: "+1 512 555 0187",
        skills: [["Data Scientist", true], ["3yr 3mo total experience", true], ["US Citizen", true], ["Texas (Hybrid)", true], ["Python & Machine Learning", false]],
        career: [["V", "Data Analyst", "Viridian Analytics", "Jan 2023 - Present (2yr 8mo) · Full-time", "career-green"], ["P", "Junior Data Scientist", "Planter", "Jun 2021 - Dec 2022 (1yr 6mo) · Full-time", "career-orange"]],
        education: [["B", "B.S. Computer Science", "UC Berkeley", "2017 - 2021"]]
    },
    {
        name: "Maya Patel", initials: "MP", color: "avatar-coral", stage: "technical", status: "Interview completed", id: "RC-403",
        location: "Austin, Texas, United States", score: 96, matchCount: "5/5 Match",
        workflow: "interview", title: "Staff Machine Learning Engineer", company: "Acme AI", email: "maya.patel@gmail.com", phone: "+1 512 555 0142",
        skills: [["Staff ML Engineer", true], ["7+ years experience", true], ["US Citizen", true], ["Austin (Hybrid)", true], ["Distributed ML systems", true]],
        career: [["A", "Staff Machine Learning Engineer", "Acme AI", "Feb 2022 - Present (3yr 7mo) · Full-time", "career-purple"], ["N", "Senior Software Engineer", "Northstar Labs", "Jul 2018 - Jan 2022 (3yr 7mo) · Full-time", "career-green"]],
        education: [["T", "M.S. Computer Science", "The University of Texas at Austin", "2016 - 2018"]]
    },
    {
        name: "Sofia Martinez", initials: "SM", color: "avatar-violet", stage: "technical", status: "HR review passed", id: "RC-408",
        location: "Austin, Texas, United States", score: 100, matchCount: "5/5 Match",
        workflow: "review", title: "Lead Data Scientist", company: "Acme AI", email: "sofia.martinez@gmail.com", phone: "+1 512 555 0184",
        skills: [["Lead Data Scientist", true], ["8+ years experience", true], ["US Citizen", true], ["Austin (Hybrid)", true], ["Distributed ML systems", true]],
        career: [["A", "Lead Data Scientist", "Acme AI", "Jan 2022 - Present · Full-time", "career-purple"]],
        education: [["T", "M.S. Computer Science", "The University of Texas at Austin", "2014 - 2016"]]
    },
    {
        name: "Elena Brooks", initials: "EB", color: "avatar-aqua", stage: "technical", status: "Executive clearance", id: "RC-405",
        location: "Austin, Texas, United States", score: 100, matchCount: "5/5 Match",
        workflow: "executive", title: "Senior Data Scientist", company: "Accenture", email: "elena.brooks@gmail.com", phone: "+1 512 555 0176",
        skills: [["Senior Data Scientist", true], ["3yr 3mo total experience", true], ["US Citizen", true], ["Austin, TX Market", true], ["Python & Machine Learning", true]],
        career: [["A", "Data Scientist", "Accenture", "May 2025 - Present (2yr 4mo) · Full-time", "career-purple"], ["D", "Data Analyst", "Deloitte", "Jun 2023 - Apr 2024 (11mo) · Contractor", "career-dark"]],
        education: [["F", "M.S. Computer Science", "Florida State University", "2022 - 2024"]]
    },
    {
        name: "Priya Shah", initials: "PS", color: "avatar-violet", stage: "offer", status: "Offer package ready", id: "RC-406",
        location: "Austin, Texas, United States", score: 98, matchCount: "5/5 Match",
        workflow: "counteroffer", title: "Lead Data Scientist", company: "Accenture", email: "priya.shah@gmail.com", phone: "+1 512 555 0168",
        skills: [["Lead Data Scientist", true], ["8+ years experience", true], ["US Citizen", true], ["Austin, TX", true], ["Python & Machine Learning", true]],
        career: [["A", "Lead Data Scientist", "Accenture", "Apr 2021 - Present (4yr 6mo) · Full-time", "career-purple"], ["O", "Senior Data Scientist", "Orbit Systems", "Sep 2017 - Mar 2021 (3yr 7mo) · Full-time", "career-green"]],
        education: [["I", "M.S. Data Science", "Illinois Institute of Technology", "2015 - 2017"]]
    },
    {
        name: "Omar Lewis", initials: "OL", color: "avatar-gold", stage: "technical", status: "Interview completed", id: "RC-404",
        location: "Seattle, Washington, United States", score: 89, matchCount: "4/5 Match",
        skills: [["Machine Learning Engineer", true], ["6 years experience", true], ["US Citizen", true], ["Pacific Northwest", true], ["Large language models", false]],
        career: [["M", "ML Engineer", "Meridian AI", "Mar 2022 - Present · Full-time", "career-purple"], ["S", "Data Engineer", "Summit Labs", "Aug 2019 - Feb 2022 · Full-time", "career-dark"]],
        education: [["W", "B.S. Computer Science", "University of Washington", "2015 - 2019"]]
    },
    {
        name: "Nina Foster", initials: "NF", color: "avatar-mint", stage: "offer", status: "Offer package ready", id: "RC-407",
        location: "Austin, Texas, United States", score: 94, matchCount: "5/5 Match",
        skills: [["Applied Scientist", true], ["6yr 8mo total experience", true], ["US Citizen", true], ["Austin (Hybrid)", true], ["Python & Deep Learning", true]],
        career: [["N", "Applied Scientist", "Nova Research", "Jan 2022 - Present · Full-time", "career-green"], ["C", "Research Engineer", "Cobalt", "Jun 2019 - Dec 2021 · Full-time", "career-dark"]],
        education: [["G", "M.S. Computer Science", "Georgia Institute of Technology", "2017 - 2019"]]
    },
    {
        name: "Nina Patel", initials: "NP", color: "avatar-mint", stage: "onboarding", status: "Offer accepted", id: "RC-409",
        location: "Austin, Texas, United States", score: 98, matchCount: "5/5 Match",
        workflow: "onboarding", title: "Lead Data Scientist", company: "RCRUTR Technologies", email: "nina.patel@gmail.com", phone: "+1 512 555 0191",
        skills: [["Lead Data Scientist", true], ["6+ years experience", true], ["US Citizen", true], ["Austin (Hybrid)", true], ["Python & Deep Learning", true]],
        career: [["R", "Lead Data Scientist", "RCRUTR Technologies", "Offer accepted · Full-time", "career-purple"]],
        education: [["G", "M.S. Computer Science", "Georgia Institute of Technology", "2017 - 2019"]]
    }
];

const candidateList = document.getElementById("candidateList");
const candidateSearch = document.getElementById("candidateSearch");
const availabilityFilter = document.getElementById("availabilityFilter");
const locationFilter = document.getElementById("candidateLocationFilter");
const selectAll = document.getElementById("selectAllCandidates");
const candidateEmpty = document.getElementById("candidateEmpty");
let selectedStage = "all";

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function renderCandidate(candidate, index) {
    const profileUrl = "candidate-profile.html?" + new URLSearchParams({ profile: JSON.stringify(candidate) }).toString();
    const skills = candidate.skills.map(function(skill) {
        return `<li class="${skill[1] ? "skill-match" : "skill-missing"}"><i class="bi ${skill[1] ? "bi-check-circle" : "bi-circle"}"></i>${escapeHTML(skill[0])}</li>`;
    }).join("");
    const career = candidate.career.map(function(job) {
        return `<li><span class="history-icon ${job[4]}">${escapeHTML(job[0])}</span><div><strong>${escapeHTML(job[1])} at <a href="#">${escapeHTML(job[2])}</a></strong><small>${escapeHTML(job[3])}</small></div></li>`;
    }).join("");
    const education = candidate.education.map(function(school) {
        return `<li><span class="history-icon education-icon">${escapeHTML(school[0])}</span><div><strong>${escapeHTML(school[1])} at <a href="#">${escapeHTML(school[2])}</a></strong><small>${escapeHTML(school[3])}</small></div></li>`;
    }).join("");
    const avatar = `<span class="candidate-avatar ${candidate.color}" aria-hidden="true">${escapeHTML(candidate.initials)}</span>`;

    return `
        <article class="candidate-card" data-stage="${candidate.stage}" data-status="${escapeHTML(candidate.status)}" data-location="${escapeHTML(candidate.location)}">
            <header class="candidate-card-header">
                <label class="candidate-select"><input type="checkbox" class="candidate-checkbox" aria-label="Select ${escapeHTML(candidate.name)}"></label>
                ${avatar}
                <div class="candidate-identity">
                    <div class="candidate-name-row"><h2>${escapeHTML(candidate.name)}</h2><a class="linkedin-badge" href="#" aria-label="${escapeHTML(candidate.name)} LinkedIn profile">in</a><span class="candidate-status"><i class="bi bi-circle-fill"></i>${escapeHTML(candidate.status)}</span></div>
                    <p><i class="bi bi-geo-alt"></i>${escapeHTML(candidate.location)} <span>| #${escapeHTML(candidate.id)}</span></p>
                </div>
                <div class="candidate-actions">
                    <button class="shortlist-button" type="button" aria-pressed="false"><i class="bi bi-star"></i> Shortlist</button>
                    <button class="outreach-button" type="button"><i class="bi bi-envelope"></i> Outreach</button>
                    <a class="profile-button" href="${escapeHTML(profileUrl)}">View Profile <i class="bi bi-arrow-right"></i></a>
                </div>
            </header>
            <div class="candidate-card-body">
                <div class="match-panel">
                    <div class="match-ring" style="--match:${candidate.score}%"><span>${candidate.score}%</span></div>
                    <strong>${escapeHTML(candidate.matchCount)}</strong>
                </div>
                <section class="skills-panel">
                    <h3>Skill &amp; Experience Matching</h3>
                    <ul>${skills}</ul>
                </section>
                <div class="candidate-history">
                    <section><h3>CAREER</h3><ul>${career}</ul></section>
                    <section><h3>EDUCATION</h3><ul>${education}</ul></section>
                </div>
            </div>
        </article>`;
}

function filterCandidates() {
    const query = candidateSearch.value.trim().toLowerCase();
    const availability = availabilityFilter.value;
    const location = locationFilter.value;
    let visibleCount = 0;

    document.querySelectorAll(".candidate-card").forEach(function(card) {
        const matchesStage = selectedStage === "all" || card.dataset.stage === selectedStage;
        const matchesQuery = card.textContent.toLowerCase().includes(query);
        const matchesAvailability = !availability || card.dataset.status === availability;
        const matchesLocation = !location || card.dataset.location.includes(location);
        const visible = matchesStage && matchesQuery && matchesAvailability && matchesLocation;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });
    candidateEmpty.hidden = visibleCount > 0;
}

candidateList.innerHTML = candidates.map(renderCandidate).join("");

document.querySelector(".candidate-tabs").addEventListener("click", function(event) {
    const tab = event.target.closest(".candidate-tab");
    if (!tab) return;
    selectedStage = tab.dataset.stage;
    document.querySelectorAll(".candidate-tab").forEach(function(item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
    });
    filterCandidates();
});

candidateSearch.addEventListener("input", filterCandidates);
availabilityFilter.addEventListener("change", filterCandidates);
locationFilter.addEventListener("change", filterCandidates);

selectAll.addEventListener("change", function() {
    document.querySelectorAll(".candidate-card:not([hidden]) .candidate-checkbox").forEach(function(checkbox) {
        checkbox.checked = selectAll.checked;
    });
});

candidateList.addEventListener("click", function(event) {
    const shortlist = event.target.closest(".shortlist-button");
    if (!shortlist) return;
    const isShortlisted = shortlist.getAttribute("aria-pressed") === "true";
    shortlist.setAttribute("aria-pressed", String(!isShortlisted));
    shortlist.classList.toggle("is-shortlisted", !isShortlisted);
    shortlist.innerHTML = `<i class="bi ${isShortlisted ? "bi-star" : "bi-star-fill"}"></i> ${isShortlisted ? "Shortlist" : "Shortlisted"}`;
});

document.getElementById("syncNow").addEventListener("click", function() {
    const syncStatus = document.querySelector(".sync-status");
    syncStatus.classList.add("is-syncing");
    window.setTimeout(function() {
        syncStatus.classList.remove("is-syncing");
        syncStatus.querySelectorAll("span")[1].textContent = "Last synced just now";
    }, 650);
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
