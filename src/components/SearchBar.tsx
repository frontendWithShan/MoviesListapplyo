'use client';

import React, { useState, useEffect } from 'react';
import { 
  TextField, 
  InputAdornment, 
  IconButton, 
  Paper,
  Box 
} from '@mui/material';
import { Search, Clear } from '@mui/icons-material';
import { useMovies } from '@/hooks/useMovies';

const SearchBar: React.FC = () => {
  const { searchQuery, setSearchQuery, search, filters, currentPage } = useMovies();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    if (!searchQuery) {
      search('batman', 1); 
    }
  }, []);

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      if (localQuery !== searchQuery) {
        setSearchQuery(localQuery);
      }
    }, 500);

    return () => clearTimeout(delayedSearch);
  }, [localQuery, searchQuery, setSearchQuery]);

  useEffect(() => {
    if (searchQuery && mounted) {
      search(
        searchQuery, 
        1, 
        filters.type || undefined, 
        filters.year || undefined
      );
    }
  }, [searchQuery, filters, search, mounted]);

  const handleClear = () => {
    setLocalQuery('');
    setSearchQuery('');
    search('batman', 1);
  };

  if (!mounted) {
    return (
      <Paper elevation={2} sx={{ mb: 3 }}>
        <Box sx={{ p: 2 }}>
          <Box sx={{ 
            height: 56, 
            backgroundColor: 'grey.100', 
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'grey.300'
          }} />
        </Box>
      </Paper>
    );
  }

  return (
    <Paper elevation={2} sx={{ mb: 3, backgroundColor: 'background.paper' }}>
      <Box sx={{ p: 2 }}>
        <TextField
          id="movie-search-input"
          fullWidth
          variant="outlined"
          placeholder="Search movies and TV series..."
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search color="primary" />
              </InputAdornment>
            ),
            endAdornment: localQuery && (
              <InputAdornment position="end">
                <IconButton 
                  onClick={handleClear} 
                  edge="end"
                  aria-label="clear search"
                  color="primary"
                >
                  <Clear />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'background.paper',
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'primary.main',
              },
            },
          }}
        />
      </Box>
    </Paper>
  );
};

export default SearchBar;