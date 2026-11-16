import { useState, useEffect } from "react";
import api from "./services/api";

function App() {
  const [status, setStatus] = useState("Checking backend...");
  const [error, setError] = useState("");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/");

        setStatus(response.data.message);
      } catch (error) {
        setError(error.message);
      }
    };
    checkBackend();
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>IT Solution</h1>
      <h2>online learning Platform</h2>
      <p>Frontend : React.js</p>
      {error ? (
        <p style={{ color: "red" }}>backend connection failed : {error}</p>
      ) : (
        <p style={{ color: "green" }}>backend status : {status}</p>
      )}
    </div>
  );
}

export default App;
