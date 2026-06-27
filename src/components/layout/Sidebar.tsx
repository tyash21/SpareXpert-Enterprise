import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import { NavLink } from 'react-router-dom';
import { APP_BRANDING, SIDEBAR_WIDTH } from '@/constants/app';
import { NAVIGATION_ITEMS } from '@/constants/navigation';

export function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          position: 'relative',
          backgroundColor: 'background.paper',
        },
      }}
    >
      <Box sx={{ px: 2.5, py: 3, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700 }}>
          {APP_BRANDING.department}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Navigation
        </Typography>
      </Box>
      <List sx={{ px: 1.5, py: 2 }}>
        {NAVIGATION_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <ListItemButton
              key={item.id}
              component={NavLink}
              to={item.path}
              sx={{
                '&.active': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: { fontSize: '0.875rem', fontWeight: 500 },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
}

export default Sidebar;
