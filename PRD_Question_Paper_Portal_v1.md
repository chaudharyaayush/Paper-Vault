# Product Requirements Document
## Question Paper Portal — v1.0
**Draft** | **Engineering » B.Tech CSE » 6th Semester** (MVP)

---

## Overview

A centralised platform for engineering students to discover and download past end-semester exam question papers through a simple hierarchical navigation flow. Version 1 focuses on a single department (Engineering), single course (B.Tech CSE), single semester (6th), with plans to scale horizontally to multiple branches and vertically with AI features in later versions.

---

## 1. Problem Statement

**The Problem**
Engineering students struggle to find past exam question papers when preparing for end-semester exams. Papers are scattered across WhatsApp groups, senior notes, printed handouts, and unofficial Google Drive links — making them hard to locate, often incomplete, and unavailable when needed most (during exam season).

**Affected Users**
- **Primary:** CSE 6th semester students preparing for end-semester exams
- **Secondary:** Seniors, faculty (potential paper contributors)

**Business Impact**
- Students lose significant study time hunting for papers instead of practising
- Students resort to paid third-party paper repositories, creating precedent for monetised study resources
- High potential for organic growth and word-of-mouth adoption once launched within one cohort

**Why Now**
6th semester exams occur annually, providing a predictable launch window. A focused v1 scoped to a single branch and semester can be validated with real users before scaling to multiple departments and years.

---

## 2. Goals

**Primary Goal**
Enable every CSE 6th semester student to find, preview, and download past end-semester question papers through a single intuitive interface — with zero friction.

**Secondary Goals**
1. Create a reusable hierarchical navigation pattern (Department → Course → Semester → Subject → Year) that scales to all departments and semesters
2. Establish a metadata structure (branch, course, semester, subject, year, exam type, PDF URL) that supports future features (AI summaries, search indexing, cross-semester comparison)
3. Validate product-market fit and user engagement before investing in AI features
4. Build a simple admin interface to manage papers without touching code

**Non-Goals for v1**
- User accounts, login, or authentication for students
- AI features (paper summarisation, Q&A chatbot, topic highlighting)
- Multiple years of papers beyond the past 12 months
- Mid-semester exams, quizzes, or previous years' internal assessments
- Comments, ratings, bookmarks, or social features
- Mobile app (responsive web is sufficient)

---

## 3. Target Users

| User | Primary Need | Behaviour |
|------|--------------|-----------|
| **CSE 6th Sem Student** | Find and download past exam papers fast | Visits on mobile during exam prep season; browses by subject; downloads multiple papers |
| **Admin (you)** | Upload and organise papers with minimal friction | Uploads 2–3 times per week; adds subject, year, exam type metadata; removes outdated papers |
| **Faculty** | (Future v2) Contribute official papers | Will validate/approve uploads before they go live |

---

## 4. Data Model

### Core Entities

**Paper** (each uploaded PDF record)
```
id (UUID)
department_name (text) — e.g. "Engineering"
course_name (text) — e.g. "B.Tech CSE"
semester (int) — e.g. 6
subject_name (text) — e.g. "Computer Networks"
subject_code (text) — e.g. "CS306"
year (int) — e.g. 2024
exam_type (enum) — "end-sem" only for v1
pdf_url (text) — full URL to stored PDF
pdf_file_size (int) — in bytes, for display
uploaded_by (text) — admin user email
uploaded_at (timestamp)
is_active (boolean) — soft delete; default true
```

**Design note for scale:** Even though v1 only inserts (Engineering, B.Tech CSE, 6th semester), include `department_name`, `course_name`, and `semester` fields in the schema **now**. This avoids a migration when you expand. Set these as indexed foreign keys early.

---

## 5. User Flow

The interface follows a single-path hierarchical flow, narrowing progressively:

