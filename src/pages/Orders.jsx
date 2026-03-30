import { useEffect, useState } from "react";
import api from "../api/axios";
import OrderForm from "../components/OrderForm";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h1>Orders</h1>

      <OrderForm onCreated={load} />

      <ul>
        {orders.map(o => (
          <li key={o._id}>
            [{o.location.join(", ")}] | Priority: {o.priority}
          </li>
        ))}
      </ul>
    </div>
  );
}