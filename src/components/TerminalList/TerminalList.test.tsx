import { MemoryRouter } from "react-router-dom";

import { errorHandlers } from "@/mocks/handlers";
import { server } from "@/mocks/server";

import TerminalList from "./TerminalList";

import { render, screen, waitFor } from "test-utils";

describe("Terminal list page", () => {
  it("should render the table with data", async () => {
    render(
      <MemoryRouter>
        <TerminalList />
      </MemoryRouter>
    );

    const table = await screen.findByRole("table");
    expect(table).toBeInTheDocument();

    const tableBody = await screen.findByTestId("terminals");
    await waitFor(() => expect(tableBody.children).toHaveLength(2));
  });

  it("should show alert if server is unreachable", async () => {
    server.use(...errorHandlers);

    render(
      <MemoryRouter>
        <TerminalList />
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getByRole("alert")).toBeInTheDocument(), {
      timeout: 9000,
    });
  }, 9000);
});
