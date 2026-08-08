import { describe, expect, it } from "vitest";
import {
  defaultSettingsValues,
  settingsSchema,
  type SettingsFormValues,
} from "./settingsSchema";

const validValues: SettingsFormValues = {
  displayName: "Alex Rivera",
  email: "alex@example.com",
  timezone: "America/New_York",
  theme: "system",
  emailNotifications: true,
  weeklyDigest: false,
};

describe("settingsSchema", () => {
  it("accepts valid settings values", () => {
    expect(settingsSchema.safeParse(validValues).success).toBe(true);
  });

  it("rejects display names shorter than 2 characters", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      displayName: "A",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.displayName).toContain(
        "Display name must be at least 2 characters",
      );
    }
  });

  it("rejects display names longer than 50 characters", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      displayName: "A".repeat(51),
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.displayName).toContain(
        "Display name must be 50 characters or fewer",
      );
    }
  });

  it("trims whitespace from display name before validating length", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      displayName: "  A  ",
    });

    expect(result.success).toBe(false);
  });

  it("requires a non-empty email", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      email: "",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email).toContain(
        "Email is required",
      );
    }
  });

  it("rejects invalid email addresses", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      email: "not-an-email",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email).toContain(
        "Enter a valid email address",
      );
    }
  });

  it("requires a timezone", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      timezone: "",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.timezone).toContain(
        "Select a timezone",
      );
    }
  });

  it("accepts light, dark, and system themes", () => {
    for (const theme of ["light", "dark", "system"] as const) {
      expect(
        settingsSchema.safeParse({ ...validValues, theme }).success,
      ).toBe(true);
    }
  });

  it("rejects unsupported theme values", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      theme: "neon",
    });

    expect(result.success).toBe(false);
  });

  it("requires boolean notification preferences", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      emailNotifications: "yes",
    });

    expect(result.success).toBe(false);
  });

  it("provides typed defaults for the form", () => {
    expect(defaultSettingsValues.theme).toBe("system");
    expect(defaultSettingsValues.emailNotifications).toBe(true);
    expect(defaultSettingsValues.weeklyDigest).toBe(false);
  });
});
