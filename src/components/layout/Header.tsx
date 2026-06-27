import {
  AppBar,
  Avatar,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { APP_BRANDING } from '@/constants/app';
import { ROUTE_PATHS } from '@/constants/navigation';
import { useCommandPalette } from '@/hooks/useCommandPalette';
import { useAuth } from '@/hooks/useAuth';
import { getInitials } from '@/utils/helpers';
import jswLogo from '@/assets/logo/jsw-logo.svg';

export function Header() {
  const { user, logout } = useAuth();
  const { openPalette } = useCommandPalette();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = async () => {
    setAnchorEl(null);
    await logout();
    toast.success('Signed out successfully.');
    navigate(ROUTE_PATHS.LOGIN, { replace: true });
  };

  return (
    <AppBar
      position="sticky"
      color="inherit"
      sx={{
        backgroundColor: 'background.paper',
      }}
    >
      <Toolbar sx={{ minHeight: 72, px: 3, gap: 2 }}>
        <Box
          component="img"
          src={jswLogo}
          alt={`${APP_BRANDING.company} logo`}
          sx={{ width: 44, height: 44 }}
        />
        <Stack spacing={0.25} sx={{ flexGrow: 1 }}>
          <Typography variant="h6" color="primary.main">
            {APP_BRANDING.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {APP_BRANDING.subtitle}
          </Typography>
        </Stack>
        <Stack
          spacing={0.25}
          sx={{ textAlign: 'right', display: { xs: 'none', md: 'flex' } }}
        >
          <Typography variant="subtitle2" color="text.primary">
            {APP_BRANDING.company}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {APP_BRANDING.department}
          </Typography>
        </Stack>

        <Tooltip title="Command Search (Ctrl+K)">
          <IconButton onClick={openPalette} aria-label="Open command search">
            <SearchIcon />
          </IconButton>
        </Tooltip>

        {user ? (
          <>
            <Button
              onClick={(event) => setAnchorEl(event.currentTarget)}
              sx={{ textTransform: 'none', gap: 1.5 }}
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14 }}>
                {getInitials(user.fullName)}
              </Avatar>
              <Box sx={{ textAlign: 'left', display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {user.fullName}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.role === 'admin' ? 'Administrator' : 'Electrician'}
                </Typography>
              </Box>
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem onClick={handleLogout}>
                <LogoutOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
                Sign Out
              </MenuItem>
            </Menu>
          </>
        ) : null}
      </Toolbar>
    </AppBar>
  );
}

export default Header;
