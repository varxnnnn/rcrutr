const interviews = [
    { id: 1, candidate: "Maya Patel", role: "Senior Data Scientist", interviewer: "Sarah Jenkins", round: "Technical Interview", date: "2026-10-22", time: "10:30 AM", duration: "60 min", mode: "Video", status: "upcoming" },
    { id: 2, candidate: "Daniel Kim", role: "Frontend Engineer - React", interviewer: "Ravi Chandra", round: "Team Interview", date: "2026-10-22", time: "2:00 PM", duration: "45 min", mode: "Video", status: "upcoming" },
    { id: 3, candidate: "Sofia Martinez", role: "Senior Data Scientist", interviewer: "Ana Petrova", round: "Case Study", date: "2026-10-23", time: "11:00 AM", duration: "90 min", mode: "Onsite", status: "upcoming" },
    { id: 4, candidate: "Amara Reyes", role: "Senior Data Scientist", interviewer: "David Morgan", round: "Executive Review", date: "2026-10-24", time: "1:30 PM", duration: "45 min", mode: "Video", status: "upcoming" },
    { id: 5, candidate: "Elena Brooks", role: "Director of Marketing", interviewer: "Priya Nair", round: "Case Study", date: "2026-10-27", time: "10:00 AM", duration: "90 min", mode: "Onsite", status: "upcoming" },
    { id: 6, candidate: "Priya Shah", role: "Frontend Engineer - React", interviewer: "Marcus Hale", round: "Design Exercise", date: "2026-10-29", time: "9:30 AM", duration: "60 min", mode: "Video", status: "upcoming" },
    { id: 7, candidate: "Nina Patel", role: "Senior Data Scientist", interviewer: "Sarah Jenkins", round: "Recruiter Screen", date: "2026-11-03", time: "3:00 PM", duration: "30 min", mode: "Phone", status: "upcoming" },
    { id: 8, candidate: "Sofia Martinez", role: "Senior Data Scientist", interviewer: "Sarah Jenkins", round: "Recruiter Screen", date: "2026-10-08", time: "2:30 PM", duration: "30 min", mode: "Phone", status: "completed", rating: 5, outcome: "Yes" },
    { id: 9, candidate: "Elena Brooks", role: "Director of Marketing", interviewer: "Priya Nair", round: "Recruiter Screen", date: "2026-10-06", time: "3:30 PM", duration: "30 min", mode: "Phone", status: "completed" },
    { id: 10, candidate: "Daniel Kim", role: "Frontend Engineer - React", interviewer: "Ravi Chandra", round: "Technical Interview", date: "2026-10-04", time: "11:00 AM", duration: "60 min", mode: "Video", status: "completed", rating: 4, outcome: "Yes" },
    { id: 11, candidate: "Maya Patel", role: "Senior Data Scientist", interviewer: "David Morgan", round: "Hiring Manager", date: "2026-10-02", time: "9:00 AM", duration: "45 min", mode: "Video", status: "completed", rating: 4, outcome: "Yes" },
    { id: 12, candidate: "Amara Reyes", role: "Senior Data Scientist", interviewer: "Ravi Chandra", round: "Team Interview", date: "2026-10-21", time: "1:00 PM", duration: "60 min", mode: "Video", status: "cancelled" }
];

const today = "2026-10-22";
const list = document.getElementById("interviewList");
const calendar = document.getElementById("interviewCalendar");
const emptyMessage = document.getElementById("interviewEmpty");
const searchInput = document.getElementById("interviewSearch");
const interviewerFilter = document.getElementById("interviewerFilter");
const jobFilter = document.getElementById("jobFilter");
const dateFilter = document.getElementById("dateFilter");
const scheduleDialog = document.getElementById("scheduleDialog");
const scheduleForm = document.getElementById("scheduleForm");
const feedbackDialog = document.getElementById("feedbackDialog");
const feedbackForm = document.getElementById("feedbackForm");
const candidateDialog = document.getElementById("candidateDialog");
let selectedStatus = "all";
let selectedView = "list";
let visibleInterviews = [];
let editingInterviewId = null;
let feedbackInterviewId = null;
let calendarMonth = new Date(2026, 9, 1);
let nextInterviewId = 13;

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

function dateAtNoon(dateString) {
    return new Date(dateString + "T12:00:00");
}

function weekdayLabel(dateString) {
    return dateAtNoon(dateString).toLocaleDateString("en-US", { weekday: "short" });
}

