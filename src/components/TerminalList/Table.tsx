import { Link as RouterLink } from "react-router-dom";

import { DefaultEventsMap } from "@socket.io/component-emitter";
import format from "date-fns/format";
import parseISO from "date-fns/parseISO";
import { Socket } from "socket.io-client";

import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import { Tooltip } from "@mui/material";
import Link from "@mui/material/Link";
import MuiTable from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import { generateChip_report, generateChip_terminal } from "@/lib/api";

import { DeleteDialog, Dialog, ProvisionDialog } from "../Dialog";

import type { Report } from "./TerminalList";
import type { Terminal } from "@/types";

type TableProps = {
  data: Array<Terminal> | null;
  socket: Socket<DefaultEventsMap, DefaultEventsMap> | null;
  task_reports: Array<Report>;
};

const Table = ({ data, socket, task_reports }: TableProps) => {
  console.log("All Terminal TIDs:", data?.map((t) => t.tid));
  console.log(
    "All Report dates:",
    task_reports?.map((r) => r.created_timestamp)
  );

  const formattedDate = (date: string) => {
    if (!date) {
      return "N/A";
    }
    const utcString = date + "Z";
    const newDate = parseISO(utcString);
    const localDateTime = format(newDate, "MMM d, yyyy 'at' h:mm a");
    console.log("local date", newDate.toLocaleString());
    return localDateTime;
  };
  console.log(
    "timestamps",
    task_reports?.map((tr) => formattedDate(tr.created_timestamp))
  );
  return (
    <TableContainer>
      <MuiTable>
        <TableHead>
          <TableRow>
            <TableCell>Terminal No.</TableCell>
            <TableCell>Terminal Name</TableCell>
            <TableCell>Location</TableCell>
            <TableCell align="right">Rack</TableCell>
            <TableCell>MAC Address</TableCell>
            <TableCell align="right">IP Address</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Action</TableCell>
            <TableCell>Latest Task Report</TableCell>
            <TableCell>Power</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody data-testid="terminals">
          {data &&
            data.map((terminal) => {
              const taskReport = task_reports.find(
                (report) => report.tid === terminal.tid
              );
              console.log(
                "Terminal ID:",
                terminal.tid,
                "Resolved TaskReport:",
                taskReport
              );
              return (
                <TableRow key={terminal.tid}>
                  <TableCell>
                    <Link
                      component={RouterLink}
                      to={`/terminals/${terminal.tid}`}
                    >
                      {terminal.number}&nbsp;
                      <OpenInNewRoundedIcon fontSize="small" />
                    </Link>
                  </TableCell>
                  <TableCell>{terminal.name}</TableCell>
                  <TableCell>{terminal.location}</TableCell>
                  <TableCell align="right">{terminal.rack}</TableCell>
                  <TableCell>{terminal.mac}</TableCell>
                  <TableCell align="right">{terminal.mgmt_ip}</TableCell>
                  <TableCell>
                    {/* {generateChip_terminal("busy")} */}
                    {generateChip_terminal(terminal.status)}
                  </TableCell>
                  <TableCell>
                    <ProvisionDialog
                      tid={terminal.tid}
                      status={terminal.status}
                      socket={socket}
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip
                      title={formattedDate(taskReport?.created_timestamp || "")}
                    >
                      {taskReport
                        ? generateChip_report(taskReport.status)
                        : generateChip_report("idle")}
                    </Tooltip>
                  </TableCell>
                  <TableCell>
                    <Dialog
                      tid={terminal.tid}
                      number={terminal.number}
                      status={terminal.status}
                      socket={socket}
                    />
                  </TableCell>
                  <TableCell align="left">
                    <DeleteDialog tid={terminal.tid} number={terminal.number} />
                  </TableCell>
                </TableRow>
              );
            })}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};

export default Table;
