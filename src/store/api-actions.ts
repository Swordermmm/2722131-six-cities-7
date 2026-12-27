import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosInstance } from 'axios';
import { AppDispatch, RootState } from './index';
import { Offer } from '../types/offer';
import { Review } from '../types/review';
import { UserData, AuthData } from '../types/user';
import { saveToken, dropToken } from '../services/token';

const APIRoute = {
  Offers: '/offers',
  Login: '/login',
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

export const checkAuthAction = createAsyncThunk<
  UserData,
  undefined,
  { dispatch: AppDispatch; state: RootState; extra: AxiosInstance }
>('user/checkAuth', async (_arg, { extra: api }) => {
  const { data } = await api.get<UserData>(APIRoute.Login);
  return data;
});

export const loginAction = createAsyncThunk<
  UserData,
  AuthData,
  { dispatch: AppDispatch; state: RootState; extra: AxiosInstance }
>('user/login', async ({ email, password }, { extra: api }) => {
  try {
    const { data } = await api.post<UserData>(APIRoute.Login, { email, password });
    saveToken(data.token); 
    return data;
  } catch (error) {
    throw error; 
  }
});

export const logoutAction = createAsyncThunk<
  void,
  undefined,
  { dispatch: AppDispatch; state: RootState; extra: AxiosInstance }
>('user/logout', async (_arg, { extra: api }) => {
  await api.delete(APIRoute.Login);
  dropToken();
});
