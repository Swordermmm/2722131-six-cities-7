import { useState } from 'react';
import { SortType } from '../const/const';

type PlacesSortingProps = {
  currentSortType: SortType;
  onSortTypeChange: (sortType: SortType) => void;
};

function PlacesSorting({
  currentSortType,
  onSortTypeChange,
}: PlacesSortingProps) {
  const [isMenuOpened, setIsMenuOpened] = useState(false);

  const handleSortTypeChange = (type: SortType) => {
    onSortTypeChange(type);
    setIsMenuOpened(false);
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by </span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={() => setIsMenuOpened((prev) => !prev)}
      >
        {currentSortType}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul
        className={`places__options places__options--custom ${
          isMenuOpened ? 'places__options--opened' : ''
        }`}
      >
        {Object.values(SortType).map((type) => (
          <li
            key={type}
            className={`places__option ${
              currentSortType === type ? 'places__option--active' : ''
            }`}
            tabIndex={0}
            onClick={() => handleSortTypeChange(type)}
          >
            {type}
          </li>
        ))}
      </ul>
    </form>
  );
}

export default PlacesSorting;
