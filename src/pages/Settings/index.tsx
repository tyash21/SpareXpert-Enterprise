import { Typography } from '@mui/material';
import { ContentCard } from '@/components/cards/ContentCard';
import { PageContainer } from '@/components/common/PageContainer';
import { PAGE_DEFINITIONS } from '@/constants/pages';

function SettingsPage() {
  const page = PAGE_DEFINITIONS.settings;

  return (
    <PageContainer title={page.title} description={page.description}>
      <ContentCard title="Settings Workspace">
        <Typography variant="body2" color="text.secondary">
          Module workspace ready for application configuration, database preferences, and system policies.
        </Typography>
      </ContentCard>
    </PageContainer>
  );
}

export default SettingsPage;
