import useMoviesTable from './useMoviesTable';
import ViewMoviesTable from './ViewMoviesTable';
import Pagination from '../Pagination';
import usePagination from '../../hooks/usePagination';
import SortBy from '../SortBy/SortBy';
import ContainerGenresFilter from '../GenreFilter/ContainerGenresFilter';
import SearchInputContainer from '../SearchInput/SearchInputContainer';
import useMoviesFilter from '../MoviesFilterContext/useMoviesFiter';
import ContainerSearchModeSelector from '../SearchModeSelector/ContainerSearchModeSelector';
import { useTransition } from 'react';

const ContainerMoviesTable = () => {
  const {
    currentGenre,
    setCurrentGenre,
    sortBy,
    setSortBy,
    debouncedValue,
    mode,
  } = useMoviesFilter();
  const { page, nextPage, prevPage, resetPage } = usePagination();

  const [, startTransition] = useTransition();

  const handleSortChange = (newValue: string) => {
    startTransition(() => {
      setSortBy(newValue);
      resetPage();
    });
  };
  const { data} = useMoviesTable(
    page,
    sortBy,
    currentGenre,
    debouncedValue,
  );

  const handleGenreChange = (id: number | null) => {
  startTransition(() => {
    setCurrentGenre(id);
  });
};
 
  const movies = data?.movies;
  const totalPages = data?.totalPages;

  return (
    <div className="m-auto p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sticky top-0 backdrop-blur-md z-10 bg-opacity-50 rounded-md">
        <h1 className="text-2xl font-bold text-gray-900">Movies</h1>
        <div className="grid-cols-[auto_minmax(510px,1fr)] grid gap-4">
          <ContainerSearchModeSelector />

            {mode === 'search' ? (
              <SearchInputContainer />
            ) : (
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <SortBy sortBy={sortBy} onSortChange={handleSortChange} />
                <ContainerGenresFilter
                  currentGenre={currentGenre}
                  setCurrentGenre={handleGenreChange}
                />
              </div>
            )}
         
        </div>
      </div>
      <ViewMoviesTable movies={movies} totalPages={totalPages} />
      <Pagination
        page={page}
        totalPages={totalPages}
        nextPage={nextPage}
        prevPage={prevPage}
      />
    </div>
  );
};

export default ContainerMoviesTable;