function dateLabel(dateString) {
    return dateAtNoon(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function interviewMatchesFilters(interview) {
    const query = searchInput.value.trim().toLowerCase();
    const matchesStatus = selectedStatus === "all" || interview.status === selectedStatus;
    const matchesInterviewer = !interviewerFilter.value || interview.interviewer === interviewerFilter.value;
    const matchesJob = !jobFilter.value || interview.role === jobFilter.value;
    const matchesSearch = !query || [interview.candidate, interview.role, interview.interviewer, interview.round].join(" ").toLowerCase().includes(query);
    let matchesDate = true;
    if (dateFilter.value === "week") {
        matchesDate = interview.date >= today && interview.date <= "2026-10-29";
    } else if (dateFilter.value === "october") {
        matchesDate = interview.date.startsWith("2026-10");
    }
    return matchesStatus && matchesInterviewer && matchesJob && matchesSearch && matchesDate;
}

function interviewCard(interview) {
    const isToday = interview.date === today;
    const statusLabel = interview.status;
    const footerText = interview.status === "completed"
        ? interview.rating ? `Rated ${interview.rating}/5 · Outcome: ${interview.outcome}` : "Feedback pending"
        : "Awaiting the session";
    const footerDate = isToday
        ? `<strong class="today-label">TODAY</strong><span>${weekdayLabel(interview.date)}</span>`
        : `<span>${weekdayLabel(interview.date)}</span>`;
    let actions = "";
    if (interview.status === "upcoming") {
        actions = `<button type="button" class="interview-action" data-interview-action="feedback" data-interview-id="${interview.id}">Feedback</button><button type="button" class="interview-action" data-interview-action="reschedule" data-interview-id="${interview.id}">Reschedule</button>`;
    } else if (interview.status === "completed" && !interview.rating) {
        actions = `<button type="button" class="interview-action" data-interview-action="feedback" data-interview-id="${interview.id}">Feedback</button>`;
    } else {
        actions = `<button type="button" class="interview-action" data-interview-action="candidate" data-interview-id="${interview.id}">View Candidate</button>`;
    }

    return `
        <article class="interview-card ${isToday ? "is-today" : ""}" data-interview-id="${interview.id}">
            <div class="interview-card-main">
                <div class="interview-person">
                    <div class="interview-person-heading">
                        <h2>${escapeHTML(interview.candidate)}</h2>
                        <span class="round-label">${escapeHTML(interview.round)}</span>
                        <span class="interview-status ${statusLabel}"><i class="bi bi-circle-fill"></i>${statusLabel}</span>
                    </div>
                    <div class="interview-role"><span>Role:</span><strong>${escapeHTML(interview.role)}</strong><p>• Interviewer: ${escapeHTML(interview.interviewer)}</p></div>
                </div>
                <div class="interview-details">
                    <div><span>Date</span><strong>${dateLabel(interview.date)}</strong></div>
                    <div><span>Time</span><strong>${escapeHTML(interview.time)}</strong></div>
                    <div><span>Round</span><strong>${escapeHTML(interview.duration)} · ${escapeHTML(interview.mode)}</strong></div>
                </div>
            </div>
            <footer class="interview-card-footer">
                <div class="interview-outcome">${footerDate}<i></i><span>${escapeHTML(footerText)}</span></div>
                <div class="interview-card-actions">${actions}</div>
            </footer>
        </article>`;
}

function updateMetrics() {
    const upcoming = interviews.filter(function(item) { return item.status === "upcoming"; });
    const completed = interviews.filter(function(item) { return item.status === "completed"; });
    const rated = completed.filter(function(item) { return Number.isFinite(item.rating); });
    const pending = completed.length - rated.length;
    const average = rated.length ? rated.reduce(function(total, item) { return total + item.rating; }, 0) / rated.length : 0;
    document.getElementById("upcomingMetric").textContent = upcoming.length;
    document.getElementById("completedMetric").textContent = completed.length;
    document.getElementById("feedbackMetric").textContent = pending;
    document.getElementById("ratingMetric").textContent = rated.length ? average.toFixed(1) : "—";
    document.querySelector(".interview-metric:first-child .metric-badge").textContent = `${upcoming.filter(function(item) { return item.date === today; }).length} today`;

    const counts = {
        all: interviews.length,
        upcoming: upcoming.length,
        completed: completed.length,
        cancelled: interviews.filter(function(item) { return item.status === "cancelled"; }).length
    };
    document.querySelectorAll(".interview-tab").forEach(function(tab) {
        tab.querySelector("span").textContent = counts[tab.dataset.interviewStatus];
    });
}

function refreshFilterOptions(select, property, placeholder) {
    const previousValue = select.value;
    const values = Array.from(new Set(interviews.map(function(item) { return item[property]; }))).sort();
    select.innerHTML = `<option value="">${placeholder}</option>` + values.map(function(value) {
        return `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`;
    }).join("");
    if (values.includes(previousValue)) select.value = previousValue;
}

function renderCalendar() {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const monthStart = new Date(year, month, 1 - mondayOffset);
    const monthTitle = calendarMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    let cells = "";
    for (let index = 0; index < 42; index += 1) {
        const date = new Date(monthStart);
        date.setDate(monthStart.getDate() + index);
        const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
        const dayInterviews = visibleInterviews.filter(function(item) { return item.date === dateString; });
        const dayEvents = dayInterviews.map(function(item) {
            return `<button type="button" class="calendar-event ${item.status}" data-interview-action="candidate" data-interview-id="${item.id}"><time>${escapeHTML(item.time)}</time><span>${escapeHTML(item.candidate)}</span></button>`;
        }).join("");
        cells += `<div class="calendar-day ${date.getMonth() === month ? "" : "is-outside"} ${dateString === today ? "is-today" : ""}"><span class="calendar-date">${date.getDate()}</span>${dayEvents}</div>`;
    }
    calendar.innerHTML = `
        <header class="calendar-header">
            <h2>${monthTitle}</h2>
            <div><button type="button" aria-label="Previous month" data-month-shift="-1"><i class="bi bi-chevron-left"></i></button><button type="button" aria-label="Next month" data-month-shift="1"><i class="bi bi-chevron-right"></i></button></div>
        </header>
        <div class="calendar-grid">${weekdays.map(function(day) { return `<strong class="calendar-weekday">${day}</strong>`; }).join("")}${cells}</div>`;
}

function renderInterviews() {
    refreshFilterOptions(interviewerFilter, "interviewer", "All interviewers");
    refreshFilterOptions(jobFilter, "role", "All jobs");
    visibleInterviews = interviews.filter(interviewMatchesFilters).sort(function(a, b) {
        const statusOrder = { upcoming: 0, completed: 1, cancelled: 2 };
        const statusComparison = statusOrder[a.status] - statusOrder[b.status];
        if (statusComparison) return statusComparison;
        const dateComparison = a.status === "upcoming" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
        return dateComparison || a.time.localeCompare(b.time);
    });
    list.innerHTML = visibleInterviews.map(interviewCard).join("");
    emptyMessage.hidden = visibleInterviews.length > 0;
    list.hidden = selectedView !== "list";
    calendar.hidden = selectedView !== "calendar" || visibleInterviews.length === 0;
    if (selectedView === "calendar" && visibleInterviews.length > 0) renderCalendar();
    updateMetrics();
}

function openFeedback(interview) {
    feedbackInterviewId = interview.id;
    const interviewDate = dateAtNoon(interview.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    document.getElementById("feedbackCandidate").textContent = `${interview.candidate} · ${interview.round} · ${interviewDate}`;
    feedbackForm.elements.rating.value = interview.rating || "";
    feedbackForm.elements.outcome.value = interview.outcome || "";
    feedbackForm.elements.notes.value = interview.notes || "";
    document.getElementById("feedbackRatingError").hidden = true;
    updateFeedbackStars(Number(interview.rating) || 0);
    feedbackDialog.showModal();
}

function openSchedule(interview) {
    editingInterviewId = interview ? interview.id : null;
    scheduleDialog.classList.toggle("is-rescheduling", Boolean(interview));
    scheduleForm.reset();
    scheduleForm.elements.date.value = interview ? interview.date : today;
    scheduleForm.elements.time.value = interview ? toTimeInput(interview.time) : "10:30";
    scheduleForm.elements.duration.value = interview ? interview.duration : "60 min";
    scheduleForm.elements.mode.value = interview ? interview.mode : "Video";
    if (interview) {
        scheduleForm.elements.candidate.value = interview.candidate;
        scheduleForm.elements.role.value = interview.role;
        scheduleForm.elements.interviewer.value = interview.interviewer;
        scheduleForm.elements.round.value = interview.round;
    }
    document.getElementById("scheduleDialogTitle").textContent = interview ? "Reschedule Interview" : "Schedule interview";
    document.getElementById("scheduleDialogSubtitle").textContent = interview
        ? `${interview.candidate} · ${interview.round} · currently ${dateAtNoon(interview.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}, ${interview.time}`
        : "";
    document.getElementById("scheduleSubmit").textContent = interview ? "Reschedule Interview" : "Save interview";
    scheduleDialog.showModal();
}

function updateFeedbackStars(rating) {
    document.querySelectorAll(".star-rating [data-rating]").forEach(function(button) {
        const selected = Number(button.dataset.rating) <= rating;
        button.setAttribute("aria-checked", String(Number(button.dataset.rating) === rating));
        button.tabIndex = Number(button.dataset.rating) === (rating || 1) ? 0 : -1;
        button.classList.toggle("is-selected", selected);
        button.querySelector("i").className = selected ? "bi bi-star-fill" : "bi bi-star";
    });
}

function toTimeInput(time) {
    const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return "10:30";
    let hours = Number(match[1]) % 12;
    if (match[3].toUpperCase() === "PM") hours += 12;
    return `${String(hours).padStart(2, "0")}:${match[2]}`;
}

function formatTime(time) {
    const parts = time.split(":");
    const date = new Date();
    date.setHours(Number(parts[0]), Number(parts[1]), 0, 0);
    return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function closeDialogFromButton(button) {
    button.addEventListener("click", function() {
        button.closest("dialog").close();
    });
}

document.querySelectorAll(".dialog-close, .dialog-cancel").forEach(closeDialogFromButton);
document.querySelectorAll(".interview-dialog").forEach(function(dialogElement) {
    dialogElement.addEventListener("click", function(event) {
        if (event.target === dialogElement) dialogElement.close();
    });
});

document.querySelector(".schedule-interview").addEventListener("click", function() { openSchedule(null); });
scheduleForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const values = new FormData(scheduleForm);
    const interview = editingInterviewId === null
        ? { id: nextInterviewId++, status: "upcoming" }
        : interviews.find(function(item) { return item.id === editingInterviewId; });
    interview.candidate = values.get("candidate").trim();
    interview.role = values.get("role").trim();
    interview.interviewer = values.get("interviewer").trim();
    interview.round = values.get("round").trim();
    interview.date = values.get("date");
    interview.time = formatTime(values.get("time"));
    interview.duration = values.get("duration");
    interview.mode = values.get("mode");
    if (!interviews.some(function(item) { return item.id === interview.id; })) interviews.push(interview);
    scheduleDialog.close();
    selectedStatus = "all";
    document.querySelectorAll(".interview-tab").forEach(function(tab) {
        const active = tab.dataset.interviewStatus === "all";
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
    });
    renderInterviews();
});

feedbackForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!feedbackForm.elements.rating.value) {
        document.getElementById("feedbackRatingError").hidden = false;
        document.querySelector(".star-rating [data-rating='1']").focus();
        return;
    }
    const interview = interviews.find(function(item) { return item.id === feedbackInterviewId; });
    if (!interview) return;
    interview.rating = Number(feedbackForm.elements.rating.value);
    interview.outcome = feedbackForm.elements.outcome.value;
    interview.notes = feedbackForm.elements.notes.value.trim();
    interview.status = "completed";
    feedbackDialog.close();
    renderInterviews();
});

