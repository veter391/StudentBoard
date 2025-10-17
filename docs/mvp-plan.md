# StudentBoard MVP Development Plan

## MVP Philosophy

**The MVP Goal:** Build the minimum feature set that allows students to discover opportunities and apply, while companies can post opportunities and review applications. Focus on core value, not perfection.

**Timeline:** 12-16 weeks from start to public beta
**Team Size Assumption:** 2-3 developers, 1 designer, 1 product owner

---

## MVP Scope Definition

### What's IN the MVP

✅ **User Registration & Authentication**
- Email + password signup
- Google OAuth login
- Email verification
- Password reset

✅ **Student Profiles**
- Basic information (name, university, degree, year)
- Skills list (free-text tags)
- CV/resume upload (PDF)
- Short bio (500 characters)
- Profile photo upload

✅ **Company Profiles**
- Company name, industry, size
- Description
- Logo upload
- Location

✅ **Opportunity Posting** (Companies)
- Create internship/job listing
- Title, description, requirements
- Location (remote/hybrid/onsite)
- Application deadline
- Basic categorization (internship, entry-level, part-time)

✅ **Opportunity Discovery** (Students)
- Browse all opportunities (list view)
- Basic search (keyword in title/description)
- Filter by type, location
- Sort by date posted
- Save/bookmark opportunities

✅ **Application System**
- One-click apply with profile
- Optional cover letter (text field)
- Application status tracking (submitted, reviewed, rejected, accepted)
- View submitted applications

✅ **Basic Messaging**
- Company can message applicants
- Student can reply
- Simple thread view
- Email notifications for new messages

✅ **Dashboard**
- Student: Recommended opportunities, saved items, application status
- Company: Posted opportunities, applicants overview

✅ **Responsive Design**
- Mobile-friendly web app
- Works on phones, tablets, desktops

### What's OUT of the MVP (Phase 2+)

❌ LinkedIn/GitHub integration
❌ Advanced matching algorithm (AI-powered recommendations)
❌ Skills verification or assessments
❌ Video introductions
❌ Scholarship listings (focus on jobs/internships first)
❌ University partnerships and integrations
❌ Native mobile apps (web-first)
❌ In-app video interviews
❌ Payment/subscription features (all free during MVP)
❌ Admin moderation dashboard (manual review for now)
❌ Multi-language support (Spanish only for MVP)
❌ Advanced analytics dashboards
❌ Company reviews and ratings
❌ Referral program
❌ Portfolio/project showcase

**Principle:** If it's not essential to the core loop (post opportunity → discover → apply → review → message), it's not in the MVP.

---

## User Stories (MVP)

### Student Stories

1. As a student, I can create an account with my email so that I can access the platform.
2. As a student, I can complete my profile with my education and skills so companies can learn about me.
3. As a student, I can upload my CV so I don't have to fill out applications repeatedly.
4. As a student, I can browse all available opportunities so I can find relevant ones.
5. As a student, I can search for opportunities by keywords so I can find specific roles.
6. As a student, I can filter opportunities by type and location so I can find suitable matches.
7. As a student, I can save opportunities to review later.
8. As a student, I can apply to an opportunity with one click using my profile.
9. As a student, I can write a custom cover letter when applying.
10. As a student, I can see the status of my applications.
11. As a student, I can receive messages from companies about my applications.
12. As a student, I can reply to company messages.
13. As a student, I receive email notifications when I get a message or application update.

### Company Stories

1. As a company, I can create an account with my company email.
2. As a company, I can complete my company profile with logo and description.
3. As a company, I can post a new opportunity (job/internship) with details.
4. As a company, I can edit or delete my posted opportunities.
5. As a company, I can view all applications for my opportunities.
6. As a company, I can see student profiles when they apply.
7. As a company, I can download student CVs.
8. As a company, I can update application status (reviewing, rejected, accepted).
9. As a company, I can message students who have applied.
10. As a company, I receive email notifications when I get new applications.

---

## Development Phases

### Phase 0: Setup & Foundation (Week 1-2)

**Infrastructure Setup:**
- [ ] Initialize Git repository
- [ ] Set up monorepo structure (Turborepo or Nx)
- [ ] Configure development environment (Docker Compose for local services)
- [ ] Set up CI/CD pipeline (GitHub Actions)
- [ ] Provision MVP hosting (Vercel + Railway/Render)
- [ ] Set up staging and production environments
- [ ] Configure environment variables
- [ ] Set up error tracking (Sentry)
- [ ] Set up logging (Axiom or Better Stack)

