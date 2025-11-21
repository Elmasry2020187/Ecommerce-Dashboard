import React, { useState } from "react";
import { Eye, EyeOff, Lock, AlertCircle } from "lucide-react";

export default function InputField({
  label = "",
  placeholder = "Enter ....",
  supportingText = "Supporting text",
  error = false,
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  const borderColor = error
    ? "border-red-500"
    : focused
    ? "border-primary-500 shadow-[0_0_0_2px_rgba(85,108,223,0.3)]"
    : "border-gray-300";

  const textColor = disabled ? "text-gray-400" : "text-gray-900";
  const iconColor = disabled ? "text-gray-400" : error ? "text-red-500" : "text-gray-500";

  return (
    <div className="w-full max-w-md space-y-1">
      {label && <label className={`text-sm font-medium ${textColor}`}>{label}</label>}

      <div
        className={`
          flex items-center gap-2 px-3 py-2 rounded-full border
          ${borderColor}
          ${disabled ? "bg-gray-100" : "bg-white"}
          transition-all
        `}
      >
        <Lock className={`w-4 h-4 ${iconColor}`} />

        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={` py-1
            flex-1 bg-transparent outline-none placeholder:text-gray-400 text-sm
            ${disabled ? "text-gray-400" : "text-black"}
          `}
        />

        {error && !disabled ? (
          <AlertCircle className="w-4 h-4 text-red-500" />
        ) : (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={disabled}
          >
            {showPassword ? (
              <EyeOff className={`w-4 h-4 ${iconColor}`} />
            ) : (
              <Eye className={`w-4 h-4 ${iconColor}`} />
            )}
          </button>
        )}
      </div>

      <p
        className={`
          text-xs ${error ? "text-red-500" : "text-gray-500"}
          ${disabled && "text-gray-400"}
        `}
      >
        {supportingText}
      </p>
    </div>
  );
}
InputField.displayName = "InputField";