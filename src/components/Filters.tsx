'use client';

import React, { useState, useEffect } from 'react';
import {
  Paper,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Typography,
  Chip,
  Button
} from '@mui/material';
import { FilterList, Clear } from '@mui/icons-material';
import { useMovies } from '@/hooks/useMovies';

const Filters: React.FC = () => {
  const { filters, setFilters, searchQuery, search } = useMovies();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleTypeChange = async (value: string) => {
    const newFilters = {
      ...filters,
      type: value as 'movie' | 'series' | ''
    };
    setFilters(newFilters);
    
    const query = searchQuery || 'batman';
    await search(
      query,
      1, 
      newFilters.type || undefined,
      newFilters.year || undefined
    );
  };

  const handleYearChange = async (value: string) => {
    if (value && !/^\d{0,4}$/.test(value)) {
      return;
    }
    
    const newFilters = {
      ...filters,
      year: value
    };
    setFilters(newFilters);
    
    if (value.length === 4 || value.length === 0) {
      const query = searchQuery || 'batman';
      await search(
        query,
        1, 
        newFilters.type || undefined,
        newFilters.year || undefined
      );
    }
  };

  const clearFilters = async () => {
    const newFilters = { type: '', year: '' };
    setFilters(newFilters);
    
    const query = searchQuery || 'batman';
    await search(query, 1);
  };

  const hasActiveFilters = filters.type || filters.year;

  if (!mounted) {
    return (
      <Paper elevation={1} sx={{ mb: 3 }}>
        <Box sx={{ p: 2 }}>
          <Box sx={{ 
            height: 80, 
            backgroundColor: 'grey.100', 
            borderRadius: 1 
          }} />
        </Box>
      </Paper>
    );
  }

  return (
    <Paper elevation={1} sx={{ mb: 3, backgroundColor: 'background.paper' }}>
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 2 }}>
          <FilterList color="primary" />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Filters
          </Typography>
          {hasActiveFilters && (
            <Button
              variant="outlined"
              size="small"
              startIcon={<Clear />}
              onClick={clearFilters}
              sx={{ textTransform: 'none' }}
            >
              Clear all
            </Button>
          )}
        </Box>
        
        <Box sx={{ 
          display: 'flex', 
          gap: 3, 
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          '@media (max-width: 600px)': {
            flexDirection: 'column',
            gap: 2
          }
        }}>
          <FormControl sx={{ minWidth: 140 }}>
            <InputLabel id="type-filter-label">Type</InputLabel>
            <Select
              labelId="type-filter-label"
              value={filters.type}
              label="Type"
              onChange={(e) => handleTypeChange(e.target.value)}
              sx={{ backgroundColor: 'background.paper' }}
            >
              <MenuItem value="">All Types</MenuItem>
              <MenuItem value="movie">Movies</MenuItem>
              <MenuItem value="series">TV Series</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Release Year"
            variant="outlined"
            value={filters.year}
            onChange={(e) => handleYearChange(e.target.value)}
            sx={{ minWidth: 140 }}
            placeholder="e.g. 2023"
            inputProps={{
              maxLength: 4,
              pattern: '[0-9]{4}'
            }}
            helperText={filters.year && filters.year.length < 4 ? "Enter 4-digit year" : ""}
          />

          {hasActiveFilters && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>
                Active:
              </Typography>
              {filters.type && (
                <Chip
                  label={`Type: ${filters.type === 'movie' ? 'Movies' : 'TV Series'}`}
                  size="small"
                  onDelete={() => handleTypeChange('')}
                  color="primary"
                  variant="outlined"
                />
              )}
              {filters.year && (
                <Chip
                  label={`Year: ${filters.year}`}
                  size="small"
                  onDelete={() => handleYearChange('')}
                  color="primary"
                  variant="outlined"
                />
              )}
            </Box>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

export default Filters;