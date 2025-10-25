import React, { useEffect, useRef } from 'react';
import { Cafe } from '../../../types';

interface MapSectionProps {
  cafes: Cafe[];
  onCafeSelect: (cafe: Cafe) => void;
}

const MapSection: React.FC<MapSectionProps> = ({ cafes, onCafeSelect }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const markers = useRef<google.maps.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map
    const cdo = { lat: 8.4808, lng: 124.6479 };
    
    mapInstance.current = new google.maps.Map(mapRef.current, {
      zoom: 13,
      center: cdo,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }]
        }
      ]
    });

    createMarkers();
  }, []);

  useEffect(() => {
    if (mapInstance.current) {
      createMarkers();
    }
  }, [cafes]);

  const createMarkers = () => {
    if (!mapInstance.current) return;

    // Clear existing markers
    markers.current.forEach(marker => marker.setMap(null));
    markers.current = [];

    cafes.forEach(cafe => {
      const marker = new google.maps.Marker({
        position: { lat: parseFloat(cafe.latitude.toString()), lng: parseFloat(cafe.longitude.toString()) },
        map: mapInstance.current,
        title: cafe.cafe_name,
        icon: {
          url: cafe.nomination_count > 5 ? 
            'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="14" fill="#10B981" stroke="white" stroke-width="2"/>
                <text x="16" y="20" text-anchor="middle" fill="white" font-size="16">☕</text>
              </svg>
            `) :
            'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="14" fill="#8B4513" stroke="white" stroke-width="2"/>
                <text x="16" y="20" text-anchor="middle" fill="white" font-size="16">☕</text>
              </svg>
            `)
        }
      });

      marker.addListener('click', () => {
        onCafeSelect(cafe);
      });

      markers.current.push(marker);
    });
  };

  return (
    <div className="lg:col-span-2">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold text-cafe-dark mb-4">Interactive Map</h2>
        <div ref={mapRef} className="map-container"></div>
        <div className="mt-4 text-sm text-cafe-brown">
          <p>Click on markers to see café details. Green markers indicate highly nominated cafés.</p>
        </div>
      </div>
    </div>
  );
};

export default MapSection;
