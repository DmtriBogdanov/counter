import * as React from "react";
import "./InputNumber.css"

type InputNumberPropsType = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  className?: string;
  isError?: boolean;
}

export const InputNumber = ({label, value, onChange, className, isError }:InputNumberPropsType) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value));
  }

  return (
    <label className={`input-number ${isError ? 'error' : ''}`}>
      {label}
      <input
        type="number"
        className={className ? className : "input-number"}
        value={value}
        onChange={handleChange}
      />
    </label>
  );
};

