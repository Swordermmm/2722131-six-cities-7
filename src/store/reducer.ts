import { createReducer } from '@reduxjs/toolkit';
import { City, Offer } from '../mocks/offers';
import { changeCity, loadOffers } from './action';


export type State = {
  city: City;
  offers: Offer[];
};

const INITIAL_CITY: City = {
  name: 'Paris',
  location: { latitude: 48.85661, longitude: 2.351499, zoom: 12 },
};

export const initialState: State = {
  city: INITIAL_CITY,
  offers: [],
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload.city;
    })
    .addCase(loadOffers, (state, action) => {
      state.offers = action.payload.offers;
    });
});