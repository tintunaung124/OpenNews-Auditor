const articleUrl = document.getElementById("article-url");
const searchButton = document.getElementById("search-button");
const screenshotInput = document.getElementById("screenshot");
const resultDiv = document.getElementById("result");

const VERDICTS = ["SUPPORTED", "PARTIALLY_SUPPORTED", "UNSUPPORTED", "CONTRADICTED", "UNVERIFIED"];
// The verdicts that count in the trust score; must match STATUS_SCORES in backend/main.py.
const SCORED_VERDICTS = ["SUPPORTED", "PARTIALLY_SUPPORTED", "CONTRADICTED"];
const VERDICT_MEANINGS = {
    SUPPORTED: "Independent sources confirm this claim.",
    PARTIALLY_SUPPORTED: "Independent sources confirm only part of this claim.",
    UNSUPPORTED: "The sources found do not back up this claim.",
    CONTRADICTED: "Independent sources disagree with this claim.",
    UNVERIFIED: "This claim could not be checked. That does not make it false."
};
const CLEAR_HEADLINE_STATUSES = ["NO_CLEAR_INDICATORS", "LOW", "NOT_ANALYZED"];

const MAX_SCREENSHOT_BYTES = 8 * 1024 * 1024;

let auditRunning = false;
let lastScreenshot = null;

/* ---------- Text helpers ---------- */