**Project Setup:**
- [ ] Initialize Next.js frontend project with TypeScript
- [ ] Initialize Express backend project with TypeScript
- [ ] Configure ESLint, Prettier, Husky
- [ ] Set up testing frameworks (Vitest, Playwright)
- [ ] Create initial project documentation (README, CONTRIBUTING)

**Design System:**
- [ ] Install Tailwind CSS + shadcn/ui
- [ ] Define color palette and typography
- [ ] Create base components (Button, Input, Card, etc.)
- [ ] Build layout components (Navbar, Footer, Sidebar)
- [ ] Create design tokens file

**Database Setup:**
- [ ] Provision PostgreSQL database (Neon or Supabase)
- [ ] Set up Prisma ORM
- [ ] Design initial database schema
- [ ] Create migration files
- [ ] Seed database with test data

**Deliverables:**
- Working development environment
- Deployed "Hello World" to staging
- Basic UI component library
- Database schema v1

---

### Phase 1: Authentication & Profiles (Week 3-4)

**Authentication System:**
- [ ] Implement user registration (email + password)
- [ ] Implement login functionality
- [ ] Implement logout
- [ ] Email verification flow
- [ ] Password reset flow
- [ ] Google OAuth integration (using Clerk or NextAuth)
- [ ] JWT token generation and validation
- [ ] Protected routes (frontend and backend)
- [ ] Session management

**User Profile System:**
- [ ] Role selection (student vs. company) during signup
- [ ] Student profile form (personal info, education, skills)
- [ ] Company profile form (company info, industry, description)
- [ ] Profile photo upload (S3 integration)
- [ ] CV upload for students (S3 integration)
- [ ] Profile edit functionality
- [ ] Profile view pages (public-facing)
- [ ] Profile completion indicator

**UI Pages:**
- [ ] Landing page with signup CTA
- [ ] Login page
- [ ] Registration flow (multi-step or single page)
- [ ] Student profile setup wizard
- [ ] Company profile setup wizard
- [ ] Profile edit page
- [ ] Public profile view

**APIs:**
- [ ] `POST /api/auth/register`
- [ ] `POST /api/auth/login`
- [ ] `POST /api/auth/verify-email`
- [ ] `POST /api/auth/reset-password`
- [ ] `GET /api/users/me`
- [ ] `PUT /api/users/me`
- [ ] `GET /api/profiles/:id`
- [ ] `PUT /api/profiles/:id`
- [ ] `POST /api/uploads` (file upload with pre-signed URLs)

**Testing:**
- [ ] Unit tests for auth logic
- [ ] Integration tests for auth APIs
- [ ] E2E test: User can register and complete profile

**Deliverables:**
- Working authentication system
- Complete profile creation for students and companies
- File upload capability

---

### Phase 2: Opportunity Management (Week 5-6)

**Opportunity Posting (Companies):**
- [ ] Opportunity creation form (title, description, requirements, location, type, deadline)
- [ ] Rich text editor for descriptions (optional: use simple textarea for MVP)
- [ ] Opportunity draft and publish states
- [ ] Edit opportunity functionality
- [ ] Delete opportunity functionality
- [ ] List of company's own opportunities
- [ ] Opportunity analytics (views, applications count)

**Opportunity Discovery (Students):**
- [ ] Opportunity listing page (all opportunities)
- [ ] Opportunity detail page
- [ ] Basic search (keyword search in title/description)
- [ ] Filters (type, location, posted date)
- [ ] Sort options (newest, oldest, closing soon)
- [ ] Pagination or infinite scroll
- [ ] Save/bookmark opportunities
- [ ] Saved opportunities list

**UI Pages:**
- [ ] Create opportunity page (company)
- [ ] Edit opportunity page (company)
- [ ] Company dashboard (list of opportunities)
- [ ] Opportunity discovery page (student)
- [ ] Opportunity detail page
- [ ] Saved opportunities page (student)

