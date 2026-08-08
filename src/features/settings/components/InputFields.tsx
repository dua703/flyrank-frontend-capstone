import type { FieldError, UseFormRegister } from "react-hook-form";
import { FormField, getFieldAriaProps } from "./FormField";
import type { SettingsFormValues } from "../settingsSchema";

type TextInputFieldProps = {
  id: keyof SettingsFormValues;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
  error?: FieldError;
  register: UseFormRegister<SettingsFormValues>;
};

export function TextInputField({
  id,
  label,
  type = "text",
  autoComplete,
  error,
  register,
}: TextInputFieldProps) {
  return (
    <FormField id={id} label={label} error={error?.message}>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        {...getFieldAriaProps(id, error?.message)}
        {...register(id)}
      />
    </FormField>
  );
}

type SelectFieldProps = {
  id: keyof SettingsFormValues;
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  error?: FieldError;
  register: UseFormRegister<SettingsFormValues>;
};

export function SelectField({
  id,
  label,
  options,
  error,
  register,
}: SelectFieldProps) {
  return (
    <FormField id={id} label={label} error={error?.message}>
      <select id={id} {...getFieldAriaProps(id, error?.message)} {...register(id)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
