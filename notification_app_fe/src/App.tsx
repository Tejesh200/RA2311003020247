import { useState, useEffect } from 'react'
import { Log } from 'logging_middleware'
import './index.css'

function App() {
  const [lastLog, setLastLog] = useState<string | null>(null);

  useEffect(() => {
    // Log component mount
    Log("frontend", "info", "component", "App component mounted");
  }, []);

  const triggerLog = async (level: "debug" | "info" | "warn" | "error" | "fatal", pkg: any, message: string) => {
    try {
      await Log("frontend", level, pkg, message);
      setLastLog(`Sent [${level}] from [${pkg}]: ${message}`);
    } catch (e) {
      setLastLog(`Failed to send log`);
    }
  };

  const callBackend = async () => {
    try {
      const res = await fetch('http://localhost:3001/error');
      if (!res.ok) throw new Error("Backend returned error");
      setLastLog("Backend call successful");
    } catch (e) {
      setLastLog("Backend call failed. Backend logged an error.");
      await Log("frontend", "error", "api", "Failed to communicate with backend");
    }
  };

  return (
    <div className="container">
      <div className="glass-panel">
        <h1 className="title">Notification Dashboard</h1>
        <p className="subtitle">Real-time Logging & Monitoring Console</p>
        
        <div className="button-grid">
          <button 
            className="btn btn-info"
            onClick={() => triggerLog("info", "page", "User navigated to dashboard")}
          >
            Trigger Info Log
          </button>
          
          <button 
            className="btn btn-warn"
            onClick={() => triggerLog("warn", "hook", "Hook re-rendered excessively")}
          >
            Trigger Warning Log
          </button>

          <button 
            className="btn btn-error"
            onClick={() => triggerLog("error", "state", "Invalid state transition detected")}
          >
            Trigger Error Log
          </button>

          <button 
            className="btn btn-fatal"
            onClick={() => triggerLog("fatal", "api", "Critical API failure")}
          >
            Trigger Fatal Log
          </button>

          <button 
            className="btn btn-backend"
            onClick={callBackend}
          >
            Trigger Backend Error
          </button>
        </div>

        {lastLog && (
          <div className="log-output">
            <span className="log-icon">Activity:</span> {lastLog}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
