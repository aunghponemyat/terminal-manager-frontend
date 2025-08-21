import { MemoryRouter } from "react-router-dom";

import userEvent from "@testing-library/user-event";

import AppBar from "./AppBar";

import { render, screen } from "test-utils";

describe("Appbar", () => {
  it("should open settings when the account icon is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <AppBar />
      </MemoryRouter>
    );

    expect(screen.getByTestId("menu")).not.toBeVisible();

    const accountBtn = screen.getByRole("button", { name: "Open account" });
    await user.click(accountBtn);
    expect(screen.getByRole("menuitem", { name: "Logout" })).toBeVisible();
  });
});
