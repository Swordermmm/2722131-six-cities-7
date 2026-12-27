import OfferCard from './OfferCard';
import { Offer } from '../../mocks/offers';

type OfferListProps = {
  offers: Offer[];
  onCardHover: (id: string) => void;
  onCardLeave: () => void;
};

function OfferList({
  offers,
  onCardHover,
  onCardLeave,
}: OfferListProps): JSX.Element {
  return (
    <div className="cities__places-list places__list tabs__content">
      {offers.map((offer) => (
        <OfferCard
          key={offer.id}
          offer={offer}
          onMouseEnter={onCardHover}
          onMouseLeave={onCardLeave}
        />
      ))}
    </div>
  );
}

export default OfferList;
