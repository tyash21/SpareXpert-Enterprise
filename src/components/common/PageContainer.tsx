import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface PageContainerProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageContainer({ title, description, children }: PageContainerProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {description}
        </Typography>
      </Box>
      {children}
    </Box>
  );
}

export default PageContainer;
