import { Typography } from '@mui/material';
import { ContentCard } from '@/components/cards/ContentCard';
import { PageContainer } from '@/components/common/PageContainer';
import { PAGE_DEFINITIONS } from '@/constants/pages';

function ReportsPage() {
  const page = PAGE_DEFINITIONS.reports;

  return (
    <PageContainer title={page.title} description={page.description}>
      <ContentCard title="Reports Workspace">
        <Typography variant="body2" color="text.secondary">
          Module workspace ready for inventory analytics, Chart.js visualizations, and exportable reports.
        </Typography>
      </ContentCard>
    </PageContainer>
  );
}

export default ReportsPage;
