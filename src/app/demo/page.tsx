import { ClientDemoPage } from "@/components/site/client-demo-page";
import type { Vulnerability } from "@/components/site/vuln-dialog";

type SearchParams = Record<string, string | string[] | undefined>;

function getDemoData(params: SearchParams) {
  const get = (key: string) => {
    const v = params[key];
    if (Array.isArray(v)) return v[0];
    return v;
  };
  const target = get("target")?.trim().toLowerCase() || "";
  const discover = get("discover") === "1";

  const glueSubdomains = [
    "app.staging.glue.ai",
    "api.staging.glue.ai",
    "staging.glue.ai",
    "app.glue.ai",
    "webflow.glue.ai",
    "docs.glue.ai",
    "status.glue.ai",
    "releases.glue.ai",
    "trust.glue.ai",
    "ph.glue.ai",
    "api2.staging.glue.ai",
    "www.glue.ai",
    "releases-staging.glue.ai",
  ];

  const vulnerabilities = [
    { id: "VULN-001", title: "Missing Content Security Policy", severity: "medium" },
    { id: "VULN-002", title: "Server discloses X-Powered-By header", severity: "low" },
    { id: "VULN-003", title: "Outdated TLS configuration on subdomain", severity: "medium" },
    { id: "VULN-004", title: "Cross-Site Scripting (XSS) in search parameter", severity: "high" },
    { id: "VULN-005", title: "Exposed admin dashboard without authentication", severity: "critical" },
    { id: "VULN-006", title: "CORS misconfiguration allows any origin", severity: "medium" },
    { id: "VULN-007", title: "Directory traversal in file download endpoint", severity: "high" },
    { id: "VULN-008", title: "Rate limiting not implemented on API endpoints", severity: "low" },
    { id: "VULN-009", title: "Sensitive data exposure in error messages", severity: "medium" },
    { id: "VULN-010", title: "SQL injection in user search functionality", severity: "critical" },
    { id: "VULN-011", title: "Missing HTTP security headers", severity: "low" },
    { id: "VULN-012", title: "Weak password policy enforcement", severity: "medium" },
  ];

  const showGlue = target.includes("glue.ai");

  return {
    target: target || "",
    subdomains: showGlue && discover ? glueSubdomains : [],
    vulnerabilities: showGlue ? vulnerabilities : [],
  };
}

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolved = await searchParams;
  const { target, subdomains, vulnerabilities } = getDemoData(resolved ?? {});

  const toSeverity = (s: string): Vulnerability["severity"] => {
    switch (s) {
      case "low":
      case "medium":
      case "high":
      case "critical":
        return s;
      default:
        return "low";
    }
  };

  const getVulnData = (v: { id: string; title: string; severity: string }) => {
    const severityMap = { critical: 9.0, high: 7.5, medium: 5.3, low: 3.1 };
    const severity = toSeverity(v.severity as string);
    
    const vulnDetails: Record<string, { description: string; cwe: string; remediation: string; curl: string; evidence: string }> = {
      "VULN-001": {
        description: "The application does not define a Content Security Policy (CSP), increasing risk of XSS and data exfiltration via injected scripts.",
        cwe: "CWE-693",
        remediation: "Define a strict CSP header (default-src 'self'; script-src 'self'; object-src 'none'). Audit inline scripts or use nonces.",
        curl: `curl -I https://${target} | grep -i "content-security-policy" || echo "No CSP header"`,
        evidence: `No Content-Security-Policy header observed in response to HEAD /`
      },
      "VULN-002": {
        description: "The server reveals its technology stack via \"X-Powered-By\" response header. This can ease targeted exploitation.",
        cwe: "CWE-200", 
        remediation: "Remove the X-Powered-By header at the server or framework level. E.g., in Express: app.disable('x-powered-by').",
        curl: `curl -I https://${target} | grep -i "x-powered-by"`,
        evidence: `HTTP/2 200 OK\nX-Powered-By: Express\n...`
      },
      "VULN-003": {
        description: "TLS configuration on one or more subdomains is outdated or missing best-practice options (HSTS, modern ciphers).",
        cwe: "CWE-326",
        remediation: "Enable HSTS, prefer modern TLS versions (1.2+), and review cipher suites. Apply consistent TLS across subdomains.",
        curl: `curl -s https://${subdomains[0] || target} | head -n 5`,
        evidence: `Strict-Transport-Security header not present on ${subdomains[0] || target}`
      },
      "VULN-004": {
        description: "Reflected XSS vulnerability in search parameter allows arbitrary script execution in user's browser context.",
        cwe: "CWE-79",
        remediation: "Implement proper input validation and output encoding. Use CSP to mitigate XSS impact.",
        curl: `curl -s "https://${target}/search?q=<script>alert(1)</script>" | grep -i script`,
        evidence: `Parameter 'q' reflects unescaped: <script>alert(1)</script>`
      },
      "VULN-005": {
        description: "Administrative interface accessible without authentication, exposing sensitive system configuration and user data.",
        cwe: "CWE-306",
        remediation: "Implement strong authentication for admin interfaces. Consider IP whitelisting and multi-factor authentication.",
        curl: `curl -s https://${target}/admin | grep -i "admin panel"`,
        evidence: `HTTP 200 OK - Admin Panel accessible at /admin without credentials`
      },
      "VULN-006": {
        description: "CORS policy allows requests from any origin (*), potentially enabling cross-origin attacks.",
        cwe: "CWE-346",
        remediation: "Configure CORS to allow only trusted domains. Avoid using wildcard (*) in Access-Control-Allow-Origin.",
        curl: `curl -H "Origin: https://evil.com" -I https://${target}/api`,
        evidence: `Access-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true`
      },
      "VULN-007": {
        description: "Path traversal vulnerability in file download endpoint allows access to arbitrary system files.",
        cwe: "CWE-22", 
        remediation: "Validate and sanitize file paths. Use a whitelist of allowed files and implement proper access controls.",
        curl: `curl -s "https://${target}/download?file=../../../etc/passwd"`,
        evidence: `root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin`
      },
      "VULN-008": {
        description: "API endpoints lack rate limiting, making them vulnerable to brute force and DoS attacks.",
        cwe: "CWE-770",
        remediation: "Implement rate limiting on all API endpoints. Consider using tools like Redis for distributed rate limiting.",
        curl: `for i in {1..100}; do curl -s https://${target}/api/login; done`,
        evidence: `100 consecutive requests processed without throttling`
      },
      "VULN-009": {
        description: "Error messages expose sensitive information including database schemas and internal file paths.",
        cwe: "CWE-209",
        remediation: "Implement generic error messages for users. Log detailed errors securely for developers only.",
        curl: `curl -s "https://${target}/api/invalid" | grep -i "stack trace"`,
        evidence: `Error: ENOENT: no such file or directory, open '/app/config/database.json'`
      },
      "VULN-010": {
        description: "SQL injection vulnerability in user search allows unauthorized database access and potential data exfiltration.",
        cwe: "CWE-89",
        remediation: "Use parameterized queries/prepared statements. Implement input validation and least privilege database access.",
        curl: `curl -s "https://${target}/search?user=admin' OR '1'='1" | grep -i "users found"`,
        evidence: `Query executed: SELECT * FROM users WHERE name = 'admin' OR '1'='1'`
      },
      "VULN-011": {
        description: "Missing security headers (X-Frame-Options, X-Content-Type-Options) leave application vulnerable to clickjacking.",
        cwe: "CWE-1021",
        remediation: "Add security headers: X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin.",
        curl: `curl -I https://${target} | grep -E "(X-Frame|X-Content|Referrer)"`,
        evidence: `Missing: X-Frame-Options, X-Content-Type-Options, Referrer-Policy headers`
      },
      "VULN-012": {
        description: "Weak password policy allows easily guessable passwords, increasing risk of credential-based attacks.",
        cwe: "CWE-521",
        remediation: "Enforce strong password requirements: minimum 12 characters, complexity rules, password history.",
        curl: `curl -X POST -d "password=123456" https://${target}/register`,
        evidence: `Password '123456' accepted during registration process`
      }
    };

    const details = vulnDetails[v.id] || vulnDetails["VULN-003"];
    
    return {
      id: v.id,
      title: v.title,
      severity,
      cvss: severityMap[severity],
      description: details.description,
      affected: subdomains.slice(0, Math.min(4, Math.floor(Math.random() * 6) + 1)),
      verifyCurl: details.curl,
      remediation: details.remediation,
      cwe: details.cwe,
      references: [
        { label: "OWASP Cheat Sheet", url: "https://cheatsheetseries.owasp.org/" },
        { label: "Mozilla Security Headers", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers" },
      ],
      evidence: details.evidence,
      endpoints: [
        `https://${target}`,
        ...(subdomains.slice(0, 2).map((s) => `https://${s}`)),
      ],
    };
  };

  const initialVulns: Vulnerability[] = vulnerabilities.map(getVulnData);

  return <ClientDemoPage target={target} subdomains={subdomains} vulnerabilities={initialVulns} />;
}


