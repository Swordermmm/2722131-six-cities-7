
import { createAction } from '@reduxjs/toolkit';
import { City } from '../types/offer';
import { AuthorizationStatus } from '../const/const';

export const ActionType = {
  CHANGE_CITY: 'city/changeCity',
  REQUIRE_AUTHORIZATION: 'user/requireAuthorization',
} as const;

export const changeCity = createAction<City>(ActionType.CHANGE_CITY);
export const requireAuthorization = createAction<AuthorizationStatus>(ActionType.REQUIRE_AUTHORIZATION);