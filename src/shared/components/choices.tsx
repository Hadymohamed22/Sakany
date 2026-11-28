"use client";

import { cn } from "cn";
import { Field, FieldContent, FieldLabel } from "./ui/field";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { useState } from "react";

type Choice<T extends string> = {
  key: string;
  value: T;
  label: string;
};

type Props<T extends string> = {
  choices: Choice<T>[];
  defaultValue?: T;
};

export default function Choices<const T extends string>({
  choices,
  defaultValue,
}: Props<T>) {
  // States
  const [mode, setMode] = useState<T>(defaultValue ?? choices[0].value);

  return (
    <RadioGroup
      value={mode}
      onValueChange={(v) => setMode(v)}
      className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-muted/40 p-1"
    >
      {choices.map((e) => (
        <Field
          key={e.key}
          orientation="horizontal"
          className={cn(
            "justify-center rounded-xl border-0 text-center transition",
            mode === e.value && "bg-white shadow-sm",
          )}
        >
          <RadioGroupItem
            value={e.value}
            id={e.key}
            className="sr-only hidden"
          />
          <FieldContent>
            <FieldLabel
              htmlFor={e.key}
              className="cursor-pointer text-base font-bold w-full h-full p-3 justify-center"
            >
              {e.label}
            </FieldLabel>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  );
}
