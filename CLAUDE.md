# flyRank Frontend Capstone

## Tech Stack

- **HTML** — Structure and semantic markup
- **CSS** — Styling and layout
- **JavaScript** — Client-side logic and interactivity
- **Node.js** — Development tooling and local server

## Coding Conventions

- Use clean and readable code
- Use ES6 syntax (`const`/`let`, arrow functions, template literals, destructuring, modules)
- Use meaningful variable names
- Keep files organized
- Follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages

### Conventional Commits Format

```
<type>(<optional scope>): <description>
```

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:

- `feat: add flight search form`
- `fix: correct date picker validation`
- `docs: update README setup instructions`

## Project Structure

Organize files by responsibility:

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
└── package.json
```

## General Guidelines

- Prefer semantic HTML elements over generic `div` wrappers
- Keep CSS modular; avoid overly specific selectors
- Separate concerns: HTML for structure, CSS for presentation, JavaScript for behavior
- Do not commit secrets or environment files (`.env`)






## Project Rules Learned (Week 2)

### Form Development
- Use a consistent validation approach for all forms.
- Display inline validation errors for required fields.
- Use semantic HTML and properly associated labels for accessibility.

### Code Quality
- Run lint, build, and tests before considering any feature complete.
- Keep components and functions small, reusable, and easy to maintain.

### AI Workflow
- Start with a clear implementation plan before generating code.
- Verify AI-generated code instead of accepting it without review.
- Fix all test failures and lint issues before committing changes.
