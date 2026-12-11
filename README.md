# PCB 3043C General Ecology: interactive textbook

Static site (no build step). Open `index.html` to preview locally.

## Publish on GitHub Pages
1. Create a repository and upload everything in this folder (keep the folder structure and the `.nojekyll` file).
2. Repository Settings > Pages > Deploy from a branch > `main` / root.
3. The site appears at `https://<user>.github.io/<repo>/`.

## Contents
- `index.html` course home, `modules/` one page per module and per practice exam
- `assets/files/` handouts, images, podcast audio; `assets/css`, `assets/js`
- Student progress (sections marked complete) is stored only in each student's own browser.

## Interactive activities

Worksheets, labs, team-based applications, reflections and discussions are rebuilt as interactive activities (assets/js/act.js engine plus one file per activity in assets/js/acts/). Each gives try-first feedback, model answers with key-idea checklists, unlimited retries, and a "Save my work" download. Student work is stored only in the browser (localStorage). Nothing is graded or sent anywhere.

To edit an activity, change its file in assets/js/acts/ (plain JavaScript data: questions, answers, hints, model answers). To rebuild from a Canvas export, see build.py and activities_cfg.py.
