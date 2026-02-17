import {
  Box,
  Typography,
  Paper,
  IconButton,
  Tooltip,
  Chip
} from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

interface PcfRow {
  id: number;
  product: string;
  materialNr: string;
  pcf: number;
  scope1: number;
  scope2: number;
  scope3: number;
  unit: string;
  refPeriod: string;
  status: "Draft" | "Calculated" | "Verified";
}

interface PcfTableProps {
  rows: PcfRow[];
}

const PcfTable = ({ rows }: PcfTableProps) => {

  const columns: GridColDef[] = [
    {
      field: "product",
      headerName: "Product",
      flex: 1,
    },
    {
      field: "materialNr",
      headerName: "Material Nr",
      flex: 1,
    },
    {
      field: "pcf",
      headerName: "PCF (kgCO2e)",
      flex: 1,
    },
    {
      field: "scope1",
      headerName: "Scope 1",
      flex: 1,
    },
    {
      field: "scope2",
      headerName: "Scope 2",
      flex: 1,
    },
    {
      field: "scope3",
      headerName: "Scope 3",
      flex: 1,
    },
    {
      field: "unit",
      headerName: "Unit",
      flex: 0.6,
    },
    {
      field: "refPeriod",
      headerName: "Ref Period",
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      renderCell: (params) => {
        const value = params.value as string;

        const color =
          value === "Verified"
            ? "success"
            : value === "Calculated"
            ? "primary"
            : "warning";

        return <Chip label={value} color={color} size="small" />;
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 140,
      sortable: false,
      renderCell: (params) => {
        const row = params.row as PcfRow;

        return (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Tooltip title="View">
              <IconButton size="small">
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Edit">
              <IconButton size="small">
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete">
              <IconButton size="small" color="error">
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        );
      },
    },
  ];

  return (
    <Box sx={{ width: "100%" }}>
      <Paper
        sx={{
          width: "100%",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box sx={{ height: 600 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            pageSizeOptions={[10, 25, 50]}
            initialState={{
              pagination: {
                paginationModel: { pageSize: 10, page: 0 },
              },
            }}
            disableRowSelectionOnClick
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default PcfTable;
