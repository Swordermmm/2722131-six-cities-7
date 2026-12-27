
import { createAction } from '@reduxjs/toolkit';
import { City } from '../types/offer';

export const ActionType = {
  CHANGE_CITY: 'city/changeCity',
} as const;

export const changeCity = createAction<City>(ActionType.CHANGE_CITY);