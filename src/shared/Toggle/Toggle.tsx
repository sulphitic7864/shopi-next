'use client';
import type { FC } from 'react';
import React from 'react';

export interface ToggleButtonProps {
  className?: string;
  name: string;
  id: string;
  label?: string;
  onChange?: (checked: boolean) => void;
  defaultChecked?: boolean;
}

const Toggle: FC<ToggleButtonProps> = ({
  className = '',
  name,
  id,
  label,
  onChange,
  defaultChecked = false,
}) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label htmlFor={id} className="flex items-center cursor-pointer">
        <div className="relative">
          <input
            type="checkbox"
            id={id}
            name={name}
            defaultChecked={defaultChecked}
            onChange={(e) => onChange?.(e.target.checked)}
            className="sr-only peer"
          />
          {/* Track */}
          <div className="w-11 h-6 bg-neutral-300 dark:bg-neutral-600 rounded-full shadow-inner transition-colors peer-checked:bg-primary" />
          {/* Thumb */}
          <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transform transition-transform peer-checked:translate-x-5" />
        </div>
        {label && <span className="ml-3 text-sm sm:text-base select-none">{label}</span>}
      </label>
    </div>
  );
};

export default Toggle;