// Removes Markdown symbols and extra spaces from AI text.
function cleanText(value) {
    return String(value || "")
        .replace(/\*/g, "")
        .replace(/^#{1,6}\s*/gm, "")
        .replace(/^\s*[-•]\s*/gm, "")
        .replace(/_/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// Turns "PARTIALLY_SUPPORTED" into "Partially Supported".
function formatLabel(value) {
    if (!value) {
        return "Not analyzed";
    }

    return cleanText(value)
        .replace(/-+/g, " ")
        .toLowerCase()
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// The model may return several types in one string, such as "POLICY|PERSON".
function formatClaimType(type) {
    return String(type || "Fact")
        .split("|")
        .filter((part) => part.trim() !== "")
        .map(formatLabel)
        .join(", ");
}

function formatElapsed(milliseconds) {
    const seconds = Math.floor(milliseconds / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// Turns "Mon, 21 Dec 2026 13:48:00 GMT" into "21 Dec 2026".
function formatDate(value) {
    if (!value) {
        return "Date not provided";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/* ---------- Reading the audit data ---------- */

function getTrustScore(data) {
    const score = data.llm_score ?? data.trust_score ?? data.score ?? data.trustScore ?? null;
    return score === null || Number.isNaN(Number(score)) ? null : Number(score);
}

function getClaimStatus(claim) {
    return String(
        claim?.verification?.status ||
        claim?.verification_result ||
        "UNVERIFIED"
    ).toUpperCase();
}

function verdictClass(status) {
    return `verdict-${status.toLowerCase().replace(/_/g, "-")}`;
}

function getSources(claim) {
    return Array.isArray(claim.evidence_sources) ? claim.evidence_sources : [];
}

/* ---------- Building the report ---------- */

function renderDetailList(title, details) {
    const items = (Array.isArray(details) ? details : [])
        .filter((item) => String(item ?? "").trim() !== "")
        .map((item) => `<li>${escapeHtml(cleanText(item))}</li>`)
        .join("");

    if (!items) {
        return "";
    }

    return `
        <div class="claim-detail-list">
            <strong>${escapeHtml(title)}</strong>
            <ul>${items}</ul>
        </div>
    `;
}

function renderSource(source) {
    if (typeof source === "string") {
        return `<div class="source-item"><strong>${escapeHtml(source)}</strong></div>`;
    }

    const title = escapeHtml(source.title || "Untitled source");
    const heading = source.url
        ? `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${title}<span class="visually-hidden"> (opens in a new tab)</span></a>`
        : `<strong>${title}</strong>`;

    return `
        <div class="source-item">
            ${heading}
            <div class="source-item-meta">
                <span>${escapeHtml(source.source || "Publisher not provided")}</span>
                <span>${escapeHtml(formatDate(source.published))}</span>
            </div>
        </div>
    `;
}

function renderClaimFacts(claim) {
    const entities = Array.isArray(claim.entities) ? claim.entities : [];
    const facts = [
        ["Type", formatClaimType(claim.type)],
        ["Claimed by", cleanText(claim.source_attribution)],
        ["Mentions", entities.map(cleanText).filter(Boolean).join(", ")],
        ["In the article", cleanText(claim.evidence_in_article)]
    ];

    return facts
        .filter(([, value]) => value)
        .map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`)
        .join("");
}

function renderClaim(claim, index) {
    const status = getClaimStatus(claim);
    const verification = claim.verification || {};
    const sources = getSources(claim);
    const reason =
        verification.reason ||
        claim.verification_reason ||
        "No detailed explanation was provided for this claim.";

    return `
        <article class="claim-card">
            <div class="claim-header ${escapeHtml(verdictClass(status))}">
                <span>Claim ${index + 1}</span>
                <span>${escapeHtml(formatLabel(status))}</span>
            </div>
            <div class="claim-body">
                <h3 class="claim-text">${escapeHtml(cleanText(claim.claim || "No claim text available."))}</h3>
                <dl class="claim-facts">${renderClaimFacts(claim)}</dl>
                <div class="claim-columns">
                    <div>
                        <h4>Why this result</h4>
                        <p class="claim-meaning">${VERDICT_MEANINGS[status] || ""}</p>
                        <p>${escapeHtml(cleanText(reason))}</p>
                        ${renderDetailList("Details supported by the evidence:", verification.supported_details)}
                        ${renderDetailList("Details not confirmed by the evidence:", verification.unsupported_details)}
                    </div>
                    <div>
                        <h4>Evidence (${sources.length} source${sources.length === 1 ? "" : "s"})</h4>
                        ${sources.map(renderSource).join("") || "<p>No independent sources were found.</p>"}
                    </div>
                </div>
            </div>
        </article>
    `;
}

function renderHeadlineCheck(label, check) {
    const status = check?.status || check?.label || "NOT_ANALYZED";
    const reason = check?.reason || check?.explanation || "No analysis available.";
    const flagged = !CLEAR_HEADLINE_STATUSES.includes(String(status).toUpperCase());

    return `
        <div class="headline-check${flagged ? " headline-check-flagged" : ""}">
            <h3>${escapeHtml(label)}</h3>
            <p class="headline-status">${escapeHtml(formatLabel(status))}</p>
            <p>${escapeHtml(cleanText(reason))}</p>
        </div>
    `;
}

function renderSummary(score, claims, verificationStatus, explanation) {
    const statuses = claims.map(getClaimStatus);
    const scoredCount = statuses.filter((status) => SCORED_VERDICTS.includes(status)).length;
    const verdicts = VERDICTS
        .map((status) => [status, statuses.filter((item) => item === status).length])
        .filter(([, count]) => count > 0)
        .map(([status, count]) => `<span class="verdict ${verdictClass(status)}">${count} ${formatLabel(status)}</span>`)
        .join("");
    const verdictsHtml = verdicts
        ? `<div class="summary-verdicts"><span>${claims.length} claim${claims.length === 1 ? "" : "s"} found:</span>${verdicts}</div>`
        : "";

    const scoreHtml = score !== null
        ? `<div class="summary-score-value">${score}<span>/100</span></div><p class="summary-score-label">Trust score, based on ${scoredCount} of ${claims.length} claim${claims.length === 1 ? "" : "s"}</p>`
        : `<p class="summary-status">${verificationStatus === "AI_UNAVAILABLE"
            ? "No trust score: the AI services were unavailable"
            : "Insufficient evidence for an overall trust score"}</p>`;

    return `
        <section class="result-card summary-card" aria-labelledby="summary-title">
            <h2 id="summary-title">Audit results</h2>
            ${scoreHtml}
            <p class="summary-explanation">${escapeHtml(cleanText(explanation))}</p>
            ${verdictsHtml}
        </section>
    `;
}

// Social media posts often have no headline, so there is nothing to analyze.
function renderHeadlineAnalysis(headline, analysis) {
    if (!headline) {
        return "";
    }

    return `
        <section class="result-card headline-analysis" aria-labelledby="headline-analysis-title">
            <h2 id="headline-analysis-title">Headline analysis</h2>
            <p class="headline-value">${escapeHtml(cleanText(headline))}</p>
            <div class="headline-checks">
                ${renderHeadlineCheck("Bias", analysis.bias)}
                ${renderHeadlineCheck("Misleading", analysis.misleading)}
                ${renderHeadlineCheck("Sensationalism", analysis.sensationalism)}
            </div>
        </section>
    `;
}

function renderReport(data) {
    const claims = data.extracted_claims || data.claims || [];
    const analysis = data.headline_analysis || data.headlineAnalysis || {};
    const headline = analysis.headline || data.headline || data.title || "";
    const explanation = data.explanation || "No overall explanation available.";

    resultDiv.innerHTML = `
        ${renderSummary(getTrustScore(data), claims, data.verification_status, explanation)}
        ${renderHeadlineAnalysis(headline, analysis)}
        <section class="result-card claims-section" aria-labelledby="claims-title">
            <div class="section-heading">
                <h2 id="claims-title">Extracted claims</h2>
                <span class="section-count">${claims.length}</span>
            </div>
            <div class="claims">
                ${claims.map(renderClaim).join("") || `<p class="empty-state">No factual claims were extracted.</p>`}
            </div>
        </section>
    `;
}

function renderLoading() {
    resultDiv.innerHTML = `
        <div class="state-card loading-state" role="status" aria-live="polite" aria-busy="true">
            <h2>Analyzing article</h2>
            <p>Extracting claims and checking independent evidence. This usually takes under 30 seconds.</p>
            <p class="loading-elapsed" aria-hidden="true">Elapsed <span data-elapsed>0:00</span></p>
        </div>
    `;
}

function renderError(message) {
    resultDiv.innerHTML = `
        <div class="state-card error-state" role="alert">
            <h2>We could not complete the audit</h2>
            <p>${escapeHtml(message)}</p>
            <button type="button" class="retry-button" data-action="retry">Try again</button>
        </div>
    `;
    articleUrl.focus();
}

/* ---------- Running an audit ---------- */

// aria-disabled (not disabled) keeps keyboard focus on the button during an audit.
function setAuditRunning(running) {
    auditRunning = running;
    searchButton.setAttribute("aria-disabled", String(running));
    screenshotInput.disabled = running;
    searchButton.textContent = running ? "Auditing…" : "Begin audit";
}

function startElapsedTimer() {
    const startedAt = Date.now();
    const label = resultDiv.querySelector("[data-elapsed]");
    return setInterval(() => {
        label.textContent = formatElapsed(Date.now() - startedAt);
    }, 1000);
}

function auditLink() {
    if (auditRunning) {
        return;
    }

    lastScreenshot = null;
    const url = articleUrl.value.trim();
    if (!url) {
        renderError("Enter a complete article URL, then try again.");
        return;
    }

    runAudit("/audit", {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
    });
}

function auditScreenshot(file) {
    lastScreenshot = file;
    if (file.size > MAX_SCREENSHOT_BYTES) {
        renderError("This picture is too large. The limit is 8 MB.");
        return;
    }

    const body = new FormData();
    body.append("image", file);
    runAudit("/audit-image", { body });
}

async function runAudit(endpoint, request) {
    renderLoading();
    setAuditRunning(true);
    const elapsedTimer = startElapsedTimer();

    try {
        const response = await fetch(endpoint, { method: "POST", ...request });
        const data = await response.json();

        if (!response.ok || data.error || data.detail) {
            renderError(
                data.error ||
                data.detail ||
                "The audit service returned an unexpected error. Check the link or picture and try again."
            );
        } else {
            renderReport(data);
        }
    } catch (error) {
        console.error("Audit error:", error);
        renderError(
            error?.message
                ? `The audit request failed: ${error.message}`
                : "The audit service is unavailable. Check your connection and try again."
        );
    } finally {
        clearInterval(elapsedTimer);
        setAuditRunning(false);
    }
}

searchButton.addEventListener("click", auditLink);

screenshotInput.addEventListener("change", () => {
    const [file] = screenshotInput.files;
    // Cleared so that choosing the same picture again still starts an audit.
    screenshotInput.value = "";
    if (file) {
        auditScreenshot(file);
    }
});

articleUrl.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        auditLink();
    }
});

resultDiv.addEventListener("click", (event) => {
    if (!event.target.matches('[data-action="retry"]')) {
        return;
    }

    if (lastScreenshot) {
        auditScreenshot(lastScreenshot);
    } else {
        auditLink();
    }
});
