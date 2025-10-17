# StudentBoard Security & Privacy Guidelines

## Security Philosophy

Security and privacy are not optional features—they are fundamental requirements. Students trust us with their personal information and career aspirations. Companies trust us with their hiring data. We must protect both.

**Core Principle:** Build security in from day one, not bolt it on later.

---

## Data Protection & Privacy

### GDPR Compliance

StudentBoard operates in Europe and must comply with the General Data Protection Regulation (GDPR).

#### Key GDPR Requirements

**1. Lawful Basis for Processing**
- **Consent:** Users explicitly consent to data processing during signup
- **Contract:** Processing necessary to provide our service
- **Legitimate Interest:** Improving our service, security

**2. Data Minimization**
- Only collect data necessary for our service
- Don't collect "just in case" data
- Regularly review what data we actually use

**3. Purpose Limitation**
- Only use data for stated purposes
- Don't repurpose data without new consent
- Be transparent about how data is used

**4. User Rights**
- **Right to Access:** Users can download their data
- **Right to Rectification:** Users can update their information
- **Right to Erasure:** Users can delete their account and data
- **Right to Portability:** Users can export data in machine-readable format
- **Right to Object:** Users can opt out of certain processing

#### Implementation Checklist

- [ ] Clear privacy policy (written in plain language)
- [ ] Explicit consent during registration
- [ ] Cookie consent banner (if using tracking cookies)
- [ ] Data export functionality (JSON format)
- [ ] Account deletion functionality (with confirmation)
- [ ] Data retention policy (delete after X time)
- [ ] Privacy settings dashboard
- [ ] GDPR contact email or form
- [ ] Data processing agreements with third-party services

**Data Export API:**
```javascript
GET /api/users/me/data-export
// Returns JSON with all user data
```

**Account Deletion API:**
```javascript
DELETE /api/users/me
// Soft delete (mark as deleted, remove after 30 days)
// Or hard delete (immediate removal)
```

---

## Data Classification

Not all data requires the same level of protection. Classify data by sensitivity:

### Public Data
**Examples:** Company profiles, job listings
**Protection:** Accessible to all, no special encryption
**Storage:** Standard database

### Personal Data (PII)
**Examples:** Names, emails, phone numbers, addresses
**Protection:** Encrypted at rest and in transit, access logged
**Storage:** Encrypted database columns
**Regulations:** GDPR protected

### Sensitive Data
**Examples:** CVs, application materials, messages
**Protection:** Highest level encryption, strict access control
**Storage:** Encrypted file storage, encrypted database
**Regulations:** GDPR protected, potential special category

### Authentication Data
**Examples:** Passwords, tokens, API keys
**Protection:** Hashed (bcrypt), never logged, never displayed
**Storage:** Hashed in database, tokens in secure httpOnly cookies

---

## Authentication Security

### Password Security

**Requirements:**
- Minimum 8 characters (recommend 12+)
- No maximum length limit (within reason, e.g., 128 characters)
- No specific character requirements (allow passphrases)
- Check against breached password database (HaveIBeenPwned API)

**Implementation:**
- Hash with bcrypt (cost factor 12 or higher)
- Salt automatically included in bcrypt
- Never store plaintext passwords
- Never send passwords in logs or error messages

**Example (Node.js):**
```javascript
const bcrypt = require('bcrypt');
const saltRounds = 12;

// Hashing
const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);

// Verification
const isValid = await bcrypt.compare(plainPassword, hashedPassword);
```

### Session Management

**JWT Tokens:**
- **Access Token:** Short-lived (15 minutes), stored in httpOnly cookie
- **Refresh Token:** Long-lived (7 days), stored in httpOnly cookie, rotated on use
- Include user ID, role, expiration
- Sign with strong secret (256-bit random key)

**Security Measures:**
- httpOnly cookies (not accessible to JavaScript, prevents XSS)
- Secure flag (only sent over HTTPS)
- SameSite=Strict or Lax (prevents CSRF)
- Token blacklist for logout (store in Redis with TTL)

**Example JWT Payload:**
```json
{
  "sub": "user_123",
  "role": "student",
  "iat": 1640000000,
  "exp": 1640000900
}
```

### OAuth 2.0 (Google, LinkedIn)

**Security Checklist:**
- Use authorization code flow (not implicit flow)
- Verify state parameter (CSRF protection)
- Validate ID token signature
- Check token audience matches your app
- Store OAuth tokens securely (encrypted)
- Implement token refresh flow

