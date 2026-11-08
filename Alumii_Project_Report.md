# ALUMII — Alumni Association & Networking Portal

**Project Report**

**Prepared by:**
Student Name(s) & Student Registration Numbers.

**Prepared for**
Continuous Assessment 3
Spring 2025

---

## Table of Contents

| Section | Title | Page |
|:---|:---|:---|
| | Revision History | ii |
| 1. | Introduction | 1 |
| 1.1 | Purpose | 1 |
| 1.2 | Scope | 1 |
| 1.3 | Definitions, Acronyms, and Abbreviations | 1 |
| 1.4 | References | 1 |
| 1.5 | Overview | 1 |
| 2. | General Description | 2 |
| 2.1 | Product Perspective | 2 |
| 2.2 | Product Functions | 2 |
| 2.3 | User Characteristics | 2 |
| 2.4 | General Constraints | 2 |
| 2.5 | Assumptions and Dependencies | 2 |
| 3. | Specific Requirements | 2 |
| 3.1 | External Interface Requirements | 3 |
| 3.1.1 | User Interfaces | 3 |
| 3.1.2 | Hardware Interfaces | 3 |
| 3.1.3 | Software Interfaces | 3 |
| 3.1.4 | Communications Interfaces | 3 |
| 3.2 | Functional Requirements | 3 |
| 3.2.1 | User Authentication & Authorization | 3 |
| 3.2.2 | Alumni Profile Management | 4 |
| 3.2.3 | Alumni Directory & Search | 4 |
| 3.2.4 | Professional Networking | 4 |
| 3.2.5 | Job & Career Portal | 5 |
| 3.2.6 | Event Management System | 5 |
| 3.2.7 | Mentorship Program | 6 |
| 3.2.8 | Direct Messaging | 6 |
| 3.2.9 | Donation & Fundraising Campaigns | 7 |
| 3.2.10 | Success Stories & News | 7 |
| 3.2.11 | Notifications Engine | 8 |
| 3.2.12 | Admin Dashboard & Moderation | 8 |
| 3.5 | Non-Functional Requirements | 8 |
| 3.5.1 | Performance | 8 |
| 3.5.2 | Reliability | 9 |
| 3.5.3 | Availability | 9 |
| 3.5.4 | Security | 9 |
| 3.5.5 | Maintainability | 9 |
| 3.5.6 | Portability | 9 |
| 3.7 | Design Constraints | 9 |
| 3.9 | Other Requirements | 10 |
| 4. | Analysis Models | 10 |
| 4.1 | Data Flow Diagrams (DFD) | 10 |
| 5. | Github Link | 11 |
| 6. | Deployed Link | 12 |
| 7. | Client Approval Proof | 13 |
| 8. | Client Location Proof | 14 |
| 9. | Transaction ID Proof | 15 |
| 10. | Email Acknowledgement | 16 |
| 11. | GST No. | 17 |
| A. | Appendices | 18 |

---

## Revision History

| Date | Revision | Description | Author |
|:---|:---|:---|:---|
| 2025-05-25 | 1.0 | Initial SRS Document — Full specification of the Alumii Alumni Association Portal | Team Alumii |

---

## 1. Introduction

The purpose of this document is to present a comprehensive Software Requirements Specification (SRS) for **Alumii** — a premium, full-stack Alumni Association and Networking Portal. Alumii is designed to serve as a centralized digital hub that connects university alumni, current students, recruiters, and administrators through professional networking, career opportunities, mentorship programs, event management, fundraising campaigns, and real-time communication capabilities.

This SRS document is intended for the development team, project evaluators, university administrators, and any stakeholders who need a thorough understanding of the system's functional and non-functional requirements. It follows the IEEE 830 standard for Software Requirements Specifications.

### 1.1 Purpose

The purpose of this SRS is to define the complete requirements for the **Alumii** Alumni Association & Networking Portal. This document serves as the authoritative reference for all functional behaviors, external interfaces, performance constraints, and design decisions for the software product. The intended audience includes:

- **Software Developers:** To guide design, implementation, and testing of the system.
- **Project Evaluators & Faculty:** To assess the completeness and feasibility of the product for CA-3 evaluation.
- **University Administrators:** To understand the capabilities and limitations of the deployed platform.
- **Quality Assurance Testers:** To derive test cases and validate system behavior.

### 1.2 Scope

The software product is named **Alumii**. It consists of two independently deployable components:

1. **Alumii Backend API** — A RESTful API server built with Laravel 12 (PHP 8.2+) that handles all business logic, authentication, data persistence, and inter-service communication.
2. **Alumii Frontend Client** — A Single Page Application (SPA) built with React 19 and Vite 8 that provides the user-facing interface.

**The system will:**
- Provide a secure JWT-based registration, login, email verification, and password recovery workflow.
- Allow alumni to create detailed professional profiles with skills, experience, resume uploads, and LinkedIn integration.
- Provide a searchable alumni directory with filters for graduation year, skills, department, and location.
- Enable professional networking with connection requests (send, accept, remove).
- Offer a job/career portal where alumni and recruiters can post opportunities and students can apply.
- Manage campus events (online, on-site, hybrid) with RSVP tracking, capacity control, and image galleries.
- Facilitate structured mentorship programs with session scheduling and feedback collection.
- Provide private peer-to-peer messaging with conversation history.
- Enable donation campaigns with payment processing and receipt generation.
- Host a success stories and news section for community engagement.
- Deliver an admin dashboard with user verification, moderation, and analytics.

**The system will not:**
- Provide a native mobile application (only a responsive web application).
- Handle payment gateway integration (payment IDs are accepted externally).
- Provide video/audio calling capabilities within the messaging module.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|:---|:---|
| **SRS** | Software Requirements Specification |
| **SPA** | Single Page Application |
| **JWT** | JSON Web Token — A stateless, compact token format for secure authentication |
| **REST** | Representational State Transfer — An architectural style for web APIs |
| **API** | Application Programming Interface |
| **CORS** | Cross-Origin Resource Sharing — HTTP mechanism for cross-domain requests |
| **CRUD** | Create, Read, Update, Delete — The four basic data operations |
| **RBAC** | Role-Based Access Control |
| **OTP** | One-Time Password — A 6-digit code for email verification & password reset |
| **RSVP** | Répondez s'il vous plaît — Event attendance confirmation |
| **DFD** | Data Flow Diagram |
| **MongoDB** | A NoSQL document-oriented database |
| **HMR** | Hot Module Replacement — Instant browser updates during development |
| **MVC** | Model-View-Controller — Architectural design pattern |

