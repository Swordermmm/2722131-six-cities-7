import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import OfferList from './OfferList';
import Map from '../../components/Map';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { changeCity } from '../../store/action';
import { City, CITIES } from '../../mocks/offers';
import PlacesSorting from '../../components/PlacesSorting';
import { SortType } from '../../const/const';

function MainPage(): JSX.Element {
  const dispatch = useDispatch();

  const activeCity = useSelector((state: RootState) => state.OFFER.city);
  const offers = useSelector((state: RootState) => state.OFFER.offers);

  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const [sortType, setSortType] = useState<SortType>(SortType.Popular);

  const cityOffers = useMemo(
    () => offers.filter((offer) => offer.city.name === activeCity.name),
    [offers, activeCity],
  );

  const sortedOffers = useMemo(() => {
    const result = [...cityOffers];

    switch (sortType) {
      case SortType.PriceLowToHigh:
        result.sort((a, b) => a.price - b.price);
        break;
      case SortType.PriceHighToLow:
        result.sort((a, b) => b.price - a.price);
        break;
      case SortType.TopRatedFirst:
        result.sort((a, b) => b.rating - a.rating);
        break;
      case SortType.Popular:
      default:
        break;
    }
    return result;
  }, [cityOffers, sortType]);

  const handleCityChange = (city: City) => {
    dispatch(changeCity({ city }));
    setActiveOfferId(null);
    setSortType(SortType.Popular);
  };

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to="/">
                <img
                  className="header__logo"
                  src="img/logo.svg"
                  alt="6 cities logo"
                  width="81"
                  height="41"
                />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <Link
                    className="header__nav-link header__nav-link--profile"
                    to="/favorites"
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">
                      Oliver.conner@gmail.com
                    </span>
                    <span className="header__favorite-count">3</span>
                  </Link>
                </li>
                <li className="header__nav-item">
                  <Link className="header__nav-link" to="/login">
                    <span className="header__signout">Sign out</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>

        <div className="tabs">
          <section className="locations container">
            <ul className="locations__list tabs__list">
              {CITIES.map((city) => (
                <li key={city.name} className="locations__item">
                  <a
                    className={`locations__item-link tabs__item${
                      activeCity.name === city.name ? ' tabs__item--active' : ''
                    }`}
                    href="#"
                    onClick={(evt) => {
                      evt.preventDefault();
                      handleCityChange(city);
                    }}
                  >
                    <span>{city.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">
                {sortedOffers.length} places to stay in {activeCity.name}
              </b>
              <PlacesSorting
                currentSortType={sortType}
                onSortTypeChange={setSortType}
              />
              <OfferList
                offers={sortedOffers}
                onCardHover={setActiveOfferId}
                onCardLeave={() => setActiveOfferId(null)}
              />
            </section>

            <div className="cities__right-section">
              <Map
                city={activeCity}
                offers={sortedOffers}
                activeOfferId={activeOfferId}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainPage;