### Multi-Factor Authentication (Future)

For admin accounts and optional for users:
- Time-based OTP (TOTP) using apps like Google Authenticator
- SMS backup codes
- Recovery codes (generated once, stored hashed)

---

## Authorization & Access Control

### Role-Based Access Control (RBAC)

**Roles:**
- **Student:** View opportunities, apply, message companies, manage own profile
- **Company:** Post opportunities, view applications, message students, manage own profile
- **Admin:** Full access, moderation, analytics, user management
- **Institution (future):** View anonymized student outcomes

**Permission Enforcement:**
- Check on every API request (middleware)
- Validate both authentication (who are you?) and authorization (what can you do?)
- Never trust client-side permissions

**Example Middleware (Express):**
```javascript
function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    if (req.user.role !== role) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

// Usage
app.post('/api/opportunities', requireRole('company'), createOpportunity);
```

### Resource-Level Authorization

**Example:** Student can only edit their own profile, not other students' profiles.

```javascript
function requireOwnership(req, res, next) {
  const requestedUserId = req.params.userId;
  const currentUserId = req.user.id;

  if (requestedUserId !== currentUserId && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
}

app.put('/api/users/:userId/profile', requireOwnership, updateProfile);
```

---

## Input Validation & Sanitization

### Validation Rules

**Never Trust User Input:** Always validate on the backend, even if frontend validates.

**Use Schema Validation:**
- Zod, Joi, or Yup for schema validation
- Define expected types, formats, and constraints
- Return clear error messages

**Example (Zod):**
```javascript
const opportunitySchema = z.object({
  title: z.string().min(5).max(100),
  description: z.string().min(50).max(5000),
  type: z.enum(['internship', 'part-time', 'entry-level']),
  location: z.string().min(2).max(100),
  deadline: z.string().datetime(),
});

// Validate
const result = opportunitySchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({ errors: result.error.errors });
}
```

### Sanitization

**Prevent XSS (Cross-Site Scripting):**
- Escape HTML in user-generated content
- Use libraries like DOMPurify or sanitize-html
- Content Security Policy (CSP) headers

**Prevent SQL Injection:**
- Use parameterized queries (Prisma ORM does this automatically)
- Never concatenate user input into SQL

**Example (Safe):**
```javascript
// Using Prisma (ORM)
const user = await prisma.user.findUnique({
  where: { email: userEmail },
});
```

**Example (Unsafe - Never do this):**
```javascript
// Direct SQL concatenation - vulnerable to SQL injection
const query = `SELECT * FROM users WHERE email = '${userEmail}'`;
```

---

## API Security

### Rate Limiting

**Purpose:** Prevent abuse, brute-force attacks, DDoS.

**Implementation:**
- Limit requests per IP address
- Different limits for different endpoints
- Stricter limits on authentication endpoints

**Example Limits:**
- General API: 100 requests/minute per IP
- Authentication: 5 login attempts/minute per IP
- File uploads: 10 uploads/hour per user

**Tool:** express-rate-limit

```javascript
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // 5 requests per minute
  message: 'Too many login attempts, please try again later.',
});

app.post('/api/auth/login', authLimiter, login);
```

### CORS (Cross-Origin Resource Sharing)

**Configuration:**
- Allow only trusted origins (your frontend domains)
- Use credentials: true for cookies
- Don't use wildcard (*) in production

**Example:**
```javascript
const cors = require('cors');

app.use(cors({
  origin: ['https://studentboard.me', 'https://app.studentboard.me'],
  credentials: true,
}));
```

### API Authentication

**All authenticated endpoints require:**
- Valid JWT token in cookie or Authorization header
- Token expiration check
- Token signature verification

**Public endpoints (no auth required):**
- Landing page
- Login/register
- Public opportunity listings (read-only)

**Authenticated endpoints:**
- User profile
- Apply to opportunities
- Messaging
- Dashboard

**Admin endpoints:**
- User management
- Moderation
- Analytics

---

## Data Encryption

### Encryption at Rest

**Database Encryption:**
- Use cloud provider's encryption (AWS RDS, Google Cloud SQL)
- Encrypt sensitive columns (credit card numbers, SSNs if applicable)
- Use AES-256 encryption

**File Storage Encryption:**
- Enable encryption on S3 buckets (AES-256)
- Encrypt files before uploading (optional, for extra security)

### Encryption in Transit

