import React from "react";
import { Check } from "lucide-react";

export interface SelectionOption {
  value: string;
  label: string;
  description: string;
}

interface SelectionProps {
  options: SelectionOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  accentColor: string;
  layout?: "grid" | "list";
  columns?: number;
}

const Selection = ({
  options,
  selectedValue,
  onSelect,
  accentColor,
  layout = "grid",
  columns = 2,
}: SelectionProps) => {
  // Get accent color classes based on selected accent
  const getAccentClasses = () => {
    switch (accentColor) {
      case "blue":
        return "border-blue-500 bg-blue-50 text-blue-900";
      case "purple":
        return "border-purple-500 bg-purple-50 text-purple-900";
      case "green":
        return "border-green-500 bg-green-50 text-green-900";
      case "red":
        return "border-red-500 bg-red-50 text-red-900";
      case "yellow":
        return "border-yellow-500 bg-yellow-50 text-yellow-900";
      case "pink":
        return "border-pink-500 bg-pink-50 text-pink-900";
      case "indigo":
        return "border-indigo-500 bg-indigo-50 text-indigo-900";
      case "gray":
        return "border-gray-500 bg-gray-50 text-gray-900";
      default:
        return "border-blue-500 bg-blue-50 text-blue-900";
    }
  };

  const getCheckIconColor = () => {
    switch (accentColor) {
      case "blue":
        return "text-blue-500";
      case "purple":
        return "text-purple-500";
      case "green":
        return "text-green-500";
      case "red":
        return "text-red-500";
      case "yellow":
        return "text-yellow-500";
      case "pink":
        return "text-pink-500";
      case "indigo":
        return "text-indigo-500";
      case "gray":
        return "text-gray-500";
      default:
        return "text-blue-500";
    }
  };

  const gridClasses =
    layout === "grid"
      ? `grid grid-cols-1 md:grid-cols-${columns} gap-3`
      : "space-y-3";

  return (
    <div className={gridClasses}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onSelect(option.value)}
          className={`w-full p-4 border rounded-lg text-left transition-colors ${
            selectedValue === option.value
              ? `${getAccentClasses()}`
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{option.label}</div>
              <div className="text-sm text-muted-foreground">
                {option.description}
              </div>
            </div>
            {selectedValue === option.value && (
              <Check className={`h-5 w-5 ${getCheckIconColor()}`} />
            )}
          </div>
        </button>
      ))}
    </div>
  );
};

export default Selection;
