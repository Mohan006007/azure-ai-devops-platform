import { useEffect, useState } from "react";

function App() {

  const [apiData, setApiData] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000")
      .then((response) => response.json())
      .then((data) => setApiData(data))
      .catch((error) => console.error(error));
  }, []);

  const cardStyle = {
    backgroundColor: "#1e293b",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
  };

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >

      <h1
        style={{
          fontSize: "42px",
          marginBottom: "10px",
          textAlign: "center"
        }}
      >
        Azure Enterprise AI Deployment Platform
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "40px",
          textAlign: "center",
          fontSize: "18px"
        }}
      >
        Production-grade Azure DevOps CI/CD platform running on AKS
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >

        <div style={cardStyle}>
          <h2>Backend API</h2>

          <p>
            {apiData ? apiData.message : "Loading backend..."}
          </p>

          <p>
            Status: {apiData ? apiData.status : "Checking..."}
          </p>
        </div>

        <div style={cardStyle}>
          <h2>Container Platform</h2>
          <p>Docker + Azure Container Registry</p>
        </div>

        <div style={cardStyle}>
          <h2>Kubernetes</h2>
          <p>
            {apiData
              ? apiData.platform
              : "Azure Kubernetes Service (AKS)"}
          </p>
        </div>

        <div style={cardStyle}>
          <h2>CI/CD</h2>
          <p>Azure DevOps Pipelines</p>
        </div>

        <div style={cardStyle}>
          <h2>Infrastructure</h2>
          <p>Terraform Managed Resources</p>
        </div>

        <div style={cardStyle}>
          <h2>Monitoring</h2>
          <p>Azure Monitor + Log Analytics</p>
        </div>

      </div>

    </div>
  );
}

export default App;