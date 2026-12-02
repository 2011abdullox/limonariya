import { useCallback, useEffect, useState } from 'react';

/**
 * Asinxron API so'rovlari uchun qayta ishlatiladigan hook.
 * Yuklanish, xatolik va qayta urinish holatlarini boshqaradi.
 */
export function useAsyncData(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err?.message || "Ma'lumotlarni yuklashda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, retry: load };
}
