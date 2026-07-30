# Accessibility Notes

## Custom Components vs shadcn/ui

I first implemented the Modal, Tabs, and Disclosure components manually using React and TypeScript.

After installing shadcn/ui and reviewing its generated Dialog and Tabs components, I noticed several accessibility and robustness features that my initial implementations needed to handle more carefully.

### 1. Focus Management

My custom modal required explicit focus management to move focus into the dialog when it opens and return focus to the trigger when it closes.

shadcn/ui handles this through Radix UI primitives and provides reliable focus management behavior.

### 2. Keyboard Interaction

My custom components required manual implementation of keyboard interactions such as Escape to close the modal and arrow-key navigation for tabs.

shadcn/ui provides these keyboard interactions through its underlying accessible primitives.

### 3. Focus Trapping

A modal must prevent keyboard focus from escaping into the page behind it while it is open.

The shadcn/ui Dialog implementation handles this behavior automatically, while a custom implementation requires careful focus-trap logic.

### Conclusion

Building the components manually helped me understand ARIA roles, keyboard interaction, focus management, and accessible component behavior. Reviewing shadcn/ui showed me how much accessibility behavior must be considered beyond the visual UI.