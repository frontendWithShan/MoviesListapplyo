'use client';

import React, { useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardContent
} from '@mui/material';
import { useMovies } from '@/hooks/useMovies';
import SearchBar from '@/components/SearchBar';
import Filters from '@/components/Filters';
import MovieCard from '@/components/MovieCard';
import Pagination from '@/components/Pagination';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';

export default function Home() {
  const { movies, loading, error, searchQuery, totalResults, search } = useMovies();

  useEffect(() => {
    if (!searchQuery && movies.length === 0 && !loading) {
      search('batman', 1); 
    }
  }, []);

  const renderContent = () => {
    if (loading) {
      return <LoadingSpinner />;
    }

    if (error) {
      return <ErrorMessage message={error} />;
    }

    if (movies.length === 0 && !searchQuery) {
      return (
        <Card sx={{ mt: 4 }}>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h4" gutterBottom color="text.secondary">
              🎬 Welcome to Movie Search
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Loading popular movies...
            </Typography>
          </CardContent>
        </Card>
      );
    }

    if (movies.length === 0 && searchQuery) {
      return (
        <Card sx={{ mt: 4 }}>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h5" gutterBottom color="text.secondary">
              No results found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Try adjusting your search terms or filters
            </Typography>
          </CardContent>
        </Card>
      );
    }

    return (
      <>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" color="text.secondary">
            {searchQuery 
              ? `Found ${totalResults} results for "${searchQuery}"`
              : `Showing ${totalResults} popular movies`
            }
          </Typography>
        </Box>
        
        <Grid 
          container 
          spacing={3}
          sx={{
           '& .MuiGrid-item': {
              display: 'flex'
            }
          }}
        >
          {movies.map((movie) => (
            <Grid 
              item 
              xs={12} 
              sm={6} 
              md={4} 
              lg={3} 
              key={movie.imdbID}
              sx={{ display: 'flex' }}
            >
              <MovieCard movie={movie} />
            </Grid>
          ))}
        </Grid>
        
        <Pagination />
      </>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <SearchBar />
      <Filters />
      {renderContent()}
    </Container>
  );
}