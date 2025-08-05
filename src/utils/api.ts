import { SearchResponse, MovieDetails } from '@/types/movie';

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_OMDB_BASE_URL;

export const searchMovies = async (
  query: string,
  page: number = 1,
  type?: string,
  year?: string
): Promise<SearchResponse> => {
  try {
    let url = `${BASE_URL}?s=${encodeURIComponent(query)}&page=${page}&apikey=${API_KEY}`;
    
    if (type) {
      url += `&type=${type}`;
    }
    
    if (year) {
      url += `&y=${year}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.Error || 'Failed to search movies');
    }
    
    return data;
  } catch (error) {
    console.error('Search error:', error);
    throw error;
  }
};

export const getMovieDetails = async (id: string): Promise<MovieDetails> => {
  try {
    const response = await fetch(
      `${BASE_URL}?i=${id}&apikey=${API_KEY}&plot=full`
    );
    const data = await response.json();
    
    if (!response.ok || data.Response === 'False') {
      throw new Error(data.Error || 'Failed to fetch movie details');
    }
    
    return data;
  } catch (error) {
    console.error('Movie details error:', error);
    throw error;
  }
};