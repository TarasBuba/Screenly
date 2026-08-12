import MoviesFilterContext from './MoviesFilterContext';
import { useState } from 'react';
import useSearchInput from '../SearchInput/useSearchInput';

const MoviesFilterProvider = ({ children }: { children: React.ReactNode }) => {
  const { inputValue, setInputValue, debouncedValue } = useSearchInput();
  const [currentGenre, setCurrentGenre] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<string>('popularity.desc');
  const [mode, setMode] = useState<'search' | 'filter'>('filter');
  const changeMode = (newMode: 'search' | 'filter') => {
    if(newMode === 'search') {
      setMode(newMode);
      setCurrentGenre(null);
      setSortBy('popularity.desc');
    }else if(newMode === 'filter') {
      setMode(newMode);
      setInputValue('');
    }
  }

  return (
    <>
      <MoviesFilterContext.Provider
        value={{
          setCurrentGenre,
          sortBy,
          setSortBy,
          currentGenre,
          debouncedValue,
          inputValue,
          setInputValue,
          mode,
          // setMode,
          changeMode,
        }}
      >
        {children}
      </MoviesFilterContext.Provider>
    </>
  );
};

export default MoviesFilterProvider;
