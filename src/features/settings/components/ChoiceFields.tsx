import type { FieldError, UseFormRegister } from "react-hook-form";
import type { SettingsFormValues } from "../settingsSchema";

type RadioGroupFieldProps = {
  legend: string;
  name: keyof SettingsFormValues;
  options: ReadonlyArray<{ value: string; label: string }>;
  error?: FieldError;
  register: UseFormRegister<SettingsFormValues>;
};

export function RadioGroupField({
  legend,
  name,
  options,
  error,
  register,
}: RadioGroupFieldProps) {
  return (
    <fieldset className="field">
      <legend>{legend}</legend>
      <div className="radio-group">
        {options.map((option) => (
          <label key={option.value} className="radio-option">
            <input type="radio" value={option.value} {...register(name)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="field__error" role="alert">
          {error.message}
        </p>
      )}
    </fieldset>
  );
}

type CheckboxFieldProps = {
  name: keyof SettingsFormValues;
  label: string;
  register: UseFormRegister<SettingsFormValues>;
};

export function CheckboxField({ name, label, register }: CheckboxFieldProps) {
  return (
    <label className="checkbox-option">
      <input type="checkbox" {...register(name)} />
      <span>{label}</span>
    </label>
  );
}