**APIs:**
- [ ] `POST /api/opportunities`
- [ ] `GET /api/opportunities` (with search, filters, pagination)
- [ ] `GET /api/opportunities/:id`
- [ ] `PUT /api/opportunities/:id`
- [ ] `DELETE /api/opportunities/:id`
- [ ] `POST /api/opportunities/:id/save`
- [ ] `DELETE /api/opportunities/:id/save`
- [ ] `GET /api/users/me/saved-opportunities`

**Testing:**
- [ ] Unit tests for opportunity logic
- [ ] Integration tests for opportunity APIs
- [ ] E2E test: Company can post opportunity, student can view and save

**Deliverables:**
- Companies can post and manage opportunities
- Students can browse, search, filter, and save opportunities

---

### Phase 3: Application System (Week 7-8)

**Application Submission (Students):**
- [ ] Apply button on opportunity detail page
- [ ] Application modal/form (optional cover letter)
- [ ] Application confirmation
- [ ] One-click apply (using existing profile + CV)
- [ ] View submitted applications (student dashboard)
- [ ] Application status display (submitted, reviewing, rejected, accepted)
- [ ] Prevent duplicate applications to same opportunity

**Application Management (Companies):**
- [ ] View applicants for each opportunity
- [ ] Applicant list with filtering (status, date)
- [ ] View student profile from application
- [ ] Download student CV
- [ ] Update application status
- [ ] Bulk actions (optional for MVP)

**Notifications:**
- [ ] Email notification when student applies (to company)
- [ ] Email notification when application status changes (to student)
- [ ] In-app notification badge (basic counter)

**UI Pages:**
- [ ] Apply modal/form
- [ ] Student applications dashboard
- [ ] Company applicants page (per opportunity)
- [ ] Application detail view (company side)

