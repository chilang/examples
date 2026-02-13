# Progress Indicator Component

A subtle progress indicator component for chat/message thread UIs. Features multiple animation variants designed to be unobtrusive while clearly indicating that work is in progress.

## Variants

| Variant | Description | Best for |
|---------|-------------|----------|
| `shine` | Shimmer effect sweeping across text | Default, "Thinking", "Planning next steps" |
| `fade` | Gentle opacity pulse | Subtle, less prominent indicators |
| `dots` | Three pulsing dots | Minimal, inline indicators |
| `typing` | Animated ellipsis after text | Classic typing indicator |
| `spinner` | Small spinning circle with optional text | Processing states |

## Usage

```tsx
import { ProgressIndicator } from './components/ProgressIndicator';

// Recommended: Shine animation (matches "Planning Next Steps" style)
<ProgressIndicator text="Thinking" variant="shine" />

// Minimal dots
<ProgressIndicator variant="dots" />

// With custom text
<ProgressIndicator text="Planning next steps" variant="shine" />

// Dark mode
<ProgressIndicator text="Thinking" variant="shine" dark />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | `"Thinking"` | Text to display |
| `variant` | `"shine" \| "fade" \| "dots" \| "typing" \| "spinner"` | `"shine"` | Animation style |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Component size |
| `dark` | `boolean` | `false` | Enable dark mode styling |
| `className` | `string` | `""` | Additional CSS class |

## Running Storybook

```bash
cd progress-indicator
npm install
npm run storybook
```

Then open http://localhost:6006 to explore all variants and examples.

## Design Notes

- The **shine** variant is recommended as the default - it matches the existing "Planning Next Steps" animation style
- Animations are intentionally subtle to avoid distracting from the conversation
- Colors use CSS variables for easy theming
- Dark mode is supported via the `dark` prop or `prefers-color-scheme` media query
