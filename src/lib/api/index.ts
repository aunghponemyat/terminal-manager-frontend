import { get, get_Logs, get_TaskReports, get_Terminal } from "./base";
import { getAllPrinters } from "./printers";
import {
  createTerminal,
  deleteTerminal,
  getAllTerminals,
  getTerminal,
  projectTerminals,
  updateTerminal,
} from "./terminals";
import {
  Backbutton,
  generateChip_report,
  generateChip_terminal,
  getStatusState,
} from "./utils";

export {
  get,
  get_Terminal,
  get_Logs,
  get_TaskReports,
  getAllPrinters,
  getAllTerminals,
  projectTerminals,
  updateTerminal,
  deleteTerminal,
  createTerminal,
  getTerminal,
  generateChip_terminal,
  generateChip_report,
  Backbutton,
  getStatusState,
};
