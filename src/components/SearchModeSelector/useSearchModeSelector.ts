// import useMoviesFilter from '../MoviesFilterContext/useMoviesFiter';

const useSearchModeSelector = ({ mode, setMode }: { mode: 'search' | 'filter'; setMode: (newMode: 'search' | 'filter') => void }) => {
    const handleModeChange = (newMode: 'search' | 'filter') => {
        setMode(newMode);
    }
    return { mode, handleModeChange };
}

export default useSearchModeSelector;