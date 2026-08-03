import useMoviesFilter from '../MoviesFilterContext/useMoviesFiter';
// import useSearchModeSelector from './useSearchModeSelector';
import ViewSearchModeSelector from './ViewSearchModeSelector';

const ContainerSearchModeSelector = () => {
  const { mode, changeMode } = useMoviesFilter();

  return (
    <ViewSearchModeSelector mode={mode} handleModeChange={changeMode} />
  );
};

export default ContainerSearchModeSelector;
