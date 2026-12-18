# Repository Guidelines

## Project Structure

GameYourGains is currently a browser prototype built with HTML, CSS, and JavaScript. Keep the three application files together so their relative links resolve.

- `index.html` defines the Spanish-language training screen and its element IDs.
- `styles.css` defines the card layout, spacing, and responsive width.
- `app.js` handles workout actions, completed-session counts, levels, and session history.

The workspace contains practice snapshots under `attachments/`. When assembling a local copy, use all three files from the same submission.

## Local Development

- `python3 -m http.server 8000 --bind 127.0.0.1` serves the files directly. Run it from the directory containing `index.html` and open `http://127.0.0.1:8000/`. On Windows, use `py` in place of `python3` if needed.
- `node --check app.js` checks JavaScript syntax when Node.js is available. Verify browser behavior separately.

## Coding Style

Use four spaces for JavaScript and CSS blocks. Match the surrounding HTML indentation. Prefer descriptive Spanish names for new identifiers, with camelCase in JavaScript and kebab-case for HTML IDs and CSS classes. Keep selectors consistent with their HTML IDs. Use `const` for bindings that stay fixed and `let` for counters or state that will be reassigned.

## Testing

Use browser DevTools for manual checks. Start with fresh site data in a private window. Start and finish two workouts, confirm one history entry per finish with `console.table(histsesiones)`, and check that the completed count survives a reload. For level changes, check the third and sixth completed workouts. For layout changes, try both narrow and wide viewports.

## Commits and Pull Requests

Use a short imperative subject such as `Show saved sessions after reload`. In a pull request, summarize the behavior change and list the browser checks you ran. Link the relevant task when available and include a screenshot for visible changes.

## Learning Workflow

Explain new concepts with a small example and let the learner implement the practice. Review the submitted code and verify the behavior before automating repeated work.
