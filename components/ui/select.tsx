import React, { forwardRef } from "react";
import { ChevronDown } from "lucide-react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  accentColor?: string;
  children: React.ReactNode;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, accentColor = "blue", children, ...props }, ref) => {
    // Get accent color classes for focus states
    const getAccentColorClasses = () => {
      switch (accentColor) {
        case "blue":
          return "focus:ring-blue-500 focus:border-blue-500";
        case "purple":
          return "focus:ring-purple-500 focus:border-purple-500";
        case "green":
          return "focus:ring-green-500 focus:border-green-500";
        case "red":
          return "focus:ring-red-500 focus:border-red-500";
        case "yellow":
          return "focus:ring-yellow-500 focus:border-yellow-500";
        case "pink":
          return "focus:ring-pink-500 focus:border-pink-500";
        case "indigo":
          return "focus:ring-indigo-500 focus:border-indigo-500";
        case "gray":
          return "focus:ring-gray-500 focus:border-gray-500";
        default:
          return "focus:ring-blue-500 focus:border-blue-500";
      }
    };

    const accentClasses = getAccentColorClasses();

    return (
      <div className="relative">
        <select
          ref={ref}
          className={`
            w-full px-3 py-2 
            bg-white dark:bg-gray-800
            border border-gray-300 dark:border-gray-600
            text-gray-900 dark:text-gray-100
            placeholder-gray-500 dark:placeholder-gray-400
            rounded-lg
            appearance-none
            focus:outline-none focus:ring-2 focus:ring-offset-2
            ${accentClasses}
            ${className || ""}
          `}
          {...props}
        >
          {children}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <ChevronDown className="h-4 w-4 text-gray-400 dark:text-gray-500" />
        </div>
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;
