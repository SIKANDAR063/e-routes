import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import api from "../api/axios";
import RouteDetails from "./RouteDetails";
import LiveMapLayer from "./LiveMapLayer";

const colors = ["red", "blue", "green", "purple", "orange", "black"];

export default function MapView() {
  const [orders, setOrders] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [liveRoutes, setLiveRoutes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showOrders, setShowOrders] = useState(true);
  const [showDrivers, setShowDrivers] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);

  const load = async () => {
    const o = await api.get("/orders");
    const d = await api.get("/drivers");
    setOrders(o.data);
    setDrivers(d.data);
  };

  const runOptimization = async () => {
    const res = await api.post("/optimize", {
      drivers,
      orders
    });

    const enriched = res.data.routes.map((r, i) => ({
      ...r,
      start_location: drivers[i].start_location
    }));

    setRoutes(res.data.routes);
    setLiveRoutes(enriched);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer center={[20, 77]} zoom={5} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Orders */}
        {showOrders &&
          orders.map((o) => (
            <Marker key={o._id} position={o.location}>
              <Popup>Order | Priority: {o.priority}</Popup>
            </Marker>
          ))}

        {/* Drivers */}
        {showDrivers &&
          drivers.map((d) => (
            <Marker key={d._id} position={d.start_location}>
              <Popup>Driver | Capacity: {d.capacity}</Popup>
            </Marker>
          ))}

        {/* Routes */}
        {showRoutes &&
          routes.map((r, i) => {
            const coords = r.route.map((o) => o.location);
            return (
              <Polyline
                key={i}
                positions={coords}
                pathOptions={{ color: colors[i % colors.length] }}
                eventHandlers={{
                  click: () => setSelected(r)
                }}
              />
            );
          })}

        {/* Live Simulation Layer */}
        <LiveMapLayer routes={liveRoutes} />
      </MapContainer>

      {/* Controls */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          background: "white",
          padding: 10,
          zIndex: 1000
        }}
      >
        <button onClick={runOptimization}>Run Optimization</button>

        <div>
          <label>
            <input
              type="checkbox"
              checked={showOrders}
              onChange={() => setShowOrders(!showOrders)}
            />
            Orders
          </label>

          <label>
            <input
              type="checkbox"
              checked={showDrivers}
              onChange={() => setShowDrivers(!showDrivers)}
            />
            Drivers
          </label>

          <label>
            <input
              type="checkbox"
              checked={showRoutes}
              onChange={() => setShowRoutes(!showRoutes)}
            />
            Routes
          </label>
        </div>
      </div>

      {selected && (
        <RouteDetails route={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}