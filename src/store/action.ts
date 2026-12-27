
import { createAction } from '@reduxjs/toolkit';
import { City, Offer } from '../mocks/offers';

export const ActionType = {
  CHANGE_CITY: 'offer/changeCity',
  LOAD_OFFERS: 'offer/loadOffers',
} as const;

export const changeCity = createAction<{ city: City }>(ActionType.CHANGE_CITY);
export const loadOffers = createAction<{ offers: Offer[] }>(ActionType.LOAD_OFFERS);