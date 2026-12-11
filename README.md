# Hospital portal: a static front end for a hospital management system

A 21-page hospital front end written in plain HTML, CSS and JavaScript, with no build step and no server. It was the Information Technology course project: the brief was a system that organises doctors, specialities, clinic times and appointment booking, and the result is a linked prototype covering the whole patient-facing journey plus an admin panel.

Everything is static. State lives in the browser's `localStorage`, so the demo works from a file path and resets per browser profile.

## Pages

| Area | Pages |
| --- | --- |
| Entry | `index.html` (home), `login.html`, `register.html` |
| Finding care | `doctor-profiles.html`, `search-doctors.html`, `hospital-services.html`, `telemedicine.html` |
| Booking | `appointment-calendar.html`, `book-appointment.html`, `lab-test-booking.html` |
| Records | `patient-records.html`, `prescription-management.html`, `insurance-payment.html` |
| Support | `chat.html`, `complaints.html`, `emergency-contacts.html`, `faqs.html`, `careers.html`, `health-blog.html`, `contact-us.html` |
| Administration | `admin.html` |

## How it works

- `styles.css` holds the whole design system: one layout, one card style, one form style, reused by every page.
- `scripts.js` holds the shared behaviour and the data: a `doctors` array with speciality and clinic slots, plus rendering and filter functions that each page calls.
- `localStorage` keys: `users` (registered accounts), `doctors` (the editable roster), `loggedInUser`, `isAdminLoggedIn` and `theme`.
- The admin panel can add and edit doctors, which is what the doctor list on the public pages reads.
- Appointment booking writes against the clinic slots of the selected doctor; the calendar page renders them per day.
- Dark and light theme is a stored preference, applied on every page load.

## Run it

No dependencies, no build:

```bash
git clone https://github.com/ahmedrp-tech/Hospital-IT.git
cd Hospital-IT
```

Open `index.html` in a browser, or serve the folder if you prefer a real origin:

```bash
python -m http.server 8000
```

## Limits

This is a front-end prototype, not a hospital system:

- No backend and no database. Two browsers see two different sets of users, appointments and doctors.
- Login and registration are client-side checks over `localStorage`; passwords are stored in plain text there. Do not reuse this pattern for anything real.
- The medical content (services, blog posts, FAQs) is placeholder text written for the course.
- Nothing is sent anywhere: chat, complaints and contact forms write locally only.
