import {
  Box,
  CircularProgress,
  Dialog,
  InputAdornment,
  List,
  ListItemButton,
  ListItemText,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCommandPalette } from '@/hooks/useCommandPalette';
import { searchService } from '@/services/SearchService';
import type { SearchResultItem } from '@/types/Search';

export function CommandPalette() {
  const { open, closePalette } = useCommandPalette();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setQuery('');
    setResults([]);
    closePalette();
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    let active = true;
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      const response = await searchService.globalSearch(query);
      if (active) {
        setResults(response.data ?? []);
        setLoading(false);
      }
    }, 200);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [open, query]);

  const handleSelect = (item: SearchResultItem) => {
    handleClose();
    if (item.path) {
      navigate(item.path, item.action === 'inventory:add' ? { state: { openAdd: true } } : undefined);
      return;
    }
    if (item.action === 'inventory:add') {
      navigate('/inventory', { state: { openAdd: true } });
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant="subtitle2" color="text.secondary">
          Command Search
        </Typography>
        <TextField
          autoFocus
          placeholder="Search pages, SAP codes, descriptions, commands..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
            <CircularProgress size={24} />
          </Box>
        ) : (
          <List dense sx={{ maxHeight: 360, overflow: 'auto' }}>
            {results.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ px: 1, py: 2 }}>
                {query ? 'No matching results found.' : 'Start typing to search the application.'}
              </Typography>
            ) : (
              results.map((item) => (
                <ListItemButton key={`${item.type}-${item.id}`} onClick={() => handleSelect(item)}>
                  <ListItemText
                    primary={item.label}
                    secondary={`${item.type.toUpperCase()} · ${item.description}`}
                  />
                </ListItemButton>
              ))
            )}
          </List>
        )}
        <Typography variant="caption" color="text.secondary">
          Press Ctrl+K anywhere to open command search.
        </Typography>
      </Box>
    </Dialog>
  );
}

export default CommandPalette;
