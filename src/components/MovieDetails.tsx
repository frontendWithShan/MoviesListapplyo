'use client';

import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Box,
  Typography,
  Chip,
  Grid,
  Button,
  Rating,
  Divider,
  Card,
  CardContent
} from '@mui/material';
import { ArrowBack, Star } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { MovieDetails as MovieDetailsType } from '@/types/movie';
import { getMovieDetails } from '@/utils/api';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import Image from 'next/image';

interface MovieDetailsProps {
  id: string;
}

const MovieDetails: React.FC<MovieDetailsProps> = ({ id }) => {
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const details = await getMovieDetails(id);
        setMovie(details);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  const getTypeColor = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'movie':
        return 'primary';
      case 'series':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const getRatingValue = (rating: string) => {
    const numRating = parseFloat(rating);
    return isNaN(numRating) ? 0 : numRating / 2;};

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return <ErrorMessage message="Movie not found" />;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ mb: 3 }}
        variant="outlined"
      >
        Back to Search
      </Button>

      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        <Grid container>
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'relative', height: { xs: 400, md: 600 } }}>
              <Image
                src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.webp'}
                alt={movie.Title}
                fill
                style={{ objectFit: 'cover' }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/placeholder-movie.webp';
                }}
              />
            </Box>
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Box sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
                  {movie.Title}
                </Typography>
                <Chip 
                  label={movie.Type} 
                  color={getTypeColor(movie.Type) as any}
                  sx={{ textTransform: 'capitalize' }}
                />
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Typography variant="h6" color="text.secondary">
                  {movie.Year}
                </Typography>
                {movie.Rated && (
                  <Chip label={movie.Rated} variant="outlined" size="small" />
                )}
                {movie.Runtime && (
                  <Typography variant="body2" color="text.secondary">
                    {movie.Runtime}
                  </Typography>
                )}
              </Box>

              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Rating
                    value={getRatingValue(movie.imdbRating)}
                    readOnly
                    precision={0.1}
                    icon={<Star fontSize="inherit" />}
                  />
                  <Typography variant="body2">
                    {movie.imdbRating}/10 ({movie.imdbVotes} votes)
                  </Typography>
                </Box>
              )}

              {movie.Plot && movie.Plot !== 'N/A' && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Plot
                  </Typography>
                  <Typography variant="body1" paragraph>
                    {movie.Plot}
                  </Typography>
                </Box>
              )}

              <Divider sx={{ my: 3 }} />

              <Grid container spacing={3}>
                {movie.Genre && movie.Genre !== 'N/A' && (
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          Genre
                        </Typography>
                        <Typography variant="body1">
                          {movie.Genre}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}

                {movie.Director && movie.Director !== 'N/A' && (
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          Director
                        </Typography>
                        <Typography variant="body1">
                          {movie.Director}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}

                {movie.Actors && movie.Actors !== 'N/A' && (
                  <Grid item xs={12}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          Cast
                        </Typography>
                        <Typography variant="body1">
                          {movie.Actors}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}

                {movie.Released && movie.Released !== 'N/A' && (
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          Released
                        </Typography>
                        <Typography variant="body1">
                          {movie.Released}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}

                {movie.Language && movie.Language !== 'N/A' && (
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          Language
                        </Typography>
                        <Typography variant="body1">
                          {movie.Language}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}

                {movie.Awards && movie.Awards !== 'N/A' && (
                  <Grid item xs={12}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          Awards
                        </Typography>
                        <Typography variant="body1">
                          {movie.Awards}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default MovieDetails;