const operationStages = [
    ["Sourced", "bi-search"],
    ["AI Screen", "bi-stars"],
    ["HM Review", "bi-person"],
    ["VP Review", "bi-speedometer2"],
    ["Offer", "bi-file-earmark-text"],
    ["Hired", "bi-check-lg"]
];

const workflowViews = {
    "ai-screen": {
        current: 1,
        labels: ["Shortlisted", "Pending Response", "Upcoming", "Upcoming", "Upcoming", "Upcoming"],
        eyebrow: "CANDIDATE ACTION",
        status: "WebRTC Room Standby",
        time: "47h 12m remaining",
        description: "Invite dispatched successfully. Awaiting candidate connection.",
        main: function() {
            return '<section class="operation-card rtc-card">' +
                '<header class="operation-card-heading"><div><span class="operation-heading-icon"><i class="bi bi-stars"></i></span><div><h2>WebRTC Telemetry &amp; Response Monitor</h2><p>Room #AMR-8291 · Waiting for candidate session initialization.</p></div></div><button type="button" data-profile-notice="Interview link copied in this local demo."><i class="bi bi-copy"></i> Copy Interview Link</button></header>' +
                '<div class="rtc-window-stats"><div><span>Dispatched</span><strong>Today, 10:30 AM</strong></div><div><span>Candidate Deadline</span><strong>Sep 17, 10:30 AM</strong></div><div><span>Time Remaining in Window</span><strong class="green-text">47h 12m remaining</strong></div></div>' +
                '<div class="deadline-track"><span></span></div><div class="deadline-labels"><span>Optimal Response (0–24h)</span><span>Auto-reminder at 40h</span><span>Session Expires at 48h</span></div>' +
                '</section><div class="screening-monitor-grid">' +
                '<section class="operation-card telemetry-card"><h3>Candidate Telemetry</h3><ol><li class="event-complete"><b><i class="bi bi-check-lg"></i></b><div><strong>Invitation Dispatched</strong><small>Delivered via Email &amp; SMS with personal single-use token.</small></div><time>10:00 AM</time></li><li class="event-complete"><b><i class="bi bi-check-lg"></i></b><div><strong>Link Viewed by ' + escapeHTML(candidateOperationsName) + '</strong><small><i class="bi bi-geo-alt"></i> Viewed on mobile device · Austin, TX</small></div><time>10:30 AM</time></li><li><b><i class="bi bi-mic"></i></b><div><strong>Voice Dialogue Standby</strong><small>Reviewing prep tips. Awaiting microphone authorization.</small></div><span class="live-badge">LIVE</span></li></ol><footer>Auto-records audio transcript upon connection.</footer></section>' +
                '<section class="operation-card ai-video-card"><span class="video-label"><i></i> WebRTC AI Video</span><div class="video-person">AS</div><div class="video-caption"><strong>Agent Sage</strong><small>Staff ML Interviewer</small></div><button type="button" data-profile-notice="Audio preview is not connected in this local demo."><i class="bi bi-play-fill"></i> Preview Audio</button><div class="video-topics"><span>NLP &amp; PyTorch</span><span>Ray Latency</span></div></section></div>';
        },
        side: function() {
            return '<section class="operation-card workflow-side-card"><div class="workflow-side-kicker"><span>STAGE 2 STANDBY</span><b class="amber-pill">Invite Dispatched</b></div><h2>Voice Screen Standby Monitor</h2><p>Single-use WebRTC token delivered. Awaiting candidate response and microphone test.</p><div class="workflow-metrics"><div><strong>47h 12m</strong><small>SLA Window</small></div><div><strong>Viewed</strong><small>Status</small></div><div><strong>#AMR-8291</strong><small>Room ID</small></div></div><h3>ACTIVE SCREENING TOPICS <button type="button" data-profile-notice="Adding a topic is not connected in this local demo.">+ Add topic</button></h3><ul class="workflow-check-list"><li>PyTorch Latency Optimization</li><li>Ray Cluster Autoscaling</li><li>AWS SageMaker Production</li></ul><h3>QUEUED SCORECARD RECIPIENT</h3><div class="workflow-person"><b>SJ</b><span><strong>Sarah Jenkins</strong><small>ML Architect · Hiring Manager</small></span><em>Next Reviewer</em></div><div class="workflow-briefing"><h3>BRIEFING NOTE TO PANEL <button type="button" data-profile-notice="Editing notes is not connected in this local demo.">Edit</button></h3><blockquote>“Candidate viewed link 12m ago on mobile. Will auto-record upon session start.”</blockquote></div><label class="workflow-checkbox"><input type="checkbox" checked> Send SMS backup link if unaccepted in 24h.</label><button class="workflow-primary" type="button" data-profile-notice="Reminder nudge is not connected in this local demo.">Send Reminder Nudge <i class="bi bi-arrow-right"></i></button><div class="workflow-button-row"><button type="button" data-profile-notice="Interview URL copied in this local demo."><i class="bi bi-link-45deg"></i> Copy Direct URL</button><button type="button" class="workflow-danger" data-open-reject><i class="bi bi-x-lg"></i> Reject</button></div></section>';
        }
    },
    interview: {
        current: 2,
        labels: ["Today, 9:41 AM", "Completed", "In Review", "Upcoming", "Upcoming", "Upcoming"],
        eyebrow: "TECHNICAL ROUND",
        status: "System Design Interview",
        time: "Wed, Oct 14 · 10:00 AM",
        description: "Calendar hold placed with Sarah Jenkins. Google Meet room synced.",
        main: function() {
            return '<section class="operation-card interview-recording"><header class="operation-card-heading"><div><span class="operation-heading-icon"><i class="bi bi-camera-video"></i></span><div><h2>Interview Recording &amp; Chapter Breakdown</h2><p>Completed Today · 19m 42s</p></div></div></header><div class="audio-player"><div class="audio-waveform">' + renderWaveform() + '</div><div class="audio-player-footer"><span>04:18 / 19:42</span><div><button type="button">1.0x</button><button type="button">1.2x</button><button type="button">1.5x</button></div></div></div>' +
                '<div class="interview-questions"><article><span class="question-play"><i class="bi bi-play-fill"></i></span><div><small>Question 1 (00:00 - 02:45)</small><strong>Background &amp; Role Fit</strong></div><b>Strong (95%)</b></article><article class="selected-question"><span class="question-play"><i class="bi bi-play-fill"></i></span><div><small>Question 2 (02:45 - 07:12)</small><strong>Python &amp; Workflow Automation</strong><blockquote>Maya: “We engineered our own distributed execution kernels. We optimized the runtime path to reduce p99 latency while maintaining resilient model serving.”</blockquote></div><b>Strong (92%)</b></article><article><span class="question-play"><i class="bi bi-play-fill"></i></span><div><small>Question 3 (07:12 - 13:04)</small><strong>AWS SageMaker Production Scaling</strong></div><b>Strong (91%)</b></article><article><span class="question-play"><i class="bi bi-play-fill"></i></span><div><small>Question 4 (13:04 - 19:42)</small><strong>System Architecture &amp; Fallback Logic</strong></div><b class="good-score">Good (84%)</b></article></div></section>' +
                '<div class="interview-summary-grid"><section class="operation-card rubric-card"><h2><i class="bi bi-bullseye"></i> Competency Rubric</h2><p>Weighted Technical Dimensions</p><div><span>High-Throughput ETL &amp; Scale</span><b>96%</b><i style="--score:96%"></i></div><div><span>PyTorch Model Optimization</span><b>92%</b><i style="--score:92%"></i></div><div><span>AWS SageMaker Production</span><b>88%</b><i style="--score:88%"></i></div><div><span>Concept Drift &amp; Retraining</span><b>76%</b><i class="amber-meter" style="--score:76%"></i></div></section><section class="operation-card radar-card"><h2><i class="bi bi-speedometer"></i> Skill &amp; Communication Radar</h2><p>Hover vertices to cross-link evidence</p><div class="radar-chart"><span>Tech Clarity<br><b>95%</b></span><span>Problem Solving<br><b>91%</b></span><span>Adaptability<br><b>82%</b></span><span>Communication<br><b>85%</b></span><span>Confidence<br><b>88%</b></span><span>Production ML<br><b>96%</b></span><i></i></div></section></div>';
        },
        side: function() {
            return '<section class="operation-card workflow-side-card interview-side"><div class="workflow-side-kicker"><span>STAGE 3 HANDOFF</span><b class="green-pill">Slot Confirmed</b></div><h2>Hiring Manager Deep Dive</h2><p>Candidate confirmed Google Meet calendar slot for system design session.</p><div class="workflow-metrics"><div><strong>GMeet</strong><small>Format</small></div><div><strong>Wed, Oct 14</strong><small>Calendar</small></div><div><strong>10:00 AM</strong><small>Time (CDT)</small></div></div><h3>INTERVIEW EVALUATION RUBRIC <button type="button" data-profile-notice="Rubric editing is not connected in this local demo.">Edit Rubric</button></h3><ul class="workflow-check-list"><li>Inference Architecture</li><li>Ray Cluster Tuning</li><li>Cross-functional Collaboration</li></ul><h3>ASSIGNED LEAD INTERVIEWER</h3><div class="workflow-person"><b>SJ</b><span><strong>Sarah Jenkins</strong><small>ML Architect · Hiring Manager</small></span><em>Interviewer</em></div><div class="workflow-briefing"><h3>BRIEFING NOTE TO PANEL <button type="button" data-profile-notice="Editing notes is not connected in this local demo.">Edit</button></h3><blockquote>“Focus on distributed training scale. She mentioned handling 2M+ daily queries at Acme AI.”</blockquote></div><label class="workflow-checkbox"><input type="checkbox" checked> Google Meet virtual room and shared CodePad provisioned.</label><button class="workflow-primary" type="button" data-profile-notice="Evaluation room launch is not connected in this local demo.">Launch Live Evaluation Room <i class="bi bi-arrow-right"></i></button><div class="workflow-button-row"><button type="button" data-profile-notice="Rescheduling is not connected in this local demo."><i class="bi bi-clock"></i> Reschedule Slot</button><button type="button" class="workflow-danger" data-open-reject><i class="bi bi-x-lg"></i> Reject</button></div></section>';
        }
    },
    review: {
        current: 2,
        labels: ["Today, 9:41 AM", "Completed", "Strong Pass (4.8)", "Upcoming", "Upcoming", "Upcoming"],
        eyebrow: "HR ROUND COMPLETED",
        status: "Technical Round Endorsed",
        time: "SCORE: 4.8/5.0",
        description: "Sarah Jenkins recommended promotion to executive calibration panel.",
        main: function() {
            return '<section class="operation-card endorsement-card"><header><b>SJ</b><div><strong>Hiring Manager Endorsement - Sarah Jenkins</strong><small>Approved Today, 2:15 PM</small></div></header><p>I strongly endorse Sofia for the Lead Data Scientist opening. During our architectural review, she broke down low-latency inference bottlenecks with senior-level clarity. Her experience managing distributed PyTorch jobs on Ray aligns directly with our Q4 platform roadmap. I recommend moving forward at $205k base with standard equity.</p></section><section class="operation-card validation-card"><header class="operation-card-heading"><div><span class="operation-heading-icon"><i class="bi bi-shield-check"></i></span><div><h2>Technical Architecture Validation</h2><p>Verified via HM Technical Interview</p></div></div></header><ul><li><span>ETL</span><div><strong>High-Concurrency Inference</strong><p>Architected TensorRT serving containers running 2M+ daily queries; demonstrated p99 latency compression from 240ms to 38ms.</p></div><b>Validated</b></li><li><span>◎</span><div><strong>Team Technical Leadership</strong><p>Ready to lead architectural governance for 4 junior and mid-level data scientists on our Core Intelligence roadmap.</p></div><b>Validated</b></li><li><span>AWS</span><div><strong>Distributed Cluster Training</strong><p>Extensive experience managing Ray distributed actor pools on AWS SageMaker with automated CUDA pinned memory optimization.</p></div><b>Validated</b></li><li><span>Py</span><div><strong>Production Concept Drift</strong><p>Established KS-statistic drift alerting suites. Sarah Jenkins confirmed capability to lead automated canary deployments.</p></div><b>Validated</b></li></ul></section>';
        },
        side: function() {
            return '<section class="operation-card workflow-side-card"><div class="workflow-side-kicker"><span>STAGE 3 EVALUATION</span><b class="green-pill">Strong Pass</b></div><h2>HM Verdict &amp; VP Calibration Routing</h2><p>Sarah Jenkins endorsed Sofia Martinez for L6 Lead Data Scientist tier.</p><div class="workflow-metrics"><div><strong>4.8 / 5.0</strong><small>Tech Score</small></div><div><strong>L6 Lead</strong><small>Level Fit</small></div><div><strong>$205,000</strong><small>Target Base</small></div></div><h3>TECHNICAL ARCHITECTURE VALIDATIONS</h3><ul class="workflow-check-list"><li>High-Concurrency Inference (Validated)</li><li>Team Technical Leadership (Validated)</li><li>Distributed Cluster Training (Validated)</li></ul><h3>FINAL APPROVER <button type="button" data-profile-notice="Approver assignment is not connected in this local demo.">Change VP</button></h3><div class="workflow-person"><b>MC</b><span><strong>Marcus Chen</strong><small>Systems Engineer · Tech VP</small></span><em>Final Approver</em></div><div class="workflow-briefing"><h3>BRIEFING NOTE TO PANEL <button type="button" data-profile-notice="Editing notes is not connected in this local demo.">Edit</button></h3><blockquote>“Sarah rated technical depth 4.8/5. Marcus: please calibrate team lead readiness for a 5-person infrastructure pod.”</blockquote></div><label class="workflow-checkbox"><input type="checkbox" checked> Route Sarah Jenkins&#39; formal endorsement into executive briefing package.</label><button class="workflow-primary" type="button" data-profile-notice="VP review routing is not connected in this local demo.">Approve &amp; Send to VP Review <i class="bi bi-arrow-right"></i></button><div class="workflow-button-row"><button type="button" data-profile-notice="Reviewer assignment is not connected in this local demo.">Re-assign Reviewer</button><button type="button" class="workflow-danger" data-open-reject><i class="bi bi-flag"></i> Reject</button></div></section>';
        }
    },
    executive: {
        current: 3,
        labels: ["Today, 9:41 AM", "Completed", "Completed", "Exec Clearance", "Upcoming", "Upcoming"],
        eyebrow: "EXECUTIVE CALIBRATION",
        status: "Leadership Calibration",
        time: "18h remaining",
        description: "Seniority assessment (L6 Lead) & cross-functional alignment.",
        main: function() {
            return '<section class="operation-card compensation-card"><header class="operation-card-heading"><div><span class="operation-heading-icon"><i class="bi bi-bar-chart-line"></i></span><div><h2>Executive Compensation Benchmark &amp; Parity</h2><p>Req #DS-104 Band: $190,000 - $210,000 · Austin, TX Market</p></div></div></header><div class="compensation-slider"><div><span></span></div><footer><span>Team 25th Percentile: $194k</span><strong>Proposed: $205k</strong><span>Team 75th Percentile: $208k</span></footer></div><div class="compensation-metrics"><article><strong>$190k – $210k</strong><small>Candidate Expectations</small></article><article><strong>$205,000</strong><small>Recommended Target Base</small></article><article><strong>$198,000</strong><small>Austin Market Median</small></article></div></section>';
        },
        side: function() {
            return '<section class="operation-card workflow-side-card"><div class="workflow-side-kicker"><span>STAGE 4 HANDOFF</span><b class="purple-pill">Executive Clearance</b></div><h2>VP Executive Calibration</h2><p>Strategic alignment, seniority fit, and approved compensation blueprint.</p><div class="workflow-metrics"><div><strong>$205,000</strong><small>Base Pay</small></div><div><strong>$85,000</strong><small>RSU Grant</small></div><div><strong>$15,000</strong><small>Sign-On</small></div></div><h3>EXECUTIVE EVALUATION CRITERIA <button type="button" data-profile-notice="Adding an evaluation point is not connected in this local demo.">+ Add point</button></h3><ul class="workflow-check-list"><li>Long-term Strategy</li><li>Team Mentorship</li><li>Enterprise Tradeoffs</li></ul><h3>OFFER DISPATCH OWNER <button type="button">Assigned</button></h3><div class="workflow-person"><b>RD</b><span><strong>Renée Dalton</strong><small>Talent Lead · Offer Dispatcher</small></span><em>HR Owner</em></div><div class="workflow-briefing"><h3>BRIEFING NOTE TO PANEL <button type="button" data-profile-notice="Editing notes is not connected in this local demo.">Edit</button></h3><blockquote>“Marcus Chen cleared L6 Lead Scientist compensation &amp; headcount allocation for Req #DS-104.”</blockquote></div><label class="workflow-checkbox"><input type="checkbox" checked> Authorize People Operations to compile legal DocuSign agreement draft.</label><button class="workflow-primary" type="button" data-profile-notice="Offer approval is not connected in this local demo.">Approve Offer Package <i class="bi bi-arrow-right"></i></button><div class="workflow-button-row"><button type="button" data-profile-notice="Compensation adjustment is not connected in this local demo.">Request Comp Adjust</button><button type="button" class="workflow-danger" data-open-reject><i class="bi bi-flag"></i> Reject</button></div></section>';
        }
    },
    counteroffer: {
        current: 4,
        labels: ["Today, 9:41 AM", "Completed", "Completed", "Completed", "Counter Received", "Upcoming"],
        eyebrow: "DOCUSIGN ELECTRONIC LETTER",
        status: "$150k Counter Offer Received",
        time: "Expires in 5d",
        description: "Candidate submitted counter terms. Internal review is required before issuing a revised agreement.",
        main: function() {
            return '<div class="offer-summary-grid"><article><small>Annual Base</small><strong>$205,000</strong><span>Semi-Monthly Payroll</span></article><article><small>Equity (RSUs)</small><strong>$85,000</strong><span>Counter: +$65k</span></article><article><small>Sign-On Bonus</small><strong>$15,000</strong><span>Disbursed on Day 30</span></article><article><small>Year 1 Gross</small><strong>$305,000</strong><span>Top 10% Market Comp</span></article></div><section class="operation-card counteroffer-note"><header><i class="bi bi-file-earmark-text"></i><div><h2>Priya&rsquo;s Counter-Offer Note</h2><p>Received via DocuSign · Today at 4:15 PM</p></div></header><blockquote><strong>Message from Priya Shah:</strong><br>“Thank you so much for the offer! I loved meeting Sarah and the team. However, I am reviewing a competing offer with an additional $65k in equity. If RCRUTR can bridge this equity gap, I am ready to sign immediately.”</blockquote></section>';
        },
        side: function() {
            return '<section class="operation-card workflow-side-card"><div class="workflow-side-kicker"><span>STAGE 5 HANDOFF</span><b class="purple-pill">Counter-Offer Logged</b></div><h2>Review Counter-Offer</h2><p>Evaluate candidate\'s counter-offer note and coordinate equity adjustment with panel.</p><h3>RESPONSIBLE REVIEWERS</h3><div class="workflow-person"><b>SJ</b><span><strong>Sarah Jenkins</strong><small>ML Architect · Direct Manager</small></span><em>Manager</em></div><div class="workflow-person"><b>MV</b><span><strong>Marcus Vense</strong><small>VP Engineering · Panel Lead</small></span><em>Manager</em></div><div class="workflow-briefing"><h3>BRIEFING NOTE TO PANEL <button type="button" data-profile-notice="Editing notes is not connected in this local demo.">Edit</button></h3><blockquote>“Priya Shah has requested a $65k equity increase to match a competing offer. Recommend panel approval given her 98% AI match score.”</blockquote></div><button class="workflow-primary" type="button" data-profile-notice="Hiring panel notification is not connected in this local demo.">Notify Hiring Panel <i class="bi bi-arrow-right"></i></button><button class="workflow-secondary" type="button" data-profile-notice="Negotiation is not connected in this local demo.">Discuss / Negotiate</button><button class="workflow-secondary" type="button" data-profile-notice="Offer withdrawal is not connected in this local demo.">Withdraw Formal Offer</button></section>';
        }
    },
    onboarding: {
        current: 5,
        labels: ["Today, 9:41 AM", "Completed", "Completed", "Completed", "Completed", "Offer Accepted"],
        eyebrow: "ONBOARDING ACTIVATED",
        status: "Offer Accepted",
        time: "Starts Mon, Oct 5",
        description: "Workstation shipped to Austin, TX. IT provisioning completed.",
        main: function() {
            return '<section class="operation-card provisioning-card"><header class="operation-card-heading"><div><span class="operation-heading-icon"><i class="bi bi-pc-display"></i></span><div><h2>Real-Time IT Provisioning Pipeline</h2><p>Automated identity orchestration &amp; hardware delivery tracking</p></div></div></header><ul><li><b>GW</b><div><strong>Google Workspace Identity</strong><small>nina.patel@rcrutr.com · Okta SSO Enrolled</small></div><span class="green-pill">Provisioned</span></li><li><b>GH</b><div><strong>GitHub Enterprise &amp; AWS Sandbox Cluster</strong><small>Core ML Platform Squad · Read/Write Access</small></div><span class="green-pill">Active</span></li><li><b>MB</b><div><strong>Apple MacBook Pro 16&quot; M3 Max</strong><small>FedEx Tracking ATX-8041-8831-901 · Out for Delivery</small></div><span class="blue-pill">In Transit</span></li></ul></section>';
        },
        side: function() {
            return '<section class="operation-card workflow-side-card"><div class="workflow-side-kicker"><span>STAGE 6 FINAL</span><b class="green-pill">Offer Accepted</b></div><h2>New Hire Onboarding Setup</h2><p>Automated identity provisioning and manager introductions.</p><div class="workflow-metrics"><div><strong>Oct 5, \'26</strong><small>Start Date</small></div><div><strong>Core ML</strong><small>Team</small></div><div><strong>Sarah J.</strong><small>Manager</small></div></div><h3>AUTOMATED PROVISIONING ITEMS</h3><ul class="workflow-check-list"><li>MacBook Pro M3 Max Delivery</li><li>AWS &amp; GitHub Workspace Invites</li><li>HR Orientation Pack</li></ul><h3>ONBOARDING BUDDY &amp; MANAGER</h3><div class="workflow-person"><b>SJ</b><span><strong>Sarah Jenkins</strong><small>ML Architect · Direct Manager</small></span><em>Manager</em></div><div class="workflow-briefing"><h3>BRIEFING NOTE TO PANEL <button type="button" data-profile-notice="Editing notes is not connected in this local demo.">Edit</button></h3><blockquote>“First sprint focus will be on Ray cluster autoscaling benchmarks.”</blockquote></div><label class="workflow-checkbox"><input type="checkbox" checked> Trigger IT provisioning &amp; Slack onboarding alerts immediately.</label><button class="workflow-primary" type="button" data-profile-notice="Candidate archive is not connected in this local demo.">Complete &amp; Archive Candidate <i class="bi bi-arrow-right"></i></button><div class="workflow-button-row"><button type="button" data-profile-notice="Opening the stored profile is not connected in this local demo.">View Profile</button><button type="button" class="workflow-danger" data-profile-notice="Rescinding an offer is not connected in this local demo."><i class="bi bi-x-lg"></i> Rescind</button></div></section>';
        }
    }
};

