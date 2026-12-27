import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosInstance } from 'axios';
import { AppDispatch, RootState } from './index';
import { Offer } from '../types/offer';
import { Review } from '../types/review';

const APIRoute = {
  Offers: '/offers',
} as const;

export const fetchOffersAction = createAsyncThunk<
  Offer[], 
  undefined, 
  {
    dispatch: AppDispatch;
    state: RootState;
    extra: AxiosInstance;
  }
>('data/fetchOffers', async (_arg, { extra: api }) => {
  const { data } = await api.get<Offer[]>(APIRoute.Offers);
  return data;
});

export const fetchReviewsAction = createAsyncThunk<
  Review[],
  string,
  { dispatch: AppDispatch; state: RootState; extra: AxiosInstance }
>('data/fetchReviews', async (offerId, { extra: api }) => {
  const { data } = await api.get<Review[]>(`/comments/${offerId}`);
  return data;
});