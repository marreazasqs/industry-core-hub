import { useState, useMemo } from "react";
import { PcfStatusBadge } from "./PcfStatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Button,
  Box,
  Typography
} from "@mui/material";

export type PcfStatus = "Draft" | "Calculated" | "Verified";

export interface PcfRow {
  id: number;
  product: string;
  materialNr: string;
  pcf: number;
  scope1: number;
  scope2: number;
  scope3: number;
  unit: string;
  refPeriod: string;
  status: PcfStatus;
}

interface PcfTableProps {
  rows: PcfRow[];
  onView: (row: PcfRow) => void;
  onEdit: (row: PcfRow) => void;
  onDelete: (row: PcfRow) => void;
}

export const PcfTable = ({
  rows,
  onView,
  onEdit,
  onDelete
}: PcfTableProps) => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const visibleRows = useMemo(
    () => rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [rows, page, rowsPerPage]
  );

  const getStatusClass = (status: PcfStatus) => {
    return `certificate-table__status certificate-table__status--${status.toLowerCase()}`;
  };

  if (rows.length === 0) {
    return (
      <Box className="certificate-table__empty">
        <Typography>
          No PCF records found. Create one to get started.
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer className="certificate-table">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell>Material Nr</TableCell>
            <TableCell>PCF (kgCO2e)</TableCell>
            <TableCell>Scope 1</TableCell>
            <TableCell>Scope 2</TableCell>
            <TableCell>Scope 3</TableCell>
            <TableCell>Unit</TableCell>
            <TableCell>Ref Period</TableCell>
            <TableCell>
                <Box display="flex"
                    justifyContent="center"
                    alignItems="center"
                    height="100%">
                        Status
                </Box>
            </TableCell>
            <TableCell>
                <Box display="flex"
                    justifyContent="center"
                    alignItems="center"
                    height="100%">
                        Actions
                    </Box></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {visibleRows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.product}</TableCell>
              <TableCell>{row.materialNr}</TableCell>
              <TableCell>{row.pcf}</TableCell>
              <TableCell>{row.scope1}</TableCell>
              <TableCell>{row.scope2}</TableCell>
              <TableCell>{row.scope3}</TableCell>
              <TableCell>{row.unit}</TableCell>
              <TableCell>{row.refPeriod}</TableCell>

              <TableCell>
                <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    height="100%"
                >
                    <PcfStatusBadge status={row.status} />
                </Box>
            </TableCell>

              <TableCell>
                <Box className="certificate-table__actions" display="flex"
                    justifyContent="center"
                    alignItems="center"
                    height="100%">
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => onView(row)}
                  >
                    View
                  </Button>

                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => onEdit(row)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="outlined"
                    size="small"
                    color="error"
                    onClick={() => onDelete(row)}
                  >
                    Delete
                  </Button>
                </Box>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TablePagination
        className="certificate-table__pagination"
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </TableContainer>
  );
};
