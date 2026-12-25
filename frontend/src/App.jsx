
import { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
  Marker
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import './App.css';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
function MapUpdater({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);

  return null;
}
function CurrentLocationMarker({ position }) {
  return (
    <Marker position={position}>
      <Popup>
        Your Current Location
      </Popup>
    </Marker>
  );
}
function App() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [mapCenter, setMapCenter] = useState([
    21.1458,
    79.0882
  ]);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [severity, setSeverity] = useState('LOW');
  const [roadStatus, setRoadStatus] = useState('CAUTION');
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [locationNames, setLocationNames] = useState({});

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/incidents`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to fetch reports');
        }
        return response.json();
      })
      .then((data) => {
        setIncidents(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  const getLocationName = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`
    );

    if (!response.ok) {
      throw new Error('Location lookup failed');
    }

    const data = await response.json();

    const address = data.address;

const city =
  address.city || address.town || address.municipality;

const district = address.state_district || address.county;

const locationParts = [
  address.suburb || address.neighbourhood || address.village,
  city,
  district && district !== city ? district : null,
  address.state,
  address.country
];

return locationParts
  .filter(Boolean)
  .join(', ') || 'Location unavailable';
  } catch (error) {
    console.error('Location error:', error);
    return 'Location unavailable';
  }
};
useEffect(() => {
  let cancelled = false;

  const loadLocationNames = async () => {
    for (const incident of incidents) {
      if (locationNames[incident.id]) continue;

      const name = await getLocationName(
        incident.latitude,
        incident.longitude
      );

      if (cancelled) return;

      setLocationNames((previous) => ({
        ...previous,
        [incident.id]: name
      }));

      await new Promise((resolve) => setTimeout(resolve, 1100));
    }
  };

  if (incidents.length > 0) {
    loadLocationNames();
  }

  return () => {
    cancelled = true;
  };
}, [incidents, locationNames]);
  const getTimeAgo = (date) => {
    const timestamp = date.endsWith('Z') ? date : `${date}Z`;

const seconds = Math.floor(
  (new Date() - new Date(timestamp)) / 1000
);

    if (seconds < 60) return 'Just now';

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60) return `${minutes} minutes ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return `${hours} hours ago`;

    const days = Math.floor(hours / 24);

    return `${days} days ago`;
  };
  const filteredIncidents = incidents.filter((incident) => {
    const matchesStatus =
      filterStatus === 'ALL' ||
      incident.roadStatus === filterStatus;

    const matchesSearch =
      incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  });
  const sortedIncidents = [...filteredIncidents].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  const totalReports = incidents.length;

  const openRoads = incidents.filter(
    (item) => item.roadStatus === 'OPEN'
  ).length;

  const blockedRoads = incidents.filter(
    (item) => item.roadStatus === 'BLOCKED'
  ).length;
  const cautionRoads = incidents.filter(
    (item) => item.roadStatus === 'CAUTION'
  ).length;
  const unknownRoads = incidents.filter(
    (item) => item.roadStatus === 'UNKNOWN'
  ).length;

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(String(position.coords.latitude));
        console.log('GPS Accuracy:', position.coords.accuracy, 'meters');
        setLongitude(String(position.coords.longitude));
        setCurrentLocation([
          position.coords.latitude,
          position.coords.longitude
        ]);
        setMapCenter([
          position.coords.latitude,
          position.coords.longitude
        ]);
        alert('Location detected successfully!');
      },
      () => {
        alert('Unable to get your location. Please allow location access.');
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      }
    );
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const getErrorMessage = async (response) => {
  try {
    const data = await response.json();

    return (
      data.error ||
      data.detail ||
      data.message ||
      'Something went wrong. Please try again.'
    );
  } catch {
    return 'Something went wrong. Please try again.';
  }
};
    if (
      !title.trim() ||
      !description.trim() ||
      latitude === '' ||
      longitude === ''
    ) {
      alert('Please fill all required fields!');
      return;
    }

    if (
      Number(latitude) < -90 ||
      Number(latitude) > 90 ||
      Number(longitude) < -180 ||
      Number(longitude) > 180
    ) {
      alert('Please enter valid latitude and longitude!');
      return;
    }

    if (editingId !== null) {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/incidents/${editingId}`,
          {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              title,
              description,
              latitude: Number(latitude),
              longitude: Number(longitude),
              severity,
              roadStatus
            })
          }
        );

        if (!response.ok) {
  throw new Error(await getErrorMessage(response));
}

        const updatedIncident = await response.json();

        setIncidents((previous) =>
          previous.map((incident) =>
            incident.id === editingId ? updatedIncident : incident
          )
        );

        setEditingId(null);
        setTitle('');
        setDescription('');
        setLatitude('');
        setLongitude('');
        setSeverity('LOW');
        setRoadStatus('CAUTION');

        alert('Report updated successfully!');
      } catch (error) {
        alert(error.message);
      }

      return;
    }

    const newIncident = {
      title,
      description,
      latitude: Number(latitude),
      longitude: Number(longitude),
      severity,
      roadStatus
    };

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/incidents`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newIncident)
        }
      );

     if (!response.ok) {
  throw new Error(await getErrorMessage(response));
}

      const savedIncident = await response.json();

      setIncidents((previous) => [...previous, savedIncident]);

      setTitle('');
      setDescription('');
      setLatitude('');
      setLongitude('');
      setSeverity('LOW');
      setRoadStatus('CAUTION');

      alert('Waterlogging report submitted successfully!');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (incident) => {
    setEditingId(incident.id);
    setTitle(incident.title);
    setDescription(incident.description);
    setLatitude(String(incident.latitude));
    setLongitude(String(incident.longitude));
    setSeverity(incident.severity);
    setRoadStatus(incident.roadStatus);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this report?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/incidents/${id}`,
        {
          method: 'DELETE'
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete report');
      }

      setIncidents((previous) =>
        previous.filter((incident) => incident.id !== id)
      );

      alert('Report deleted successfully!');
    } catch (error) {
      alert(error.message);
    }
  };
  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setLatitude('');
    setLongitude('');
    setSeverity('LOW');
    setRoadStatus('CAUTION');
  };
  return (
    <div>

      <section id="report-form">
        <h2>Report Waterlogging</h2>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">All Reports</option>
          <option value="OPEN">Open Roads</option>
          <option value="CAUTION">Caution Roads</option>
          <option value="BLOCKED">Blocked Roads</option>
          <option value="UNKNOWN">Unknown Status</option>
        </select>
        <input
          type="text"
          placeholder="🔍 Search reports..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter report title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <br /><br />

          <textarea
            placeholder="Describe the waterlogging..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <br /><br />
          <button
            type="button"
            onClick={handleGetLocation}
          >
            📍 Use My Current Location
          </button>

          <br /><br />
          <input
            type="number"
            placeholder="Latitude"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
          />

          <br /><br />

          <input
            type="number"
            placeholder="Longitude"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
          />

          <br /><br />
          <button
            type="button"
            onClick={() => {
              if (latitude === '' || longitude === '') {
                alert('Please enter latitude and longitude!');
                return;
              }

              const location = [
                Number(latitude),
                Number(longitude)
              ];

              setMapCenter(location);
              setCurrentLocation(location);
            }}
          >
            Show Location on Map
          </button>

          <br /><br />
          <label>Severity: </label>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <br /><br />

          <label>Road Status: </label>
          <select
            value={roadStatus}
            onChange={(e) => setRoadStatus(e.target.value)}
          >
            <option value="OPEN">Open</option>
            <option value="CAUTION">Caution</option>
            <option value="BLOCKED">Blocked</option>
            <option value="UNKNOWN">Unknown</option>
          </select>

          <br /><br />

          <button type="submit">
            {editingId !== null ? 'Save Changes' : 'Submit Report'}
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={handleCancelEdit}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      <nav>
        <h2>🌊 FloodWatch</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#reports">Reports</a>
          <button
            onClick={() =>
              document.getElementById('report-form').scrollIntoView({
                behavior: 'smooth'
              })
            }
          >
            Report Waterlogging
          </button>
        </div>
      </nav>

      <section id="home">
        <h1>Know the Road Before You Go.</h1>
        <p>
          Stay informed about waterlogged roads.
          Report incidents and help your community
          travel more safely.
        </p>
        <button
          onClick={() =>
            document.getElementById('report-form').scrollIntoView({
              behavior: 'smooth'
            })
          }
        >
          Report an Incident
        </button>
        <button
          onClick={() =>
            document.getElementById('reports').scrollIntoView({
              behavior: 'smooth'
            })
          }
        >
          Explore Reports
        </button>
      </section>

      <section id="dashboard">
        <h2>FloodWatch Overview</h2>

        <div
          onClick={() => {
            setFilterStatus('ALL');
            document.getElementById('reports').scrollIntoView({
              behavior: 'smooth'
            });
          }}
          style={{ cursor: 'pointer' }}
        >
          <h3>{totalReports}</h3>
          <p>Total Reports</p>
        </div>

        <div
          onClick={() => {
            setFilterStatus('OPEN');
            document.getElementById('reports').scrollIntoView({
              behavior: 'smooth'
            });
          }}
          style={{ cursor: 'pointer' }}
        >
          <h3>{openRoads}</h3>
          <p>Open Roads</p>
        </div>

        <div
          onClick={() => {
            setFilterStatus('BLOCKED');
            document.getElementById('reports').scrollIntoView({
              behavior: 'smooth'
            });
          }}
          style={{ cursor: 'pointer' }}
        >
          <h3>{blockedRoads}</h3>
          <p>Blocked Roads</p>
        </div>
        <div
          onClick={() => {
            setFilterStatus('CAUTION');
            document.getElementById('reports').scrollIntoView({
              behavior: 'smooth'
            });
          }}
          style={{ cursor: 'pointer' }}
        >
          <h3>{cautionRoads}</h3>
          <p>Caution Roads</p>
        </div>
        <div
          onClick={() => {
            setFilterStatus('UNKNOWN');
            document.getElementById('reports').scrollIntoView({
              behavior: 'smooth'
            });
          }}
          style={{ cursor: 'pointer' }}
        >
          <h3>{unknownRoads}</h3>
          <p>Unknown Roads</p>
        </div>
      </section>

      <section id="map">
        <h2>Waterlogging Map</h2>

        <MapContainer
          center={mapCenter}
          zoom={12}
          style={{ height: '400px', width: '100%' }}
        >
          <MapUpdater center={mapCenter} />
          {currentLocation && (
            <CurrentLocationMarker position={currentLocation} />
          )}
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {incidents
            .filter(
              (incident) =>
                incident.latitude != null &&
                incident.longitude != null
            )
            .map((incident) => (
              <CircleMarker
                key={incident.id}
                center={[
                  incident.latitude,
                  incident.longitude
                ]}
                radius={
  incident.severity === 'HIGH'
    ? 13
    : incident.severity === 'MEDIUM'
    ? 10
    : 7
}
                pathOptions={{
                  color:
                    incident.roadStatus === 'BLOCKED'
                      ? '#dc2626'
                      : incident.roadStatus === 'OPEN'
                        ? '#16a34a'
                        : '#f59e0b',

                  fillColor:
                    incident.roadStatus === 'BLOCKED'
                      ? '#dc2626'
                      : incident.roadStatus === 'OPEN'
                        ? '#16a34a'
                        : '#f59e0b',

                  fillOpacity: 0.8,
                  weight: 2
                }}
              >
                <Popup>
                  <h3>{incident.title}</h3>

                  <p>
                    <strong>Description:</strong>
                    {' '}{incident.description}
                  </p>

                  <p>
                    <strong>Severity:</strong>
                    {' '}{incident.severity}
                  </p>

                  <p>
                    <strong>Road Status:</strong>
                    {' '}{incident.roadStatus}
                  </p>
                  <p>
                    <strong>Reported:</strong> {getTimeAgo(incident.createdAt)}
                  </p>

                  <p>
  <strong>Location:</strong>{' '}
  {locationNames[incident.id] || 'Loading location...'}
</p>
                </Popup>
              </CircleMarker>
            ))}
        </MapContainer>
        <div className="map-legend">
          <span>🔴 Blocked Road</span>
          <span>🟢 Open Road</span>
          <span>🟠 Caution / Other</span>
        </div>
      </section>

      <section id="reports">
        <h2>Recent Waterlogging Reports</h2>

        {loading && <p>Loading reports...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && incidents.length === 0 && (
          <p>No reports available yet.</p>
        )}

        {sortedIncidents.map(incident => (
          <div key={incident.id}>
            <h3>{incident.title}</h3>
            <p>{incident.description}</p>
            <p>
              Severity:
              <span className={`severity-badge ${incident.severity.toLowerCase()}`}>
                {incident.severity}
              </span>
            </p>
            <p>
              Road Status:
              <span className={`status-badge ${incident.roadStatus.toLowerCase()}`}>
                {incident.roadStatus}
              </span>
            </p>
            <p>
              Reported At: {new Date(incident.createdAt).toLocaleString('en-IN')}
            </p>
            <p>
              <strong>Freshness:</strong> {getTimeAgo(incident.createdAt)}
            </p>
            <button
              onClick={() => handleEdit(incident)}
            >
              Edit Report
            </button>
            <button
              onClick={() => handleDelete(incident.id)}
            >
              Delete Report
            </button>
          </div>
        ))}
        {filteredIncidents.length === 0 && (
          <p>No reports found. Try another search or filter.</p>
        )}
      </section>
    </div>
  );
}

export default App;
