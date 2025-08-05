'use client';

import React from 'react';
import { Box, Pagination as MuiPagination, Typography } from '@mui/material';
import { useMovies } from '@/hooks/useMovies';

const Pagination: React.FC = () => {
  const { currentPage, totalResults, searchQuery, filters, search } = useMovies();

  const totalPages = Math.ceil(totalResults / 10);

  if (totalResults <= 10) return null;

  const handlePageChange = async (event: React.ChangeEvent<unknown>, page: number) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const query = searchQuery || 'batman';
    
    await search(
      query,
      page,
      filters.type || undefined,
      filters.year || undefined
    );
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      mt: 4, 
      mb: 2,
      gap: 2,
      p: 3,
      backgroundColor: 'background.paper',
      borderRadius: 2,
      boxShadow: 1
    }}>
      <Typography variant="body2" color="text.secondary">
        Showing page {currentPage} of {totalPages} ({totalResults} total results)
      </Typography>
      <MuiPagination
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        color="primary"
        size="large"
        showFirstButton
        showLastButton
        siblingCount={1}
        boundaryCount={1}
        sx={{
          '& .MuiPagination-ul': {
            justifyContent: 'center'
          }
        }}
      />
    </Box>
  );
};

export default Pagination;