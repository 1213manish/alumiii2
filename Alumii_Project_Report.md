# Alumii Project Report

## Academia–Industry Career Collaboration Portal

**Prepared by:** Student name(s) and registration number(s)
**Prepared for:** Faculty / course details to be completed by the student
**Report updated:** 2 December 2026
**GitHub repository:** [github.com/1213manish/alumiii2](https://github.com/1213manish/alumiii2)

> This report describes the current implementation in the repository. It replaces the earlier draft, which described a Laravel/MongoDB system and several modules that are not part of the current Django application.

## Revision History

| Date | Version | Description |
|:---|:---:|:---|
| 2 December 2026 | 2.0 | Updated report to match the Django and React career collaboration portal. |

## 1. Project Overview

Alumii is a web portal for collaboration between current students, alumni, and university administrators. Its main purpose is to help students discover opportunities that fit their skills, apply for jobs, and connect with alumni. Alumni can share job opportunities and community posts. Administrators manage accounts and review community content.

The portal includes a public landing page and a separate authenticated workspace. The authenticated interface uses a light visual theme with glass-style surfaces and supports desktop and mobile layouts.

### 1.1 Project Goals

- Match students with jobs and internships using the skills saved on their profiles.
- Let students track applications and their review status.
- Help students and alumni find one another and manage connection requests.
- Let alumni and administrators publish career and community content.
- Give administrators in-portal tools to manage users and moderate posts.

### 1.2 Scope

The implemented scope includes account registration and login, profile skills, a searchable alumni directory, connection requests, job postings and applications, stories and news, donation-request posts, and administrator tools.

Donation requests are community posts that require review. The application does not process donations or payments. Events, direct messaging, and mentorship scheduling are not part of the current implementation.

## 2. User Roles and Capabilities

| Role | Capabilities |
|:---|:---|
| Student | Maintain a profile and skills, browse matched or all opportunities, open job details, apply, review application statuses, browse alumni, send connection requests, and read approved community posts. |
| Alumni | Maintain a professional profile and skills, browse the alumni directory, view and respond to incoming connection requests, post jobs, review applications for their jobs, and submit stories, news, or donation requests for review. |
| Administrator | View portal metrics; create, edit, and delete users; change user roles, including promoting a user to administrator; remove job postings from the job board; post opportunities; and approve or reject submitted community posts. |

## 3. Functional Description

### 3.1 Accounts and Profiles

Users register as students or alumni and sign in with an email address and password. Administrators can also create accounts in the administrator workspace. Profile data includes the user's name, role, email, department, graduation year, current company, designation, biography, and skills.

The shared skill picker suggests skills already used in the portal. Users can select a suggestion or add a new skill. It is available during registration, while editing a profile, and while composing a job posting. Profile skills can be edited from the Skills section of the profile.

### 3.2 Job and Internship Portal

Job cards open a detail page when selected. The detail page shows the opportunity information and provides the relevant action for the user's role. Students can apply once per job and view their application statuses from their dashboard. Alumni can view applications for opportunities they posted.

The board supports text search and filters for skills, opportunity type, and location. Hybrid, remote, and on-site locations are grouped by work mode in the location filter. Other locations entered by job posters remain available as individual filter options.

Alumni and administrators can post jobs. Students cannot post jobs. Job forms support required skills, location, opportunity type, salary range, description, and an optional application deadline. The browser date control disallows past dates, and the Django API independently rejects a deadline earlier than the current local date. Administrators can remove a job posting from public listings; existing applications are retained.

### 3.3 Alumni Directory and Connections

The alumni directory can be searched by name, role, company, or skill, and filtered by department, graduation year, and company. Alumni profiles include professional details and skills.

Students can send connection requests from the directory. The request button changes to a blue “Request sent” state after submission. Alumni see incoming requests in the Connection requests area of the sidebar, with a count of pending requests. They can accept or decline a request. Students can view the status of requests they have sent.

### 3.4 Stories, News, and Donation Requests

Alumni and administrators can submit achievements, news, blog posts, and donation requests. New submissions are marked pending and do not appear in the public story list until an administrator approves them. Administrators can approve or reject submissions in the Post approvals section of the administrator workspace.

Donation requests are informational content posts only. There is no donation checkout, payment processing, or receipt generation.

### 3.5 Administrator Workspace

The administrator workspace is part of the React application. Administrators can:

- View high-level counts for users, students, alumni, active opportunities, and applications.
- Create student, alumni, or administrator accounts.
- Edit user details and roles, including changing a user's role to administrator.
- Remove user accounts, except that an administrator cannot delete their own account through the user list.
- Review and approve or reject stories, news, and donation-request posts.
- Remove active job postings from the board while retaining submitted applications.

The portal workspace does not direct administrators to the Django administration site.
