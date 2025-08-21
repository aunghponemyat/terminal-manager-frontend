import { API_URL, ERROR } from "@/config";

import type { Payload, Terminal, TerminalsResponse, project } from "@/types";

export type PatchData = {
  op: string;
  path: string;
  value: string | undefined;
};

const createTerminal = async (payload: Payload | undefined) => {
  try {
    const headers = new Headers();
    headers.append("accept", "application/json");
    headers.append("Content-Type", "application/json");

    const response = await fetch(`${API_URL}/terminals/`, {
      headers: headers,
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (response.status === 502) {
      throw new Error(response.statusText);
    }
    if (response.status === 409) {
      throw new Error(response.statusText);
    }
  } catch (error: unknown) {
    if ((error as Error).message === "Bad Gateway") {
      throw new Error(ERROR.SERVER);
    }

    throw new Error(ERROR.UNKNOWN);
  }
};

const getAllTerminals = async (
  signal: AbortSignal
): Promise<TerminalsResponse> => {
  const headers = new Headers();
  headers.append("Accept", "application/json");
  try {
    const response = await fetch(`${API_URL}/terminals/`, {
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

const projectTerminals = async (
  signal: AbortSignal
): Promise<Array<project>> => {
  const headers = new Headers();
  headers.append("Accept", "application/json");
  try {
    const response = await fetch(`${API_URL}/terminals/search/results`, {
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

const getTerminal = async (
  signal: AbortSignal,
  tid: string
): Promise<Terminal> => {
  try {
    const headers = new Headers();
    headers.append("Accept", "application/json");

    const response = await fetch(`${API_URL}/terminals/${tid}`, {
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

const updateTerminal = async (tid: string, payload: Array<PatchData>) => {
  try {
    const headers = new Headers();
    headers.append("Content-Type", "application/json");
    headers.append("Accept", "application/json");

    const response = await fetch(`${API_URL}/terminals/${tid}`, {
      headers: headers,
      method: "PATCH",
      body: JSON.stringify(payload),
    });

    if (response.status === 502) {
      throw new Error(response.statusText);
    }
    if (response.status === 422) {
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

const deleteTerminal = async (tid: string): Promise<void> => {
  try {
    const headers = new Headers();
    headers.append("Accept", "application/json");

    const response = await fetch(`${API_URL}/terminals/${tid}`, {
      headers: headers,
      method: "DELETE",
    });

    if (response.status === 502) {
      throw new Error(response.statusText);
    }
    if (response.status === 422) {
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

export {
  createTerminal,
  getAllTerminals,
  projectTerminals,
  getTerminal,
  updateTerminal,
  deleteTerminal,
};
