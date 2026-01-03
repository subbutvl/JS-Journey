import { Sandpack } from "@codesandbox/sandpack-react";
// import { amethyst } from "@codesandbox/sandpack-themes";
import React from "react";


<Sandpack template="react" />

export default function App() {
  return (
    <div style={{ height: "500px !important" }}  >
    <Sandpack 
   theme={"dark"}
      template="react"
       options={{
        showLineNumbers: true, // default - true
        showInlineErrors: true, // default - false
        wrapContent: true, // default - false
        editorHeight: "100vh", // default - 300
        editorWidthPercentage: 50, // default - 50
      }}
      files={{
        "/App.js": ` 
import React, { useState, useEffect } from "react";

/**
 * 🚀 THE STELLAR EXPLORER'S CONSOLE
 * Concepts used: Variables, Arrow Functions, State, 
 * Array Methods, Destructuring, Spread, and Async/Await.
 */

export default function ShipConsole() {
  // --- 1. VARIABLES & STATE (The Cargo Hold) ---
  const missionName = "Andromeda Outreach";
  const [logs, setLogs] = useState([
    { id: 1, planetName: "Zog-7", rating: 2, description: "Cold, dark, and very gassy." },
    { id: 2, planetName: "Xylos", rating: 5, description: "Floating mountains and purple vegetation!" }
  ]);
  const [filterMode, setFilterMode] = useState(false); // For our "Scanner" logic

  // --- 2. ARROW FUNCTIONS (The Stamping Machine) ---
  const addEntry = (name, rating, desc) => {
    if (!name) return alert("Captain, we need a planet name!");
    
    const newLog = {
      id: Date.now(),
      planetName: name,
      rating: Number(rating),
      description: desc || "No notes provided."
    };

    // --- 3. SPREAD OPERATOR (Merging Data) ---
    setLogs([...logs, newLog]);
  };

  // --- 4. ASYNC/AWAIT (The Transceiver) ---
  const syncGalacticRecords = async () => {
    console.log("Connecting to Star-Base...");
    // Simulate a 1.5s delay for signal travel
    const mockFetch = new Promise((resolve) => {
      setTimeout(() => {
        resolve({ planetName: "New Terra", rating: 4, description: "Highly habitable." });
      }, 1500);
    });

    const externalData = await mockFetch;
    setLogs((prev) => [...prev, { ...externalData, id: Date.now() }]);
  };

  // --- 5. FILTERING (The Scanner Logic) ---
  const displayedLogs = filterMode 
    ? logs.filter(l => l.rating >= 4) 
    : logs;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>🚀 {missionName}</h1>
        <p>System Status: <span style={{color: '#4ecca3'}}>ONLINE</span></p>
      </header>

      {/* CONTROL PANEL */}
      <section style={styles.panel}>
        <h3>🕹️ Manual Control Panel</h3>
        <div style={styles.inputGroup}>
          <input id="pName" placeholder="Planet Name..." style={styles.input} />
          <select id="pRating" style={styles.input}>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          <button 
            onClick={() => {
              const n = document.getElementById("pName").value;
              const r = document.getElementById("pRating").value;
              addEntry(n, r, "Recorded from ship console.");
            }}
            style={styles.btnLog}
          >
            LOG DISCOVERY
          </button>
        </div>
        
        <div style={{marginTop: '10px'}}>
          <button onClick={syncGalacticRecords} style={styles.btnSync}>📡 SYNC RECORDS</button>
          <button onClick={() => setFilterMode(!filterMode)} style={styles.btnFilter}>
            {filterMode ? "🔍 SHOW ALL" : "🔍 FILTER HIGH PRIORITY"}
          </button>
        </div>
      </section>

      {/* VIEWSCREEN (Mapping & Destructuring) */}
      <section style={styles.viewscreen}>
        <h3>🖥️ Viewscreen: {filterMode ? "High Priority Targets" : "All Discoveries"}</h3>
        {displayedLogs.map((log) => {
          // --- 6. DESTRUCTURING ---
          const { id, planetName, rating, description } = log;
          
          return (
            <div key={id} style={styles.logCard}>
              {/* --- 7. TEMPLATE LITERALS --- */}
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={styles.planetTitle}>🪐 {planetName.toUpperCase()}</span>
                <span>{"⭐".repeat(rating)}</span>
              </div>
              <p style={styles.desc}>{description}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}

// Simple styles to make it look like a space station
const styles = {
body: { margin: 0, padding: 0, boxSizing: "border-box" },
  container: { padding: "20px", backgroundColor: "#1a1a2e", color: "#e2e2e2", minHeight: "100vh", fontFamily: "'Courier New', monospace" },
  header: { borderBottom: "2px solid #0f3460", marginBottom: "20px" },
  panel: { background: "#16213e", padding: "15px", borderRadius: "8px", marginBottom: "20px", border: "1px solid #4ecca3" },
  inputGroup: { display: "flex", gap: "10px", flexWrap: "wrap" },
  input: { padding: "8px", borderRadius: "4px", border: "none" },
  btnLog: { background: "#e94560", color: "white", border: "none", padding: "8px 15px", cursor: "pointer", fontWeight: "bold" },
  btnSync: { background: "#0f3460", color: "#4ecca3", border: "1px solid #4ecca3", padding: "8px 15px", cursor: "pointer", marginRight: "10px" },
  btnFilter: { background: "transparent", color: "#f9f9f9", border: "1px solid #f9f9f9", padding: "8px 15px", cursor: "pointer" },
  viewscreen: { background: "#0f3460", padding: "15px", borderRadius: "8px" },
  logCard: { background: "#1a1a2e", padding: "12px", marginBottom: "10px", borderRadius: "4px", borderLeft: "4px solid #e94560" },
  planetTitle: { fontWeight: "bold", color: "#4ecca3", fontSize: "1.1rem" },
  desc: { fontStyle: "italic", marginTop: "5px", color: "#bbb" }
};
        `,
      }}
    />
    </div>
  );
} 