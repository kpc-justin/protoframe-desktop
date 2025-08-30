import React from "react";

interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  accentColor?: string;
  disabled?: boolean;
  className?: string;
}

const Toggle = ({
  checked = false,
  onChange,
  accentColor = "blue",
  disabled = false,
  className = "",
}: ToggleProps) => {
  // Get accent color classes for the toggle
  const getAccentColorClasses = () => {
    switch (accentColor) {
      case "blue":
        return "bg-blue-500 dark:bg-blue-600";
      case "purple":
        return "bg-purple-500 dark:bg-purple-600";
      case "green":
        return "bg-green-500 dark:bg-green-600";
      case "red":
        return "bg-red-500 dark:bg-red-600";
      case "yellow":
        return "bg-yellow-500 dark:bg-yellow-600";
      case "pink":
        return "bg-pink-500 dark:bg-pink-600";
      case "indigo":
        return "bg-indigo-500 dark:bg-indigo-600";
      case "gray":
        return "bg-gray-500 dark:bg-gray-600";
      default:
        return "bg-blue-500 dark:bg-blue-600";
    }
  };

  const accentClasses = getAccentColorClasses();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full transition-colors
        focus:outline-none focus:ring-2 focus:ring-offset-2
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${
          checked
            ? `${accentClasses} focus:ring-${accentColor}-500`
            : "bg-gray-200 dark:bg-gray-700 focus:ring-gray-500"
        }
        ${className}
      `}
    >
      <span
        className={`
          inline-block h-4 w-4 transform rounded-full bg-white transition-transform
          ${checked ? "translate-x-6" : "translate-x-1"}
        `}
      />
    </button>
  );
};

export default Toggle;
