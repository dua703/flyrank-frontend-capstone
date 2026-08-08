# AI-Assisted Workflow Comparison

## Overview

FE-03 compared two independent AI-assisted development approaches for the same settings form feature. Both rounds started from the same pre-feature commit so the comparison could focus on the workflow rather than differences in the starting codebase.

## Round One: Vague Prompt

The first round used the intentionally minimal prompt: "Create a settings form with validation." Cursor independently scaffolded the React + TypeScript + Vite application and implemented the feature. The result was functional and included React Hook Form, Zod validation, accessible error attributes, and the required settings fields. However, most of the implementation was concentrated in `SettingsForm.tsx`. The form fields, sections, and error handling were largely written directly inside the component, making the file more difficult to reuse or extend.

## Round Two: Precise Prompt

The second round used a fresh branch and fresh AI session. The prompt specified the project location, required fields, validation constraints, accessibility requirements, reusable component structure, TypeScript expectations, and a verification step requiring tests and a production build. The result introduced `TextInputField`, `SelectField`, `RadioGroupField`, `CheckboxField`, and `FormSection` components. Git diff confirms these were new files compared with Round One. Round Two also added `SettingsForm.test.tsx`, `settingsSchema.test.ts`, Vitest configuration, and test setup.

## Correctness and Verification

The precise workflow caught issues during verification. Cursor fixed an incorrect `FormFielddiv` import and corrected an accessibility test that expected a single alert when two validation errors produced two alerts. After the fixes, all 14 tests passed and the production build succeeded. This provided stronger evidence of correctness than simply accepting generated code.

## Accessibility and Edge Cases

Both rounds included accessible validation behavior, but Round Two explicitly specified accessibility requirements and verified them through tests. The precise workflow also covered edge cases including invalid email formats, display names outside the 2–50 character range, missing required timezone values, and invalid theme values. This made the behavior easier to verify rather than relying only on manual inspection.

## Review Effort

Round One was faster to initiate because it required only one short prompt, but it produced a more concentrated implementation that would require more manual review and refactoring for maintainability. Round Two required more planning in the prompt, but the resulting structure and automated tests reduced the amount of uncertainty during review.

## Lesson Learned

The main lesson is that a detailed AI workflow produces more predictable and reviewable results. Future work should use explicit requirements, file references, constraints, examples where useful, and a verification loop rather than accepting AI-generated code without testing.