import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckboxField, RadioGroupField } from "./components/ChoiceFields";
import { SelectField, TextInputField } from "./components/InputFields";
import { FormSection } from "./components/FormSection";
import {
  defaultSettingsValues,
  settingsSchema,
  themeOptions,
  timezoneOptions,
  type SettingsFormValues,
} from "./settingsSchema";

type SettingsFormProps = {
  initialValues?: Partial<SettingsFormValues>;
  onSubmit: (values: SettingsFormValues) => void | Promise<void>;
};

export function SettingsForm({ initialValues, onSubmit }: SettingsFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty, isSubmitSuccessful },
    reset,
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { ...defaultSettingsValues, ...initialValues },
    mode: "onBlur",
  });

  return (
    <form
      className="settings-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <header className="settings-form__header">
        <h1>Settings</h1>
        <p>Manage your profile and notification preferences.</p>
      </header>

      <FormSection title="Profile">
        <TextInputField
          id="displayName"
          label="Display name"
          autoComplete="name"
          error={errors.displayName}
          register={register}
        />

        <TextInputField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          register={register}
        />

        <SelectField
          id="timezone"
          label="Timezone"
          options={timezoneOptions}
          error={errors.timezone}
          register={register}
        />
      </FormSection>

      <FormSection title="Appearance">
        <RadioGroupField
          legend="Theme"
          name="theme"
          options={themeOptions}
          error={errors.theme}
          register={register}
        />
      </FormSection>

      <FormSection title="Notifications">
        <CheckboxField
          name="emailNotifications"
          label="Email me about account activity"
          register={register}
        />

        <CheckboxField
          name="weeklyDigest"
          label="Send a weekly product digest"
          register={register}
        />
      </FormSection>

      {isSubmitSuccessful && (
        <p className="settings-form__success" role="status">
          Settings saved successfully.
        </p>
      )}

      <div className="settings-form__actions">
        <button
          type="button"
          disabled={!isDirty || isSubmitting}
          onClick={() => reset()}
        >
          Reset
        </button>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save settings"}
        </button>
      </div>
    </form>
  );
}
