import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../hooks/useDispatch';
import { RootState } from '../../store';
import { changeCity } from '../../store/action';
import { City } from '../../types/offer';
import OfferList from './OfferList';
import Map from '../../components/Map';
import PlacesSorting from '../../components/PlacesSorting';
import { SortType } from '../../const/const';

import Header from '../../components/Header/Header';

const CITIES: City[] = [
  {
    name: 'Paris',
    location: { latitude: 48.85661, longitude: 2.351499, zoom: 12 },
  },
  {
    name: 'Cologne',
    location: { latitude: 50.938361, longitude: 6.959974, zoom: 12 },
  },
  {
    name: 'Brussels',
    location: { latitude: 50.846557, longitude: 4.351697, zoom: 12 },
  },
  {
    name: 'Amsterdam',
    location: { latitude: 52.37454, longitude: 4.897976, zoom: 12 },
  },
  {
    name: 'Hamburg',
    location: { latitude: 53.57532, longitude: 10.01534, zoom: 12 },
  },
  {
    name: 'Dusseldorf',
    location: { latitude: 51.225402, longitude: 6.776314, zoom: 12 },
  },
];

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const activeCity = useSelector((state: RootState) => state.DATA.city);
  const offers = useSelector((state: RootState) => state.DATA.offers);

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
    dispatch(changeCity(city));
    setActiveOfferId(null);
    setSortType(SortType.Popular);
  };

  return (
    <div className="page page--gray page--main">
      <Header />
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
                      handleCityChange(city); // Вызываем обычную функцию, а не хук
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
