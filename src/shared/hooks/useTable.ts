import { useState, useCallback } from 'react';
import type { ApiResponse, PageResult, PaginationParams } from '../types/common';

type FetchFn<T> = (params: PaginationParams) => Promise<ApiResponse<PageResult<T>>>;

export function useTable<T>(fetchFn: FetchFn<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState<PaginationParams>({ page: 1, pageSize: 10 });

  const fetchData = useCallback(async (p?: PaginationParams) => {
    const query = { ...params, ...p };
    setParams(query);
    setLoading(true);
    try {
      const res = await fetchFn(query);
      if (res.code === 0) {
        setData(res.data.list);
        setTotal(res.data.total);
      }
    } finally {
      setLoading(false);
    }
  }, [params, fetchFn]);

  const refresh = useCallback(() => fetchData(), [fetchData]);

  return { data, loading, total, params, fetchData, refresh, setParams };
}
