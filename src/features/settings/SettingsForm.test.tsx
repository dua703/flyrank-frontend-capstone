import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SettingsForm } from "./SettingsForm";

describe("SettingsForm validation", () => {
  it("shows inline errors and blocks submit when required fields are invalid", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(<SettingsForm onSubmit={handleSubmit} />);

    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(
      await screen.findByText("Display name must be at least 2 characters"),
    ).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it("marks invalid fields with aria-invalid and alert semantics", async () => {
    const user = userEvent.setup();

    render(<SettingsForm onSubmit={vi.fn()} />);

    const displayNameInput = screen.getByLabelText("Display name");
    const emailInput = screen.getByLabelText("Email");

    await user.clear(displayNameInput);
    await user.type(displayNameInput, "A");
    await user.tab();

    await user.clear(emailInput);
    await user.type(emailInput, "invalid-email");
    await user.tab();

    expect(displayNameInput).toHaveAttribute("aria-invalid", "true");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(displayNameInput).toHaveAttribute(
      "aria-describedby",
      "displayName-error",
    );
    expect(emailInput).toHaveAttribute("aria-describedby", "email-error");
    expect(screen.getAllByRole("alert")).toHaveLength(2);
  });

  it("submits valid values after blur validation passes", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(<SettingsForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText("Display name"), "Alex Rivera");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.selectOptions(
      screen.getByLabelText("Timezone"),
      "America/Chicago",
    );
    await user.click(screen.getByLabelText("Dark"));
    await user.click(screen.getByLabelText("Send a weekly product digest"));
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        {
          displayName: "Alex Rivera",
          email: "alex@example.com",
          timezone: "America/Chicago",
          theme: "dark",
          emailNotifications: true,
          weeklyDigest: true,
        },
        expect.anything(),
      );
    });
  });
});
