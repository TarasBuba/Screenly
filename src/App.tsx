import './App.css';
import MoviesTableContainer from './components/MoviesTable/MoviesTableContainer';
import MoviesFilterProvider from './components/MoviesFilterContext/MoviesFilterProvider';

function App() {
  return (
    <>
      <MoviesFilterProvider>
        <MoviesTableContainer />
      </MoviesFilterProvider>
    </>
  );
}

export default App;
