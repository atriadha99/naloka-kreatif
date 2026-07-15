import { heading, G, SURF, BD, GR } from "@/app/lib/tokens";

export default function AdminDashboard() {
  return (
    <div>
      <h1 style={{ ...heading, fontSize: 32, marginBottom: 32 }}>Dashboard Overview</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 40 }}>
        <StatCard title="Total Contacts" value="12" />
        <StatCard title="Consultation Requests" value="5" />
        <StatCard title="Newsletter Subs" value="48" />
      </div>

      <div style={{ background: SURF, padding: 32, borderRadius: 20, border: `1px solid ${BD}` }}>
        <h2 style={{ ...heading, fontSize: 20, marginBottom: 16 }}>Recent Activity</h2>
        <p style={{ color: GR }}>Connect to backend API to view real-time metrics.</p>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string, value: string }) {
  return (
    <div style={{ background: SURF, padding: 24, borderRadius: 16, border: `1px solid ${BD}` }}>
      <div style={{ fontSize: 13, color: GR, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 36, fontWeight: 800, color: G, fontFamily: "'Space Grotesk', sans-serif" }}>{value}</div>
    </div>
  );
}
