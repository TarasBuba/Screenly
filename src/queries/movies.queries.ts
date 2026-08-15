import { keepPreviousData, queryOptions } from '@tanstack/react-query';

type MoviesQueryOptions = {
  page: number;
  sortBy: string;
  currentGenre: number | null;
  debouncedValue: string;
};

export default function moviesQueryOptions({
  page,
  sortBy,
  currentGenre,
  debouncedValue,
}: MoviesQueryOptions) {
  return queryOptions({
    queryKey: ['movies', page, sortBy, currentGenre, debouncedValue],
    queryFn: () => fetchMovies({ page, sortBy, currentGenre, debouncedValue }),
    placeholderData: keepPreviousData,
  });
}

async function fetchMovies({
  page,
  sortBy,
  currentGenre,
  debouncedValue,
}: MoviesQueryOptions) {
  const bearerToken = import.meta.env.VITE_TMDB_BEARER_TOKEN;
  const genreParam = currentGenre ? `with_genres=${currentGenre}` : '';

  const searchUrl = `https://api.themoviedb.org/3/search/movie?query=${debouncedValue}&page=${page}`;

  const discoverUrl = `https://api.themoviedb.org/3/discover/movie?page=${page}&sort_by=${sortBy}&${genreParam}`;

  const url = debouncedValue ? searchUrl : discoverUrl;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${bearerToken}`, // на сервер)
      accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  /**
   * помилку можна обробити і вивести текст якийсь
   */

  const data = await response.json();

  return { movies: data.results, totalPages: data.total_pages };
}

// export default { moviesQueryOptions, fetchMovies };
