import React, { useState } from "react";

interface TextInputProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperInfo?: string;
  setJobDesc: (value: string) => void;
}

const TextInput: React.FC<TextInputProps> = ({
  label,
  helperInfo,
  setJobDesc,
  ...props
}) => {
  const [value, setValue] = useState("");
  const [showError, setShowError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setValue(val);
    setJobDesc(val);
    if (showError && val.length >= 100) {
      setShowError(false);
    }
  };

  const handleBlur = () => {
    if (value.length < 100) {
      setShowError(true);
    } else {
      setShowError(false);
    }
  };

  return (
    <div className="flex flex-col gap-1 relative">
      {label && (
        <label
          className="block text-sm font-medium text-gray-700 mb-2"
          htmlFor={props.id}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <textarea
          placeholder={helperInfo || "Enter job description here..."}
          className="px-3 py-2 pb-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition min-h-[120px] resize-y w-full"
          rows={6}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          {...props}
        />
        <span className="absolute bottom-2 right-3 text-xs text-gray-400 pointer-events-none bg-gray-100 bg-opacity-92 rounded p-1">
          {value.length} characters
        </span>
      </div>
      {showError && (
        <p className="mt-1 text-sm text-red-500">
          Please enter at least 100 characters.
        </p>
      )}
    </div>
  );
};

export default TextInput;
