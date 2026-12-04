# SetSmith
Build. Track. Progress. A simple workout tracker that logs your lifts, charts your progress and levels you up.

## Problem
- Gym-goers forget how much weight, how many sets and reps, and which exercises they did last time.
- Records end up in phone notes or in memory, so beginners and regular lifters can't tell whether they are actually improving.

## Target Users
- Beginner gym-goer – recently started lifting and needs an easy way to record weights, sets and reps.
- Regular gym-goer – trains consistently and wants to review past workouts and compare progress over time.

## Solution
SetSmith keeps every workout in one place in the browser, on a phone, tablet or computer, at the gym or at home. Users log exercises with weight, sets and reps, review and fix past entries, search an exercise library with form guides, and see stats, a progress chart and an XP level that rewards consistency. Data is saved in the browser (`localStorage`); no account or backend is needed.

## Main Feature
Log a workout (exercise, weight, sets, reps) and see it reflected in history, stats, the progress chart and your level.

## Pages
- Homepage (`index.html`): what SetSmith does, quick stats and how it works.
- App page (`app.html`): dashboard with level and XP, muscle-group levels, personal bests, recent workouts and the progress chart (the Progress link in the menu jumps to it).
- Log Workout page (`log.html`): build a session, review its summary and save; also used to edit an entry.
- History page (`history.html`): searchable list of past workouts by date, with edit and delete.
- Exercises page (`exercises.html`): search and filter 20 exercises by muscle group, with step-by-step guides and animated muscle highlights.

## Documents
- [User stories](user-story.md)
- [Acceptance criteria](acceptance-criteria.md)
- [AI log](ai-log.md)

## Tech
Plain HTML5, CSS3 and JavaScript. No frameworks. Run locally by opening `index.html`, or with `python3 -m http.server`.

## Team
- Jefferson E. Toribio – Developer
- Lorenz Ormichigos – Developer

## Live Link
Add your GitHub Pages link here once deployed https://bidamm.github.io/final-project-toribio/
