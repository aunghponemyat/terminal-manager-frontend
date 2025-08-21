import { ERROR } from "@/config";

const get = async <T>(url: string, signal: AbortSignal): Promise<T> => {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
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

const get_Logs = async <T>(
  url: string,
  tid: string,
  todayDate: string,
  signal: AbortSignal
): Promise<T> => {
  try {
    const response = await fetch(`${url}/logs/?tid=${tid}&date=${todayDate}`, {
      headers: {
        Accept: "application/json",
      },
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

const get_TaskReports = async <T>(
  url: string,
  signal: AbortSignal
): Promise<T> => {
  try {
    const response = await fetch(`${url}/task-reports/`, {
      headers: {
        Accept: "application/json",
      },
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

const get_Terminal = async <T>(
  url: string,
  tid: string,
  signal: AbortSignal
): Promise<T> => {
  try {
    const response = await fetch(`${url}/terminals/${tid}`, {
      headers: {
        Accept: "application/json",
      },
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

export { get, get_Terminal, get_Logs, get_TaskReports };
