const params = new URLSearchParams(window.location.search);
const serializedCampaign = params.get("campaign");

if (!serializedCampaign) {
    window.location.replace("outreach.html");
} else {
    const campaign = JSON.parse(serializedCampaign);

    if (!campaign || typeof campaign.title !== "string" || !Array.isArray(campaign.steps)) {
        throw new Error("Campaign details are missing required fields.");
    }

    const content = document.getElementById("campaignTabContent");
    const tabs = Array.from(document.querySelectorAll(".campaign-detail-tab"));
    const statusElement = document.getElementById("campaignStatus");
    const pauseButton = document.getElementById("campaignPause");
    const toast = document.getElementById("outreachDetailToast");
    let toastTimer;
    let selectedTab = "overview";
    let selectedEmail = 0;

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function(character) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
        });
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("is-visible");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function() { toast.classList.remove("is-visible"); }, 2600);
    }

    function campaignOwner() {
        return String(campaign.ownerLabel || "Owner: Renee Dalton").replace(/^(Sourced by|Owner:)\s*/i, "");
    }

    function updateCampaignHeader() {
        const statusLabel = campaign.status === "active" ? "Active Campaign" : campaign.status === "paused" ? "Paused Campaign" : "Draft Campaign";
        document.title = "RCRUTR - " + campaign.title;
        document.getElementById("campaignTitle").textContent = campaign.title;
        document.getElementById("campaignBreadcrumb").textContent = campaign.title;
        document.getElementById("campaignOwner").textContent = campaignOwner();
        statusElement.className = "campaign-live-status " + campaign.status;
        statusElement.innerHTML = '<i class="bi bi-circle-fill"></i>' + statusLabel;
        const actionLabel = campaign.status === "active" ? "Pause Outreach" : campaign.status === "paused" ? "Resume Outreach" : "Publish Sequence";
        pauseButton.querySelector("span").textContent = actionLabel;
        pauseButton.querySelector("i").className = campaign.status === "active" ? "bi bi-pause" : campaign.status === "paused" ? "bi bi-play" : "bi bi-send";
    }

    function metricCard(icon, color, title, value, tag, footnote, chart, tagStyle) {
        return '<article class="detail-metric-card">' +
            '<div class="detail-metric-heading"><span class="detail-metric-icon ' + color + '"><i class="bi ' + icon + '"></i></span><strong>' + title + '</strong><span class="detail-metric-tag ' + (tagStyle || color) + '">' + tag + '</span></div>' +
            '<div class="detail-metric-value"><b>' + value + '</b>' + chart + '</div><div class="detail-metric-foot"><span>' + footnote[0] + '</span><strong>' + footnote[1] + '</strong></div>' +
        '</article>';
    }

    function renderOverview() {
        const matchedCandidates = Number.parseInt(campaign.sourced, 10) || 174;
        const openRate = 71.2;
        const openedCandidates = Math.round(matchedCandidates * openRate / 100);
        const parsedReplyRate = Number.parseFloat(campaign.replyRate);
        const replyRate = Number.isFinite(parsedReplyRate) ? parsedReplyRate : 10.3;
        const positiveReplies = Math.round(matchedCandidates * replyRate / 100);
        const qualifiedCandidates = Math.round(matchedCandidates * 3.4 / 100);
        const funnel = [
            ["Matched Candidates", "Initial sourced pipeline", String(matchedCandidates), "100%", "funnel-blue"],
            ["Opened Outreach", "Engaged with step 1 or 2", String(openedCandidates), openRate + "%", "funnel-green"],
            ["Candidate Replies", "Response to campaign", String(positiveReplies), replyRate + "%", "funnel-purple"],
            ["Qualified & Interviewing", "Active hiring loop", String(qualifiedCandidates), "3.4%", "funnel-yellow"]
        ];
        const channels = [
            ["bi-envelope", "Automated Emails (3 Steps)", matchedCandidates + " sent · 42% avg. open rate", "6.2% Reply Rate", "blue"],
            ["bi-linkedin", "LinkedIn Connect / InMail", "92 sent · 68% acceptance rate", "14.8% Reply Rate", "blue"],
            ["bi-telephone", "Recruiter Phone Tasks", "12 tasks completed", "25.0% Conversion", "green"],
            ["bi-asterisk", "Multi-channel to Candidate Pool", "9 tasks completed", "100% SLA", "purple"]
        ];
        const funnelRows = funnel.map(function(stage, index) {
            const widths = [100, 86, 64, 42];
            return '<div class="funnel-row"><div><strong>' + stage[0] + '</strong><span>' + stage[1] + '</span></div><div class="funnel-shape ' + stage[4] + '" style="--funnel-width:' + widths[index] + '%"></div><b>' + stage[2] + ' <span>(' + stage[3] + ')</span></b></div>';
        }).join("");
        const channelRows = channels.map(function(channel) {
            return '<li><span class="channel-icon ' + channel[4] + '"><i class="bi ' + channel[0] + '"></i></span><div><strong>' + channel[1] + '</strong><small>' + channel[2] + '</small></div><svg viewBox="0 0 82 28" aria-hidden="true"><path d="M2 23 C15 21 16 15 27 18 S42 10 52 13 S65 6 80 4"></path><circle cx="80" cy="4" r="2.5"></circle></svg><span class="channel-rate ' + channel[4] + '"><i class="bi bi-graph-up-arrow"></i> ' + channel[3] + '</span></li>';
        }).join("");
        content.innerHTML = '<div class="detail-metrics-grid">' +
            metricCard("bi-people", "blue", "Matched Candidates", String(matchedCandidates), "↗ 10 this week", ["Target Hires: 3", "66% goal placed"], '<span class="detail-metric-progress"><i style="width:66%"></i></span>', "green") +
            metricCard("bi-envelope", "purple", "Campaign Open Rate", openRate + "%", "↗ 12.4%", ["Top Quartile", openedCandidates + " Opened"], '<span class="detail-metric-progress"><i style="width:' + openRate + '%"></i></span>', "green") +
            metricCard("bi-chat", "green", "Positive Replies", String(positiveReplies), '<i class="bi bi-graph-up-arrow"></i> ' + replyRate + "% rate", ["12 high-intent · 6 review", "+10.8% bench"], '<span class="detail-metric-progress"><i style="width:42%"></i></span>', "plain-trend") +
            metricCard("bi-shield-check", "blue", "Deliverability Health", "99.4%", "Optimal", ["1 Bounced", "SPF Active"], '<span class="detail-metric-progress"><i style="width:99.4%"></i></span>') +
            '</div><div class="overview-panels"><section class="detail-panel funnel-panel"><header><div><i class="bi bi-funnel"></i><span><strong>Campaign Conversion Funnel</strong><small>Drop-off rates across candidate lifecycle stages</small></span></div><b><i class="bi bi-bullseye"></i> Target: 3 Hires</b></header><div class="funnel-content">' + funnelRows + '</div><aside class="benchmark-note"><i class="bi bi-lightbulb"></i><div><strong>Performance Benchmark</strong><p>Current campaign funnel is outperforming engineering benchmarks by +14% in the Austin market.</p></div></aside></section><section class="detail-panel channel-panel"><header><div><i class="bi bi-asterisk"></i><span><strong>Response Rates by Channel</strong><small>Comparative channel telemetry &amp; engagement</small></span></div></header><ul>' + channelRows + '</ul></section></div>';
    }

    function getEmailSteps() {
        const emailSteps = campaign.steps.filter(function(step) { return /^email/i.test(String(step[0])); });
        return emailSteps.length ? emailSteps : [["Email 1", "Initial Outreach", "Draft"], ["Email 2", "Follow up", "Draft"], ["Email 3", "Final follow-up", "Draft"]];
    }

    function renderEmailEditor() {
        const steps = getEmailSteps();
        selectedEmail = Math.max(0, Math.min(selectedEmail, steps.length - 1));
        const step = steps[selectedEmail];
        const timeline = [];
        steps.forEach(function(email, index) {
            timeline.push('<button class="builder-email-step ' + (index === selectedEmail ? "is-selected" : "") + '" type="button" data-email-index="' + index + '"><span class="builder-step-icon"><i class="bi bi-envelope"></i></span><span><small>Email ' + (index + 1) + '</small><strong>' + escapeHTML(email[1]) + '</strong><em>' + escapeHTML(campaign.title) + ' opportunity at...</em></span><time>Sep 24, 04:43 PM</time></button>');
            if (index < steps.length - 1) timeline.push('<div class="builder-wait"><span><i class="bi bi-clock"></i></span>Wait: ' + (index === 0 ? "3" : "5") + ' Business Days</div>');
        });
        const bodyText = '<p>Hi <span class="template-variable">{{first_name}}</span>,</p>' +
            '<p>I came across your work at <span class="template-variable">{{current_company}}</span> and thought your experience in <span class="template-variable">{{skill}}</span> could be a strong fit for a ' + escapeHTML(campaign.title) + ' role we\'re hiring for.</p>' +
            '<p>The team is working on some interesting problems around <span class="template-variable">{{custom_field}}</span> and is looking for someone with strong experience building data-driven products.</p>' +
            '<p>Would you be open to a quick conversation this week?</p><p>Best Regards,</p><p><span class="template-variable">{{sender_name}}</span></p>';
        content.innerHTML = '<div class="builder-layout"><aside class="builder-timeline detail-panel"><header><i class="bi bi-person-circle"></i><span><strong>Outreach Flow</strong><small>' + steps.length + ' automated steps with branching.</small></span></header><div class="builder-timeline-steps">' + timeline.join("") + '</div></aside><section class="email-editor detail-panel"><header class="email-editor-heading"><div><span>Email ' + (selectedEmail + 1) + '</span><strong>' + escapeHTML(step[1]) + '</strong></div><b>Active (Safe to edit)</b></header><div class="email-subject-row"><span>Subject:</span><input id="emailSubject" value="' + escapeHTML(campaign.title + ' opportunity at {{company}}') + '" aria-label="Email subject"></div><div class="email-variable-row"><span>Variables:</span>' + ["First name", "Current company", "Job title", "Education", "Sender first name", "Custom"].map(function(label) { return '<button type="button" data-insert-variable="' + label.toLowerCase().replace(/\s+/g, "_") + '">' + label + '</button>'; }).join("") + '</div><div class="email-format-toolbar" role="toolbar" aria-label="Email formatting"><button type="button" data-format="undo" aria-label="Undo"><i class="bi bi-arrow-90deg-left"></i></button><button type="button" data-format="redo" aria-label="Redo"><i class="bi bi-arrow-90deg-right"></i></button><select aria-label="Text style"><option>Normal text</option><option>Heading 1</option><option>Heading 2</option></select><button type="button" data-format="bold" aria-label="Bold"><i class="bi bi-type-bold"></i></button><button type="button" data-format="italic" aria-label="Italic"><i class="bi bi-type-italic"></i></button><button type="button" data-format="underline" aria-label="Underline"><i class="bi bi-type-underline"></i></button><button type="button" data-format="insertUnorderedList" aria-label="Bulleted list"><i class="bi bi-list-ul"></i></button><button type="button" data-format="createLink" aria-label="Insert link"><i class="bi bi-link-45deg"></i></button></div><div class="email-body-editor" id="emailBodyEditor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Email message">' + bodyText + '</div><footer class="email-editor-footer"><span>' + escapeHTML(step[2]) + ' · Changes are saved locally in this demo.</span><button type="button" data-action="save-email">Save Changes <i class="bi bi-arrow-right"></i></button></footer></section></div>';
    }

    function renderResponses() {
        const replies = [
            { initials: "AR", name: "Amara Reyes", status: "Replied 2h ago", tone: "positive", location: "Austin, Texas, United States", message: "Excited about the role, available for a chat on Thursday anytime after 1 PM. Let me know what works best for your team.", time: "Today | 10:42 AM" },
            { initials: "MV", name: "Marcus Vance", status: "SLA Due: Waiting 2 days", tone: "due", location: "Dallas, Texas, United States", message: "Thanks for reaching out! Could you share more details about the core tech stack before we jump on a call? I primarily work in Python and Go.", time: "Yesterday | 04:15 PM" }
        ];
        content.innerHTML = '<div class="response-list">' + replies.map(function(reply) {
            return '<article class="response-card detail-panel"><header><span class="response-avatar ' + reply.initials.toLowerCase() + '">' + reply.initials + '</span><div class="response-person"><strong>' + reply.name + '</strong><span class="linkedin-mini">in</span><b class="' + reply.tone + '">' + reply.status + '</b><small><i class="bi bi-geo-alt"></i> ' + reply.location + '</small></div><button type="button" data-open-chat="' + reply.name + '"><i class="bi bi-chat-square-dots"></i> Open Chat</button></header><blockquote><i class="bi bi-quote"></i><span>"' + reply.message + '"</span><time>' + reply.time + '</time></blockquote></article>';
        }).join("") + '</div>';
    }

    function renderSettings() {
        content.innerHTML = '<div class="settings-stack"><section class="detail-panel settings-card"><header><i class="bi bi-gear"></i><span><strong>Settings &amp; Rules</strong><small>Configure campaign identification and active delivery schedules.</small></span></header><div class="settings-fields"><label>Outreach Name<input name="outreachName" value="' + escapeHTML(campaign.title) + '"></label><label>Outreach Owner<select name="owner"><option>' + escapeHTML(campaignOwner()) + ' (Talent Lead)</option><option>Sarah Jenkins (Hiring Manager)</option><option>David Morgan (Talent Lead)</option></select></label><label>Active Days<select name="days"><option>Monday - Friday</option><option>Every day</option><option>Monday - Saturday</option></select></label><label>Start Time<input name="startTime" value="9:00 AM"></label><label>End Time<input name="endTime" value="5:00 PM"></label><label class="timezone-field">Delivery Timezone<select name="timezone"><option>Candidate\'s Local Timezone</option><option>Central Time (CT)</option><option>Pacific Time (PT)</option><option>Eastern Time (ET)</option></select></label></div><footer><button type="button" data-action="save-settings">Save Global Settings <i class="bi bi-arrow-right"></i></button></footer></section><section class="detail-panel settings-card automation-card"><header><i class="bi bi-gear"></i><span><strong>Automation Stop Conditions</strong><small>Set automatic triggers that remove candidates from this workflow.</small></span></header><label class="automation-rule"><span><strong>Stop on Candidate Reply</strong><small>Automatically remove candidates the moment they reply.</small></span><input type="checkbox" checked><b>ON</b></label><label class="automation-rule"><span><strong>Stop on Unsubscribe</strong><small>Halt outreach immediately if a candidate opts out.</small></span><input type="checkbox" checked><b>ON</b></label></section></div>';
    }

    function renderTab(tabName) {
        selectedTab = tabName;
        document.querySelector(".outreach-detail-main").scrollTop = 0;
        tabs.forEach(function(tab) {
            const active = tab.dataset.campaignTab === tabName;
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
        });
        if (tabName === "overview") renderOverview();
        else if (tabName === "builder") renderEmailEditor();
        else if (tabName === "responses") renderResponses();
        else renderSettings();
    }

    updateCampaignHeader();
    renderTab("overview");

    document.querySelector(".campaign-detail-tabs").addEventListener("click", function(event) {
        const tab = event.target.closest("[data-campaign-tab]");
        if (tab) renderTab(tab.dataset.campaignTab);
    });

    document.querySelector(".campaign-header-actions").addEventListener("click", function(event) {
        if (event.target.closest("[data-open-responses]")) renderTab("responses");
    });

    pauseButton.addEventListener("click", function() {
        campaign.status = campaign.status === "active" ? "paused" : "active";
        updateCampaignHeader();
        showToast(campaign.status === "active" ? "Outreach resumed in this local demo." : "Outreach paused in this local demo.");
    });

    content.addEventListener("click", function(event) {
        const emailStep = event.target.closest("[data-email-index]");
        if (emailStep) {
            selectedEmail = Number(emailStep.dataset.emailIndex);
            renderEmailEditor();
            return;
        }
        const variableButton = event.target.closest("[data-insert-variable]");
        if (variableButton) {
            const editor = document.getElementById("emailBodyEditor");
            editor.focus();
            document.execCommand("insertText", false, "{{" + variableButton.dataset.insertVariable + "}}");
            return;
        }
        const formatButton = event.target.closest("[data-format]");
        if (formatButton) {
            const command = formatButton.dataset.format;
            if (command === "undo" || command === "redo" || command === "bold" || command === "italic" || command === "underline" || command === "insertUnorderedList") {
                document.execCommand(command, false);
            } else if (command === "createLink") {
                showToast("Select text before adding a link.");
            }
            return;
        }
        const chatButton = event.target.closest("[data-open-chat]");
        if (chatButton) {
            showToast("Opening " + chatButton.dataset.openChat + "'s conversation in this local demo.");
            return;
        }
        const automationToggle = event.target.closest(".automation-rule input");
        if (automationToggle) {
            automationToggle.parentElement.querySelector("b").textContent = automationToggle.checked ? "ON" : "OFF";
            return;
        }
        const action = event.target.closest("[data-action]");
        if (!action) return;
        if (action.dataset.action === "save-email") showToast("Email changes saved in this local demo.");
        if (action.dataset.action === "save-settings") {
            const name = content.querySelector('[name="outreachName"]').value.trim();
            if (!name) {
                content.querySelector('[name="outreachName"]').focus();
                showToast("Enter a campaign name before saving.");
                return;
            }
            campaign.title = name;
            campaign.ownerLabel = "Owner: " + content.querySelector('[name="owner"]').value.replace(/\s+\([^)]*\)$/, "");
            updateCampaignHeader();
            showToast("Campaign settings saved in this local demo.");
        }
    });

    const shell = document.getElementById("dashboardShell");
    const sidebarToggle = document.querySelector(".sidebar-toggle");
    const compactLayout = window.matchMedia("(max-width: 1000px)");
    let manuallyCollapsed = true;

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
}
