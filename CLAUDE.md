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
