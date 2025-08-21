import { useState } from "react";

import { Paper } from "@mui/material";
import MuiTable from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";

import { generateChip_terminal } from "@/lib/api";

import type { Printer } from "@/types";

type TableProps = {
  columns: Array<string>;
  data: Array<Printer> | null;
};

const PrinterTable = ({ columns, data }: TableProps) => {
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [page, setPage] = useState(0);

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = parseInt(event.target.value, 10);
    setRowsPerPage(value);

    if (page !== 0 && value * page >= (data?.length || 0)) {
      setPage(0);
    }
  };

  const filteredData = data
    ? data.slice(page * rowsPerPage, (page + 1) * rowsPerPage)
    : [];

  return (
    <Paper elevation={5} sx={{ borderStyle: "ridge" }}>
      <TableContainer>
        <MuiTable>
          <TableHead>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={index}>{column}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody data-testid="printers">
            {data &&
              filteredData.map((printer) => (
                <TableRow key={printer._id}>
                  <TableCell>{printer.name}</TableCell>
                  <TableCell>
                    <code>{printer.pid}</code>&nbsp;
                  </TableCell>
                  <TableCell>{printer.number}</TableCell>
                  <TableCell>{printer.mac}</TableCell>
                  <TableCell>{printer.ip_address}</TableCell>
                  <TableCell>{printer.location}</TableCell>
                  <TableCell>{generateChip_terminal(printer.status)}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </MuiTable>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[6]}
        component="div"
        count={data ? data.length : 0}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelDisplayedRows={({ from }) =>
          `Page ${Math.floor(from / rowsPerPage) + 1}`
        }
      />
    </Paper>
  );
};

export { PrinterTable };
