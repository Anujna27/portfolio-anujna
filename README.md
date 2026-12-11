# Personal Portfolio Website

A minimal, clean, academic-style multi-page personal portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, ready for static hosting on **GitHub Pages**.

## Project Structure

```text
personal-portfolio/
├── index.html          # Home (introduction, profile photo, education, skills, projects)
├── resume.html         # Resume (objective, education, skills, projects, interests)
├── biodata.html        # Bio-data (personal details, education table, contact info)
├── contact.html        # Contact (email, GitHub, LinkedIn, validated contact form)
├── css/
│   └── style.css       # Shared minimal stylesheet + responsive & print styles
├── js/
│   └── script.js       # Active nav highlight, mobile menu toggle, form validation
├── assets/
│   └── profile.jpg     # Profile photograph placeholder
└── README.md           # Setup and GitHub Pages deployment instructions
```

## Customization

1. Replace `assets/profile.jpg` with your own portrait photograph.
2. Replace bracketed placeholders such as `[YOUR NAME]`, `[your.email@example.com]`, `[DD Month YYYY]`, `[https://github.com/your-username]`, and `[https://linkedin.com/in/your-profile]` across the HTML files.
3. Update your 10th/12th scores, certifications, hobbies, and editable CGPA (`8.8`) as needed.

## Running Locally

Open `index.html` directly in a web browser, or start a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to Render

This repository includes a `render.yaml` Blueprint for deploying the site as a Render Static Site.

1. Push the repository, including `render.yaml`, to GitHub.
2. In the [Render Dashboard](https://dashboard.render.com/), select **New > Blueprint**.
3. Connect this GitHub repository and select the branch containing `render.yaml`.
4. Review the `portfolio-anujna` Static Site service and select **Apply**.
5. When deployment finishes, open the `onrender.com` URL shown in the service dashboard.

The site is static, so no build tools or environment variables are required.
