import { useEffect, useRef } from 'react';
import { Icon, Marker, layerGroup } from 'leaflet';
import useMap from '../hooks/useMap';
import { City, Offer } from '../mocks/offers';
import 'leaflet/dist/leaflet.css';

type MapProps = {
  city: City;
  offers: Offer[];
  activeOfferId: string | null;
  className?: string;
};

const URL_MARKER_DEFAULT = 'img/pin.svg';
const URL_MARKER_ACTIVE = 'img/pin-active.svg';

const defaultCustomIcon = new Icon({
  iconUrl: URL_MARKER_DEFAULT,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const currentCustomIcon = new Icon({
  iconUrl: URL_MARKER_ACTIVE,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

function Map({
  city,
  offers,
  activeOfferId,
  className = 'cities__map',
}: MapProps) {
  const mapRef = useRef(null);
  const map = useMap({ mapRef, city });
  const markerLayerRef = useRef(layerGroup());

  useEffect(() => {
    if (map) {
      markerLayerRef.current.addTo(map);
    }
  }, [map]);

  useEffect(() => {
    if (map) {
      markerLayerRef.current.clearLayers();

      offers.forEach((offer) => {
        const marker = new Marker(
          {
            lat: offer.location.latitude,
            lng: offer.location.longitude,
          },
          {
            icon:
              offer.id === activeOfferId
                ? currentCustomIcon
                : defaultCustomIcon,
          },
        );

        marker.addTo(markerLayerRef.current);
      });

      map.setView(
        [city.location.latitude, city.location.longitude],
        city.location.zoom,
      );
    }
  }, [map, offers, activeOfferId, city]);

  return <section className={className} ref={mapRef}></section>;
}

export default Map;
