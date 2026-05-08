# getSorted. — Holding Page

A coming-soon page to collect email addresses for Mailchimp.
Built with plain HTML, CSS, and JavaScript — no frameworks, no build tools, nothing to install.

---

## Project structure

```
getsorted-site/
├── index.html          Main page
├── style.css           All styles
├── main.js             Form behaviour
├── assets/
│   ├── fonts/          Glacial Indifference goes here
│   └── logo/           Logo PNGs go here
└── README.md           This file
```

---

## Step 1 — Add your font files

1. Find your Glacial Indifference files (you should have `.otf` files)
2. Drop them into `assets/fonts/`
3. Name them exactly:
   - `GlacialIndifference-Regular.otf`
   - `GlacialIndifference-Bold.otf`

The CSS already references these paths. Once the files are there, the font loads automatically.

If you have `.woff2` versions instead, those work too — the CSS handles both formats.

---

## Step 2 — Add your logo

1. Export your logo from Canva:
   - Dark wordmark (getSorted. on a **transparent background**)
   - PNG format, at least 400px wide, ideally 2x (800px) for retina screens
2. Drop it into `assets/logo/`
3. Name it `getsorted-wordmark.png`
4. Open `index.html` and find the `<!-- LOGO -->` comment block
5. Replace the `.logo` div with:

```html
<img src="assets/logo/getsorted-wordmark.png" alt="getSorted." class="logo-img" />
```

6. In `style.css`, uncomment the `.logo-img` block and remove or comment out the `.logo` text block above it.

---

## Step 3 — Connect Mailchimp

1. Log into Mailchimp
2. Go to **Audience → Signup forms → Embedded forms**
3. Select **Unstyled** form
4. Copy the `action` URL from the generated code — it looks like:
   `https://xxxxx.us1.list-manage.com/subscribe/post?u=xxxxx&id=xxxxx`
5. Open `index.html` and find the `<form>` tag
6. Replace `action="#"` with your Mailchimp URL
7. Open `main.js` and uncomment the `form.submit();` line, then delete the placeholder `showSuccess()` line below it

That's it. The form will submit to Mailchimp and open a confirmation in a new tab, while showing the success message on the page.

---

## Step 4 — Update your details

In `index.html`:
- Replace `hello@getsorted.co.za` with your actual email address
- Update the copyright year if needed
- Update the `og:url` meta tag with your real domain once you have it

---

## Step 5 — Deploy to Vercel via GitHub

### 5a — Push to GitHub

1. Open Terminal (Mac) or Command Prompt (Windows)
2. Install Git if you don't have it: https://git-scm.com
3. Navigate to the project folder:

```bash
cd path/to/getsorted-site
```

4. Initialise Git and push:

```bash
git init
git add .
git commit -m "Initial commit"
```

5. Go to https://github.com and create a new repository called `getsorted-site`
6. Follow GitHub's instructions to push your local repo to it (they show you the exact commands)

### 5b — Deploy on Vercel

1. Go to https://vercel.com and sign up (free) with your GitHub account
2. Click **Add New → Project**
3. Import your `getsorted-site` repository
4. Leave all settings as default — Vercel detects plain HTML automatically
5. Click **Deploy**

Your site will be live at a `vercel.app` URL within about 30 seconds.

---

## Step 6 — Connect your custom domain

1. In Vercel, go to your project → **Settings → Domains**
2. Add your domain (e.g. `getsorted.co.za`)
3. Vercel will give you DNS records to add
4. Log into your domain registrar (wherever you bought the domain)
5. Add the DNS records Vercel provides — usually an **A record** and a **CNAME**
6. Wait up to 24 hours for DNS to propagate (usually much faster)

Vercel handles SSL (the padlock) automatically at no extra cost.

---

## Making updates later

Whenever you want to change something on the site:
1. Edit the files locally
2. Run these commands in Terminal from the project folder:

```bash
git add .
git commit -m "describe what you changed"
git push
```

Vercel picks up the push automatically and redeploys in about 30 seconds. No manual steps.

---

## Questions?

If anything here isn't clear, just ask. The whole setup is intentionally simple — no build tools, no Node.js, nothing to install locally beyond Git.
