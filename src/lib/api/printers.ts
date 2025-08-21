import { API_URL, ERROR } from "@/config";

import type { Printer } from "@/types";

type PrinterResponse = {
  printers: Array<Printer>;
};

export type PatchData = {
  op: string;
  path: string;
  value: string | undefined;
};

const getAllPrinters = async (
  signal: AbortSignal
): Promise<PrinterResponse> => {
  const headers = new Headers();
  headers.append("Accept", "application/json");
  try {
    const response = await fetch(`${API_URL}/printers/`, {
      headers: headers,
      signal: signal,
    });

    if (response.status === 502) {
      throw new Error(response.statusText);
    }
    return await response.json();
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      throw new Error(ERROR.PARSE);
    }

    if ((error as Error).message === "Bad Gateway") {
      throw new Error(ERROR.SERVER);
    }

    throw new Error(ERROR.UNKNOWN);
  }
};

const getPrinter = async (
  signal: AbortSignal,
  pid: string
): Promise<Printer> => {
  try {
    const headers = new Headers();
    headers.append("Accept", "application/json");

    const response = await fetch(`${API_URL}/printers/${pid}`, {
      headers: headers,
      signal: signal,
    });

    if (response.status === 502) {
      throw new Error(response.statusText);
    }
    return await response.json();
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      throw new Error(ERROR.PARSE);
    }

    if ((error as Error).message === "Bad Gateway") {
      throw new Error(ERROR.SERVER);
    }

    throw new Error(ERROR.UNKNOWN);
  }
};

const updatePrinter = async (pid: string, payload: Array<PatchData>) => {
  try {
    const headers = new Headers();
    headers.append("Content-Type", "application/json");
    headers.append("Accept", "application/json");

    const response = await fetch(`${API_URL}/printers/${pid}`, {
      headers: headers,
      method: "PATCH",
      body: JSON.stringify(payload),
    });

    if (response.status === 502) {
      throw new Error(response.statusText);
    }
    return await response.json();
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      throw new Error(ERROR.PARSE);
    }

    if ((error as Error).message === "Bad Gateway") {
      throw new Error(ERROR.SERVER);
    }

    throw new Error(ERROR.UNKNOWN);
  }
};

export { getAllPrinters, getPrinter, updatePrinter };
