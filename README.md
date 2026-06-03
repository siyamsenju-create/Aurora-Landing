# 🌌 Aurora Landing Page

A sleek, responsive, modern dark-themed landing page engineered for digital marketing and social media management agencies. **Aurora Landing** features smooth hover animations, an interactive feature showcase, and a fully operational, validated email subscription form.

---

## ✨ Features

* **Modern Dark UI:** Tailored with a premium dark-mode aesthetic utilizing deep blues and slate accents (`#0f172a`).
* **Interactive Newsletter Form:** Includes real-time email syntax validation and dynamic submission status messages via JavaScript.
* **Responsive CSS Grid Layout:** Adapts flawlessly across different screen viewports using modern media-query-free CSS configurations.
* **Auto-Updating Footer:** JavaScript functions ensure that the copyright year stays automatically updated dynamically.

---

## 🛠️ Built With

* **HTML5:** Clean, semantic structure defining header, features, form actions, and layout anchors.
* **CSS3:** Custom system variables (`:root`), flexible flexbox/grid containers, and custom transform hover animations.
* **JavaScript (ES6):** Regular expression (`Regex`) form validation logic and responsive event listener triggers.

---

## 📂 Project Architecture

```text
├── index.html      # Structural layout, text content blocks, and forms
├── style.css       # Layout grids, custom variable definitions, and typography
└── script.js       # Form validation rules and year dynamic injector
🚀 Local Deployment Instructions
Clone down this repository:

Bash
git clone [https://github.com/siyamsenju-create/aurora-landing.git](https://github.com/siyamsenju-create/aurora-landing.git)
Move inside the code directory:

Bash
cd aurora-landing
Launch the platform:
Simply double-click the index.html file to launch the page directly within any modern internet browser.


---

## 🛠️ How to Create the New Repository on GitHub

Since you wanted a brand-new repository, here is the fastest way to get these files created and committed locally using Terminal/VS Code, then pushed directly to a new repo on your account:

### Step 1: Create a New Repo on GitHub
1. Go to **github.com** and click the green **New** button (or click the **+** icon in the top right and select **New repository**).
2. Set the Repository name to `aurora-landing`.
3. Keep it **Public**.
4. **Important:** Leave "Add a README file" **unchecked** (since we are creating it locally).
5. Click **Create repository**.

### Step 2: Push Your Local Files
Open the terminal inside your VS Code window where you have your `index.html`, `style.css`, `script.js`, and the new `README.md` files saved, and run these commands step-by-step:

```bash
# 1. Initialize Git in your project folder
git init

# 2. Add all files to the staging environment
git add .

# 3. Create your first commit
git commit -m "Initial commit: Add Aurora Landing website files and documentation"

# 4. Set the branch to main
git branch -M main

# 5. Link your local project to your new GitHub Repo
# (Replace 'siyamsenju-create' with your actual username if different)
git remote add origin https://github.com/siyamsenju-create/aurora-landing.git

# 6. Push your code up to GitHub!
git push -u origin main
