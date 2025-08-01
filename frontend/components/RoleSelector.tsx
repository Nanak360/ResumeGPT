"use client";

import { useState } from "react";
import { Target, ChevronDown } from "lucide-react";

interface RoleSelectorProps {
  onRoleSelect: (role: string) => void;
  selectedRole: string;
}

const predefinedRoles = [
  "Software Engineer at Google",
  "Data Scientist at Meta",
  "Frontend Developer at Netflix",
  "Backend Engineer at Amazon",
  "Product Manager at Apple",
  "DevOps Engineer at Microsoft",
  "Machine Learning Engineer at OpenAI",
  "Full Stack Developer at Uber",
  "Mobile Developer at Instagram",
  "Cloud Architect at AWS",
  "UI/UX Designer at Figma",
  "Security Engineer at Palantir",
  "Data Engineer at Snowflake",
  "Site Reliability Engineer at Google",
  "Technical Lead at Spotify",
];

export default function RoleSelector({
  onRoleSelect,
  selectedRole,
}: RoleSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customRole, setCustomRole] = useState("");
  const [isCustom, setIsCustom] = useState(false);

  const handleRoleSelect = (role: string) => {
    if (role === "custom") {
      setIsCustom(true);
      onRoleSelect("");
    } else {
      onRoleSelect(role);
      setIsCustom(false);
      setCustomRole("");
    }
    setIsOpen(false);
  };

  const handleCustomRoleChange = (value: string) => {
    setCustomRole(value);
    onRoleSelect(value);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Target Job Role *
      </label>

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full input-field flex items-center justify-between cursor-pointer"
        >
          <span className={selectedRole ? "text-gray-900" : "text-gray-500"}>
            {selectedRole || "Select or enter your target role"}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            <div className="p-2">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide px-3 py-2">
                Popular Roles
              </div>

              {predefinedRoles.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSelect(role)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                >
                  {role}
                </button>
              ))}

              <div className="border-t border-gray-200 my-2"></div>

              <button
                type="button"
                onClick={() => handleRoleSelect("custom")}
                className="w-full text-left px-3 py-2 text-sm text-primary-600 hover:bg-primary-50 rounded-md transition-colors font-medium"
              >
                + Enter custom role
              </button>
            </div>
          </div>
        )}
      </div>

      {isCustom && (
        <div className="mt-3">
          <input
            type="text"
            value={customRole}
            onChange={(e) => handleCustomRoleChange(e.target.value)}
            placeholder="e.g., Senior React Developer at Startup Inc."
            className="input-field"
            required
          />
          <p className="mt-1 text-sm text-gray-500">
            Be specific about the role and company for better analysis
          </p>
        </div>
      )}

      <p className="mt-2 text-sm text-gray-500">
        Specify your target role for personalized feedback and suggestions
      </p>
    </div>
  );
}
