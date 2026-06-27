import { Card, CardContent, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface ContentCardProps {
  title: string;
  children: ReactNode;
}

export function ContentCard({ title, children }: ContentCardProps) {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {title}
        </Typography>
        {children}
      </CardContent>
    </Card>
  );
}

export default ContentCard;