### 1.4 References

1. IEEE Std 830-1998, "IEEE Recommended Practice for Software Requirements Specifications."
2. Laravel 12 Official Documentation — [https://laravel.com/docs](https://laravel.com/docs)
3. React 19 Official Documentation — [https://react.dev](https://react.dev)
4. MongoDB Laravel Integration — [https://github.com/mongodb/laravel-mongodb](https://github.com/mongodb/laravel-mongodb)
5. Tymon JWT Auth for Laravel — [https://github.com/tymondesigns/jwt-auth](https://github.com/tymondesigns/jwt-auth)
6. Spatie Laravel Permission — [https://spatie.be/docs/laravel-permission](https://spatie.be/docs/laravel-permission)
7. Vite 8 Build Tool — [https://vite.dev](https://vite.dev)
8. TanStack React Query v5 — [https://tanstack.com/query](https://tanstack.com/query)
9. Zustand State Management — [https://github.com/pmndrs/zustand](https://github.com/pmndrs/zustand)
10. L5 Swagger OpenAPI Generator — [https://github.com/DarkaOnLine/L5-Swagger](https://github.com/DarkaOnLine/L5-Swagger)

### 1.5 Overview

The remainder of this SRS is organized as follows:

- **Section 2 (General Description):** Provides a high-level overview of the product perspective, primary functions, user characteristics, constraints, and assumptions.
- **Section 3 (Specific Requirements):** The core of this document. Contains detailed external interface requirements, all functional requirements broken down by feature module, non-functional requirements (performance, security, reliability, etc.), and design constraints.
- **Section 4 (Analysis Models):** Presents Data Flow Diagrams (DFDs) illustrating the data movement across major system modules.
- **Sections 5–11:** Contain project submission artifacts including the GitHub repository link, deployed link, client approval proof, client location proof, transaction ID proof, email acknowledgement, and GST number.
- **Appendix A:** Supplementary materials including the database schema and API endpoint catalog.

---

## 2. General Description

### 2.1 Product Perspective

Alumii is a **standalone, self-contained web application** that does not depend on or integrate with any existing alumni management system. It is designed as a greenfield project built from the ground up to address the complete lifecycle of alumni engagement — from registration and profile creation to career advancement, mentoring, event participation, and philanthropic giving.

The system follows a **decoupled client-server architecture**:

- The **Backend** (Laravel 12) functions as a stateless RESTful API server that communicates exclusively via JSON over HTTPS. It connects to a MongoDB NoSQL database for data persistence and Redis for caching/queue processing.
- The **Frontend** (React 19 SPA) runs entirely in the user's browser and communicates with the backend via Axios HTTP calls through a versioned API (`/api/v1/`).

This decoupled design allows independent deployment, scaling, and technology upgrades for each component.

### 2.2 Product Functions

The major functions of Alumii are summarized as follows:

1. **User Registration & Authentication** — Secure account creation with OTP-based email verification, JWT login/logout, password reset, and token refresh.
2. **Alumni Profile Management** — Detailed profile creation and editing with fields for education, work experience, skills, mentor availability, and file uploads (avatar, resume).
3. **Alumni Directory** — A searchable, filterable directory of all registered and verified alumni.
4. **Professional Networking** — Send, accept, and manage connection requests to build a professional network.
5. **Job & Career Portal** — Job/internship posting, browsing, filtering by location/skills/experience, application submission, and job bookmarking.
6. **Event Management** — Creation and management of online, on-site, and hybrid events with RSVP tracking, capacity management, featured events, and gallery uploads.
7. **Mentorship Program** — Structured mentor-mentee matching, request handling, session scheduling, and feedback submission.
8. **Direct Messaging** — Private, peer-to-peer messaging with conversation threads and read/unread status.
9. **Donations & Fundraising** — Campaign creation, donation processing, donation history tracking, and receipt generation.
10. **Success Stories & News** — A community content platform for publishing, reading, liking, and managing alumni success stories and campus news.
11. **Notifications** — System-generated notifications for account events, job approvals, connection requests, and mentorship updates.
12. **Administration Dashboard** — Comprehensive admin panel with user management (verify, suspend, role change), job/event moderation (approve, reject, feature), and analytics dashboard.

### 2.3 User Characteristics

The Alumii platform serves five distinct user roles, each with different technical proficiency levels and access permissions:

| Role | Description | Technical Proficiency |
|:---|:---|:---|
| **Super Admin** | Full platform administrator with unrestricted access to all modules, user management, and analytics. | High — Familiar with web dashboards and administrative tools. |
| **University Admin** | Department-level administrator with moderation capabilities for users, jobs, and events. | Moderate to High — Comfortable navigating administrative interfaces. |
| **Alumni** | Graduated students who create profiles, network, apply for jobs, attend events, mentor students, and donate. | Low to Moderate — General internet and social media proficiency. |
| **Student** | Current students who can browse the directory, connect with alumni, seek mentorship, and apply for internships. | Low to Moderate — Comfortable with modern web applications. |
| **Recruiter** | External professionals or organizations that post job listings and review applicant profiles. | Moderate — Familiar with online job portals and applicant tracking. |

### 2.4 General Constraints

1. **Technology Stack Lock-in:** The backend must use PHP 8.2+ with Laravel 12 and MongoDB as the primary database. The frontend must use React 19 with Vite 8 as the build tool.
2. **Stateless API:** All API endpoints must be stateless, using JWT tokens for authentication. No server-side sessions are maintained.
3. **Cross-Origin Restrictions:** The frontend and backend may run on different domains/ports, requiring proper CORS configuration. Only the designated frontend origin is whitelisted.
4. **No Native Mobile App:** The system is delivered as a responsive web application only. No iOS or Android native clients are within scope.
5. **External Payment Gateway Dependency:** The system accepts payment IDs from external payment providers (e.g., Razorpay) but does not integrate a payment gateway SDK directly.
6. **Browser Compatibility:** The frontend must support the latest versions of Chrome, Firefox, Safari, and Edge.

### 2.5 Assumptions and Dependencies

1. **MongoDB Availability:** A MongoDB instance (version 6.0+) is assumed to be available and accessible at the configured host and port.
2. **Redis Server:** A Redis server is assumed to be running for caching and queue processing. The system degrades gracefully (slower responses, synchronous job processing) if Redis is unavailable.
3. **SMTP Mail Server:** An SMTP mail server (or service like Mailtrap, Mailgun) is assumed to be configured for sending verification emails and password reset OTPs.
4. **Node.js Runtime:** Node.js version 18+ or 20+ is assumed to be installed for frontend build and development.
5. **PHP Environment:** PHP 8.2+ with the MongoDB PHP extension (`mongodb`) and Composer package manager must be available.
6. **Modern Web Browser:** End users are assumed to use a modern, up-to-date web browser with JavaScript enabled.
7. **Network Connectivity:** Users are assumed to have stable internet connectivity to interact with the web application.

---

## 3. Specific Requirements

This section provides detailed, verifiable requirements for each module and interface of the Alumii system. Requirements are organized by external interfaces, functional features, non-functional attributes, and design constraints.

### 3.1 External Interface Requirements

#### 3.1.1 User Interfaces

The Alumii frontend provides the following user interface screens:

1. **Landing/Home Page** — A public-facing marketing page showcasing the portal's features, animated statistics counters, alumni spotlights, and call-to-action buttons for registration/login.
2. **Authentication Pages** — Login, Registration, Email Verification (OTP input), and Forgot/Reset Password pages. All forms include client-side validation using React Hook Form and Zod schema validation.
3. **Dashboard** — A personalized dashboard showing summary statistics, upcoming events, recent job postings, and notification badges.
4. **Alumni Directory** — A searchable grid/list view with filter controls for graduation year, department, skills, and company.
5. **Profile Page** — A detailed profile view and edit form showing personal information, education history, work experience, skills, mentor availability toggle, and file upload zones for avatar and resume.
6. **Job Portal** — Job listing page with search/filter sidebar, individual job detail pages, and application forms.
7. **Events Hub** — Event listing with type filters (online/on-site/hybrid), event detail pages with RSVP buttons and photo galleries.
8. **Mentorship Center** — Mentor browsing, request submission, active mentorship tracking, session scheduling, and feedback forms.
9. **Messages** — Conversation list sidebar with a real-time chat view displaying message history and input controls.
10. **Donations** — Campaign listing, donation form, donation history, and receipt download.
11. **Stories & News** — Card-based story listing, full article view with like functionality.
12. **Admin Panel** — Dashboard analytics, user management table (verify/suspend/role assignment), job moderation queue, and event moderation queue.

All interfaces use **Tailwind CSS v3** with a dark-mode-first design, **Framer Motion** (Motion v12) for micro-animations and page transitions, and **GSAP 3** for advanced scroll-driven animations. The UI is fully responsive across desktop, tablet, and mobile viewports.

#### 3.1.2 Hardware Interfaces

The Alumii system has no direct hardware interface requirements. It is a software-only web application that runs in standard web browsers on any device with network connectivity (desktop, laptop, tablet, smartphone). The backend server runs on any standard Linux/Windows/macOS machine or cloud virtual machine with at least:

- 2 CPU cores
- 2 GB RAM
- 10 GB disk storage

#### 3.1.3 Software Interfaces

| Interface | Details |
|:---|:---|
| **Operating System** | Any OS capable of running PHP 8.2+ and Node.js 18+ (Linux, Windows, macOS) |
| **Database** | MongoDB 6.0+ via the `mongodb/laravel-mongodb` Eloquent driver |
| **Cache/Queue** | Redis 7.0+ via `predis/predis` client library |
| **Web Server** | PHP built-in server (dev) or Nginx/Apache (production) |
| **Build Tool** | Vite 8 with `@vitejs/plugin-react` for JSX transformation and HMR |
| **Package Managers** | Composer (PHP), npm (Node.js) |
| **API Documentation** | L5 Swagger generating OpenAPI 3.0 specifications, accessible at `/api/documentation` |
| **Mail Transport** | SMTP-compatible mail service configured via Laravel's `config/mail.php` |

#### 3.1.4 Communications Interfaces

| Protocol | Usage |
|:---|:---|
| **HTTPS (HTTP/1.1 or HTTP/2)** | All client–server communication uses HTTPS. The frontend sends JSON payloads to the backend REST API. |
| **CORS** | Cross-Origin Resource Sharing headers are configured to allow requests only from the designated frontend origin (`FRONTEND_URL` environment variable). Credentials (cookies/auth headers) are supported. |
| **JWT Bearer Tokens** | All authenticated API requests include an `Authorization: Bearer <token>` header. Tokens are issued upon login and can be refreshed before expiry. |
| **SMTP** | Used for sending transactional emails: email verification OTPs, password reset OTPs, job approval notifications, and account approval notifications. |

---

### 3.2 Functional Requirements

#### 3.2.1 User Authentication & Authorization

**3.2.1.1 Introduction**
The authentication module provides secure, stateless user identity management using JSON Web Tokens (JWT). It supports multi-role registration, OTP-based email verification, and a complete password recovery workflow.

**3.2.1.2 Inputs**
- Registration: `name`, `email`, `password`, `password_confirmation`, `role` (alumni/student/recruiter), `registration_number` (for alumni).
- Login: `email`, `password`.
- Email Verification: `email`, `otp` (6-digit code).
- Forgot Password: `email`.
- Reset Password: `otp`, `password`, `password_confirmation`.

**3.2.1.3 Processing**
- **Registration:** The system hashes the password using bcrypt, assigns the default role, generates a 6-digit random OTP, stores the user with `status: pending`, and dispatches a verification email via SMTP.
- **Login:** The system validates credentials via `JWTAuth::attempt()`. If successful, it checks that the email is verified (`email_verified_at` is not null) and the account is not suspended. It then returns a signed JWT token with custom claims (`role`, `status`) and user data.
- **Email Verification:** The system matches the submitted OTP against the stored `email_verification_token`. On match, it sets `email_verified_at` to the current timestamp and clears the token. Alumni accounts remain in `pending` status awaiting admin approval; other roles are activated immediately.
- **Forgot Password:** The system generates a new 6-digit OTP, stores it in the `password_reset_token` field with a timestamp, and emails the OTP to the user.
- **Reset Password:** The system validates the OTP against `password_reset_token`, checks the token is not older than 15 minutes, hashes and updates the new password, and clears the reset token.
- **Token Refresh:** The system invalidates the current JWT and issues a new one with a refreshed expiry.
- **Logout:** The system invalidates the current JWT token, preventing further use.

**3.2.1.4 Outputs**
- Registration: HTTP 201 with user data (password hidden).
- Login: HTTP 200 with `access_token`, `token_type: bearer`, `expires_in`, and user profile (with alumni profile relation loaded).
- Email Verification: HTTP 200 with success message.
- Forgot Password: HTTP 200 with success message (always, to prevent email enumeration).
- Reset Password: HTTP 200 with success message.

**3.2.1.5 Error Handling**
- Invalid credentials → HTTP 422 with `"Invalid credentials"` message.
- Unverified email on login → HTTP 422 with `"Please verify your email before logging in."`.
- Suspended account → HTTP 422 with `"Your account has been suspended."`.
- Invalid/expired OTP → HTTP 422 with `"Invalid or expired OTP"`.
- Duplicate email on registration → HTTP 422 with validation error on `email` field.

---

#### 3.2.2 Alumni Profile Management

**3.2.2.1 Introduction**
Enables authenticated users to create and manage their professional alumni profile, which includes education, work experience, skills, mentorship availability, and file uploads.

**3.2.2.2 Inputs**
- Profile fields: `registration_number`, `graduation_year`, `school`, `department`, `program`, `current_company`, `designation`, `skills[]`, `linkedin_url`, `bio`, `is_public`, `is_mentor`, `mentor_domains[]`, `experience[]`.
- File uploads: `avatar` (image), `resume` (PDF/document).

**3.2.2.3 Processing**
- **Create Profile:** Stores the alumni profile linked to the authenticated user's `_id` in the `alumni_profiles` MongoDB collection.
- **Update Profile:** Partial updates are supported; only provided fields are overwritten.
- **Upload Avatar:** Accepts an image file, stores it in the configured filesystem, and updates the user's `avatar` field with the file URL.
- **Upload Resume:** Accepts a document file, stores it, and updates the profile's `resume_url` field.

**3.2.2.4 Outputs**
- Profile data with all fields populated, including `connections`, `pending_connections`, and `sent_requests` arrays.

**3.2.2.5 Error Handling**
- Validation errors for missing required fields → HTTP 422.
- Unauthorized profile access → HTTP 403.

---

#### 3.2.3 Alumni Directory & Search

**3.2.3.1 Introduction**
A searchable directory that lists all registered and verified alumni with advanced filtering capabilities.

**3.2.3.2 Inputs**
- Search query (name, company, skills).
- Filters: `graduation_year`, `department`, `school`, `skills`, `is_mentor`.

**3.2.3.3 Processing**
- Queries the `alumni_profiles` collection with dynamic filters.
- Joins with the `users` collection to retrieve name, email, and avatar.
- Returns paginated results.

**3.2.3.4 Outputs**
- Paginated list of alumni profiles with user information.

**3.2.3.5 Error Handling**
- Unauthenticated access → HTTP 401.

---

#### 3.2.4 Professional Networking

**3.2.4.1 Introduction**
Enables alumni to build professional connections through a request-based system similar to LinkedIn's connection model.

**3.2.4.2 Inputs**
- Send request: Target user `{id}`.
- Accept request: Requesting user `{id}`.
- Remove connection: Connected user `{id}`.

**3.2.4.3 Processing**
- **Send Request:** Pushes the sender's ID to the target's `pending_connections` array and the target's ID to the sender's `sent_requests` array.
- **Accept Request:** Moves the ID from `pending_connections` to `connections` for both users. Removes from `sent_requests`.
- **Remove Connection:** Pulls the user ID from both parties' `connections` arrays.

**3.2.4.4 Outputs**
- HTTP 200 with success message.

**3.2.4.5 Error Handling**
- Profile not found → HTTP 404.

---

#### 3.2.5 Job & Career Portal

**3.2.5.1 Introduction**
A comprehensive job board where alumni and recruiters post opportunities and students/alumni apply, save, and track applications.

**3.2.5.2 Inputs**
- Job posting: `title`, `company`, `description`, `type` (job/internship), `location`, `salary_range` (min, max, currency), `skills_required[]`, `deadline`, `experience_level`, `job_url`.
- Application: `cover_letter`, `resume_url`.
- Filters: `type`, `location`, `experience_level`, `skills`, `search` query.

**3.2.5.3 Processing**
- **Create Job:** Stores the job with `status: pending` and empty `applications[]` and `saved_by[]` arrays. Jobs require admin approval before appearing in listings.
- **List Jobs:** Returns only `approved` jobs by default, with pagination and filtering.
- **Apply:** Validates that the job is `approved`, then pushes an application object (user_id, applied_at, status: pending) into the job's `applications` array.
- **Save/Unsave:** Toggles the user's ID in the job's `saved_by` array.
- **Admin Approve:** Changes job status to `approved` and sends an email notification to the poster.
- **Admin Reject:** Changes job status to `rejected`.

**3.2.5.4 Outputs**
- Job listings with pagination metadata.
- Individual job detail with poster info and application count.
- User's application history.

**3.2.5.5 Error Handling**
- Applying to non-approved job → HTTP 422 with `"This job is not open for applications"`.
- Unauthorized update/delete → HTTP 422 with `"Unauthorized"`.

---

#### 3.2.6 Event Management System

**3.2.6.1 Introduction**
A full-featured event management module supporting online, on-site, and hybrid events with RSVP tracking, capacity management, photo galleries, and admin moderation.

**3.2.6.2 Inputs**
- Event creation: `title`, `description`, `date`, `end_date`, `venue`, `type` (online/on-site/hybrid), `banner_url`, `capacity`, `registration_link`, `tags[]`.
- RSVP: `status` (attending/not_attending/maybe).
- Gallery upload: `files[]` (images).
- Filters: `type`, `status` (upcoming/completed), `search`, `organizer_id`.

**3.2.6.3 Processing**
- **Create Event:** Stores the event with `status: upcoming`, empty `rsvp_list[]` and `gallery[]`. Super admins' events are auto-approved; others require admin approval.
- **RSVP:** Checks capacity limits, then adds or updates the user's RSVP entry in the `rsvp_list` array.
- **Gallery Upload:** Uploads image files to S3-compatible storage and pushes URLs into the event's `gallery` array.
- **Admin Approve:** Sets `is_approved` to true.
- **Admin Feature:** Toggles `is_featured` flag.

**3.2.6.4 Outputs**
- Paginated event listings (12 per page).
- Individual event detail with organizer info.
- Gallery image URLs.

**3.2.6.5 Error Handling**
- Event not found → HTTP 404.
- Capacity exceeded → HTTP 422.

---

#### 3.2.7 Mentorship Program

**3.2.7.1 Introduction**
A structured mentorship system that connects experienced alumni (mentors) with students and junior alumni (mentees), with session scheduling and feedback capabilities.

**3.2.7.2 Inputs**
- Mentorship request: `mentor_id`, `goals`, `subject`.
- Session creation: `date`, `time`, `duration`, `topic`, `meeting_link`.
- Feedback: `rating`, `comment`, `areas_of_improvement`.

**3.2.7.3 Processing**
- **List Mentors:** Queries alumni profiles where `is_mentor = true`, with pagination and optional domain filters.
- **Request Mentorship:** Creates a `mentorship` document with `status: pending`, linking mentor and mentee IDs.
- **Accept/Reject:** Mentor updates the mentorship status to `active` or `cancelled`.
- **Add Session:** Pushes a session object into the mentorship's `sessions` array with `status: scheduled`.
- **Submit Feedback:** Mentee records feedback and sets the mentorship status to `completed`.

**3.2.7.4 Outputs**
- List of user's mentorships (as mentor or mentee) with related user data.
- Mentor directory with pagination.
- Updated mentorship record after each operation.

**3.2.7.5 Error Handling**
- Unauthorized accept/reject (non-mentor) → HTTP 404 (findOrFail).
- Invalid mentorship ID → HTTP 404.

---

#### 3.2.8 Direct Messaging

**3.2.8.1 Introduction**
A private, peer-to-peer messaging system with conversation threading, read/unread tracking, and support for text and file messages.

**3.2.8.2 Inputs**
- Send message: `receiver_id`, `content`, `type` (text/file), `file_url` (optional).
- Mark as read: Message `{id}`.

**3.2.8.3 Processing**
- **Conversation ID Generation:** A deterministic conversation ID is computed by sorting the two user IDs alphabetically and hashing the concatenation with MD5. This ensures both users share the same conversation thread.
- **Send Message:** Creates a message document with the computed `conversation_id`, `sender_id`, `receiver_id`, content, type, and `is_read: false`.
- **Get Conversations:** Uses MongoDB aggregation pipeline (`$match`, `$sort`, `$group`) to fetch the latest message from each unique conversation for the authenticated user.
- **Get Messages:** Retrieves all messages in a conversation, sorted chronologically (oldest first). Validates that the requesting user is a participant.
- **Mark Read:** Sets `is_read: true` only if the authenticated user is the receiver.

**3.2.8.4 Outputs**
- Conversation list with the latest message preview for each thread.
- Chronologically ordered message history within a conversation.

**3.2.8.5 Error Handling**
- Unauthorized conversation access → HTTP 422 with `"Unauthorized conversation access"`.

---

#### 3.2.9 Donation & Fundraising Campaigns

**3.2.9.1 Introduction**
Enables university fundraising through donation campaigns, with donation processing, history tracking, and downloadable receipt generation.

**3.2.9.2 Inputs**
- Donation: `campaign_id`, `amount`, `payment_id`, `anonymous` (boolean), `message` (optional).
- Verification: `payment_id`, `amount`, `status`.

**3.2.9.3 Processing**
- **List Campaigns:** Returns all active campaigns sorted by creation date.
- **Donate:** Validates the campaign is active, creates a donation record with `status: pending`.
- **Verify & Complete:** Validates that the payment ID matches, amount matches (within ±0.0001 tolerance), and payment status is one of `captured`, `success`, or `paid`. On success, updates donation status to `completed` and increments the campaign's `raised_amount` field atomically.
- **Generate Receipt:** Constructs a receipt object with a formatted receipt number (`LPU-` prefix + last 8 characters of donation ID), formatted date, amount, currency, campaign title, and payment ID.

**3.2.9.4 Outputs**
- Campaign listings.
- Donation record on creation.
- Donation history with campaign details.
- Receipt data (JSON, suitable for PDF generation on the frontend).

**3.2.9.5 Error Handling**
- Inactive campaign → HTTP 404.
- Already processed donation → HTTP 422 with `"Donation already processed"`.
- Payment ID mismatch → HTTP 422 with `"Payment ID mismatch"`.
- Amount mismatch → HTTP 422 with `"Payment amount mismatch"`.

---

#### 3.2.10 Success Stories & News

**3.2.10.1 Introduction**
A community content platform for publishing alumni achievements, campus news, and blog-style articles.

**3.2.10.2 Inputs**
- Story creation: `title`, `excerpt`, `content` (HTML), `cover_image`, `tags[]`, `category` (achievement/news/blog).
- Like: Story `{id}`.

**3.2.10.3 Processing**
- **Create Story:** Generates a URL-friendly `slug` from the title, stores the story with `status: published`, `is_featured: false`, and `views: 0`.
- **List Stories:** Returns stories with optional category and tag filters, paginated.
- **Show Story:** Returns the full story content and increments the `views` counter.
- **Like/Unlike:** Toggles the user's ID in the story's like mechanism.
- **Admin:** Can update, delete, or feature stories.

**3.2.10.4 Outputs**
- Paginated story listings with cover images and excerpts.
- Full story content with view count and like status.

**3.2.10.5 Error Handling**
- Story not found → HTTP 404.
- Unauthorized update/delete → HTTP 403/422.

---

#### 3.2.11 Notifications Engine

**3.2.11.1 Introduction**
A system-generated notification service that alerts users about important account and platform events.

**3.2.11.2 Inputs**
- Mark as read: Notification `{id}`.
- Mark all as read: (no input).
- Delete: Notification `{id}`.

**3.2.11.3 Processing**
- Notifications are created programmatically by backend services (not directly by users). Events that trigger notifications include: email verification, job approval, account approval, password reset, connection requests, and mentorship updates.
- Each notification stores: `user_id`, `type`, `title`, `message`, `is_read`, `data` (JSON payload), and timestamps.

**3.2.11.4 Outputs**
- Paginated list of user's notifications.
- Unread notification count for badge display.

**3.2.11.5 Error Handling**
- Notification not found → HTTP 404.

---

#### 3.2.12 Admin Dashboard & Moderation

**3.2.12.1 Introduction**
A comprehensive administration panel accessible only to users with `super_admin` or `university_admin` roles, providing user management, content moderation, and platform analytics.

**3.2.12.2 Inputs**
- User management: User `{id}` with actions (verify, suspend, change role, delete).
- Job moderation: Job `{id}` with actions (approve, reject).
- Event moderation: Event `{id}` with actions (approve, feature).

**3.2.12.3 Processing**
- **Dashboard Analytics:** Aggregates counts of total users, active users, pending verifications, total jobs, total events, and total donations.
- **User Management:** CRUD operations on user accounts. Verify sets `status: active`. Suspend sets `status: suspended`. Role change updates the `role` field.
- **Job Moderation:** Approve sets `status: approved` and sends notification email. Reject sets `status: rejected`.
- **Event Moderation:** Approve sets `is_approved: true`. Feature toggles `is_featured` flag.

**3.2.12.4 Outputs**
- Dashboard: Aggregated statistics and analytics data (suitable for Recharts visualization).
- User list with pagination, search, and role filter.
- Job/Event moderation queues.

**3.2.12.5 Error Handling**
- Non-admin access attempt → Redirected to `/dashboard` (frontend guard) and HTTP 403 (backend middleware).
- User/Job/Event not found → HTTP 404.

---

### 3.5 Non-Functional Requirements

#### 3.5.1 Performance
- API response time for standard CRUD operations shall be **less than 500ms** under normal load (< 100 concurrent users).
- The frontend initial page load (First Contentful Paint) shall complete within **2 seconds** on a standard broadband connection (10 Mbps+).
- MongoDB queries shall use appropriate indexes on frequently queried fields (`email`, `role`, `status`, `posted_by`, `conversation_id`, `user_id`) to ensure sub-100ms query times.
- The Vite build system shall produce an optimized production bundle with code splitting, tree-shaking, and asset compression.

#### 3.5.2 Reliability
- The system shall handle malformed API requests gracefully, returning structured JSON error responses with appropriate HTTP status codes (400, 401, 403, 404, 422, 500).
- JWT token expiration shall be enforced server-side. Expired tokens shall return HTTP 401, prompting the frontend to attempt a token refresh.
- Database write operations (donations, applications) shall use atomic operations where applicable to prevent data corruption under concurrent access.

#### 3.5.3 Availability
- The system is designed for deployment on cloud infrastructure (AWS, DigitalOcean, Vercel) with target availability of **99.5% uptime** during active usage periods.
- Redis unavailability shall not crash the application; the system shall fall back to synchronous processing and file-based caching.

#### 3.5.4 Security
- All passwords shall be hashed using **bcrypt** (cost factor 10+) before storage. Plain-text passwords are never stored or logged.
- JWT tokens contain non-sensitive custom claims (`role`, `status`) and are signed with a server-side secret (`JWT_SECRET`).
- OTPs for email verification and password reset are **6-digit random integers** with a **15-minute expiry** for password reset tokens.
- CORS is configured to allow requests **only from the designated frontend origin**. Wildcard origins are not permitted.
- All input data is validated at both the frontend (Zod schema) and backend (Laravel Form Request validation) layers.
- The `password`, `remember_token`, and `email_verification_token` fields are hidden from all API responses via Eloquent's `$hidden` property.
- Role-based access control is enforced via middleware (`auth:api`, `role:super_admin,university_admin`) at the route level.

#### 3.5.5 Maintainability
- The backend follows a **layered architecture** with clear separation of concerns: Controllers → Services → Repositories → Models. This enables independent testing and modification of each layer.
- The frontend follows a **component-based architecture** with reusable UI components, custom hooks, and centralized state management.
- API versioning (`/api/v1/`) allows future API changes without breaking existing clients.
- Code documentation is provided via PHPDoc annotations and Swagger/OpenAPI annotations on controller methods.

#### 3.5.6 Portability
- The backend runs on any OS that supports PHP 8.2+ (Linux, Windows, macOS).
- The frontend runs in any modern web browser (Chrome, Firefox, Safari, Edge) on any OS.
- MongoDB can be hosted locally, on-premises, or via MongoDB Atlas cloud service.
- The application is containerizable using Docker for consistent deployment across environments.

---

### 3.7 Design Constraints

1. **Laravel 12 Framework:** The backend must adhere to Laravel's MVC conventions, including Eloquent ORM patterns (adapted for MongoDB via `mongodb/laravel-mongodb`), Form Request validation, and service provider architecture.
2. **MongoDB Document Model:** Data is stored as flexible JSON-like documents. Relationships are represented using embedded arrays (e.g., `applications[]`, `rsvp_list[]`, `connections[]`) and reference IDs (e.g., `user_id`, `posted_by`). Traditional SQL JOINs are replaced by Eloquent eager loading and MongoDB aggregation pipelines.
3. **Stateless API Design:** No server-side session state. All request context must be derived from the JWT token and request parameters.
4. **React Component Model:** The frontend must use React functional components with hooks. Class components are not used.
5. **Tailwind CSS Utility-First:** Styling must use Tailwind CSS utility classes. Custom CSS is limited to complex animations and component-specific overrides.
6. **API-First Design:** All business logic must be accessible via the REST API. The frontend is purely a presentation layer with no direct database access.

---

### 3.9 Other Requirements

1. **SEO & Accessibility:** The public-facing landing page should include proper meta tags (title, description), semantic HTML5 elements, and alt-text for images.
2. **Dark Mode:** The application shall support a dark mode theme, toggled via `localStorage` preference, with `dark` class applied to the HTML root element.
3. **Responsive Design:** All pages shall be fully functional across desktop (1920px+), tablet (768px–1024px), and mobile (< 768px) viewport widths.
4. **API Documentation:** All API endpoints shall be documented using OpenAPI 3.0 annotations, accessible via the Swagger UI at `/api/documentation`.

---

## 4. Analysis Models

### 4.1 Data Flow Diagrams (DFD)

#### Level 0 — Context Diagram

```mermaid
graph LR
    Alumni["Alumni / Student / Recruiter"] -->|HTTP Requests| ALUMII["Alumii System"]
    Admin["Super Admin / University Admin"] -->|Admin Operations| ALUMII
    ALUMII -->|JSON Responses| Alumni
    ALUMII -->|Dashboard Data| Admin
    ALUMII -->|Emails: OTP, Notifications| SMTP["SMTP Mail Server"]
    ALUMII <-->|Read/Write| MongoDB["MongoDB Database"]
    ALUMII <-->|Cache/Queue| Redis["Redis Server"]
```

#### Level 1 — Major Subsystem DFD

```mermaid
graph TD
    User["User (Browser)"] -->|1. Register/Login| AuthModule["1.0 Authentication Module"]
    AuthModule -->|JWT Token| User
    AuthModule -->|Verify OTP| EmailService["Email Service (SMTP)"]
    AuthModule -->|Create/Read User| UserStore["D1: Users Collection"]

    User -->|2. Manage Profile| ProfileModule["2.0 Profile Module"]
    ProfileModule -->|CRUD| ProfileStore["D2: Alumni Profiles Collection"]
    ProfileModule -->|Upload Files| FileStore["D3: File Storage"]

    User -->|3. Browse Directory| DirectoryModule["3.0 Directory Module"]
    DirectoryModule -->|Query| ProfileStore
    DirectoryModule -->|Query| UserStore

    User -->|4. Connections| NetworkModule["4.0 Networking Module"]
    NetworkModule -->|Push/Pull Arrays| ProfileStore

    User -->|5. Jobs| JobModule["5.0 Job Module"]
    JobModule -->|CRUD + Apply| JobStore["D4: Jobs Collection"]

    User -->|6. Events| EventModule["6.0 Event Module"]
    EventModule -->|CRUD + RSVP| EventStore["D5: Events Collection"]

    User -->|7. Mentorship| MentorModule["7.0 Mentorship Module"]
    MentorModule -->|CRUD + Sessions| MentorStore["D6: Mentorships Collection"]

    User -->|8. Messages| MessageModule["8.0 Messaging Module"]
    MessageModule -->|Send/Read| MessageStore["D7: Messages Collection"]

    User -->|9. Donations| DonationModule["9.0 Donation Module"]
    DonationModule -->|Donate/Receipt| DonationStore["D8: Donations Collection"]
    DonationModule -->|Update Raised Amount| CampaignStore["D9: Campaigns Collection"]

    User -->|10. Stories| StoryModule["10.0 Stories Module"]
    StoryModule -->|CRUD + Like| StoryStore["D10: Stories Collection"]

    Admin["Admin User"] -->|11. Admin Panel| AdminModule["11.0 Admin Module"]
    AdminModule -->|Verify/Suspend| UserStore
    AdminModule -->|Approve/Reject| JobStore
    AdminModule -->|Approve/Feature| EventStore
    AdminModule -->|Analytics| AllStores["All Data Stores"]
```

#### Level 2 — Authentication Process DFD

```mermaid
graph TD
    User["User"] -->|Registration Data| P1["1.1 Validate & Hash Password"]
    P1 -->|Hashed User Object| P2["1.2 Generate OTP"]
    P2 -->|User + OTP| D1["D1: Users Collection"]
    P2 -->|OTP Email| SMTP["SMTP Server"]
    SMTP -->|Email Delivered| User

    User -->|Email + OTP| P3["1.3 Verify Email"]
    P3 -->|Read Token| D1
    P3 -->|Update Verified Status| D1
    P3 -->|Verification Result| User

    User -->|Login Credentials| P4["1.4 Authenticate"]
    P4 -->|Read User| D1
    P4 -->|JWT Token + User Data| User

    User -->|Forgot Password Email| P5["1.5 Generate Reset OTP"]
    P5 -->|Store Reset Token| D1
    P5 -->|Reset OTP Email| SMTP

    User -->|Reset OTP + New Password| P6["1.6 Reset Password"]
    P6 -->|Validate Token| D1
    P6 -->|Update Password| D1
```

---

## 5. Github Link

**Repository URL:** [https://github.com/1213manish/Alumii](https://github.com/1213manish/Alumii)

The repository contains the complete source code organized as:
- `backend/` — Laravel 12 REST API
- `frontend/` — React 19 + Vite 8 SPA
- `README.md` — Comprehensive project documentation with setup instructions

---

## 6. Deployed Link

*(To be added upon deployment)*

---

## 7. Client Approval Proof

*(To be attached — Screenshot/document of client approval)*

---

## 8. Client Location Proof

*(To be attached — Screenshot/document of client location)*

---

## 9. Transaction ID Proof

*(To be attached — Screenshot/document of transaction ID)*

---

## 10. Email Acknowledgement

*(To be attached — Screenshot/document of email acknowledgement)*

---

## 11. GST No.

*(To be attached — GST Number document)*

---

## A. Appendices

### A.1 Appendix 1 — MongoDB Collections Schema

| Collection | Key Fields | Description |
|:---|:---|:---|
| `users` | `_id`, `name`, `email`, `password`, `role`, `status`, `phone`, `avatar`, `email_verified_at`, `email_verification_token` | Core user accounts. Roles: `super_admin`, `university_admin`, `alumni`, `student`, `recruiter`. Status: `pending`, `active`, `suspended`. |
| `alumni_profiles` | `_id`, `user_id`, `registration_number`, `graduation_year`, `school`, `department`, `program`, `current_company`, `designation`, `skills[]`, `linkedin_url`, `resume_url`, `bio`, `is_public`, `is_mentor`, `mentor_domains[]`, `connections[]`, `pending_connections[]`, `sent_requests[]`, `experience[]` | Extended professional profile linked 1:1 to a user. |
| `jobs` | `_id`, `posted_by`, `title`, `company`, `description`, `type`, `location`, `salary_range{}`, `skills_required[]`, `deadline`, `status`, `experience_level`, `job_url`, `applications[]`, `saved_by[]` | Job/internship postings. Status: `pending`, `approved`, `rejected`. |
| `events` | `_id`, `title`, `description`, `organizer_id`, `date`, `end_date`, `venue`, `type`, `banner_url`, `gallery[]`, `rsvp_list[]`, `capacity`, `status`, `is_featured`, `is_approved`, `registration_link`, `tags[]` | Events. Type: `online`, `on-site`, `hybrid`. |
| `mentorships` | `_id`, `mentor_id`, `mentee_id`, `status`, `goals`, `subject`, `sessions[]`, `feedback{}` | Mentorship relationships. Status: `pending`, `active`, `completed`, `cancelled`. |
| `messages` | `_id`, `conversation_id`, `sender_id`, `receiver_id`, `content`, `type`, `file_url`, `is_read` | Direct messages between users. |
| `notifications` | `_id`, `user_id`, `type`, `title`, `message`, `is_read`, `data{}` | System-generated alerts. |
| `stories` | `_id`, `author_id`, `title`, `slug`, `excerpt`, `content`, `cover_image`, `media[]`, `tags[]`, `category`, `status`, `is_featured`, `views` | Success stories and news. Category: `achievement`, `news`, `blog`. |
| `donations` | `_id`, `campaign_id`, `donor_id`, `amount`, `currency`, `payment_id`, `status`, `anonymous`, `message` | Individual donations. Status: `pending`, `completed`. |
| `donation_campaigns` | `_id`, `title`, `description`, `goal_amount`, `raised_amount`, `status` | Fundraising campaigns. |

### A.2 Appendix 2 — Complete API Endpoint Catalog

| Method | Endpoint | Auth | Description |
|:---|:---|:---|:---|
| POST | `/api/v1/auth/register` | Public | Register a new user |
| POST | `/api/v1/auth/login` | Public | Login and receive JWT |
| POST | `/api/v1/auth/forgot-password` | Public | Request password reset OTP |
| POST | `/api/v1/auth/reset-password` | Public | Reset password with OTP |
| POST | `/api/v1/auth/verify-email` | Public | Verify email with OTP |
| POST | `/api/v1/auth/resend-verification` | Public | Resend verification OTP |
| POST | `/api/v1/auth/logout` | JWT | Invalidate current token |
| POST | `/api/v1/auth/refresh` | JWT | Refresh JWT token |
| GET | `/api/v1/auth/me` | JWT | Get current user profile |
| PUT | `/api/v1/auth/profile` | JWT | Update account details |
| GET | `/api/v1/alumni` | JWT | List all alumni |
| POST | `/api/v1/alumni/profile` | JWT | Create alumni profile |
| PUT | `/api/v1/alumni/profile` | JWT | Update alumni profile |
| GET | `/api/v1/alumni/{id}` | JWT | View alumni profile |
| POST | `/api/v1/alumni/{id}/connect` | JWT | Send connection request |
| PUT | `/api/v1/alumni/{id}/connect/accept` | JWT | Accept connection |
| DELETE | `/api/v1/alumni/{id}/connect` | JWT | Remove connection |
| POST | `/api/v1/alumni/upload/avatar` | JWT | Upload profile picture |
| POST | `/api/v1/alumni/upload/resume` | JWT | Upload resume file |
| GET | `/api/v1/directory` | JWT | Search alumni directory |
| GET | `/api/v1/jobs` | JWT | List approved jobs |
| GET | `/api/v1/jobs/locations` | JWT | Get available job locations |
| POST | `/api/v1/jobs` | JWT | Create a job posting |
| GET | `/api/v1/jobs/{id}` | JWT | View job details |
| PUT | `/api/v1/jobs/{id}` | JWT | Update own job posting |
| DELETE | `/api/v1/jobs/{id}` | JWT | Delete own job posting |
| POST | `/api/v1/jobs/{id}/apply` | JWT | Apply to a job |
| POST | `/api/v1/jobs/{id}/save` | JWT | Save/unsave a job |
| GET | `/api/v1/jobs/my/applications` | JWT | View my applications |
| GET | `/api/v1/events` | JWT | List approved events |
| POST | `/api/v1/events` | JWT | Create an event |
| GET | `/api/v1/events/{id}` | JWT | View event details |
| PUT | `/api/v1/events/{id}` | JWT | Update event |
| DELETE | `/api/v1/events/{id}` | JWT | Delete event |
| POST | `/api/v1/events/{id}/rsvp` | JWT | RSVP to event |
| POST | `/api/v1/events/{id}/gallery` | JWT | Upload event photos |
| GET | `/api/v1/mentorships` | JWT | List my mentorships |
| GET | `/api/v1/mentorships/mentors` | JWT | Browse available mentors |
| POST | `/api/v1/mentorships/request` | JWT | Request a mentor |
| PUT | `/api/v1/mentorships/{id}/accept` | JWT | Accept mentorship |
| PUT | `/api/v1/mentorships/{id}/reject` | JWT | Reject mentorship |
| POST | `/api/v1/mentorships/{id}/session` | JWT | Schedule a session |
| POST | `/api/v1/mentorships/{id}/feedback` | JWT | Submit feedback |
| GET | `/api/v1/messages/conversations` | JWT | List conversations |
| GET | `/api/v1/messages/conversations/{id}` | JWT | Get conversation messages |
| POST | `/api/v1/messages` | JWT | Send a message |
| PUT | `/api/v1/messages/{id}/read` | JWT | Mark message as read |
| GET | `/api/v1/donations/campaigns` | JWT | List active campaigns |
| GET | `/api/v1/donations/campaigns/{id}` | JWT | View campaign details |
| POST | `/api/v1/donations` | JWT | Make a donation |
| GET | `/api/v1/donations/my` | JWT | View my donations |
| GET | `/api/v1/donations/{id}/receipt` | JWT | Download donation receipt |
| GET | `/api/v1/stories` | JWT | List stories |
| POST | `/api/v1/stories` | JWT | Create a story |
| GET | `/api/v1/stories/{id}` | JWT | View full story |
| PUT | `/api/v1/stories/{id}` | JWT | Update story |
| DELETE | `/api/v1/stories/{id}` | JWT | Delete story |
| POST | `/api/v1/stories/{id}/like` | JWT | Like/unlike a story |
| GET | `/api/v1/notifications` | JWT | List notifications |
| PUT | `/api/v1/notifications/{id}/read` | JWT | Mark notification read |
| PUT | `/api/v1/notifications/read-all` | JWT | Mark all notifications read |
| DELETE | `/api/v1/notifications/{id}` | JWT | Delete notification |
| GET | `/api/v1/admin/dashboard` | Admin | Dashboard statistics |
| GET | `/api/v1/admin/analytics` | Admin | Detailed analytics |
| GET | `/api/v1/admin/users` | Admin | List all users |
| POST | `/api/v1/admin/users` | Admin | Create user (admin) |
| GET | `/api/v1/admin/users/{id}` | Admin | View user details |
| PUT | `/api/v1/admin/users/{id}` | Admin | Update user |
| PUT | `/api/v1/admin/users/{id}/verify` | Admin | Verify user account |
| PUT | `/api/v1/admin/users/{id}/suspend` | Admin | Suspend user account |
| PUT | `/api/v1/admin/users/{id}/role` | Admin | Change user role |
| DELETE | `/api/v1/admin/users/{id}` | Admin | Delete user |
| GET | `/api/v1/admin/jobs` | Admin | List all jobs (incl. pending) |
| PUT | `/api/v1/admin/jobs/{id}/approve` | Admin | Approve job posting |
| PUT | `/api/v1/admin/jobs/{id}/reject` | Admin | Reject job posting |
| GET | `/api/v1/admin/events` | Admin | List all events |
| PUT | `/api/v1/admin/events/{id}/approve` | Admin | Approve event |
| PUT | `/api/v1/admin/events/{id}/feature` | Admin | Feature/unfeature event |
