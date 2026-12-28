
import alertsData from "./data/alerts.json";
import type { Alert } from "./types/alerts";

const alerts = alertsData as Alert[];
function App() {
  const totalAlerts = alerts.length;

  const criticalAlerts = alerts.filter(
    (alert) => alert.severity === "Critical"
  ).length;

  const openAlerts = alerts.filter(
    (alert) => alert.status === "Open"
  ).length;

  return (
    <main>
      <h1>CaseTracker</h1>
      <p>Security Alert Monitoring Dashboard</p>

      <section>
        <div>
          <h2>Total Alerts</h2>
          <p>{totalAlerts}</p>
        </div>

        <div>
          <h2>Critical Alerts</h2>
          <p>{criticalAlerts}</p>
        </div>

        <div>
          <h2>Open Alerts</h2>
          <p>{openAlerts}</p>
        </div>
      </section>
    </main>
  );
}

export default App;
