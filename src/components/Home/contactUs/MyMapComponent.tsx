"use client"
import React from 'react';
import { Map, Marker, ZoomControl } from 'pigeon-maps';

interface MapComponentProps {
  position: [number, number]; // [latitude, longitude]
}

const MapComponent: React.FC<MapComponentProps> = ({ position }) => {
  return (
    <div style={{ border: '1px solid gray', width: '100%', height: '400px', position: 'relative' }}>
      <Map
        center={position}
        zoom={13}
        height={400} // Set the height of the map
      >
        <Marker anchor={position} />
        <ZoomControl />
      </Map>
      <style>
        {`
          .pigeon-attribution {
            display: none !important; /* Forcefully hide the attribution */
          }
        `}
      </style>
    </div>
  );
};

export default MapComponent;
