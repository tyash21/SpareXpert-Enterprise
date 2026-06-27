import { Box } from '@mui/material';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { CommandPalette } from '@/components/common/CommandPalette';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { CommandPaletteProvider } from '@/contexts/CommandPaletteContext';
import { useCommandPalette } from '@/hooks/useCommandPalette';

function AppLayoutContent() {
  const { togglePalette } = useCommandPalette();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        togglePalette();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePalette]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Box sx={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <Sidebar />
        <Box
          component="main"
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            backgroundColor: 'background.default',
          }}
        >
          <Box sx={{ flex: 1, p: { xs: 2, md: 3 }, overflow: 'auto' }}>
            <Outlet />
          </Box>
          <Footer />
        </Box>
      </Box>
      <CommandPalette />
    </Box>
  );
}

export function AppLayout() {
  return (
    <CommandPaletteProvider>
      <AppLayoutContent />
    </CommandPaletteProvider>
  );
}

export default AppLayout;
