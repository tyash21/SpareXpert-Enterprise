import { Typography } from '@mui/material';
import { ContentCard } from '@/components/cards/ContentCard';
import { PageContainer } from '@/components/common/PageContainer';
import { PAGE_DEFINITIONS } from '@/constants/pages';

function HistoryPage() {
  const page = PAGE_DEFINITIONS.history;

  return (
    <PageContainer title={page.title} description={page.description}>
      <ContentCard title="Consumption History Workspace">
        <Typography variant="body2" color="text.secondary">
          Module workspace ready for audit logs, consumption records, and historical analysis.
        </Typography>
      </ContentCard>
    </PageContainer>
  );
}

export default HistoryPage;
