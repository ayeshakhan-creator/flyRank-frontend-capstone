# FE-10 — Accessibility and Performance Audit

## Overview

This audit was performed on the deployed Frontend AI Engineering capstone application using Lighthouse Mobile and WAVE.

The purpose of this audit was to evaluate and improve:

- Performance
- Accessibility
- Semantic HTML structure
- Keyboard usability
- Focus behavior
- Error handling
- AI-specific accessibility
- Streaming status announcements

The audit was performed against the deployed application, and the results were verified after the accessibility improvements.

---

## 1. Lighthouse Baseline Results

### Before Accessibility Fixes

The initial Lighthouse Mobile audit produced the following scores:

| Category | Score |
|---|---:|
| Performance | 96 |
| Accessibility | 98 |
| Best Practices | 100 |
| SEO | 100 |

### Baseline Screenshot

![Before Lighthouse Audit](./audit/Screenshot%202026-08-13%20164058.png)

The baseline already exceeded the FE-10 minimum requirements. The accessibility and semantic structure were reviewed further to identify issues that may not be fully represented by the Lighthouse score.

---

## 2. WAVE Accessibility Audit

The deployed application was also tested using WAVE.

### Initial WAVE Results

| WAVE Category | Result |
|---|---:|
| Errors | 1 |
| Contrast Errors | 0 |
| Alerts | 1 |
| Features | 0 |
| Structural Elements | 1 |
| ARIA | 0 |
| AIM Score | 8.8 / 10 |

### Findings

WAVE initially reported:

1. **Language missing or invalid**
2. **No page regions**
3. One structural heading item
4. No contrast errors
5. No ARIA errors

The application already had good color contrast and ARIA usage. The remaining document structure and landmark concerns were reviewed and addressed in the source code.

---

## 3. Accessibility Improvements

The following accessibility improvements were implemented and verified:

- Added a valid `lang="en"` attribute to the root HTML element.
- Added semantic page landmarks.
- Used a semantic `<main>` element for the primary application content.
- Used a semantic `<header>` element for the chat interface.
- Added accessible names to icon-only buttons.
- Added accessible labels to interactive controls.
- Added an accessible label to the website analysis input.
- Added keyboard-reachable controls throughout the primary chat flow.
- Added a keyboard-accessible Stop button during AI response streaming.
- Added `aria-live="polite"` to dynamic AI status messages.
- Added `role="alert"` to important error messages.
- Marked decorative icons with `aria-hidden="true"`.
- Preserved visible interactive controls and keyboard interaction.
- Automatically moved focus to the chat input when the chat window opens.

---

## 4. AI-Specific Accessibility

Because the application contains an AI-powered chat interface, dynamic content accessibility was specifically reviewed.

### Streaming Output

AI status messages use `aria-live="polite"` so assistive technologies can be informed when the application is processing or generating a response.

The following states provide live status information:

- Thinking...
- Generating response...
- Preparing analysis...
- Website analysis started

This helps users understand that the application is actively processing their request.

### Stop Control

During AI response streaming, the normal Send button is replaced by a keyboard-reachable **Stop** button.

The control provides:

- A visible Stop label
- Keyboard accessibility
- An accessible name using `aria-label="Stop AI response"`
- Direct access to the AI SDK `stop` action

This allows keyboard users to interrupt a response without requiring mouse interaction.

### Error States

Important application and analysis errors use `role="alert"` so assistive technologies can announce the failure.

Retry controls are also provided so users can recover from failed requests.

---

## 5. Keyboard Accessibility

The primary chat flow was reviewed using keyboard navigation.

The following controls are keyboard reachable:

- Open AI Website Analyzer
- Close chat
- Website analysis input
- Send message
- Stop AI response
- Retry failed response
- Retry analysis
- Example prompt

### Focus Behavior

When the chat interface opens, the website analysis input receives focus automatically.

This allows keyboard users to immediately begin entering a website URL without manually searching for the input field.

The primary interaction flow can therefore be completed without relying on a mouse.

---

## 6. Semantic Structure

The application structure was reviewed to provide meaningful page regions.

The layout uses:

- Root HTML document with `lang="en"`
- Semantic `<header>` for the chat header
- Semantic `<main>` for the primary chat content
- Heading elements for content hierarchy
- Proper buttons for interactive actions
- Form and input semantics for message submission

These changes improve the document structure for screen readers and other assistive technologies.

---

## 7. Lighthouse Final Results

### After Accessibility Fixes

After implementing and reviewing the accessibility improvements, the application was rebuilt and the deployed version was audited again using the Lighthouse Mobile preset.

The final scores were:

| Category | Score |
|---|---:|
| Performance | 96 |
| Accessibility | 98 |
| Best Practices | 100 |
| SEO | 100 |

### Final Screenshot

![After Lighthouse Audit](./audit/Screenshot%202026-08-13%20190711.png)

The final Lighthouse results remained above the FE-10 target after the accessibility changes.

---

## 8. Build Verification

The production build was verified using:

```bash
npm run build