import React from 'react';

export type PcfStatus = "Draft" | "Calculated" | "Verified";

interface Props {
  status: PcfStatus;
}

const statusStyles: Record<PcfStatus, React.CSSProperties> = {
  Draft: {
    backgroundColor: '#f0f0f0',
    color: '#616161',
  },
  Calculated: {
    backgroundColor: '#e3f2fd',
    color: '#1976d2',
  },
  Verified: {
    backgroundColor: '#e8f5e9',
    color: '#2e7d32',
  },
};

export const PcfStatusBadge: React.FC<Props> = ({ status }) => {
  return (
    <span
      style={{
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '0.8rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        ...statusStyles[status],
      }}
    >
      {status}
    </span>
  );
};