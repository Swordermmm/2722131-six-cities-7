import MainPage from './pages/MainPage/MainPage';
import OfferPage from './pages/OfferPage/OfferPage';
import FavouritesPage from './pages/FavouritesPage/FavouritesPage';
import Login from './pages/LoginPage/LoginPage';
import PrivatePath from './auth/PrivatePath';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { fetchOffersAction } from './store/api-actions';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import Spinner from './components/Spinner/Spinner';
import { useAppDispatch } from './hooks/useDispatch';

function App(): JSX.Element {
  const dispatch = useAppDispatch();
  const isOffersDataLoading = useSelector(
    (state: RootState) => state.DATA.isOffersDataLoading,
  );

  useEffect(() => {
    dispatch(fetchOffersAction());
  }, [dispatch]);

  if (isOffersDataLoading) {
    return <Spinner />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/favorites"
          element={
            <PrivatePath isAuthorized={true}>
              <FavouritesPage />
            </PrivatePath>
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
