import { useState, useEffect, useTransition } from 'react';

const useSearchInput = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [debouncedValue, setDebouncedValue] = useState<string>('');
  const [, startTransition] = useTransition();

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
