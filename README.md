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

## Deploying to GitHub Pages

1. Push all files to a GitHub repository (`main` branch).
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` directory, then click **Save**.
5. Your site will be published at `https://<your-username>.github.io/<repo-name>/`.
