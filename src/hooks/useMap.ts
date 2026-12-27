import { useEffect, useState, useRef } from 'react';
import { Map, TileLayer } from 'leaflet';
import { City } from '../mocks/offers';

type UseMapProps = {
  mapRef: React.RefObject<HTMLElement | null>;
  city: City;
};

export default function useMap({ mapRef, city }: UseMapProps): Map | null {
  const [map, setMap] = useState<Map | null>(null);
  const isInitializedRef = useRef<boolean>(false);

  useEffect(() => {
    if (mapRef.current !== null && !isInitializedRef.current) {
      const instance = new Map(mapRef.current, {
        center: {
          lat: city.location.latitude,
          lng: city.location.longitude,
        },
        zoom: city.location.zoom,
      });

      const layer = new TileLayer(
        'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        }
      );

      instance.addLayer(layer);
      setMap(instance);
      isInitializedRef.current = true;
    }

    return () => {
      if (map) {
        map.remove();
        isInitializedRef.current = false;
      }
    };
  }, [mapRef]);

  useEffect(() => {
    if (map) {
      map.setView(
        [city.location.latitude, city.location.longitude],
        city.location.zoom
      );
    }
  }, [map, city]);

  return map;
}