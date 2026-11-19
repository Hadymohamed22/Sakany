"use client";
import InputField from "@/shared/components/input-field";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { cn } from "cn";
import Link from "next/link";
import { useState } from "react";

type ModeType = "student" | "trader";

export default function LoginForm() {
  // States
  const [mode, setMode] = useState<ModeType>("student");

  return (
    <form className="space-y-5 md:w-5/6 mx-auto mt-8">
      {/* Login As */}

      <RadioGroup
        value={mode}
        onValueChange={(v) => setMode(v as ModeType)}
        className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-muted/40 p-1"
      >
        {/* Student Field */}
        <Field
          orientation="horizontal"
          className={cn(
            "justify-center rounded-xl border-0 text-center transition",
            mode === "student" && "bg-white shadow-sm",
          )}
        >
          <RadioGroupItem
            value="student"
            id="login-student"
            className="sr-only hidden"
          />
          <FieldContent>
            <FieldLabel
              htmlFor="login-student"
              className="cursor-pointer text-base font-bold w-full h-full p-3 justify-center"
            >
              طالب
            </FieldLabel>
          </FieldContent>
        </Field>

        <Field
          orientation="horizontal"
          className={cn(
            "justify-center rounded-xl border-0 text-center transition",
            mode === "trader" && "bg-white shadow-sm",
          )}
        >
          <RadioGroupItem
            value="trader"
            id="login-trader"
            className="sr-only hidden"
          />
          <FieldContent>
            <FieldLabel
              htmlFor="login-trader"
              className="cursor-pointer text-base font-bold w-full h-full p-3 justify-center"
            >
              تاجر / ثمثار
            </FieldLabel>
          </FieldContent>
        </Field>
      </RadioGroup>

      {/* Email */}
      <InputField>
        <Label htmlFor="university_email">البريد الإلكترونى</Label>
        <Input placeholder="mns234_sm@std.mans.edu.eg" id="university_email" />
      </InputField>

      {/* Password */}
      <InputField>
        <div className="input-header flex items-center justify-between">
          <Label htmlFor="password">كلمة السر</Label>
          <Link
            href={"/auth/forget-password"}
            className="text-xs font-bold text-custom-primary"
          >
            نسيت كلمة المرور ؟
          </Link>
        </div>
        <Input placeholder="••••••••" id="password" type="password" />
      </InputField>

      <Button className={"w-full"}>تسجيل الدخول</Button>
    </form>
  );
}
