'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  CardActionArea
} from '@mui/material';
import Image from 'next/image';
import { Movie } from '@/types/movie';
import { useRouter } from 'next/navigation';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/movie/${movie.imdbID}`);
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'movie':
        return 'primary';
      case 'series':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <Card 
      sx={{ 
        height: 480, 
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease-in-out',
        backgroundColor: 'background.paper',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 10px 25px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        },
        cursor: 'pointer'
      }}
    >
      <CardActionArea 
        onClick={handleClick} 
        sx={{ 
          height: '100%',
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'stretch',
          justifyContent: 'flex-start'
        }}
      >
        <Box sx={{ position: 'relative', width: '100%', height: 320 }}>
          <Box sx={{ position: 'relative', width: '100%', height: 320 }}>
  <Image
    src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.webp'}
    alt={movie.Title}
    fill
    sizes="(max-width: 600px) 100vw, 300px"
    style={{
      objectFit: 'cover',
      borderTopLeftRadius: '12px',
      borderTopRightRadius: '12px',
      backgroundColor: '#e0e0e0',
    }}
    onError={(e) => {
      const target = e.target as HTMLImageElement;
      if (!target.src.includes('placeholder-movie.webp')) {
        target.src = '/placeholder-movie.webp';
      }
    }}
  />
</Box>

        </Box>
        
        <CardContent sx={{ 
          flexGrow: 1, 
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: 160 
        }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Typography 
                variant="h6" 
                component="h2"
                sx={{ 
                  fontSize: '1rem',
                  fontWeight: 600,
                  lineHeight: 1.3,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  flex: 1,
                  mr: 1,
                  minHeight: '2.6em' 
                }}
              >
                {movie.Title}
              </Typography>
              <Chip 
                label={movie.Type}
                size="small"
                color={getTypeColor(movie.Type) as any}
                sx={{ 
                  textTransform: 'capitalize',
                  flexShrink: 0
                }}
              />
            </Box>
          </Box>
          
          <Box sx={{ mt: 'auto' }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              {movie.Year}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default MovieCard;