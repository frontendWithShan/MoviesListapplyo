'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Movie, SearchFilters } from '@/types/movie';

interface MovieState {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalResults: number;
  searchQuery: string;
  filters: SearchFilters;
  isInitialLoad: boolean;
}

type MovieAction = 
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_MOVIES'; payload: { movies: Movie[]; totalResults: number } }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_CURRENT_PAGE'; payload: number }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTERS'; payload: SearchFilters }
  | { type: 'CLEAR_MOVIES' }
  | { type: 'SET_INITIAL_LOAD'; payload: boolean };

const initialState: MovieState = {
  movies: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalResults: 0,
  searchQuery: '',
  filters: { type: '', year: '' },
  isInitialLoad: true
};

const movieReducer = (state: MovieState, action: MovieAction): MovieState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_MOVIES':
      return { 
        ...state, 
        movies: action.payload.movies, 
        totalResults: action.payload.totalResults,
        error: null,
        isInitialLoad: false
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false, isInitialLoad: false };
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload, currentPage: 1 };
    case 'SET_FILTERS':
      return { ...state, filters: action.payload, currentPage: 1 };
    case 'CLEAR_MOVIES':
      return { ...state, movies: [], totalResults: 0, error: null };
    case 'SET_INITIAL_LOAD':
      return { ...state, isInitialLoad: action.payload };
    default:
      return state;
  }
};

const MovieContext = createContext<{
  state: MovieState;
  dispatch: React.Dispatch<MovieAction>;
} | undefined>(undefined);

export const MovieProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(movieReducer, initialState);

  return (
    <MovieContext.Provider value={{ state, dispatch }}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (context === undefined) {
    throw new Error('useMovieContext must be used within a MovieProvider');
  }
  return context;
};