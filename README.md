# Matthew Titus — Portfolio Website

A responsive, two-page portfolio built with plain HTML, CSS and JavaScript. It is suitable for GitHub Pages and does not require a build step, framework or database.

## Files

- `index.html` — home, introduction, qualifications, skills and contact
- `projects.html` — project portfolio with category filters
- `site-data.js` — **the main file to edit** when adding or changing information
- `styles.css` — colours, layout and responsive styling
- `script.js` — renders the information from `site-data.js`

## Update your information

Open `site-data.js` in a text editor.

- Change `email` to your real professional email address.
- Edit `intro` and `about` to suit the roles you are targeting.
- Add qualifications by copying an object inside `credentials`.
- Add skills to the `toolkit` groups.
- Add projects by copying an object inside `projects`.
- Add a public project URL in `link` when you have one. Leave it as `""` if you do not.

Keep descriptions accurate. For example, use "certified" only for a qualification you have actually been awarded. The SC-900 entry is currently worded as "Completed" so it does not imply a certification unless you hold the credential.

## Add a new project

Copy this structure into the `projects` array in `site-data.js`:

```js
{
  title: "Your project name",
  category: "Cybersecurity",
  type: "Lab · Research · Application",
  description: "Explain the problem, what you did, and the result.",
  skills: ["Python", "Linux"],
  status: "Completed",
  link: "https://github.com/yourusername/project"
}
```

Use an existing category or add a new one. The project filter categories are generated automatically from the data.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `matthewctitus.github.io`.
2. Upload all five website files to the repository's root.
3. Open the repository's **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

You can edit `site-data.js` later to expand your portfolio without changing the page layout.