```
1. Department Selection
   └─> Show: list of departments (Engineering, Management, etc.)
   └─> Action: tap to select
   
2. Course Selection
   └─> Show: list of courses within selected department
   └─> Action: tap to select
   
3. Semester Selection
   └─> Show: buttons/grid for semesters 1–8
   └─> Action: tap to select
   
4. Subject List
   └─> Show: grid of all subjects for selected semester
   └─> Each subject card displays: name, code, count of available papers
   └─> Search/filter optional here (search by subject name)
   └─> Action: tap subject to proceed
   
5. Year-wise Papers (Detail View)
   └─> Show: downloadable papers for selected subject, grouped by year
   └─> For each year: paper tile with year, exam type, file size, upload date
   └─> Action: tap year to download PDF
   
6. Download & Preview
   └─> PDF opens in browser (new tab) or downloads directly
   └─> Option to go back to year view or subject list
```

**Breadcrumb Navigation** (always visible at top)
```
Engineering > B.Tech CSE > 6th Semester > Computer Networks > [Year]
```
Clicking any level returns to that view; clicking the subject name shows all subjects again.

---

## 6. Feature Requirements

### Must-Have (Blocking v1 Launch)

**F-01: Homepage — Department Selection**
A clean grid or list showing all departments. For v1, only "Engineering" is selectable; others show as "coming soon" (no click). After launch, expand by adding more departments to the grid.

**F-02: Course Selection View**
Show all courses within the selected department (e.g. B.Tech CSE, B.Tech ECE, B.Tech Mechanical, etc.). Cards display course name, code, and paper count. Tap to select.

**F-03: Semester Selection View**
A set of 8 buttons or cards (Semester 1–8). Highlight the current semester. Tap to select; proceeds to subject list.

**F-04: Subject List Grid**
Display all subjects offered in the selected semester. Each card shows:
- Subject name (e.g. "Computer Networks")
- Subject code (e.g. "CS306")
- Count of available papers (e.g. "3 papers")
- Tap to view year-wise papers

Optional: Search/filter by subject name for courses with 20+ subjects.

**F-05: Year-wise Paper Grid (Detail View)**
Show all available papers for the selected subject, organised by year. Each paper tile displays:
- Year (e.g. "2024")
- Exam type (e.g. "End Semester")
- File size (e.g. "2.3 MB")
- Upload date (e.g. "Oct 2024")
- Tap to download/preview

Include breadcrumb navigation at top: `Engineering > B.Tech CSE > 6th Semester > Subject Name > [Year]`

**F-06: PDF Download & Preview**
Tapping a paper either:
- Opens PDF in a new browser tab (preferred for mobile), or
- Triggers a direct download

Show a loading state while PDF loads. Include metadata: subject, year, semester, department.

**F-07: Admin Upload Panel**
Password-protected page (simple auth for v1). Form fields:
- Select department (dropdown, pre-filled with "Engineering" for v1)
- Select course (dropdown, auto-populates based on department)
- Select semester (dropdown, 1–8)
- Select subject (dropdown, auto-populates based on course+semester)
- Enter year (number input, default to current year)
- Exam type (radio or dropdown, default "End Semester")
- Upload PDF file (file input, max 20 MB)
- Submit button

After upload: show confirmation with paper metadata, option to add another.

List of existing papers below with:
- Subject, year, exam type, file size
- Delete button (soft delete)
- Option to re-upload if a file is corrupted

**F-08: Responsive Mobile Layout**
Single-column layout on screens < 640px. All tap targets ≥ 44px. Optimised for students browsing on phones during exam prep. Fast load time even on 4G.

### Nice-to-Have (If Time Allows, v1.1)

**F-09: Search Within Subject List**
A search input on the subject list view. Instant client-side filtering by subject name or code. Useful for semesters with 20+ subjects.

**F-10: Recently Added Section**
On the home/department screen, a "Latest uploads" section showing the 5 most recent papers across all subjects. Encourages repeat visits.

**F-11: Subject Paper Count Badge**
In the subject list, display a small badge showing count of papers per subject (e.g. "3 papers", "5 papers"). Helps students gauge available resources.

