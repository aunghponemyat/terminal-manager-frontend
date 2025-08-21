import { useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import BaseLayout from "@/components/BaseLayout";
import { API_URL } from "@/config";
import { get } from "@/lib/api";
import { generateTerminalStatus } from "@/lib/util";

import Info from "./Info";

import styles from "./terminal.module.scss";

import type { Terminal } from "@/types";

const Terminal = () => {
  const { tid } = useParams();
  const { data } = useQuery({
    queryKey: ["terminal", tid],
    queryFn: async ({ signal }) => {
      return await get<Terminal>(
        `${API_URL}/terminals/${tid}`,
        signal as AbortSignal
      );
    },
  });

  return (
    <BaseLayout>
      <Container className={styles.containerWidth}>
        <Box className={styles.terminalHeading}>
          {data && (
            <Typography variant="h6">
              Terminal&nbsp;
              <code>{data.name}</code>&nbsp;
              {generateTerminalStatus(data.status)}
            </Typography>
          )}
        </Box>
        <Paper className={styles.provisionContainer} elevation={3}>
          <Box className={styles.provisionHeading}>
            <Typography variant="h6">Provision</Typography>
          </Box>
          <Typography className={styles.provisionNotice}>
            There is no provisioning process running.
          </Typography>
        </Paper>
        {data && <Info terminal={data} />}
      </Container>
    </BaseLayout>
  );
};

export default Terminal;
