import { MemoryRouter, Route, Routes } from "react-router-dom";

import terminal from "@/mocks/terminal.json";

import Terminalview from "../View_page";

import { act, render, screen } from "test-utils";

describe("Terminal page", () => {
  it("should render terminal data", async () => {
    act(() => {
      render(
        <MemoryRouter initialEntries={[`/terminals/${terminal.terminal.tid}`]}>
          <Routes>
            <Route path="terminals/:tid" element={<Terminalview />} />
          </Routes>
        </MemoryRouter>
      );
    });
    act(() => {
      const accordionElement = screen.getByText("Basic Info");
      expect(accordionElement).toBeInTheDocument();
    });
  });
});