**F-12: Sorting Options on Paper Grid**
On the year-wise view, allow sort by year (newest first / oldest first) or by file size. Default is newest first.

---

## 7. Scope Boundaries

### In Scope (v1)
- Single department: Engineering
- Single course: B.Tech CSE
- Single semester: 6th
- End-semester exams only
- Papers from the past 12 months
- PDF format only
- Browse, search, filter, download
- Admin upload and management
- Mobile-responsive UI
- Basic password-protected admin panel

### Out of Scope (v1)
- Other departments (ME, ECE, Civil, etc.) — planned for v2
- Other semesters (1st–5th, 7th–8th) — planned for v2
- Other courses (B.Tech dual, B.Sc, MBA, etc.) — planned for v2
- Other exam types (mid-sems, internals, quizzes) — planned for v3
- Papers older than 12 months — planned for v2
- Student accounts or login — planned for v2
- AI features (summaries, Q&A, flashcards) — planned for v3+
- Comments, ratings, bookmarks, or social features — planned for v3+
- Analytics dashboard for admins — planned for v2
- Paper OCR or searchable text extraction — planned for v3

### Dependencies & Assumptions
- **Storage:** You have access to a cloud storage service (Supabase Storage, AWS S3, Firebase, Cloudinary, or similar) to host PDFs
- **Hosting:** Web hosting via Vercel, Netlify, or similar (zero-config preferred)
- **Database:** Simple relational DB (PostgreSQL via Supabase, or Firebase Firestore)
- **Content:** You've collected or can source 10+ question papers across 5+ subjects before launch
- **Time:** Launch window is within 4 weeks (See timeline below)

---

## 8. Success Metrics

| Metric | Baseline | Target (30 days) | Measurement |
|--------|----------|------------------|-------------|
| Papers available | 0 | ≥ 12 papers across ≥ 5 subjects | Admin dashboard |
| Unique visitors (month 1) | 0 | ≥ 75 students | Google Analytics or Plausible |
| Paper downloads (month 1) | 0 | ≥ 150 downloads | Download event tracking |
| Avg. session duration | — | ≥ 2 minutes | Analytics |
| Bounce rate | — | ≤ 50% | Analytics |
| Mobile traffic | — | ≥ 70% | Analytics |
| Search usage rate | — | ≥ 25% of sessions use search/filter | Event tracking |
| Admin upload time | — | ≤ 2 min per paper | Usability test |
| Zero critical bugs | — | 100% uptime, ≤ 2 bugs reported | Sentry / user feedback |

---

## 9. Design Principles

1. **Hierarchical clarity:** Each screen narrows the choice set. No dead ends.
2. **Mobile-first:** Students browse on phones; optimise for that.
3. **Fast discovery:** Tap-to-download in ≤ 5 taps.
4. **Zero explanation needed:** The UI should be self-explanatory. No onboarding required.
5. **Breadcrumb trust:** Breadcrumbs show "where you are" and allow quick backtracking.
6. **Consistent metadata:** Every paper shows subject, year, semester, department. Reduces confusion.

---

## 10. Build Timeline

**Week 1: Setup & Data Collection**
- Set up project scaffolding (Next.js / React + database + storage)
- Design database schema (add all fields even if v1 only uses a subset)
- Configure cloud storage (Supabase / Firebase / S3)
- Collect 10–15 question papers from seniors / faculty for pilot

**Week 2: Admin Panel & Data Ingestion**
- Build password-protected admin upload form (F-07)
- Implement file upload and storage
- Upload all collected PDFs with metadata
- Test download flow end-to-end

**Week 3: Student-Facing UI**
- Build department selection screen (F-01)
- Build course & semester selection screens (F-02, F-03)
- Build subject list grid (F-04)
- Build year-wise paper grid and download flow (F-05, F-06)
- Implement breadcrumb navigation
- Add search (F-09, optional if time)

