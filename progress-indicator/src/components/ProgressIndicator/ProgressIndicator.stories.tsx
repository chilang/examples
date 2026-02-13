import type { Meta, StoryObj } from "@storybook/react";
import { ProgressIndicator } from "./ProgressIndicator";

const meta: Meta<typeof ProgressIndicator> = {
  title: "Components/ProgressIndicator",
  component: ProgressIndicator,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["shine", "fade", "dots", "typing", "spinner"],
      description: "The animation style to use",
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    text: {
      control: "text",
    },
    dark: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProgressIndicator>;

// =============================================================================
// Primary Variants - Recommended for chat/message threads
// =============================================================================

/**
 * The Shine variant is the recommended default. It creates a subtle shimmer
 * effect that sweeps across the text, similar to the "Planning Next Steps"
 * animation mentioned in the design requirements.
 */
export const Shine: Story = {
  args: {
    text: "Thinking",
    variant: "shine",
  },
};

/**
 * Shine variant with "Planning next steps" text - matches the existing
 * UI pattern for indicating ongoing work.
 */
export const PlanningNextSteps: Story = {
  args: {
    text: "Planning next steps",
    variant: "shine",
  },
};

/**
 * Fade variant provides a gentle opacity pulse. More subtle than shine,
 * good for less prominent indicators.
 */
export const Fade: Story = {
  args: {
    text: "Thinking",
    variant: "fade",
  },
};

// =============================================================================
// Alternative Variants
// =============================================================================

/**
 * Dots variant shows three pulsing dots. Can be used with or without text.
 * This is a minimal, unobtrusive indicator.
 */
export const Dots: Story = {
  args: {
    text: "",
    variant: "dots",
  },
};

/**
 * Dots with text label
 */
export const DotsWithText: Story = {
  args: {
    text: "Working",
    variant: "dots",
  },
};

/**
 * Typing variant adds an animated ellipsis after the text.
 */
export const Typing: Story = {
  args: {
    text: "Thinking",
    variant: "typing",
  },
};

/**
 * Spinner variant shows a small spinning indicator with optional text.
 */
export const Spinner: Story = {
  args: {
    text: "Processing",
    variant: "spinner",
  },
};

/**
 * Spinner without text - just the spinning indicator
 */
export const SpinnerOnly: Story = {
  args: {
    text: "",
    variant: "spinner",
  },
};

// =============================================================================
// Size Variations
// =============================================================================

/**
 * Small size - good for inline or compact UI areas
 */
export const SmallSize: Story = {
  args: {
    text: "Thinking",
    variant: "shine",
    size: "small",
  },
};

/**
 * Large size - for more prominent indicators
 */
export const LargeSize: Story = {
  args: {
    text: "Thinking",
    variant: "shine",
    size: "large",
  },
};

// =============================================================================
// Dark Mode
// =============================================================================

/**
 * Dark mode version of the shine indicator
 */
export const DarkMode: Story = {
  args: {
    text: "Thinking",
    variant: "shine",
    dark: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

/**
 * Dark mode with dots
 */
export const DarkModeDots: Story = {
  args: {
    text: "Working",
    variant: "dots",
    dark: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// =============================================================================
// In Context Examples - Simulating chat thread placement
// =============================================================================

/**
 * Shows how the indicator looks within a simulated message context
 */
export const InMessageContext: Story = {
  render: (args) => (
    <div
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        maxWidth: "600px",
      }}
    >
      {/* Previous message */}
      <div
        style={{
          padding: "12px 16px",
          backgroundColor: "#f3f4f6",
          borderRadius: "12px",
          marginBottom: "12px",
        }}
      >
        <div style={{ fontSize: "14px", color: "#111827" }}>
          Can you help me refactor this function to be more efficient?
        </div>
      </div>

      {/* Assistant response with indicator */}
      <div
        style={{
          padding: "12px 16px",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
        }}
      >
        <div
          style={{
            fontSize: "12px",
            color: "#6b7280",
            marginBottom: "8px",
            fontWeight: 500,
          }}
        >
          Assistant
        </div>
        <ProgressIndicator {...args} />
      </div>
    </div>
  ),
  args: {
    text: "Thinking",
    variant: "shine",
  },
};

/**
 * Shows the indicator in a dark themed message context
 */
export const InDarkMessageContext: Story = {
  render: (args) => (
    <div
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        maxWidth: "600px",
      }}
    >
      {/* Previous message */}
      <div
        style={{
          padding: "12px 16px",
          backgroundColor: "#374151",
          borderRadius: "12px",
          marginBottom: "12px",
        }}
      >
        <div style={{ fontSize: "14px", color: "#f9fafb" }}>
          Can you help me refactor this function to be more efficient?
        </div>
      </div>

      {/* Assistant response with indicator */}
      <div
        style={{
          padding: "12px 16px",
          backgroundColor: "#1f2937",
          borderRadius: "12px",
          border: "1px solid #374151",
        }}
      >
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            fontWeight: 500,
          }}
        >
          Assistant
        </div>
        <ProgressIndicator {...args} dark />
      </div>
    </div>
  ),
  args: {
    text: "Planning next steps",
    variant: "shine",
  },
  parameters: {
    backgrounds: { default: "chat-dark" },
  },
};

// =============================================================================
// All Variants Comparison
// =============================================================================

/**
 * Compare all variants side by side
 */
export const AllVariantsComparison: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Shine (Recommended)
        </div>
        <ProgressIndicator text="Thinking" variant="shine" />
      </div>

      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Fade
        </div>
        <ProgressIndicator text="Thinking" variant="fade" />
      </div>

      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Typing
        </div>
        <ProgressIndicator text="Thinking" variant="typing" />
      </div>

      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Dots (minimal)
        </div>
        <ProgressIndicator text="" variant="dots" />
      </div>

      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Dots with text
        </div>
        <ProgressIndicator text="Working" variant="dots" />
      </div>

      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Spinner
        </div>
        <ProgressIndicator text="Processing" variant="spinner" />
      </div>
    </div>
  ),
};

/**
 * Compare all sizes
 */
export const AllSizesComparison: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Small
        </div>
        <ProgressIndicator text="Thinking" variant="shine" size="small" />
      </div>

      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Medium (default)
        </div>
        <ProgressIndicator text="Thinking" variant="shine" size="medium" />
      </div>

      <div>
        <div
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            marginBottom: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Large
        </div>
        <ProgressIndicator text="Thinking" variant="shine" size="large" />
      </div>
    </div>
  ),
};
