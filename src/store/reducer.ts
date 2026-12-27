import { createReducer } from '@reduxjs/toolkit';
import { City, Offer } from '../types/offer';
import { fetchOffersAction, fetchReviewsAction } from './api-actions';
import { Review } from '../types/review';
import { changeCity } from './action';


export type State = {
  city: City;
  offers: Offer[];
  reviews: Review[];
  isOffersDataLoading: boolean;
};

const INITIAL_CITY: City = {
  name: 'Paris',
  location: { latitude: 48.85661, longitude: 2.351499, zoom: 12 },
};

export const initialState: State = {
  city: INITIAL_CITY,
  offers: [],
  reviews: [],
  isOffersDataLoading: false,
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(fetchOffersAction.pending, (state) => {
      state.isOffersDataLoading = true;
    })
    .addCase(fetchOffersAction.fulfilled, (state, action) => {
      state.offers = action.payload;
      state.isOffersDataLoading = false;
    })
    .addCase(fetchOffersAction.rejected, (state) => {
      state.isOffersDataLoading = false;
    })
    .addCase(fetchReviewsAction.fulfilled, (state, action) => {
      state.reviews = action.payload;
    });
});