import { useQuery } from '@tanstack/react-query';

/**
 * всі інші речі які стосуються запитів лежать окремо
 * а тут вдруг все прям в квері, краще тримати один підхід, щоб було зроузміло де що лежить)
 * 
 * і тут же опишу глобально по підходу
 * все ще бачу трохи намішано, апі логіка розкидана трохи
 * 
 * спробуй так: зробити один обʼєкт який буде відповідати за апі запити, і в ньому будуть методи які роблять запити, і вони будуть повертати проміс з даними
 * той обʼєкт кладеш в контекст, де треба його дістаєш і викликаєш методи, які роблять запити
 * тодй квері функції будуть виглядати так: queryFn: () => api.getGenres() і все, без fetch і тд, все в одному місці
 * ну і от зараз ми будемо міняти підхід до роботи з сервером,в скількох файлах тобі треба буде зміни робити?)) а так був би один файл
 * твої компоненти і ці функції які роблять запити, не повинні знати що там за апі, вони просто викликають методи
 * тоді код на багато чистіше і на багато простіше читається і підтримується
 */
function useGenresFilter() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: async () => {
      const bearerToken = import.meta.env.VITE_TMDB_BEARER_TOKEN;
      const response = await fetch(
        `https://api.themoviedb.org/3/genre/movie/list`,
        {
          headers: {
            Authorization: `Bearer ${bearerToken}`,
            accept: 'application/json',
          },
        },
      );
      const data = await response.json();
      return data.genres;
    },
  });
}

export default useGenresFilter;
