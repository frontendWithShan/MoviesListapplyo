import React from 'react';
import MovieDetails from '@/components/MovieDetails';

interface PageProps {
  params: {
    id: string;
  };
}

export default function MovieDetailsPage({ params }: PageProps) {
  return <MovieDetails id={params.id} />;
}

export async function generateMetadata({ params }: PageProps) {
  return {
    title: `Movie Details - ${params.id}`,
    description: 'View detailed information about this movie or TV series',
  };
}