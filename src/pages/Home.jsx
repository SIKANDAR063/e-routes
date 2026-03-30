import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Home() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    api.get("/health")
      .then(res => setStatus(res.data.status))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div>
      <h1>Home</h1>
      <p>API Status: {status}</p>
    </div>
  );
}