const workflowUrl = new URL("release-workflow.json", window.location.href);
const workflowRoot = document.getElementById("release-workflow");
const workflowError = document.getElementById("workflow-error");
const workflowStatus = document.getElementById("workflow-status");

let originalWorkflow;
let currentWorkflow;
let sampleCatalog;
let activity = [];

const stateLabels = {
  passed: "Passed",
  "needs-review": "Needs review",
  missing: "Missing",
  blocked: "Blocked"
};

function isWorkflowValid(data) {
  return Boolean(
    data &&
    data.release &&
    typeof data.release.id === "string" &&
    typeof data.release.name === "string" &&
    typeof data.release.owner === "string" &&
    Array.isArray(data.checks) &&
    data.checks.length > 0 &&
    data.checks.every((check) =>
      check &&
      typeof check.id === "string" &&
      typeof check.title === "string" &&
      typeof check.area === "string" &&
      typeof check.detail === "string" &&
      typeof check.evidence === "string" &&
      Object.prototype.hasOwnProperty.call(stateLabels, check.status)
    )
  );
}

function isSampleCatalogValid(data) {
  if (!data || !Array.isArray(data.samples) || data.samples.length === 0) {
    return false;
  }

  const codes = new Set();
  return data.samples.every((sample) => {
    if (
      !sample ||
      typeof sample.code !== "string" ||
      sample.code.trim().length === 0 ||
      !isWorkflowValid(sample.workflow)
    ) {
      return false;
    }

    const normalizedCode = sample.code.trim().toUpperCase();
    if (codes.has(normalizedCode)) {
      return false;
    }
    codes.add(normalizedCode);
    return true;
  });
}

function getDecision(checks) {
  if (checks.some((check) => check.status === "blocked")) {
    return { label: "Blocked", state: "blocked" };
  }
  if (checks.some((check) => check.status !== "passed")) {
    return { label: "Needs review", state: "review" };
  }
  return { label: "Ready", state: "ready" };
}

function addActivity(message) {
  activity.unshift(`${new Date().toLocaleTimeString()} — ${message}`);
  renderActivity();
}

function renderActivity() {
  const list = document.getElementById("activity-list");
  list.replaceChildren();
  activity.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = entry;
    list.appendChild(item);
  });
}

function renderWorkflow() {
  const { release, checks } = currentWorkflow;
  document.getElementById("release-name").textContent = release.name;
  document.getElementById("release-id").textContent = `${release.id} · Owner: ${release.owner}`;

  const decision = getDecision(checks);
  const decisionNode = document.getElementById("release-decision");
  decisionNode.textContent = decision.label;
  decisionNode.dataset.state = decision.state;
  decisionNode.setAttribute("aria-label", `Release decision: ${decision.label}`);

  const list = document.getElementById("check-list");
  list.replaceChildren();
  checks.forEach((check) => {
    const item = document.createElement("article");
    item.className = "check-item";

    const details = document.createElement("div");
    const titleLine = document.createElement("div");
    titleLine.className = "check-title-line";

    const title = document.createElement("h3");
    title.textContent = check.title;
    const state = document.createElement("span");
    state.className = "check-state";
    state.dataset.state = check.status;
    state.textContent = stateLabels[check.status];
    const area = document.createElement("span");
    area.className = "check-area";
    area.textContent = check.area;

    const detail = document.createElement("p");
    detail.className = "check-detail";
    detail.textContent = check.detail;
    const evidence = document.createElement("span");
    evidence.className = "check-evidence";
    evidence.textContent = `Evidence: ${check.evidence}`;

    titleLine.append(title, state, area);
    details.append(titleLine, detail, evidence);
    item.appendChild(details);

    const action = document.createElement("button");
    action.type = "button";
    action.className = "workflow-action";
    action.disabled = check.status === "passed";
    action.textContent = check.status === "missing"
      ? "Attach sample evidence"
      : check.status === "passed"
        ? "Complete"
        : "Simulate remediation";
    action.setAttribute("aria-label", `${action.textContent}: ${check.title}`);
    action.addEventListener("click", () => {
      check.status = "passed";
      check.detail = "Completed in this front-end demo; no live control was run.";
      check.evidence = `${check.evidence} · simulated`;
      addActivity(`${check.title} marked passed (demo simulation).`);
      workflowStatus.textContent = "Demo state updated. No real scan or evidence was performed.";
      renderWorkflow();
    });
    item.appendChild(action);
    list.appendChild(item);
  });
}

async function loadWorkflow() {
  workflowStatus.textContent = "Loading sample codes…";
  try {
    const response = await fetch(workflowUrl);
    if (!response.ok) {
      throw new Error(`Could not load sample scenarios (${response.status} ${response.statusText}).`);
    }
    const data = await response.json();
    if (!isSampleCatalogValid(data)) {
      throw new Error("The sample catalog has missing fields, duplicate codes, or invalid workflow data.");
    }
    sampleCatalog = data.samples;
    workflowError.hidden = true;
    document.getElementById("sample-code").disabled = false;
    document.getElementById("load-sample").disabled = false;
    workflowStatus.textContent = "Enter a sample code to load its scenario.";
  } catch (error) {
    workflowRoot.hidden = true;
    workflowError.hidden = false;
    workflowError.textContent = `${error.message} Serve this folder over HTTP and verify release-workflow.json exists beside this page.`;
    workflowStatus.textContent = "Sample scenario could not be loaded.";
  }
}

document.getElementById("sample-code-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const codeInput = document.getElementById("sample-code");
  const codeError = document.getElementById("sample-code-error");
  const enteredCode = codeInput.value.trim().toUpperCase();
  if (!sampleCatalog) {
    codeError.textContent = "Sample scenarios are not available yet. Reload the page and try again.";
    codeError.hidden = false;
    return;
  }
  const sample = sampleCatalog.find((entry) => entry.code.trim().toUpperCase() === enteredCode);

  if (!sample) {
    workflowRoot.hidden = true;
    codeError.textContent = "That sample code was not found. Check the code and try again.";
    codeError.hidden = false;
    workflowStatus.textContent = "No matching sample was found.";
    return;
  }

  originalWorkflow = JSON.parse(JSON.stringify(sample.workflow));
  currentWorkflow = JSON.parse(JSON.stringify(sample.workflow));
  activity = [];
  renderActivity();
  codeError.hidden = true;
  workflowError.hidden = true;
  workflowRoot.hidden = false;
  workflowStatus.textContent = `Sample ${sample.code} loaded. Changes on this page are temporary.`;
  renderWorkflow();
});

document.getElementById("reset-workflow").addEventListener("click", () => {
  if (!originalWorkflow) return;
  currentWorkflow = JSON.parse(JSON.stringify(originalWorkflow));
  activity = [];
  renderActivity();
  workflowStatus.textContent = "Sample workflow reset.";
  renderWorkflow();
});

loadWorkflow();
