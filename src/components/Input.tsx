import React from "react";

interface InputProps {
  label: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
}

function Input({
  label,
  type = "number",
  placeholder,
  value,
  onChange,
  icon,
}: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-medium">{label}</label>

      <div className="flex items-center gap-3 rounded-lg border p-3">
        {icon}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full outline-none"
        />
      </div>
    </div>
  );
}

export default Input;
