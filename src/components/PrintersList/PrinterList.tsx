import { useQuery } from "@tanstack/react-query";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import BaseLayout from "@/components/BaseLayout";
import { getAllPrinters } from "@/lib/api";

import { PrinterTable } from "./PrinterTable";

import styles from "./printerlist.module.scss";

const columns = [
  "Name",
  "Printer ID",
  "Printer No.",
  "Mac",
  "IP",
  "Location",
  "Status",
];

const PrinterList = () => {
  const { data } = useQuery({
    queryKey: ["printers"],
    queryFn: async ({ signal }) => {
      return await getAllPrinters(signal as AbortSignal);
    },
  });

  return (
    <BaseLayout>
      <Container className={styles.containerWidth}>
        <Box className={styles.tableHeading}>
          <Typography variant="h6">Printers</Typography>
          <Button
            color="success"
            startIcon={<AddRoundedIcon />}
            variant="contained"
            href=""
          >
            Add New Printer
          </Button>
        </Box>
        <PrinterTable columns={columns} data={data ? data.printers : null} />
      </Container>
    </BaseLayout>
  );
};

export default PrinterList;
