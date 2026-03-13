"use client";

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  label?: string;
}

export default function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <label
      className="flex items-center gap-3 cursor-pointer select-none"
      onClick={(e) => {
        e.preventDefault();
        onChange();
      }}
    >
      <span
        className={`w-[22px] h-[22px] shrink-0 rounded-[6px] border flex items-center justify-center transition-colors ${
          checked
            ? "bg-[#1a78f2] border-[#1a78f2]"
            : "bg-white border-black hover:border-[#1a78f2]"
        }`}
      >
        {checked && (
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path
              d="M1 5L5 9L13 1"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {label && (
        <span className="text-[#324054] text-base font-medium font-[family-name:var(--font-poppins)]">
          {label}
        </span>
      )}
    </label>
  );
}
