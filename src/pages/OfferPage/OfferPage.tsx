import { useMemo, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../hooks/useDispatch';
import { fetchReviewsAction } from '../../store/api-actions';
import { RootState } from '../../store';
import OfferList from '../MainPage/OfferList';
import ReviewList from '../../components/ReviewList';
import ReviewForm from './ReviewForm';
import Map from '../../components/Map';

const OFFER_TYPE_MAP: Record<string, string> = {
  apartment: 'Apartment',
  room: 'Room',
  house: 'House',
  hotel: 'Hotel',
};

function OfferPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const offers = useSelector((state: RootState) => state.DATA.offers);
  const reviews = useSelector((state: RootState) => state.DATA.reviews);

  const currentOffer = offers.find((offer) => offer.id === id);

  const nearOffers = useMemo(
    () => offers.filter((offer) => offer.id !== id).slice(0, 3),
    [offers, id],
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchReviewsAction(id));
    }
  }, [id, dispatch]);

  const handleReviewSubmit = (data: { rating: number; review: string }) => {
    console.log('Отправка отзыва:', data);
  };

  if (!currentOffer) {
    return (
      <div className="page">
        <h1>Offer not found</h1>
        <Link to="/">Go to main page</Link>
      </div>
    );
  }

  const galleryImages = currentOffer.images?.slice(0, 6) ?? [];

  return (
    <div className="page">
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

      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {galleryImages.map((image, index) => (
                <div key={index} className="offer__image-wrapper">
                  <img
                    className="offer__image"
                    src={image}
                    alt="Photo studio"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="offer__container container">
            <div className="offer__wrapper">
              {currentOffer.isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{currentOffer.title}</h1>
                <button
                  className={`offer__bookmark-button button${
                    currentOffer.isFavorite
                      ? ' offer__bookmark-button--active'
                      : ''
                  }`}
                  type="button"
                >
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
              </div>

              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span
                    style={{
                      width: `${Math.round(currentOffer.rating) * 20}%`,
                    }}
                  ></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">
                  {currentOffer.rating}
                </span>
              </div>

              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {OFFER_TYPE_MAP[currentOffer.type]}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {currentOffer.bedrooms}{' '}
                  {currentOffer.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {currentOffer.maxAdults}{' '}
                  {currentOffer.maxAdults === 1 ? 'adult' : 'adults'}
                </li>
              </ul>

              <div className="offer__price">
                <b className="offer__price-value">&euro;{currentOffer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>

              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {currentOffer.goods?.map((good) => (
                    <li key={good} className="offer__inside-item">
                      {good}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div
                    className={`offer__avatar-wrapper user__avatar-wrapper${
                      currentOffer.host?.isPro
                        ? ' offer__avatar-wrapper--pro'
                        : ''
                    }`}
                  >
                    <img
                      className="offer__avatar user__avatar"
                      src={
                        currentOffer.host?.avatarUrl ||
                        'img/avatar-angelina.jpg'
                      }
                      width="74"
                      height="74"
                      alt="Host avatar"
                    />
                  </div>
                  <span className="offer__user-name">
                    {currentOffer.host?.name || 'Unknown host'}
                  </span>
                  {currentOffer.host?.isPro && (
                    <span className="offer__user-status">Pro</span>
                  )}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{currentOffer.description}</p>
                </div>
              </div>

              <ReviewList reviews={reviews} />
              <ReviewForm onSubmit={handleReviewSubmit} />
            </div>
          </div>

          <section className="offer__map map">
            <Map
              city={currentOffer.city}
              offers={[currentOffer, ...nearOffers]}
              activeOfferId={activeOfferId}
              className="offer__map"
            />
          </section>
        </section>

        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">
              Other places in the neighbourhood
            </h2>
            <OfferList
              offers={nearOffers}
              className="near-places__list places__list"
              cardClassName="near-places__card place-card"
              imageWrapperClassName="near-places__image-wrapper place-card__image-wrapper"
              onCardHover={setActiveOfferId}
              onCardLeave={() => setActiveOfferId(null)}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferPage;
