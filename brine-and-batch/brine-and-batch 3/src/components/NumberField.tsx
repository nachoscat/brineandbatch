"use client";

import React, { useState } from "react";

interface NumberFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> {
  value: number;
  onValueChange: (value: number) => void;
}

/** Number input that can be cleared while typing (an empty box counts as 0). */
export default function NumberField({ value, onValueChange, ...rest }: NumberFieldProps) {
  const [text, setText] = useState(String(value));
  // Keep what was typed while it still matches; otherwise the value changed elsewhere.
  const shown = Number(text) === value ? text : String(value);

  return (
    <input
      {...rest}
      type="number"
      inputMode="decimal"
      value={shown}
      onChange={(e) => {
        const next = e.target.value.replace(/^0+(?=\d)/, "");
        setText(next);
        onValueChange(Math.max(0, Number(next)));
      }}
      onBlur={() => setText(String(value))}
    />
  );
}
