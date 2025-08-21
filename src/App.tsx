import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import {
  Experimental_CssVarsProvider as CssProvider,
  StyledEngineProvider,
} from "@mui/material/styles";

import TerminalList from "@/components/TerminalList";

import PrinterList from "./components/PrintersList";
import Terminal from "./components/Terminal";
import Terminalview from "./components/View_page";

const queryClient = new QueryClient();

const routerConfig = createBrowserRouter([
  {
    path: "/",
    element: <TerminalList />,
  },
  {
    path: "/terminals/:tid",
    element: <Terminalview />,
  },
  {
    path: "/printers",
    element: <PrinterList />,
  },
  {
    path: "/terminal-view",
    element: <Terminal />,
  },
]);

const App = () => {
  return (
    <StyledEngineProvider injectFirst={true}>
      <CssProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={routerConfig} />
        </QueryClientProvider>
      </CssProvider>
    </StyledEngineProvider>
  );
};

export default App;
