import React from "react";
import styles from "./ProgressIndicator.module.css";

export type ProgressVariant = "shine" | "fade" | "dots" | "typing" | "spinner";
export type ProgressSize = "small" | "medium" | "large";

export interface ProgressIndicatorProps {
  /**
   * The text to display (not used for "dots" variant)
   */
  text?: string;
  /**
   * The animation variant to use
   * - shine: Shimmer effect sweeping across text (recommended for "Thinking", "Planning")
   * - fade: Gentle opacity pulse
   * - dots: Three pulsing dots (minimal)
   * - typing: Animated ellipsis after text
   * - spinner: Small spinning indicator with optional text
   */
  variant?: ProgressVariant;
  /**
   * Size of the indicator
   */
  size?: ProgressSize;
  /**
   * Whether to use dark mode styling
   */
  dark?: boolean;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * ProgressIndicator - A subtle progress indicator for chat/message threads
 *
 * Use this component to show that work is in progress without being distracting.
 * The animations are designed to be subtle and match the conversation aesthetic.
 */
export function ProgressIndicator({
  text = "Thinking",
  variant = "shine",
  size = "medium",
  dark = false,
  className = "",
}: ProgressIndicatorProps) {
  const containerClasses = [
    styles.container,
    styles[size],
    dark ? styles.dark : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (variant === "dots") {
    return (
      <div className={containerClasses}>
        {text && <span>{text}</span>}
        <div className={styles.dotsContainer}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
      </div>
    );
  }

  if (variant === "spinner") {
    return (
      <div className={containerClasses}>
        <div className={styles.spinner} />
        {text && <span>{text}</span>}
      </div>
    );
  }

  const textClasses = {
    shine: styles.shineText,
    fade: styles.fadeText,
    typing: styles.typingText,
  };

  return (
    <div className={containerClasses}>
      <span className={textClasses[variant]}>{text}</span>
    </div>
  );
}

export default ProgressIndicator;
