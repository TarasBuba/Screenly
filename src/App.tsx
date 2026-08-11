import './App.css';
import MoviesTableContainer from './components/MoviesTable/MoviesTableContainer';
import MoviesFilterProvider from './components/MoviesFilterContext/MoviesFilterProvider';
import { Suspense } from 'react';

function App() {
  return (
    <>
      <MoviesFilterProvider>
        <Suspense fallback={<div>Loading...</div>}>
          <MoviesTableContainer />
        </Suspense>
      </MoviesFilterProvider>
    </>
  );
}

export default App;
