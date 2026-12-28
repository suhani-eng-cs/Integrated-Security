# SecFrame — Integrated Security Architecture

SecFrame is a static, responsive security architecture portfolio prototype. It explains how secure development, privacy-preserving data sharing, passwordless identity, endpoint posture, and continuous auditing can work together across one security lifecycle.

## Preview

![SecFrame desktop preview](preview.png)

<details>
<summary>View the full mobile homepage preview</summary>
<br />
<img src="preview-mobile.png" alt="Full-page mobile view of the SecFrame homepage" width="390" />
</details>

## Explore the site

- [Security Framework](INTEGRATE_INFORMATION_SECURITY/index.html) - project overview, role-based starting paths, architecture flow, operational comparison, outcomes, and threat-model scope
- [Release Readiness Demo](INTEGRATE_INFORMATION_SECURITY/release-workflow.html) - enter a sample code to review one of three editable release scenarios
- [Secure Coding Analysis](INTEGRATE_INFORMATION_SECURITY/secure-coding.html)
- [Privacy-Preserving Data Sharing](INTEGRATE_INFORMATION_SECURITY/privacy-data-sharing.html)
- [Passwordless Authentication](INTEGRATE_INFORMATION_SECURITY/passwordless-authentication.html)
- [Endpoint Security Management](INTEGRATE_INFORMATION_SECURITY/endpoint-security.html)
- [Automated Security Auditing](INTEGRATE_INFORMATION_SECURITY/automated-security-auditing.html)
- [Authentication Demo](INTEGRATE_INFORMATION_SECURITY/authentication.html) - client-side simulated success, denied-login, and reset states

Major headings include contextual help with a practical example and links to free learning resources from organizations including OWASP, NIST, FIDO, MDN, and CISA.

## Architecture and pillars

1. **Secure Coding Analysis** - shift vulnerability detection into CI and pull-request workflows.
2. **Privacy-Preserving Data Sharing** - reduce exposure through controlled, policy-based data access.
3. **Passwordless Authentication** - replace reusable passwords with phishing-resistant credentials.
4. **Endpoint Security Management** - enforce posture, monitoring, and containment across managed devices.
5. **Automated Security Auditing** - collect evidence and report control status continuously.

Each pillar page includes its purpose, risks, place in the architecture, evidence to retain, a three-step workflow, and previous/next navigation.

### Changing the release demo sample

Enter `READY-001`, `REVIEW-001`, or `BLOCKED-001` on the release demo page to load a sample outcome. Edit `INTEGRATE_INFORMATION_SECURITY/release-workflow.json` to change these codes, add scenarios, or update their release checks. Each check has an `id`, `title`, `area`, `status`, `detail`, and `evidence` field. Valid statuses are `passed`, `needs-review`, `missing`, and `blocked`. The page logic is kept separately in `release-workflow.js`; demo actions only change temporary browser state and reset to the selected JSON sample. These codes are scenario selectors, not private access credentials; the static JSON is publicly accessible when the site is deployed.

## Run Locally

Serve the site over HTTP so the release demo can load its JSON sample data:

```powershell
cd INTEGRATE_INFORMATION_SECURITY
python -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Hosting

The project has no build step or runtime dependencies. The included GitHub Actions workflow publishes `INTEGRATE_INFORMATION_SECURITY/` as the Pages site root. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source, then push to `main` or run the workflow manually:

```text
.github/workflows/static.yml
```

For other static hosts, set `INTEGRATE_INFORMATION_SECURITY/` as the publish directory. The deployed site's root will then serve `index.html` directly.

The external links in the help dialogs require an internet connection.

## Project Structure

```text
INTEGRATE_INFORMATION_SECURITY/
|-- index.html
|-- authentication.html
|-- help.css
|-- help.js
|-- release-workflow.html
|-- release-workflow.css
|-- release-workflow.js
|-- release-workflow.json
|-- secure-coding.html
|-- privacy-data-sharing.html
|-- passwordless-authentication.html
|-- endpoint-security.html
|-- automated-security-auditing.html
|-- pillars.css
```

## Notes

This is a front-end portfolio prototype, not a production security implementation. The authentication states, security findings, control events, and audit evidence are illustrative; there is no backend authorization or real WebAuthn authentication. The homepage documents the assumed threat actors, risks, and prototype boundaries. Replace illustrative claims with measured project results before presenting them as outcomes.