let candidateOperationsName = "";

function renderWaveform() {
    const heights = [20, 32, 14, 27, 41, 18, 35, 49, 24, 44, 31, 52, 20, 38, 47, 26, 55, 34, 18, 42, 28, 50, 23, 36, 54, 30, 45, 16, 40, 25, 53, 34, 21, 46, 29, 51, 18, 37, 48, 24, 42, 31, 55, 20, 39, 27, 48, 17, 35, 50, 25, 43, 19, 33, 52, 22, 40, 28, 49, 18];
    return heights.map(function(height) { return '<i style="--bar-height:' + height + 'px"></i>'; }).join("");
}

function renderWorkflowJourney(workflow) {
    return '<section class="profile-journey profile-card operation-journey" aria-label="Candidate stage progress"><ol>' +
        operationStages.map(function(stage, index) {
            const complete = index < workflow.current;
            const active = index === workflow.current;
            const icon = complete ? "bi-check-lg" : stage[1];
            return '<li class="' + (complete ? "is-complete " : "") + (active ? "is-current" : "") + '"' + (active ? ' aria-current="step"' : "") + '><span><i class="bi ' + icon + '"></i></span><strong>' + stage[0] + '</strong><small>' + workflow.labels[index] + '</small></li>';
        }).join("") + '</ol></section>';
}

function renderCandidateOperations(profile) {
    const workflow = workflowViews[profile.workflow];
    if (!workflow) return "";
    candidateOperationsName = profile.name;
    return '<div class="candidate-operations">' +
        '<div class="operation-top-grid">' + renderWorkflowJourney(workflow) +
            '<section class="operation-card operation-status-card"><div><span>' + workflow.eyebrow + '</span><b>' + workflow.time + '</b></div><h2>' + workflow.status + '</h2><p>' + workflow.description + '</p></section>' +
        '</div>' +
        '<div class="operation-layout"><div class="operation-main-column">' + workflow.main(profile) + '</div><aside class="operation-side-column">' + workflow.side(profile) + '</aside></div>' +
        '</div>';
}
