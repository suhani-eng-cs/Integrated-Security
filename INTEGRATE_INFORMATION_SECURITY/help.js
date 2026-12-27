const helpResources = {
  general: [
    ["OWASP Top 10", "https://owasp.org/www-project-top-ten/"],
    ["NIST Cybersecurity Framework 2.0", "https://www.nist.gov/cyberframework"]
  ],
  coding: [
    ["OWASP Secure Coding Practices", "https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/"],
    ["CWE Common Weakness Enumeration", "https://cwe.mitre.org/"]
  ],
  privacy: [
    ["NIST Privacy Framework", "https://www.nist.gov/privacy-framework"],
    ["OWASP Privacy Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Privacy_Cheat_Sheet.html"]
  ],
  iam: [
    ["FIDO Alliance Passkey Resources", "https://fidoalliance.org/passkeys/"],
    ["MDN WebAuthn Guide", "https://developer.mozilla.org/docs/Web/API/Web_Authentication_API"]
  ],
  endpoint: [
    ["CISA Cyber Guidance", "https://www.cisa.gov/topics/cyber-threats-and-advisories"],
    ["NIST SP 800-123 Server Security", "https://csrc.nist.gov/pubs/sp/800/123/final"]
  ],
  audit: [
    ["NIST Cybersecurity Framework", "https://www.nist.gov/cyberframework"],
    ["CISA Secure by Design", "https://www.cisa.gov/resources-tools/resources/secure-by-design"]
  ],
  architecture: [
    ["Microsoft Security Architecture Basics", "https://learn.microsoft.com/security/zero-trust/zero-trust-overview"],
    ["NIST Zero Trust Architecture", "https://csrc.nist.gov/pubs/sp/800/207/final"]
  ]
};

function classifyHeading(title) {
  const text = title.toLowerCase();
  if (/coding|code|sast|remediat/.test(text)) return "coding";
  if (/privacy|data|sharing/.test(text)) return "privacy";
  if (/passwordless|authentication|identity|iam|posture/.test(text)) return "iam";
  if (/endpoint|device|attestation/.test(text)) return "endpoint";
  if (/audit|evidence|compliance|assess|report/.test(text)) return "audit";
  if (/architecture|trust|boundary|system/.test(text)) return "architecture";
  return "general";
}

function helpCopy(title) {
  const text = title.toLowerCase();
  if (/secure coding|purpose|developer submits|analyze and classify|gate and verify/.test(text)) {
    return "Example: when a pull request adds a SQL query, CI reports the risk, links the finding to a line of code, and blocks merge only if it exceeds the approved policy.";
  }
  if (/privacy|data/.test(text)) {
    return "Example: a support team receives an anonymized customer-export for a ticket instead of a full raw database copy.";
  }
  if (/passwordless|authentication|identity|iam|possession|verify/.test(text)) {
    return "Example: instead of entering a reused password, a user confirms a passkey on a managed device, and the system issues a short-lived session.";
  }
  if (/endpoint|device|posture|contain/.test(text)) {
    return "Example: a laptop missing disk encryption is marked noncompliant, loses access to sensitive systems, and is queued for remediation.";
  }
  if (/audit|evidence|report|assess/.test(text)) {
    return "Example: an audit report combines timestamped CI results, device posture, and access logs, then flags a missing control for an owner.";
  }
  if (/architecture|trust|system flow|boundary/.test(text)) {
    return "Example: a code change passes a CI gate, its build result reaches the audit rail, and an access decision is based on the resulting evidence.";
  }
  if (/problem|fragmented/.test(text)) {
    return "Example: separate teams may mark a device compliant even though its endpoint policy, identity, and audit records do not agree.";
  }
  if (/before|after|outcome|scope|prototype/.test(text)) {
    return "Example: compare a manual spreadsheet snapshot with timestamped evidence collected continuously from connected controls.";
  }
  return "Example: use this heading to identify a topic, the control or decision it covers, and the evidence needed to review it.";
}

function createHelpDialog() {
  const dialog = document.createElement("dialog");
  dialog.className = "help-dialog";
  dialog.id = "heading-help-dialog";
  dialog.innerHTML = `
    <div class="help-dialog-inner">
      <div class="help-dialog-header">
        <h2 id="help-dialog-title">Heading help</h2>
        <button class="help-close" type="button" aria-label="Close help">&times;</button>
      </div>
      <p class="help-example" id="help-dialog-example"></p>
      <strong>Free resources</strong>
      <div class="help-resources" id="help-dialog-resources"></div>
    </div>
  `;
  document.body.appendChild(dialog);
  dialog.querySelector(".help-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  return dialog;
}

function openHeadingHelp(dialog, title) {
  const category = classifyHeading(title);
  dialog.querySelector("#help-dialog-title").textContent = `About: ${title}`;
  dialog.querySelector("#help-dialog-example").textContent = helpCopy(title);
  const resources = dialog.querySelector("#help-dialog-resources");
  resources.replaceChildren();
  [...helpResources[category], ...helpResources.general].slice(0, 4).forEach(([label, url]) => {
    const link = document.createElement("a");
    link.className = "help-resource";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = `<span>${label}</span><span aria-hidden="true">↗</span>`;
    resources.appendChild(link);
  });
  dialog.showModal();
}

function initializeHeadingHelp() {
  const dialog = createHelpDialog();
  document.querySelectorAll("main h1, main h2").forEach((heading) => {
    if (heading.closest(".heading-row")) return;
    const row = document.createElement("div");
    row.className = "heading-row";
    heading.parentNode.insertBefore(row, heading);
    row.appendChild(heading);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "heading-help";
    button.setAttribute("aria-label", `Help about ${heading.textContent.trim()}`);
    button.textContent = "?";
    button.addEventListener("click", () => openHeadingHelp(dialog, heading.textContent.trim()));
    row.appendChild(button);
  });
}

document.addEventListener("DOMContentLoaded", initializeHeadingHelp);
