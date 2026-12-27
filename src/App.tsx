import MainPage from './pages/MainPage/MainPage';
import OfferPage from './pages/OfferPage/OfferPage';
import FavouritesPage from './pages/FavouritesPage/FavouritesPage';
import Login from './pages/LoginPage/LoginPage';
import PrivatePath from './auth/PrivatePath';
import { reviews } from './mocks/reviews';
import { Routes, Route, Link } from 'react-router-dom';

function App(): JSX.Element {
  const isAuthorized = true;

  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/favorites"
        element={
          <PrivatePath isAuthorized={isAuthorized}>
            <FavouritesPage />
          </PrivatePath>
        }
      />
      <Route path="/offer/:id" element={<OfferPage reviews={reviews} />} />
      <Route
        path="*"
        element={
          <>
            <h1>
              404.
              <br />
              <small>Page not found</small>
            </h1>
            <Link to="/">Go to main page</Link>
          </>
        }
      />
    </Routes>
  );
}

export default App;
