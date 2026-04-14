import { Maximize2, Filter } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";

// Fix for default marker icons in Leaflet with React
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const locations = [
  { id: "urgent-1", position: [40.7128, -74.0060], type: "urgent", label: "Food Shortage", color: "#ef4444" },
  { id: "volunteer-1", position: [40.7306, -73.9352], type: "volunteer", label: "Active Mission", color: "#006970" },
  { id: "report-1", position: [40.7589, -73.9851], type: "report", label: "Structural Issue", color: "#003461" },
];

export function Heatmap() {
  return (
    <div className="bg-surface-container-low rounded-3xl p-6 relative min-h-[450px] overflow-hidden group">
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="font-headline font-bold text-lg text-on-surface">Community Heatmap</h3>
          <p className="text-sm text-on-surface-variant">Live geographic distribution of community reports (OpenStreetMap)</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white px-3 py-1.5 rounded-lg text-[10px] font-bold border border-outline-variant/10 shadow-sm flex items-center gap-2 hover:bg-surface-container transition-colors">
            <Filter className="w-3 h-3" />
            FILTER: AREA
          </button>
          <button className="bg-white px-3 py-1.5 rounded-lg text-[10px] font-bold border border-outline-variant/10 shadow-sm flex items-center gap-2 hover:bg-surface-container transition-colors">
            <Maximize2 className="w-3 h-3" />
            ZOOM
          </button>
        </div>
      </div>

      <div className="absolute inset-0 z-0 m-6 mt-20 rounded-2xl overflow-hidden shadow-inner border border-outline-variant/10">
        <MapContainer 
          center={[40.7306, -73.9352]} 
          zoom={12} 
          scrollWheelZoom={false}
          className="w-full h-full"
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {locations.map((loc) => (
            <React.Fragment key={loc.id}>
              <Circle 
                center={loc.position}
                pathOptions={{ fillColor: loc.color, color: loc.color, fillOpacity: 0.2 }}
                radius={800}
              />
              <Marker position={loc.position}>
                <Popup>
                  <div className="p-1">
                    <p className="font-bold text-primary">{loc.label}</p>
                    <p className="text-xs text-on-surface-variant uppercase font-bold mt-1">{loc.type}</p>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

import React from "react";
