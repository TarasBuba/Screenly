import { useQuery } from '@tanstack/react-query';
import { createFileRoute, notFound } from '@tanstack/react-router';

const bearerToken = import.meta.env.VITE_TMDB_BEARER_TOKEN;

export const Route = createFileRoute('/movie/$movieId')({
  loader: async ({ context, params }) => {
    await context.queryClient.ensureQueryData({
      queryKey: ['movieId', params.movieId],
      queryFn: async () => {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${params.movieId}`,
          {
            headers: {
              Authorization: `Bearer ${bearerToken}`,
              accept: 'application/json',
            },
          },
        );
        if (!res.ok) {
          if (res.status === 404) {
            throw notFound();
          }
          throw new Error('Network response was not ok');
        }
        return res.json();
      },
    });
    return { movieId: params.movieId };
  },
  component: () => {
    const movieId = Route.useParams().movieId;
    const { data } = useQuery({
      queryKey: ['movieId', movieId],
      queryFn: async () => {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}`,
          {
            headers: {
              Authorization: `Bearer ${bearerToken}`,
              accept: 'application/json',
            },
          },
        );
        return res.json();
      },
    });
    return (
      <div className="m-auto min-w-xl p-4 bg-black">
        <div className="relative z-10 h-60">
          <img
            src={'https://image.tmdb.org/t/p/w1280' + data?.backdrop_path}
            alt="Backdrop Image"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        </div>
        <div className="flex gap-20 justify-center" >
          <div >
            <img src={'https://image.tmdb.org/t/p/w500' + data?.poster_path} alt={data?.title} className='rounded-lg'/>
          </div>
            <div className="flex flex-col gap-2 max-w-2/6">
            <h1 className="text-3xl font-bold text-gray-900 ">{data?.title}</h1>
            <p className="text-gray-600">{data?.overview}</p>
            <p className="text-gray-500">Release Date: {data?.release_date}</p>
            <p className="text-gray-500">Rating: {data?.vote_average}</p>
            <p className="text-gray-500">Vote Count: {data?.vote_count}</p>
            <p className="text-gray-500">Popularity: {data?.popularity}</p>
            <p></p>
          </div>
        </div>
      </div>
    );
  },
  errorComponent: ({ error }) => {
    return <div>Something went wrong: {error.message}</div>;
  },
  notFoundComponent: () => {
    return <div>Page not found</div>;
  },
});
