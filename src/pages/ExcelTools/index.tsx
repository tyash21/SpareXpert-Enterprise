import { Typography } from '@mui/material';
import { ContentCard } from '@/components/cards/ContentCard';
import { PageContainer } from '@/components/common/PageContainer';
import { PAGE_DEFINITIONS } from '@/constants/pages';

function ExcelToolsPage() {
  const page = PAGE_DEFINITIONS.excelTools;

  return (
    <PageContainer title={page.title} description={page.description}>
      <ContentCard title="Excel Integration Workspace">
        <Typography variant="body2" color="text.secondary">
          Module workspace ready for structured Excel import, export, and validation pipelines.
        </Typography>
      </ContentCard>
    </PageContainer>
  );
}

export default ExcelToolsPage;
