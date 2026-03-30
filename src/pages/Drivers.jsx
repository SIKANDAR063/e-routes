import { useEffect, useState } from "react";
import api from "../api/axios";
import DriverForm from "../components/DriverForm";
import DriverCard from "../components/DriverCard";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);

  const load = async () => {
    const res = await api.get("/drivers");
    setDrivers(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h1>Drivers</h1>

      <DriverForm onCreated={load} />

      <div>
        {drivers.map(d => (
          <DriverCard key={d._id} driver={d} />
        ))}
      </div>
    </div>
  );
}