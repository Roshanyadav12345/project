import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default leaflet marker icon issue in production
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to center map when coords change
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function PropertyMap({ lat, lng, title, zoom = 13 }) {
  const position = [lat || 28.3949, lng || 84.1240];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
      <h3 className="font-bold text-gray-800 text-lg">Location Map</h3>
      <div className="h-96 rounded-xl overflow-hidden border border-gray-100 relative shadow-inner">
        <MapContainer
          center={position}
          zoom={zoom}
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          <ChangeView center={position} zoom={zoom} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {lat && lng && (
            <Marker position={position}>
              <Popup>
                <div className="p-1">
                  <span className="font-bold text-gray-800 text-xs block">{title}</span>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase mt-0.5 block">Hamro Ghar Verification Check</span>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
        <span>Coordinates: {lat?.toFixed(4)}, {lng?.toFixed(4)}</span>
        <span>Centered on property address</span>
      </div>
    </div>
  );
}
