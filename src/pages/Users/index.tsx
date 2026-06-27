import { Typography } from '@mui/material';
import { ContentCard } from '@/components/cards/ContentCard';
import { PageContainer } from '@/components/common/PageContainer';
import { PAGE_DEFINITIONS } from '@/constants/pages';

function UsersPage() {
  const page = PAGE_DEFINITIONS.users;

  return (
    <PageContainer title={page.title} description={page.description}>
      <ContentCard title="User Management Workspace">
        <Typography variant="body2" color="text.secondary">
          Module workspace ready for user provisioning, role assignment, and access control.
        </Typography>
      </ContentCard>
    </PageContainer>
  );
}

export default UsersPage;
