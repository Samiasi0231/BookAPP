'use client';

import * as React from 'react';
import { Button, ButtonProps } from '@mui/material';

interface GreenButtonProps extends ButtonProps {
  children: React.ReactNode;
}

// Reusable pill-shaped green button
const GreenButton: React.FC<GreenButtonProps> = ({ children, ...props }) => {
  return (
    <Button
      variant="contained"
      fullWidth
      size="large"
      sx={{
        borderRadius: '9999px',    
        backgroundColor: '#4CAF50',  
        color: '#FFFFFF',           
        textTransform: 'none',      
        fontWeight: 600,
        fontSize: '1.125rem',        
        py: 1.5,                     
        '&:hover': {
          backgroundColor: '#388E3C', 
        },
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)', 
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default GreenButton;
