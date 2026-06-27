import { Box, Typography } from '@mui/material';
import { APP_BRANDING, FOOTER_HEIGHT } from '@/constants/app';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        height: FOOTER_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderTop: 1,
        borderColor: 'divider',
        backgroundColor: 'background.paper',
        px: 3,
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {APP_BRANDING.footer.developedByLabel}{' '}
        <Typography
          component="span"
          variant="caption"
          color="primary.main"
          sx={{ fontWeight: 600 }}
        >
          {APP_BRANDING.footer.developerName}
        </Typography>
      </Typography>
    </Box>
  );
}

export default Footer;
