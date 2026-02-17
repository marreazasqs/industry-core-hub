/********************************************************************************
 * Eclipse Tractus-X - Industry Core Hub Frontend
 *
 * Copyright (c) 2025 Contributors to the Eclipse Foundation
 *
 * See the NOTICE file(s) distributed with this work for additional
 * information regarding copyright ownership.
 *
 * This program and the accompanying materials are made available under the
 * terms of the Apache License, Version 2.0 which is available at
 * https://www.apache.org/licenses/LICENSE-2.0.
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND,
 * either express or implied. See the
 * License for the specific language govern in permissions and limitations
 * under the License.
 *
 * SPDX-License-Identifier: Apache-2.0
 ********************************************************************************/

import React from "react";
import { Box, Typography } from "@mui/material";

export const PcfStatsBar: React.FC = () => {
  const stats = [
    { number: 120, label: "Total PCFs", color: "#4caf50" }, // verde
    { number: 75, label: "Calculated", color: "#1976d2" }, // azul
    { number: 43, label: "Pending", color: "#ff9800" }, // naranja
    { number: 19, label: "Received", color: "#9c27b0" }, // morado
  ];

  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      {stats.map((stat, index) => (
        <Box
          key={index}
          sx={{
            flex: 1,
            minWidth: 120,
            backgroundColor: "rgba(255,255,255,0.1)", // fondo oscuro/transparente
            borderRadius: "10px",
            px: 3,
            py: 2,
            textAlign: "center",
            cursor: "pointer",
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.2)", // más visible al hover
              transform: "translateY(-2px)",
            },
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: stat.color,
              fontWeight: 600,
            }}
          >
            {stat.number}
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              color: "#fff",
              opacity: 0.8,
              mt: 0.5,
              fontWeight: 500,
            }}
          >
            {stat.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};
