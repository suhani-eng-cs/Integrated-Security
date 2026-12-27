# SecFrame - Integrated Information Security

SecFrame is a static, responsive security architecture showcase that presents five connected pillars for building and operating a more resilient application environment.

## Preview

![SecFrame desktop preview](preview.png)

## Pages

- [Security Framework](INTEGRATE_INFORMATION_SECURITY/index.html) - overview, architecture diagram, comparison, and outcomes
- [Secure Coding Analysis](INTEGRATE_INFORMATION_SECURITY/secure-coding.html)
- [Privacy-Preserving Data Sharing](INTEGRATE_INFORMATION_SECURITY/privacy-data-sharing.html)
- [Passwordless Authentication](INTEGRATE_INFORMATION_SECURITY/passwordless-authentication.html)
- [Endpoint Security Management](INTEGRATE_INFORMATION_SECURITY/endpoint-security.html)
- [Automated Security Auditing](INTEGRATE_INFORMATION_SECURITY/automated-security-auditing.html)
- [Authentication Console](INTEGRATE_INFORMATION_SECURITY/authentication.html) - interactive success, denial, and reset states

## Security Pillars

1. **Secure Coding Analysis** - shift vulnerability detection into CI and pull-request workflows.
2. **Privacy-Preserving Data Sharing** - reduce exposure through controlled, policy-based data access.
3. **Passwordless Authentication** - replace reusable passwords with phishing-resistant credentials.
4. **Endpoint Security Management** - enforce posture, monitoring, and containment across managed devices.
5. **Automated Security Auditing** - collect evidence and report control status continuously.

## Run Locally

Open `INTEGRATE_INFORMATION_SECURITY/index.html` directly in a browser, or start a local HTTP server:

```powershell
cd INTEGRATE_INFORMATION_SECURITY
python -m http.server 8080
```

Then visit `http://localhost:8080/index.html`.

## Hosting

The project is a no-build static site and can be deployed with GitHub Pages or any static file host. When using GitHub Pages from the repository root, serve the project from:

```text
INTEGRATE_INFORMATION_SECURITY/index.html
```

## Project Structure

```text
INTEGRATE_INFORMATION_SECURITY/
|-- index.html
|-- authentication.html
|-- secure-coding.html
|-- privacy-data-sharing.html
|-- passwordless-authentication.html
|-- endpoint-security.html
|-- automated-security-auditing.html
|-- pillars.css
|-- authentication.css
```

## Notes

This is a front-end portfolio prototype. Authentication controls, security findings, and audit evidence are illustrative and should not be treated as a production security implementation.

The site also documents its assumed threat actors and prototype boundaries, provides role-based starting paths, and shows input-control-result workflows for each pillar.
