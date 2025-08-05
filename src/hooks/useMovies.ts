'use client';

import { useCallback } from 'react';
import { useMovieContext } from '@/context/MovieContext';
import { searchMovies } from '@/utils/api';

export const useMovies = () => {
  const { state, dispatch } = useMovieContext();

  const search = useCallback(async (
    query: string,
    page: number = 1,
    type?: string,
    year?: string
  ) => {
    if (!query.trim()) {
      dispatch({ type: 'CLEAR_MOVIES' });
      return;
    }

    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });

    try {
      const response = await searchMovies(query, page, type, year);
      
      if (response.Response === 'False') {
        dispatch({ type: 'SET_ERROR', payload: response.Error || 'No movies found' });
        dispatch({ type: 'CLEAR_MOVIES' });
      } else {
        dispatch({ 
          type: 'SET_MOVIES', 
          payload: { 
            movies: response.Search || [], 
            totalResults: parseInt(response.totalResults || '0') 
          }
        });
        dispatch({ type: 'SET_CURRENT_PAGE', payload: page });
      }
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error instanceof Error ? error.message : 'An error occurred' 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [dispatch]);

  const setCurrentPage = useCallback((page: number) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: page });
  }, [dispatch]);

  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  }, [dispatch]);

  const setFilters = useCallback((filters: { type: 'movie' | 'series' | ''; year: string }) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, [dispatch]);

  const loadInitialMovies = useCallback(async () => {
    await search('batman', 1); 
    dispatch({ type: 'SET_INITIAL_LOAD', payload: false });
  }, [search, dispatch]);

  return {
    ...state,
    search,
    setCurrentPage,
    setSearchQuery,
    setFilters,
    loadInitialMovies
  };
};