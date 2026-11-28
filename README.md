# Teach Me — Practical Learning Platform

An installable learning platform with Information Technology as its first available category. Other fields are clearly marked coming soon. The Linux course is part of IT. No backend, third-party database or real system commands run.

## Features
- 22 interactive Ubuntu lessons with predict/learn/practice/prove/review flow
- 3 workplace simulations: business outage, startup scripting, staff account access
- Safe terminal and shell simulations, short quizzes, vi editor practice, study notes
- Responsive iPhone and desktop interfaces
- PWA manifest, app icons and service worker for basic offline use after visiting over HTTPS

## Publish with Sites

Use **Sites** as the website publishing destination, with this GitHub repository as the source of truth. This repository contains only the static website; publishing it on another host is not needed or intended.

The site entry point is `index.html`. Serve the repository root over HTTPS, preserving `linux.html`, the entire `it/` directory, `manifest.webmanifest`, `sw.js` and the `icons/` directory. The app uses relative asset paths and supports being hosted at a subdirectory. No build command is required.

After Sites publishing, verify `index.html`, `manifest.webmanifest`, `sw.js`, and images load under the published URL; verify the live page on mobile. Then in Safari on iPhone choose Share → Add to Home Screen → Open as Web App (when offered) → Add.

## Limits

This is a **teaching simulator**, not a Linux virtual machine or production server. It changes no real files, accounts, services or packages. Lesson progress lives only in the local browser; clearing site data may erase it. Offline caching depends on browser support and a successful first connection.

## Teach Me IT expansion

The platform homepage is at `index.html`, IT is at `it/index.html`, and the original Linux course is at `linux.html`. Existing root links with a valid `lesson` or `scenario` parameter redirect to Linux, which selects the requested lesson or case. The Linux simulator and local progress storage are preserved; IT navigation returns to the platform homepage.

### Included

- Six departments, 18 learning tracks, 54 authored introductory/practitioner lessons, 108 guided/exit questions and 108 independent proof fields.
- Five gated lesson stages: predict and learn, worked example, guided practice, independent proof, exit quiz.
- Four computational labs (IPv4 subnetting, relational row filtering, running totals, classification metrics).
- Six fictional workplace assignments and nine recommended career paths.
- Device-local progress, retakes, a separate Skill Passport and JSON export.
- Responsive navigation and a service worker that caches both sections separately.

All public educational content is original and organized by transferable competencies, not a particular school's curriculum or course codes.

### Run and test

Serve the repository root over HTTP(S), without a build step. Open `/it/index.html` (or the equivalent hosted subdirectory). Do not open ES modules through a file:// URL.

With Node.js 20+ installed, from the repository root run:
```sh
cd it
npm test
```

The original IT release verification on the fetched branch source comprised 1,259 curriculum/engine assertions, 116 application harness assertions, and eight service-worker routing assertions using fixture APIs. The test suite is dependency-free. These are source-level checks, not evidence of physical-device browser rendering or a deployed service worker.

### Boundaries and remaining launch checks

- This initial curriculum uses structured answer checks, code-tracing exercises, and actual bounded browser computations. It does not execute arbitrary learner code, run Java or Python compilers, connect to live databases, configure network equipment, or provide real OS virtual machines.
- Workplace assignments are fictional case assessments. Browser-local results are not tamper-resistant or accredited credentials. An adaptive AI instructor, real isolated execution environments and advanced curricula remain future development.
- Before publishing through Sites, verify direct navigation, ES module MIME types, all asset paths, both desktop and mobile layouts, quiz and assessment flows, local progress retention, and offline behavior with fresh and existing Linux service workers. Confirm the original Linux course and its saved data remain accessible. Keep deployment on the existing authorized hosting destination.

## Platform homepage refresh

The landing page now uses a field-neutral Teach Me identity and a featured IT category. Business, Science, Engineering, Mathematics, Creative Arts and Languages are informational coming-soon cards, not active courses. The new brand mark is an SVG; the previous PNG icons remain as installation fallbacks. The manifest retains its original ID and scope so existing installed applications and local storage are not intentionally reset. The updated service worker caches the three entry points separately. Test legacy `?lesson=0`, `?scenario=opening`, root navigation, IT subjects and Linux return navigation on the actual Sites deployment before claiming release verification.

**Hosted/source discrepancy:** the connected hosted Linux curriculum lists an `ssh-workshop` scenario, but the GitHub baseline contains only `opening`, `startup` and `staffing`. The old workshop URL still routes into Linux and displays an explicit notice with an SSH fundamentals lesson link. Reconcile the live workshop implementation into the repository before republishing the existing hosted site, to avoid losing hosted-only material. No lesson or scenario in the repository baseline was removed.
