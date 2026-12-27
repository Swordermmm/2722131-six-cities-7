import { City } from '../mocks/offers';

type CityListProps = {
  cities: City[];
  activeCity: City;
  onCityChange: (city: City) => void;
};

function CityList({
  cities,
  activeCity,
  onCityChange,
}: CityListProps): JSX.Element {
  return (
    <div className="tabs">
      <section className="locations container">
        <ul className="locations__list tabs__list">
          {cities.map((city) => (
            <li key={city.name} className="locations__item">
              <a
                className={`locations__item-link tabs__item${
                  activeCity.name === city.name ? ' tabs__item--active' : ''
                }`}
                href="#"
                onClick={(evt) => {
                  evt.preventDefault();
                  onCityChange(city);
                }}
              >
                <span>{city.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default CityList;
