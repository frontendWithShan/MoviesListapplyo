import MovieDetails from '@/components/MovieDetails';
import type { Metadata } from 'next';

export default function MovieDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  return <MovieDetails id={params.id} />;
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  return {
    title: `Movie Details - ${params.id}`,
    description: 'View detailed information about this movie or TV series',
  };
}