document.querySelector(".star-rating").addEventListener("click", function(event) {
    const button = event.target.closest("[data-rating]");
    if (!button) return;
    feedbackForm.elements.rating.value = button.dataset.rating;
    document.getElementById("feedbackRatingError").hidden = true;
    updateFeedbackStars(Number(button.dataset.rating));
});

document.querySelector(".star-rating").addEventListener("keydown", function(event) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = Number(feedbackForm.elements.rating.value) || 1;
    const next = event.key === "Home" ? 1 : event.key === "End" ? 5 : Math.min(5, Math.max(1, current + (event.key === "ArrowRight" ? 1 : -1)));
    feedbackForm.elements.rating.value = String(next);
    document.getElementById("feedbackRatingError").hidden = true;
    updateFeedbackStars(next);
    document.querySelector(`.star-rating [data-rating="${next}"]`).focus();
});

document.querySelector(".interview-tabs").addEventListener("click", function(event) {
    const tab = event.target.closest(".interview-tab");
    if (!tab) return;
    selectedStatus = tab.dataset.interviewStatus;
    document.querySelectorAll(".interview-tab").forEach(function(item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
    });
    renderInterviews();
});

document.querySelector(".view-toggle").addEventListener("click", function(event) {
    const button = event.target.closest("button[data-view]");
    if (!button) return;
    selectedView = button.dataset.view;
    document.querySelectorAll(".view-toggle button").forEach(function(item) {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
    });
    renderInterviews();
});

[searchInput, interviewerFilter, jobFilter, dateFilter].forEach(function(control) {
    control.addEventListener(control === searchInput ? "input" : "change", renderInterviews);
});

document.querySelector(".interview-board").addEventListener("click", function(event) {
    const monthButton = event.target.closest("[data-month-shift]");
    if (monthButton) {
        calendarMonth.setMonth(calendarMonth.getMonth() + Number(monthButton.dataset.monthShift));
        renderCalendar();
        return;
    }
    const action = event.target.closest("[data-interview-action]");
    if (!action) return;
    const interview = interviews.find(function(item) { return item.id === Number(action.dataset.interviewId); });
    if (!interview) return;
    if (action.dataset.interviewAction === "feedback") openFeedback(interview);
    else if (action.dataset.interviewAction === "reschedule") openSchedule(interview);
    else {
        document.getElementById("candidateDialogTitle").textContent = interview.candidate;
        document.getElementById("candidateDialogDetails").textContent = `${interview.role} · ${interview.round} with ${interview.interviewer}`;
        candidateDialog.showModal();
    }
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
renderInterviews();
