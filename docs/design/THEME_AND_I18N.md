# Theme and Internationalization

Use this when the product supports themes or multiple languages.

## Theme

Recommended theme modes:

- Light
- Dark
- System preference

The selected theme should persist after refresh.

## Theme Tokens

Use tokens for:

- Background
- Surface
- Card
- Border
- Text primary
- Text secondary
- Primary action
- Success
- Warning
- Error
- Info
- Disabled
- Focus
- Chart colors

Do not hardcode random colors inside components.

## Light Mode

Light mode should feel:

- Clean
- Spacious
- Professional
- Easy to read

Avoid pure white layouts with no hierarchy.

## Dark Mode

Dark mode should feel:

- Calm
- Premium
- Focused
- Easy to read

Avoid neon, excessive glow, and low contrast.

## Internationalization

If the project supports multiple languages, all user-facing text should use translation keys.

Good:

```ts
t("dashboard.title")
```

Avoid:

```ts
"Dashboard"
```

## Text Coverage

Translate:

- Page titles
- Navigation labels
- Buttons
- Table headers
- Form labels
- Tooltips
- Empty states
- Error states
- Loading text
- Modal copy
- Confirmation messages

## Layout Checks

Check that text fits in:

- Sidebar
- Buttons
- Tabs
- Cards
- Tables
- Tooltips
- Modals
