import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function BasicMap() {
  // const position = [51.505, -0.09]; // Coordenadas [latitud, longitud]

  return (
    <MapContainer style={{ height: '500px', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
    </MapContainer>
  );
}

export default BasicMap;