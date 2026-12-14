import React from "react";

interface Option<T> {
  value: T;
  label: React.ReactNode;
}

interface Props<T> {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

const ChipGroup = <T extends string | number>({
  label,
  options,
  value,
  onChange,
}: Props<T>) => {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="chip-group" role="radiogroup" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={option.value === value}
            className={option.value === value ? "chip chip-active" : "chip"}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChipGroup;
