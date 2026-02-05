import { useEffect, useState } from "react";

export default function App() {
  const [health, setHealth] = useState("loading...");
  const [db, setDb] = useState("loading...");

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setHealth(JSON.stringify(d)))
      .catch((e) => setHealth("error: " + e.message));

    fetch("/api/db-check")
      .then((r) => r.json())
      .then((d) => setDb(JSON.stringify(d)))
      .catch((e) => setDb("error: " + e.message));
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: 24 }}>
      <h1>DevOps Local Demo</h1>
      <p><b>Backend /health:</b> {health}</p>
      <p><b>Backend /db-check:</b> {db}</p>
    </div>
  );
}
