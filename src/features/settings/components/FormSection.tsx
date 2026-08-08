import type { ReactNode } from "react";

type FormSectionProps = {
  title: string;
  children: ReactNode;
};

export function FormSection({ title, children }: FormSectionProps) {
  return (
    <section className="settings-form__section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