**HTTPS Everywhere:**
- TLS 1.3 (minimum TLS 1.2)
- Automatic HTTPS via hosting platform (Vercel, Cloudflare)
- HSTS header (force HTTPS)

**Example HSTS Header:**
```javascript
app.use((req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});
```

### Secrets Management

**Never hardcode secrets in code:**
- Use environment variables
- Use secrets manager (AWS Secrets Manager, Doppler)
- Never commit .env files to Git

**Example .env:**
```
DATABASE_URL=postgresql://...
JWT_SECRET=random_256_bit_key
STRIPE_SECRET_KEY=sk_...
```

**.gitignore:**
```
.env
.env.local
.env.production
```

---

## Security Headers

Implement security headers to protect against common attacks:

```javascript
const helmet = require('helmet');
app.use(helmet());
```

**Key Headers:**

**1. Content-Security-Policy (CSP)**
Prevents XSS by restricting sources of content
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; img-src 'self' https:; style-src 'self' 'unsafe-inline';
```

**2. X-Content-Type-Options**
Prevents MIME-type sniffing
```
X-Content-Type-Options: nosniff
```

**3. X-Frame-Options**
Prevents clickjacking
```
X-Frame-Options: DENY
```

**4. X-XSS-Protection**
Enables browser XSS protection
```
X-XSS-Protection: 1; mode=block
```

**5. Referrer-Policy**
Controls referrer information
```
Referrer-Policy: strict-origin-when-cross-origin
```

---

## File Upload Security

### Validation

**Check:**
- File type (MIME type and extension)
- File size (max 10MB for CVs, 2MB for images)
- File name (sanitize, prevent directory traversal)

**Allowed File Types:**
- CVs: PDF only
- Profile photos: JPEG, PNG, WebP
- Company logos: JPEG, PNG, SVG, WebP

**Example Validation:**
```javascript
const allowedMimeTypes = ['application/pdf'];
const maxSize = 10 * 1024 * 1024; // 10MB

if (!allowedMimeTypes.includes(file.mimetype)) {
  return res.status(400).json({ error: 'Invalid file type. Only PDF allowed.' });
}

