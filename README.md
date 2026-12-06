# Personal Portfolio Website

Task 3 (Personal Portfolio Website) of the **CodeAlpha Frontend Development Internship**.

My personal portfolio: a single-page, responsive site that presents my education, skills, certifications and projects as a BS Software Engineering student.

**Live demo:** https://farazjadoon100-maker.github.io/CodeAlpha_Portfolio/

## Objectives

The task set by CodeAlpha:

- Build a personal portfolio using HTML, CSS and JavaScript
- Include Home, About Me, Skills, Projects, Resume and Contact sections
- Use a clean, professional, responsive layout
- Add smooth scrolling
- Include subtle animations and hover effects
- Bonus: deploy the portfolio on GitHub Pages

## Screenshots

| Home | Skills |
| --- | --- |
| ![Home section](screenshots/home.png) | ![Skills section](screenshots/skills.png) |

| Certifications | Projects |
| --- | --- |
| ![Certifications section](screenshots/certifications.png) | ![Projects section](screenshots/projects.png) |

Mobile view:

<img src="screenshots/home-mobile.png" alt="Portfolio on a phone" width="280">

## Features

- Sections: Home, About Me, Skills, Certifications, Projects, Resume, Contact
- Responsive layout with a mobile menu
- Smooth scrolling, with the current section highlighted in the navigation
- Scroll-in animations and hover effects (switched off for visitors who prefer reduced motion)
- Skills marked by how they were gained: used in projects, practised in coursework, or currently learning
- Certificate cards with status and a verify link where one exists
- Project cards with real screenshots
- Contact form with validation that opens the visitor's email app (no server needed)
- LinkedIn, GitHub and Email buttons
- Print-friendly resume through the "Print / save as PDF" button

## Technologies used

- HTML5
- CSS3 (Flexbox, Grid, media queries, transitions)
- JavaScript (ES6, no libraries or frameworks)
- [serve](https://www.npmjs.com/package/serve) as a local development server only

## Installation and setup

You need [Node.js](https://nodejs.org/) (version 18 or newer) and [Git](https://git-scm.com/).

1. Clone the repository and open it in Visual Studio Code:

   ```bash
   git clone https://github.com/farazjadoon100-maker/CodeAlpha_Portfolio.git
   cd CodeAlpha_Portfolio
   code .
   ```

2. Open the VS Code terminal (`` Ctrl + ` ``) and install the local web server:

   ```bash
   npm install
   ```

## How to run locally

```bash
npm start
```

Then open **http://localhost:3000** in your browser. Press `Ctrl + C` in the terminal to stop the server.

The project is plain HTML, CSS and JavaScript, so it also works without the server: just open `index.html` in a browser.

## Updating the content

Everything that changes over time lives in the lists at the top of `script.js`:

| To change | Edit |
| --- | --- |
| Contact email | `CONTACT_EMAIL` |
| LinkedIn and GitHub links | `PROFILE_LINKS` |
| Skills and their level | `SKILLS` |
| Certificates, status and links | `CERTIFICATES` |
| Projects and screenshots | `PROJECTS` (images go in `assets/`) |

A link left as `''` is shown as "not set yet" or hidden, so nothing on the page points to a fake address.

## Current status

- The contact email and LinkedIn link are not set yet, so the contact form and those two buttons are switched off for now.
- The site is deployed with GitHub Pages at https://farazjadoon100-maker.github.io/CodeAlpha_Portfolio/

## Project structure

```
CodeAlpha_Portfolio/
├── package.json    Local server script (npm start)
├── index.html      Page structure and fixed text
├── style.css       Layout, animations, responsive and print rules
├── script.js       Content lists and page behaviour
├── assets/         Project screenshots shown on the page
└── screenshots/    Images used in this README
```

## Author

Faraz Ahmed, BS Software Engineering student at NUML, Rawalpindi.
GitHub: [farazjadoon100-maker](https://github.com/farazjadoon100-maker)
