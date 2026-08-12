import { Link } from '@tanstack/react-router';
import useGenres from '../../hooks/useGenres';

type props = {
  movies: {
    id?: number;
    poster_path: string;
    title: string;
    original_title: string;
    genre_ids: number[];
    release_date: string;
    vote_average: number;
    vote_count: number;
    popularity: number;
  }[];
  totalPages: number;
};

const ViewMoviesTable = ({ movies }: props) => {
  const genres = useGenres();

  return (
    <>
      <div className="overflow-x-auto shadow-md rounded-lg ">
        <table className="w-full table-auto">
          <thead className="bg-gray-800 text-white">
            <tr className="uppercase text-xs tracking-wider">
              <th className="px-4 py-2 text-left ">Poster</th>
              <th className="px-4 py-2 text-left ">Title</th>
              <th className="px-4 py-2 text-left">Genre</th>
              <th className="px-4 py-2 text-left">Release Date</th>
              <th className="px-4 py-2 text-left">Vote Average</th>
              <th className="px-4 py-2 text-left">Vote Count</th>
              <th className="px-4 py-2 text-left">Popularity</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 ">
            {movies.map((movie) => (
              <tr key={movie.id} className="border-b border-gray-200 relative hover:cursor-pointer hover:opacity-80" >
                <td className="px-4 py-2 ">
                  <img
                    src={'https://image.tmdb.org/t/p/w185' + movie.poster_path}
                    alt={movie.title}
                    className="w-48 h-64 rounded-md"
                  />
                </td>
                 
                <td className="px-4 py-2">
                    {movie.title}
                </td>
                   
                <td className="px-4 py-2">
                  {movie.genre_ids
                    ?.map((genreId: number) => genres?.find((genre: { id: number; name: string }) => genre.id === genreId)?.name ?? '')
                    .join(', ')}
                </td>
                <td className="px-4 py-2">{new Date(movie.release_date).toLocaleDateString('en-US',{year: 'numeric', month: 'long', day: 'numeric'})}</td>
                <td className="px-4 py-2">{movie.vote_average.toFixed(2)}</td>
                <td className="px-4 py-2">{movie.vote_count}</td>
                <td className="px-4 py-2">{movie.popularity.toFixed(0)} 
                   <Link
                    to={`/movie/$movieId`}
                    params={{ movieId: String(movie.id) }}
                    className="after:absolute after:inset-0 after:content-['']"
                    />
                    </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ViewMoviesTable;