if (file.size > maxSize) {
  return res.status(400).json({ error: 'File too large. Max 10MB.' });
}
```

### Storage Security

**S3 Bucket Configuration:**
- Private buckets (not public)
- Pre-signed URLs for temporary access
- Expire URLs after 1 hour
- Virus scanning (ClamAV or AWS S3 malware scanning)

**Example Pre-signed URL (AWS SDK):**
```javascript
const s3 = new AWS.S3();
const url = s3.getSignedUrl('getObject', {
  Bucket: 'studentboard-cvs',
  Key: `cvs/${userId}/cv.pdf`,
  Expires: 3600, // 1 hour
});
```

---

## Monitoring & Incident Response

### Logging

**What to Log:**
- Authentication events (login, logout, failed attempts)
- Authorization failures (403 errors)
- Data access (who accessed what)
- System errors
- Security events (unusual patterns)

**What NOT to Log:**
- Passwords (plaintext or hashed)
- Full credit card numbers
- Authentication tokens
- Sensitive personal data

**Log Format (JSON):**
```json
{
  "timestamp": "2025-10-17T10:30:00Z",
  "level": "info",
  "event": "login",
  "user_id": "user_123",
  "ip_address": "192.168.1.1",
  "user_agent": "Mozilla/5.0..."
}
```

### Monitoring & Alerts

**Set up alerts for:**
- High error rates (>1%)
- Failed login spikes (potential brute-force attack)
- Unusual data access patterns
- Server downtime
- High response times

**Tools:**
- Sentry (error tracking)
- Datadog or New Relic (APM)
- UptimeRobot (uptime monitoring)
- Slack integration for alerts

### Incident Response Plan

**When a security breach occurs:**

**1. Identify & Contain (Minutes)**
- Detect the breach (monitoring, user report)
- Isolate affected systems
- Prevent further damage

**2. Assess Impact (Hours)**
- Determine what data was accessed
- Identify affected users
- Document everything

**3. Eradicate (Hours-Days)**
- Remove attacker access
- Patch vulnerabilities
- Change compromised credentials

**4. Recover (Days)**
- Restore normal operations
- Monitor for repeat attacks

**5. Communicate (Hours-Days)**
- Notify affected users (GDPR requires within 72 hours)
- Issue public statement if necessary
- Report to authorities if required

**6. Learn & Improve (Weeks)**
- Post-mortem analysis
- Update security measures
- Train team

**Incident Response Team:**
- Lead: CTO or Security Lead
- Developer: Fix vulnerabilities
- Communication: Notify users and press
- Legal: Compliance and liability

---

## Third-Party Security

### Vendor Assessment

**Before integrating a third-party service:**
- [ ] Is it SOC 2 or ISO 27001 certified?
- [ ] Does it comply with GDPR?
- [ ] What data will we share with it?
- [ ] Can users opt out?
- [ ] What are the privacy implications?
- [ ] Is data encrypted in transit and at rest?
- [ ] What is their incident response history?

**Example Vendors:**
- Stripe (payments): SOC 2, PCI DSS compliant
- SendGrid (email): GDPR compliant
- AWS (hosting): SOC 2, ISO 27001, GDPR compliant

### Data Processing Agreements (DPAs)

- Sign DPAs with all vendors processing user data
- Ensure they commit to GDPR compliance
- Define data handling, retention, deletion policies

---

## Compliance Checklist

### GDPR (General Data Protection Regulation)
- [ ] Privacy policy published and accessible
- [ ] Cookie consent banner implemented
- [ ] Users can access their data (data export)
- [ ] Users can delete their data (account deletion)
- [ ] Users can correct their data (profile editing)
- [ ] Data processing records maintained
- [ ] DPAs with third-party processors
- [ ] Breach notification process (within 72 hours)
- [ ] Data Protection Officer appointed (if required)

### LOPD (Spain-specific data protection)
- [ ] Comply with GDPR (covers most LOPD requirements)
- [ ] Register with Spanish Data Protection Agency (AEPD) if required

### ePrivacy Directive (Cookie Law)
- [ ] Cookie consent before non-essential cookies
- [ ] Clear explanation of what cookies do
- [ ] Opt-in (not opt-out) for tracking cookies

### Accessibility (WCAG 2.1 AA)
- [ ] Screen reader compatible
- [ ] Keyboard navigation
- [ ] Sufficient color contrast
- [ ] Alt text on images

---

## Security Best Practices

### Development

- [ ] Use HTTPS in all environments (including local with mkcert)
- [ ] Keep dependencies updated (Dependabot, npm audit)
- [ ] Use environment variables for secrets
- [ ] Never commit secrets to Git
- [ ] Use .gitignore for sensitive files
- [ ] Code reviews for all changes
- [ ] Automated security scanning (Snyk, GitHub Security)

### Production

- [ ] Principle of least privilege (minimal permissions)
- [ ] Regular security audits
- [ ] Penetration testing (annually or after major changes)
- [ ] Backup database regularly (daily)
- [ ] Test backup restoration process
- [ ] Incident response plan documented and practiced
- [ ] Security training for team

### User Education

- [ ] Encourage strong passwords
- [ ] Explain privacy settings
- [ ] Warn about phishing (never ask for passwords via email)
- [ ] Provide security tips in help center

---

## Security Roadmap

### MVP (Launch)
- [ ] HTTPS everywhere
- [ ] bcrypt password hashing
- [ ] JWT authentication
- [ ] Input validation
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Security headers
- [ ] GDPR compliance basics
- [ ] Privacy policy and terms

### Month 3-6
- [ ] Two-factor authentication (2FA) for admin
- [ ] Advanced logging and monitoring
- [ ] Automated vulnerability scanning
- [ ] Security audit by third party

### Month 6-12
- [ ] Bug bounty program
- [ ] Advanced fraud detection
- [ ] 2FA option for all users
- [ ] SOC 2 certification (if pursuing enterprise clients)

---

## Security Incident Contact

**Security Issues:** security@studentboard.me

**Response Time:**
- Critical (data breach): <1 hour
- High (vulnerability affecting many users): <4 hours
- Medium (vulnerability affecting few users): <24 hours
- Low (theoretical vulnerability): <1 week

**Bug Bounty (Future):**
- Encourage responsible disclosure
- Reward security researchers
- Clear disclosure policy

---

## Conclusion

Security is an ongoing process, not a one-time task. Regularly review this document, update practices as threats evolve, and prioritize user trust above all else.

**Remember:** It's better to be overly cautious than to suffer a breach.

---

**Document Version:** 1.0
**Last Updated:** October 2025
**Owner:** CTO / Security Lead
**Review Schedule:** Quarterly or after security incidents
**Compliance:** GDPR, ePrivacy, WCAG 2.1 AA
