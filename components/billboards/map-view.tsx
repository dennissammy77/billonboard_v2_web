'use client';

import React, { useState, useMemo } from 'react';
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Billboard } from '@/types/billboard';
import { FaLocationPin } from 'react-icons/fa6';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FaStar } from 'react-icons/fa';

interface MapViewProps {
  billboards: Billboard[];
}

export default function MapView({ billboards }: MapViewProps) {
  const [popupInfo, setPopupInfo] = useState<Billboard | null>(null);
  const router = useRouter();

  // Default center (Nairobi approx) or first billboard
  const initialViewState = useMemo(() => {
    if (billboards.length > 0 && billboards[0].location_cord) {
      return {
        latitude: parseFloat(billboards[0].location_cord.Latitude),
        longitude: parseFloat(billboards[0].location_cord.Longitude),
        zoom: 10,
      };
    }
    return {
      latitude: -1.2921,
      longitude: 36.8219,
      zoom: 10,
    };
  }, [billboards]);

  const pins = useMemo(
    () =>
      billboards.map((board, index) => {
        if (!board.location_cord?.Latitude || !board.location_cord?.Longitude) return null;

        return (
          <Marker
            key={`marker-${index}`}
            longitude={parseFloat(board.location_cord.Longitude)}
            latitude={parseFloat(board.location_cord.Latitude)}
            anchor="bottom"
            onClick={e => {
              // If we let the click propagate, the map might close the popup
              e.originalEvent.stopPropagation();
              setPopupInfo(board);
            }}
          >
            <FaLocationPin className="text-[#3874ff] w-8 h-8 cursor-pointer hover:text-blue-700 transition-colors" />
          </Marker>
        );
      }),
    [billboards]
  );

  return (
    <div className="h-[600px] w-full rounded-lg overflow-hidden relative border border-gray-200 shadow-sm">
      <Map
        initialViewState={initialViewState}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/streets-v11"
        mapboxAccessToken="pk.eyJ1IjoibXVzZW1iaSIsImEiOiJjbHJ6cG1wOTMxdm5qMnFsbXVod2J3Z3FwIn0.AwwZCnNzLvnDVtqvW-nBiw"
      >
        <NavigationControl position="top-right" />

        {pins}

        {popupInfo && (
          <Popup
            anchor="top"
            longitude={parseFloat(popupInfo.location_cord.Longitude)}
            latitude={parseFloat(popupInfo.location_cord.Latitude)}
            onClose={() => setPopupInfo(null)}
            className="z-10"
            maxWidth="300px"
          >
            <div className="flex flex-col gap-2 p-1">
              <div className="relative w-full h-32 rounded overflow-hidden">
                <Image
                  src={
                    popupInfo.advertisement_data?.length > 0 && popupInfo.advertisement_data[popupInfo.advertisement_data.length - 1]?.image_url
                      ? popupInfo.advertisement_data[popupInfo.advertisement_data.length - 1]?.image_url
                      : popupInfo.img_placeholder || ''
                  }
                  alt={popupInfo.name_of_billboard}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm">{popupInfo.name_of_billboard}</h3>
                <p className="text-xs text-gray-600 truncate">{popupInfo.location}</p>
                <div className="flex items-center gap-1 mt-1">
                  <FaStar className="text-yellow-400 w-3 h-3" />
                  <span className="text-xs font-medium">{popupInfo.bob_rating}/5</span>
                </div>
                <button
                  onClick={() => router.push(`/billboards/board?query=${popupInfo._id}`)}
                  className="mt-2 w-full bg-[#3874ff] text-white text-xs py-1.5 rounded hover:bg-blue-600 transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  );
}
