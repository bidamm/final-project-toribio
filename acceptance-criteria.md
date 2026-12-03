# Acceptance Criteria

### Feature: Workout Logging
US1: Log a workout
- AC1.1: Given I choose an exercise and enter a valid weight, sets and reps, when I click "Add to session" then "Save workout", then I see "Workout saved." and the entry appears on the History page.
- AC1.2: Given a field is empty or out of range (for example 0 sets), when I click "Add to session", then I see a message naming what to fix and nothing is added.
- AC1.3: Given my session has no exercises, when I click "Save workout", then I see "Add at least one exercise to the session before saving."

US2: Edit or delete a workout
- AC2.1: Given I am on the History page, when I click "Edit" on an entry, then the Log Workout page opens with that entry filled in, and after saving I see "Workout updated."
- AC2.2: Given I click "Delete", when the button changes to "Confirm?" and I click it again, then the entry disappears; if I do not confirm, nothing is deleted.
- AC2.3: Given I search History for a name with no match, when the list updates, then I see "No workouts match your search."

### Feature: Exercise Library
US3: Search and learn exercises
- AC3.1: Given I am on the Exercises page, when I type in the search box, then only matching exercises are shown, or "No exercises match your search." if none.
- AC3.2: Given I click a muscle-group button, when the list updates, then only that group is shown, and "All categories" shows everything again.
- AC3.3: Given I click "View guide & form details", when it opens, then I see numbered steps and an animation with primary and secondary muscles highlighted.

### Feature: Progress Tracking
US4: See my progress
- AC4.1: Given I have saved workouts, when I open the App page, then I see total workouts, total volume in kg and number of personal records.
- AC4.2: Given I picked an exercise logged on two or more days, when I view the progress chart, then it plots the top weight for each day.
- AC4.3: Given I have no workouts, when I open the App page, then I see "No workouts yet" with buttons to log a workout or load sample data.

US5: Level up
- AC5.1: Given I have logged workouts, when I open the App page, then I see my level, rank title, XP bar and a level for each muscle group.
- AC5.2: Given a save raises my level, when the workout is saved, then the message includes "LEVEL UP!" with the new level.
- AC5.3: Given I delete workouts, when I reopen the App page, then my XP and level are lower to match the remaining records.
