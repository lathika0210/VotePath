import React, { useState, useEffect, useCallback } from 'react';
import { APIProvider, Map, Marker, useMapsLibrary } from '@vis.gl/react-google-maps';
import { Search, Navigation, Info, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const API_KEY = 'AIzaSyDUev9bA-_X8AIekcGCcXtSHHbwAymn8tw';

const MapContent = ({ center, setCenter, setBooths, booths }) => {
  const placesLibrary = useMapsLibrary('places');
  const [map, setMap] = useState(null);

  const searchBooths = useCallback(() => {
    if (!placesLibrary || !map) return;

    const service = new google.maps.places.PlacesService(map);
    const request = {
      location: center,
      radius: '5000',
      query: 'polling booth'
    };

    service.textSearch(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && results) {
        const newBooths = results.map(place => ({
          id: place.place_id,
          name: place.name,
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
          address: place.formatted_address
        }));
        setBooths(newBooths);
      }
    });
  }, [placesLibrary, map, center, setBooths]);

  useEffect(() => {
    searchBooths();
  }, [searchBooths]);

  return (
    <Map
      center={center}
      zoom={14}
      mapId="VOTE_PATH_MAP"
      style={{ width: '100%', height: '100%' }}
      onCameraChanged={(ev) => setCenter(ev.detail.center)}
      onLoad={(map) => setMap(map)}
    >
      {booths.map(booth => (
        <Marker key={booth.id} position={{ lat: booth.lat, lng: booth.lng }} />
      ))}
    </Map>
  );
};

const PollingBooths = () => {
  const [center, setCenter] = useState({ lat: 28.6139, lng: 77.2090 });
  const [booths, setBooths] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', height: 'calc(100vh - 120px)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem', height: '100%' }}>
        
        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Real Polling Booths</h3>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search location..." 
                className="premium-input" 
                style={{ paddingLeft: '3rem' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.5rem' }}>
            {booths.length > 0 ? booths.map(booth => (
              <motion.div 
                key={booth.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setCenter({ lat: booth.lat, lng: booth.lng })}
                className="glass-card" 
                style={{ padding: '1rem', marginBottom: '1rem', cursor: 'pointer', borderLeft: center.lat === booth.lat ? '4px solid var(--secondary)' : '1px solid var(--glass-border)' }}
              >
                <h4 style={{ color: 'var(--secondary)', marginBottom: '0.25rem' }}>{booth.name}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{booth.address}</p>
                <button className="premium-btn" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                  <Navigation size={14} /> Directions
                </button>
              </motion.div>
            )) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                No real booths found in this area. Try moving the map.
              </div>
            )}
          </div>
        </div>

        {/* Map */}
        <div className="glass-card" style={{ overflow: 'hidden', position: 'relative' }}>
          <APIProvider apiKey={API_KEY}>
            <MapContent center={center} setCenter={setCenter} setBooths={setBooths} booths={booths} />
          </APIProvider>
        </div>
      </div>
    </div>
  );
};

export default PollingBooths;
