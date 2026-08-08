import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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

      <section className="settings-form__section">
        <h2>Profile</h2>

        <div className="field">
          <label htmlFor="displayName">Display name</label>
          <input
            id="displayName"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={
              errors.displayName ? "displayName-error" : undefined
            }
            {...register("displayName")}
          />
          {errors.displayName && (
            <p id="displayName-error" className="field__error" role="alert">
              {errors.displayName.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="field__error" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="timezone">Timezone</label>
          <select
            id="timezone"
            aria-invalid={Boolean(errors.timezone)}
            aria-describedby={errors.timezone ? "timezone-error" : undefined}
            {...register("timezone")}
          >
            {timezoneOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.timezone && (
            <p id="timezone-error" className="field__error" role="alert">
              {errors.timezone.message}
            </p>
          )}
        </div>
      </section>

      <section className="settings-form__section">
        <h2>Appearance</h2>

        <fieldset className="field">
          <legend>Theme</legend>
          <div className="radio-group">
            {themeOptions.map((option) => (
              <label key={option.value} className="radio-option">
                <input type="radio" value={option.value} {...register("theme")} />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {errors.theme && (
            <p className="field__error" role="alert">
              {errors.theme.message}
            </p>
          )}
        </fieldset>
      </section>

      <section className="settings-form__section">
        <h2>Notifications</h2>

        <label className="checkbox-option">
          <input type="checkbox" {...register("emailNotifications")} />
          <span>Email me about account activity</span>
        </label>

        <label className="checkbox-option">
          <input type="checkbox" {...register("weeklyDigest")} />
          <span>Send a weekly product digest</span>
        </label>
      </section>

      {isSubmitSuccessful && (
        <p className="settings-form__success" role="status">
          Settings saved successfully.
        </p>
      )}

      <div className="settings-form__actions">
        <button type="button" disabled={!isDirty || isSubmitting} onClick={() => reset()}>
          Reset
        </button>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save settings"}
        </button>
      </div>
    </form>
  );
}
