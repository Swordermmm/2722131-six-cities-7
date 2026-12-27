import OfferCard from './OfferCard';
import { Offer } from '../../mocks/offers';

type OfferListProps = {
  offers: Offer[];
  onCardHover: (id: string) => void;
  onCardLeave: () => void;
  className?: string;
  imageWrapperClassName?: string;
  cardClassName?: string;
};

function OfferList({
  offers,
  onCardHover,
  onCardLeave,
  className = 'cities__places-list places__list tabs__content',
  imageWrapperClassName,
  cardClassName,
}: OfferListProps): JSX.Element {
  return (
    <div className={className}>
      {offers.map((offer) => (
        <OfferCard
          key={offer.id}
          offer={offer}
          onMouseEnter={onCardHover}
          onMouseLeave={onCardLeave}
          className={cardClassName}
          imageWrapperClassName={imageWrapperClassName}
        />
      ))}
    </div>
  );
}

export default OfferList;
