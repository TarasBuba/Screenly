import  moviesQueryOptions  from '../../queries/movies.queries.ts';
import { useSuspenseQuery } from '@tanstack/react-query';

function useMoviesTable(
  page: number,
  sortBy: string,
  currentGenre: number | null,
  debouncedValue: string,
) {
  return useSuspenseQuery(
    moviesQueryOptions({ page, sortBy, currentGenre, debouncedValue }),
  );
}

export default useMoviesTable;
