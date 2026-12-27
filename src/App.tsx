import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from './hooks/useDispatch';
import { checkAuthAction } from './store/api-actions';
import { RootState } from './store';
import { AuthorizationStatus } from './const/const';

import MainPage from './pages/MainPage/MainPage';
import OfferPage from './pages/OfferPage/OfferPage';
import FavouritesPage from './pages/FavouritesPage/FavouritesPage';
import LoginPage from './pages/LoginPage/LoginPage';
import PrivateRoute from './auth/PrivatePath';
import Spinner from './components/Spinner/Spinner';

function App(): JSX.Element {
  const dispatch = useAppDispatch();
  const isOffersDataLoading = useSelector(
    (state: RootState) => state.DATA.isOffersDataLoading,
  );
  const authorizationStatus = useSelector(
    (state: RootState) => state.DATA.authorizationStatus,
  );

  useEffect(() => {
    dispatch(checkAuthAction());
  }, [dispatch]);

  if (
    isOffersDataLoading ||
    authorizationStatus === AuthorizationStatus.Unknown
  ) {
    return <Spinner />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/favorites"
          element={
            <PrivateRoute>
              <FavouritesPage />
            </PrivateRoute>
          }
        />
        <Route path="/offer/:id" element={<OfferPage />} />
        <Route
          path="*"
          element={
            <>
              <h1>
                404. <br />
                <small>Page not found</small>
              </h1>
              <Link to="/">Go to main page</Link>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