**Week 4: Polish & Launch**
- Mobile responsiveness (F-08) and performance testing
- Deploy to production
- Share link with 10–15 CSE 6th sem students for closed beta
- Collect feedback; fix critical bugs
- Public launch if no major issues

---

## 11. Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|-----------|
| **IP/Copyright issues** | Legal cease-and-desist | High | Check with faculty before launch; add disclaimer "For educational use"; consider hosting on college intranet only |
| **Low paper availability at launch** | Weak MVP, low adoption | High | Start collecting papers 2 weeks before Week 1; ask seniors and faculty for donations |
| **Admin panel abused (unauthorised uploads)** | Spam, misinformation | Medium | Use simple password auth for v1; move to email-based access control in v2 |
| **Poor mobile performance** | High bounce rate | Medium | Compress PDFs; lazy-load subject grid; use CDN for storage; test on 4G |
| **Students can't find it** | Zero users | Low | Share link via WhatsApp, Reddit, class groups; ask seniors to promote |
| **Scalability bottleneck** | Slow downloads, server crashes | Low | Use CDN-backed storage (Cloudinary, AWS CloudFront); optimise DB queries; no complex ops in v1 |

---

## 12. Future Roadmap (v2, v3+)

### v2 (Month 3–4)
- Expand to other departments (ME, ECE, Civil, etc.)
- Expand to other semesters (1st, 2nd, ... 8th)
- Multiple years of papers (5+ years history)
- Student accounts with bookmarks and download history
- Admin analytics dashboard (upload rate, popular papers, user demographics)
- Faculty approval workflow for crowdsourced papers

### v3 (Month 6+)
- **AI Features:**
  - Paper summariser (generate topic list + key concepts)
  - Question-wise solution suggester (user uploads their attempted answer, AI gives feedback)
  - Full-text search across all papers
  - Flashcard auto-generation from papers
- **Community:**
  - Student uploads (with faculty approval)
  - Comments on specific papers
  - Ratings and reviews
  - Forum for asking questions about specific papers

### v4+ (Long-term)
- Mobile apps (iOS / Android)
- Integration with learning platforms (LMS)
- Predictive recommendations ("You studied CN in 6th sem; here are recommended papers from related electives")
- Interactive practice mode (timed tests, instant grading)

---

## 13. Success Criteria for Scaling Beyond v1

Before expanding to other departments / semesters, confirm:

1. **Adoption:** ≥ 100 unique CSE 6th sem students visit in month 1
2. **Engagement:** Avg. 2+ downloads per visitor; ≤ 50% bounce rate
3. **Content:** All major subjects have ≥ 2 years of papers
4. **Stability:** Zero critical bugs; 99%+ uptime
5. **Feedback:** ≥ 80% positive sentiment from student interviews

---

## 14. Technical Notes

- **Database:** PostgreSQL (via Supabase) is recommended for simplicity and scalability
- **Frontend:** Next.js 14+ (React) for fast mobile experience, built-in optimisations
- **File Storage:** Supabase Storage or Cloudinary for PDFs (auto-CDN, compression)
- **Analytics:** Plausible or Posthog (privacy-focused) for tracking without cookies
- **Auth (v1):** Simple password in env vars or basic HTTP auth on `/admin` route
- **Auth (v2):** Firebase Auth with email/password or college email domain restriction

---

## 15. Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Manager | [Your Name] | — | — |
| Tech Lead | [Name] | — | — |
| Stakeholder | [Faculty/Coordinator] | — | — |

---

## Appendix: Competitors & Differentiation

**Existing solutions students use:**
- WhatsApp/Telegram groups (scattered, incomplete, unreliable)
- Google Drive shares (no structure, hard to search)
- Third-party paper sites (paywalled, unreliable, possibly copyright issues)

**This product's advantage:**
- Single source of truth
- Structured organisation (Department → Course → Semester → Subject → Year)
- Free and officially sanctioned
- Scalable to all departments without duplication of effort
- Clear path to AI-powered study tools later

---

*Document version: 1.0 | Last updated: [Today's date]*
