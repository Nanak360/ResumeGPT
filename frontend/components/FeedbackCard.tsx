"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeedbackCardProps {
  title: string;
  items?: string[];
  icon: LucideIcon;
  color: "success" | "warning" | "primary" | "danger";
}

const colorClasses = {
  success: {
    icon: "text-success-600",
    bg: "bg-success-50",
    border: "border-success-200",
  },
  warning: {
    icon: "text-warning-600",
    bg: "bg-warning-50",
    border: "border-warning-200",
  },
  primary: {
    icon: "text-primary-600",
    bg: "bg-primary-50",
    border: "border-primary-200",
  },
  danger: {
    icon: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
  },
};

export default function FeedbackCard({
  title,
  items,
  icon: Icon,
  color,
}: FeedbackCardProps) {
  const colors = colorClasses[color];
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <div className={cn("card border-l-4", colors.border)}>
      <div className="flex items-center mb-4">
        <div
          className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center mr-3",
            colors.bg
          )}
        >
          <Icon className={cn("w-5 h-5", colors.icon)} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      {safeItems.length > 0 ? (
        <ul className="space-y-3">
          {safeItems.map((item, index) => (
            <li key={index} className="flex items-start">
              <div
                className={cn(
                  "w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0",
                  colors.icon.replace("text-", "bg-")
                )}
              ></div>
              <span className="text-gray-700 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 italic">No items to display</p>
      )}
    </div>
  );
}
