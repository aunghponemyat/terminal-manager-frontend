export enum TerminalStatus {
  ENABLED = "online",
  DISABLED = "offline",
  BUSY = "busy",
}

export enum Locations {
  HRPN = "HRPN",
  MEPY = "MEPY",
  MDY = "MDY",
}

export enum ProvisionStatus {
  SUCCESS = "success",
  FAILURE = "error",
  IN_PROGRESS = "info",
}

export type Terminal = {
  _id: string;
  name: string;
  number: string;
  tid: string;
  mac: string;
  mgmt_ip: string;
  api_key: string;
  product_model: string;
  status: TerminalStatus;
  task_status: ProvisionStatus;
  rack: string;
  location: string;
  created_on: string;
  updated_on: string;
};

export type project = {
  number: string;
  tid: string;
  location: string;
  rack: string;
};

export type TerminalsResponse = {
  terminals: Array<Terminal>;
  total: string;
};

export type Logs = {
  logs: Array<{
    tid: string;
    task_id: string;
    message: string;
    created_timestamp: string;
  }>;
};

export type Printer = {
  _id: string;
  name: string;
  pid: string;
  number: string;
  mac: string;
  ip_address: string;
  port: string;
  model: string;
  location: string;
  status: string;
  created_on: string;
  updated_on: string;
};

export type Payload = {
  name: string;
  number: string;
  id: string;
  mac: string;
  mgmt_ip: string;
  product_model: string;
  location: string;
  rack: string;
};
