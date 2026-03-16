import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { IProduct } from '../interface/product';

const BASE_URL = 'https://ip-194-99-21-145-139178.vps.hosted-by-mvps.net/api/v1';

interface IProductsResponse {
  success: boolean;
  data: {
    products: IProduct[];
  };
}

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    getProducts: builder.query<IProduct[], void>({
      query: () => '/products',
      transformResponse: (response: IProductsResponse) => response.data.products,
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