**APIs:**
- [ ] `POST /api/opportunities/:id/apply`
- [ ] `GET /api/applications/me` (student's applications)
- [ ] `GET /api/opportunities/:id/applications` (company's applicants)
- [ ] `GET /api/applications/:id`
- [ ] `PUT /api/applications/:id/status`

**Testing:**
- [ ] Unit tests for application logic
- [ ] Integration tests for application APIs
- [ ] E2E test: Student applies, company reviews, status updates

**Deliverables:**
- Students can apply to opportunities
- Companies can review applications and update status
- Email notifications working

---

### Phase 4: Messaging System (Week 9-10)

**Basic Messaging:**
- [ ] Conversation model (between student and company for specific application)
- [ ] Send message API
- [ ] Fetch messages API
- [ ] Message thread UI
- [ ] Real-time message updates (polling or WebSocket)
- [ ] Unread message indicator
- [ ] Email notification for new messages

**UI Components:**
- [ ] Inbox page (list of conversations)
- [ ] Message thread view
- [ ] Message composer (textarea + send button)
- [ ] Unread badge on navbar

**APIs:**
- [ ] `POST /api/conversations` (initiate conversation)
- [ ] `GET /api/conversations` (user's conversations)
- [ ] `GET /api/conversations/:id/messages`
- [ ] `POST /api/conversations/:id/messages`
- [ ] `PUT /api/messages/:id/read`

**Real-time (optional for MVP):**
- [ ] WebSocket connection for real-time messages
- [ ] OR polling every 10-30 seconds
- **Recommendation:** Use polling for MVP simplicity

**Testing:**
- [ ] Integration tests for messaging APIs
- [ ] E2E test: Company messages student, student receives and replies

**Deliverables:**
- Working messaging system between students and companies
- Email notifications for messages

---

### Phase 5: Dashboards & Polish (Week 11-12)

**Student Dashboard:**
- [ ] Overview of application statuses
- [ ] Recent activity (new opportunities, messages)
- [ ] Suggested opportunities (basic: recent postings matching student's field)
- [ ] Profile completion reminder
- [ ] Quick stats (applications submitted, responses received)

**Company Dashboard:**
- [ ] Overview of posted opportunities
- [ ] New applications count
- [ ] Recent messages
- [ ] Quick stats (opportunities posted, applications received)

**General Polish:**
- [ ] Loading states for all async operations
- [ ] Error handling and user-friendly error messages
- [ ] Empty states (no opportunities, no applications, etc.)
- [ ] Form validation improvements
- [ ] Mobile responsiveness check
- [ ] Accessibility audit (basic WCAG AA compliance)
- [ ] Performance optimization (lazy loading, code splitting)

**Landing Page:**
- [ ] Hero section with value proposition
- [ ] How it works section
- [ ] Features overview
- [ ] Social proof (testimonials placeholder)
- [ ] CTA to sign up

**Legal Pages:**
- [ ] Privacy policy
- [ ] Terms of service
- [ ] Cookie policy (if using cookies)
- [ ] GDPR compliance basics (data export, account deletion)

**UI Pages:**
- [ ] Student dashboard (homepage after login)
- [ ] Company dashboard (homepage after login)
- [ ] Polished landing page
- [ ] 404 error page
- [ ] 500 error page

**Testing:**
- [ ] E2E test suite covering critical user journeys
- [ ] Performance testing (Lighthouse scores)
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] Mobile device testing (iOS Safari, Android Chrome)

**Deliverables:**
- Polished user dashboards
- Complete landing page
- Legal compliance
- Production-ready MVP

---

### Phase 6: Testing & Beta Launch (Week 13-14)

**Quality Assurance:**
- [ ] Manual QA testing (full platform walkthrough)
- [ ] Bug fixing sprint
- [ ] Security audit (basic checks)
- [ ] Performance optimization
- [ ] Database query optimization
- [ ] Load testing (simulate 1000 concurrent users)

**Beta Preparation:**
- [ ] Set up analytics (Google Analytics 4 + PostHog)
- [ ] Set up error monitoring (Sentry)
- [ ] Create onboarding email sequences
- [ ] Prepare beta invite emails
- [ ] Create user feedback form
- [ ] Set up customer support email or chatbot

**Documentation:**
- [ ] User guide (How to use StudentBoard)
- [ ] FAQ page
- [ ] Help center articles
- [ ] API documentation (if needed for partners)

**Monitoring & Alerts:**
- [ ] Set up uptime monitoring (UptimeRobot or Pingdom)
- [ ] Configure error alerts (Slack integration)
- [ ] Dashboard for key metrics

**Beta Launch:**
- [ ] Deploy to production
- [ ] Smoke tests on production
- [ ] Invite first 50-100 beta users (students and companies)
- [ ] Monitor closely for issues
- [ ] Collect feedback via email/form
- [ ] Weekly check-ins with beta users

**Deliverables:**
- Production-ready platform
- Beta users onboarded
- Feedback collection system in place

---

### Phase 7: Iteration & Public Launch (Week 15-16)

**Beta Feedback Implementation:**
- [ ] Analyze feedback and usage data
- [ ] Prioritize top issues and feature requests
- [ ] Fix critical bugs
- [ ] Implement quick wins (small improvements)
- [ ] Optimize based on user behavior

**Launch Preparation:**
- [ ] Finalize marketing website
- [ ] Prepare launch announcement (blog post, social media)
- [ ] Set up social media accounts
- [ ] Create launch video or demo
- [ ] Prepare press kit
- [ ] Contact university career services and student organizations

**Public Launch:**
- [ ] Announce on social media
- [ ] Submit to product launch sites (Product Hunt, Hacker News)
- [ ] Email press contacts
- [ ] Post in relevant communities (Reddit, Discord, forums)
- [ ] Activate paid ads (if budget allows)

**Post-Launch:**
- [ ] Monitor metrics closely (signups, applications, engagement)
- [ ] Rapid bug fixing
- [ ] Customer support
- [ ] Collect more feedback
- [ ] Plan Phase 2 features based on data

**Deliverables:**
- Public launch
- Initial user traction
- Data-driven roadmap for Phase 2

---

## Technical Milestones & Checkpoints

### Milestone 1: Foundation Complete (End of Week 2)
- Infrastructure operational
- Development workflow established
- Team aligned on architecture

**Decision Point:** Proceed to Phase 1 or adjust architecture?

### Milestone 2: User Management Complete (End of Week 4)
- Users can sign up and create profiles
- Authentication working smoothly

**Decision Point:** Is auth UX smooth? Any blockers?

### Milestone 3: Core Loop Functional (End of Week 8)
- Companies can post opportunities
- Students can browse and apply
- Basic notifications working

**Decision Point:** Is the core value proposition working? Pivot or continue?

### Milestone 4: Feature Complete (End of Week 12)
- All MVP features implemented
- Platform is usable end-to-end

**Decision Point:** Ready for beta or need more time?

### Milestone 5: Beta Launch (End of Week 14)
- Real users testing the platform
- Feedback coming in

**Decision Point:** Is the product valuable? What needs improvement?

### Milestone 6: Public Launch (End of Week 16)
- Platform open to all users
- Marketing campaign live

**Decision Point:** Scale up or iterate more?

---

## Resource Allocation

### Team Structure (Recommended)

**Founders / Core Team:**
- **Product Owner (1):** Define requirements, prioritize features, user research
- **Full-Stack Developer Lead (1):** Architecture, backend, deployment
- **Frontend Developer (1):** UI/UX implementation, React components
- **Designer (1 part-time):** UI design, brand assets, mockups

**Optional (if budget allows):**
- **Additional Developer (1):** Speeds up development significantly
- **QA Tester (part-time):** Manual testing, bug reporting
- **Copywriter (freelance):** Landing page, emails, help docs

### Time Allocation by Phase

| Phase | Weeks | Percentage |
|-------|-------|------------|
| Phase 0: Setup | 2 | 12.5% |
| Phase 1: Auth & Profiles | 2 | 12.5% |
| Phase 2: Opportunities | 2 | 12.5% |
| Phase 3: Applications | 2 | 12.5% |
| Phase 4: Messaging | 2 | 12.5% |
| Phase 5: Polish | 2 | 12.5% |
| Phase 6: Beta | 2 | 12.5% |
| Phase 7: Launch | 2 | 12.5% |

**Total:** 16 weeks (4 months)

**Buffer:** Always add 20-30% buffer for unexpected issues. Realistically, plan for 20 weeks (5 months).

---

## Definition of Done (DoD)

For each feature to be considered "done":

- [ ] Code implemented and reviewed (PR approved)
- [ ] Unit tests written and passing
- [ ] Integration tests passing (if applicable)
- [ ] Manual QA tested
- [ ] Works on mobile and desktop
- [ ] Accessible (keyboard navigation, screen reader friendly)
- [ ] Error handling in place
- [ ] Loading states implemented
- [ ] Deployed to staging
- [ ] Documented (if needed)

---

## Risk Management

### Risk 1: Scope Creep
**Mitigation:** Strict adherence to MVP scope. All new features go to Phase 2 backlog.

### Risk 2: Technical Debt
**Mitigation:** Dedicate 20% of time to refactoring and code quality.

### Risk 3: Key Person Dependency
**Mitigation:** Pair programming, code reviews, documentation.

### Risk 4: Underestimating Complexity
**Mitigation:** Break tasks into small chunks, track velocity, adjust timeline early.

### Risk 5: No User Feedback Until Too Late
**Mitigation:** Show progress to potential users weekly. Get feedback on mockups and prototypes.

### Risk 6: Perfectionism
**Mitigation:** "Done is better than perfect" mentality. Ship and iterate.

---

## Success Criteria for MVP

**Before Public Launch, achieve:**

- [ ] **50+ beta users** (students and companies) actively using the platform
- [ ] **20+ opportunities posted** by real companies
- [ ] **100+ applications submitted** by students
- [ ] **80%+ profile completion rate** (users who finish setting up their profiles)
- [ ] **<1% error rate** (no critical bugs)
- [ ] **<2 second page load time** (p95)
- [ ] **Positive feedback** from majority of beta users (NPS >40)

If these metrics are hit, proceed with public launch. If not, iterate in beta longer.

---

## Post-MVP Roadmap (Phase 2)

Once MVP is live and validated, prioritize:

**Quick Wins (Month 5-6):**
- Advanced search and filters
- Email digest of new opportunities (weekly)
- Company verification badges
- Application templates (save cover letters)

**Major Features (Month 6-12):**
- AI-powered opportunity matching
- Scholarship listings
- Skills assessments / verification
- Native mobile apps (iOS, Android)
- Video introductions
- In-app notifications (push)
- Multi-language support (English)

**Monetization (Month 9-12):**
- Premium company subscriptions
- Featured opportunity listings
- Analytics for companies
- University partnerships

**Scale Features (Year 2):**
- Admin moderation dashboard
- University integrations (SSO)
- Advanced analytics for students
- Career resources and courses
- Alumni network features

---

## Development Best Practices

### Code Quality
- Write clean, readable code
- Follow consistent naming conventions
- Comment complex logic
- Keep functions small and focused
- DRY (Don't Repeat Yourself) principle

### Git Workflow
- Feature branches for all work
- Descriptive commit messages (conventional commits)
- Small, focused pull requests
- Code reviews required before merge
- Main branch always deployable

### Testing Strategy
- Write tests for critical paths first
- Aim for 70%+ code coverage
- Test user journeys end-to-end
- Manual testing before each deployment

### Deployment Strategy
- Deploy to staging after each PR merge
- Deploy to production weekly (or as needed)
- Blue-green deployments to minimize downtime
- Rollback plan for every deployment

### Communication
- Daily standups (15 minutes)
- Weekly planning meetings
- Demo progress every Friday
- Document decisions in Notion/Confluence
- Celebrate small wins

---

## MVP Budget Estimate

### Development Costs (Assuming small team or founders)
- If self-funded (founders building): $0 (sweat equity)
- If hiring developers: $30,000 - $60,000 (4 months, 2-3 devs part-time or contract)

### Infrastructure & Tools (4 months)
- Hosting (Vercel + Railway): $50/month × 4 = $200
- Database (PostgreSQL): Free tier or $10/month × 4 = $40
- Redis (Upstash): Free tier
- Email (Resend/SendGrid): Free tier or $20/month × 4 = $80
- File Storage (S3): $10/month × 4 = $40
- Auth (Clerk): Free tier (<10K users)
- Search (Algolia): Free tier
- Analytics (PostHog): Free tier
- Error Tracking (Sentry): Free tier
- Monitoring: Free tiers
- Domain: $12/year

**Total Infrastructure:** ~$400 for 4 months

### Design & Assets
- Figma: Free tier
- Stock photos (Unsplash): Free
- Icon library: Free (Heroicons, Lucide)

### Marketing (Optional for MVP)
- Landing page template (optional): $0-50
- Social media ads: $500-1000 (post-launch)

**Total MVP Budget:** $400-2000 if bootstrapped (founders building)
**With hired help:** $30,000-60,000 + infrastructure

---

## Daily Development Checklist

### Every Morning
- [ ] Check Slack/email for urgent issues
- [ ] Review yesterday's work (merged PRs)
- [ ] Daily standup (what I did, what I'm doing, any blockers)
- [ ] Pull latest code from main branch

### During Development
- [ ] Work on highest priority task
- [ ] Write tests alongside code
- [ ] Commit frequently with clear messages
- [ ] Ask for help if blocked >1 hour

### Before End of Day
- [ ] Push work to feature branch
- [ ] Create or update pull request
- [ ] Update task status in project management tool
- [ ] Note any blockers or questions for tomorrow

---

## Weekly Development Checklist

### Every Monday
- [ ] Sprint planning (if using Agile)
- [ ] Assign tasks for the week
- [ ] Review milestone progress

### Every Friday
- [ ] Demo completed work
- [ ] Deploy to staging
- [ ] Retrospective (what went well, what didn't)
- [ ] Update roadmap if needed
- [ ] Celebrate wins

---

## Launch Day Checklist

### T-minus 1 Week
- [ ] Final QA pass
- [ ] Load testing complete
- [ ] Monitoring and alerts configured
- [ ] Backup and rollback plan ready
- [ ] Launch announcement drafted
- [ ] Support email/chat ready

### T-minus 1 Day
- [ ] Deploy to production (off-peak hours)
- [ ] Smoke tests on production
- [ ] Share access with beta users for final check
- [ ] Schedule social media posts
- [ ] Prepare launch morning plan

### Launch Day
- [ ] Post launch announcement on social media
- [ ] Submit to Product Hunt
- [ ] Email beta users and early supporters
- [ ] Monitor closely for bugs or issues
- [ ] Respond to feedback quickly
- [ ] Celebrate with team

### T-plus 1 Week
- [ ] Review launch metrics
- [ ] Address top user feedback
- [ ] Send thank you email to early users
- [ ] Plan next iteration

---

## Conclusion

This MVP plan is ambitious but achievable. The key is discipline: stick to the scope, ship quickly, and iterate based on real user feedback.

Remember: **A good plan executed now is better than a perfect plan executed never.**

Build, launch, learn, repeat.

---

**Document Version:** 1.0
**Last Updated:** October 2025
**Owner:** Product / Engineering Lead
**Review:** After each milestone
