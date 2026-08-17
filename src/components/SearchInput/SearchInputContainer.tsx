import useMoviesFilter from '../MoviesFilterContext/useMoviesFiter';
import SearchInputView from './SearchInputView';

const SearchInputContainer = () => {
  const { inputValue, setInputValue } = useMoviesFilter();
  // ось це так і виглядають контейнери, гуд)
  return <SearchInputView value={inputValue} setInputValue={setInputValue} />;
};

export default SearchInputContainer;
