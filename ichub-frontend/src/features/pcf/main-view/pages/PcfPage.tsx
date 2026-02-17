/********************************************************************************
 * Eclipse Tractus-X - Industry Core Hub Frontend
 *
 * Copyright (c) 2025 LKS Next
 * Copyright (c) 2025 Contributors to the Eclipse Foundation
 *
 * SPDX-License-Identifier: Apache-2.0
********************************************************************************/
import React, { useState } from "react";
import {
    Box,
    Typography,
    TextField,
    InputAdornment,
    Button
} from "@mui/material";

import { Search as SearchIcon } from "@mui/icons-material";
import { PcfStatsBar } from "../components/PcfStatsBar";
import AddIcon from '@mui/icons-material/Add';
import { darkCardStyles } from "../../../eco-pass-kit/passport-provision/styles/cardStyles";
import { PcfTable } from "../components/PcfTable";
import { PcfRow } from "../components/PcfTable";

const mockRows: PcfRow[] = [
  {
    id: 1,
    product: "Brake System",
    materialNr: "MAT-001",
    pcf: 12.5,
    scope1: 3.1,
    scope2: 4.2,
    scope3: 5.2,
    unit: "kg",
    refPeriod: "2024",
    status: "Calculated",
  },
  {
    id: 2,
    product: "Brake System",
    materialNr: "MAT-001",
    pcf: 12.5,
    scope1: 3.1,
    scope2: 4.2,
    scope3: 5.2,
    unit: "kg",
    refPeriod: "2024",
    status: "Verified",
  },
  {
    id: 3,
    product: "Brake System",
    materialNr: "MAT-001",
    pcf: 12.5,
    scope1: 3.1,
    scope2: 4.2,
    scope3: 5.2,
    unit: "kg",
    refPeriod: "2024",
    status: "Calculated",
  },
  {
    id: 4,
    product: "Brake System",
    materialNr: "MAT-001",
    pcf: 12.5,
    scope1: 3.1,
    scope2: 4.2,
    scope3: 5.2,
    unit: "kg",
    refPeriod: "2024",
    status: "Draft",
  },
  {
    id: 5,
    product: "Brake System",
    materialNr: "MAT-001",
    pcf: 12.5,
    scope1: 3.1,
    scope2: 4.2,
    scope3: 5.2,
    unit: "kg",
    refPeriod: "2024",
    status: "Calculated",
  },
  {
    id: 6,
    product: "Otro",
    materialNr: "MAT-001",
    pcf: 12.5,
    scope1: 3.1,
    scope2: 4.2,
    scope3: 5.2,
    unit: "kg",
    refPeriod: "2024",
    status: "Calculated",
  }
];


const PcfPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [addDialogOpen, setAddDialogOpen] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<'product' | 'status' | 'period'>('product');

  // Handle opening the Add PCF dialog
  const handleAddClick = () => {
    setAddDialogOpen(true);
  };
   const handleView = (row: PcfRow) => {
    console.log("View", row);
  };

  const handleEdit = (row: PcfRow) => {
    console.log("Edit", row);
  };

  const handleDelete = (row: PcfRow) => {
    console.log("Delete", row);
  };

  return (
    <>
      <header>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 4,
            color: "white"
          }}
        >
          <Box>
            <Typography
  variant="h2"
  sx={{
    color: "#fff",
    fontWeight: 700,
    fontSize: { xs: "1.8rem", sm: "2rem", md: "2.2rem" },
    lineHeight: 1.2,
  }}
>
  Product Carbon Footprint (PCF)
</Typography>
<Typography
  variant="subtitle1"
  sx={{
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: 400,
    fontSize: { xs: "0.9rem", sm: "1rem", md: "1.05rem" },
    mt: 0.5,
    lineHeight: 1.4,
  }}
>
  Manage, calculate and exchange product carbon footprints across the supply chain
</Typography>

          </Box>

          <PcfStatsBar />
        </Box>
      </header>

      <main>
        <Box sx={{ maxWidth: '1600px', mx: 'auto', p: 2 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
              gap: 2,
            }}
          >
            {/* Izquierda: search + botones de modo */}
            <Box sx={{ display: 'flex', alignItems: 'center', flex: 1, maxWidth: '1200px',gap: 2 }}>
              {/* Buscador */}
              <TextField
                fullWidth
                placeholder="Search by product, material number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  ...darkCardStyles.input,
                  mr: 2,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    '& fieldset': {
                      borderColor: 'rgba(102, 126, 234, 0.3)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(102, 126, 234, 0.5)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'rgba(102, 126, 234, 0.8)',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: '#fff',
                    fontSize: '0.95rem',
                  },
                }}
              />

              <Box sx={{ display: 'flex', gap: 1 }}>
  {(['product', 'status', 'period'] as const).map((filter) => (
    <Button
      key={filter}
      variant="contained"
      size="small"
      onClick={() => setActiveFilter(filter)}
      sx={{
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: '10px',
        backgroundColor: activeFilter === filter
          ? 'rgba(25, 118, 210, 1)'  // activo, opaco
          : 'rgba(25, 118, 210, 0.3)', // inactivo, transparente
        color: '#fff',
        '&:hover': {
          backgroundColor: activeFilter === filter
            ? 'rgba(21, 101, 192, 1)'
            : 'rgba(25, 118, 210, 0.5)',
        },
      }}
    >
      {filter.charAt(0).toUpperCase() + filter.slice(1)}
    </Button>
  ))}
</Box>
            </Box>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddClick}
              sx={{ 
                background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                borderRadius: '10px',
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 100%)',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
                },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              AddPCF
            </Button>
          </Box>

          <PcfTable
            rows={mockRows}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
          
        </Box>
      </main>
    </>
  );
};

export default PcfPage;
