import { useState, useEffect, useTransition } from 'react';

const useSearchInput = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [debouncedValue, setDebouncedValue] = useState<string>('');
  const [, startTransition] = useTransition();

  /**
   * transition виглядає тут зайвим
   * транзішн каже реакту, що оновлення цього стейту не є пріоритетним, це корисно коли юайка одразу реагує на зміну стейту, і ти хочеш, щоб реакція на зміну була швидкою, а оновлення стейту не блокувало юайку
   * але в даному випадку, ти робиш debounce, і значення не обновиться частіше, ніж раз в 500 мс, тому транзішн тут не дає ніякої користі
   * а 500мс я б передав в пропс, зробив конфігурабельним,а по дефолту 500
   */
  useEffect(() => {
    const currInterval = setTimeout(
      () =>
        startTransition(() => {
          setDebouncedValue(inputValue);
        }),
      500,
    );

    return () => clearTimeout(currInterval);
  }, [inputValue]);

  return { inputValue, setInputValue, debouncedValue };
};

export default useSearchInput;
