# AI Log
AI used: Claude. Newest entry at the bottom. The lines marked **TODO** are for the team to fill in with their own words before committing.

## Entry 1: Dec 3, 2026
- **User story:** US5: Level up (XP rules)
- **What I asked:** "Add the features here, also add a leveling feature."
- **What the AI suggested:** Calculate XP from the saved workouts (10 per set, 1 per 100 kg of volume, +40 per new personal record, +50 per training day) and turn it into a level with a rank title, instead of storing XP separately.
- **What I changed or rejected, and why:** TODO. The AI first used a faster level curve, and after testing with sample data (24 sessions reached Level 10) it slowed it down so Level 6 comes after 6 weeks. Write whether you agree with the XP values, and what you would change.
- **How I tested it:** AC5.1 passed with sample data. AC5.3 passes because XP is calculated from saved workouts every time.
- **What I learned:** TODO (for example: calculating a value from the data each time avoids it getting out of sync).

## Entry 2: Dec 3, 2026
- **User story:** US5: Level up (display and level-up message)
- **What I asked:** Same prompt as Entry 1.
- **What the AI suggested:** A level card with an XP bar on the dashboard, a bar for each muscle group, a "How do I earn XP?" dropdown, and a "LEVEL UP!" message when a save raises the level.
- **What I changed or rejected, and why:** TODO.
- **How I tested it:** AC5.1 and AC5.2 passed. I saved a 20-set workout and saw "LEVEL UP! You are now Level 3 – Rookie."
- **What I learned:** TODO.

## Entry 3: Dec 3, 2026
- **User story:** US4: See my progress
- **What I asked:** "Add all the gaps in my site, make it complete" (with the grading rubric).
- **What the AI suggested:** Move the progress chart onto the dashboard so the site stays within 5 pages, and make the Home page explain how the app works.
- **What I changed or rejected, and why:** TODO.
- **How I tested it:** AC4.1, AC4.2 and AC4.3 passed with sample data and with an empty browser.
- **What I learned:** TODO.

## Entry 4: Dec 3, 2026
- **User story:** All (UI/UX and accessibility)
- **What I asked:** Same prompt as Entry 3.
- **What the AI suggested:** A favicon (so the console has no 404 error), a skip link, `aria-current` on the current page link, page titles and a meta description, labelled controls, a footer, a message when JavaScript is off, and a layout that works on phones.
- **What I changed or rejected, and why:** TODO.
- **How I tested it:** I opened every page at phone width, and each page had one heading and no console errors.
- **What I learned:** TODO.

## Entry 5: Dec 3, 2026
- **User story:** US2: Edit or delete a workout (and the project structure)
- **What I asked:** "This repository is the template" (the course template with index.html, app.html, styles.css, script.js and the documents).
- **What the AI suggested:** Split the single-page app into 5 real pages that share `styles.css` and `script.js`. Each page declares `data-page`, and the edit button opens `log.html?edit=<id>` instead of switching views. It also filled in README, user stories and acceptance criteria.
- **What I changed or rejected, and why:** TODO. One bug the AI caught while testing: a function named `history` replaced the browser's built-in `history` object, so it was renamed `historyPage`.
- **How I tested it:** AC2.1 passed (Edit opens the log page with the entry loaded and "Workout updated." after saving). AC1.1, AC1.2 and AC1.3 passed.
- **What I learned:** TODO.
