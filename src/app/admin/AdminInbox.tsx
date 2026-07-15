import { useQuery } from "@tanstack/react-query";
import { G, SURF, BD, GR, heading } from "@/app/lib/tokens";
import { Mail, Phone, Building, Calendar, CheckCircle, Clock } from "lucide-react";

export default function AdminInbox() {
  const { data: contacts, isLoading: contactsLoading } = useQuery({
    queryKey: ['admin-contacts'],
    queryFn: async () => {
      const res = await fetch('/api/admin/contacts');
      if (!res.ok) throw new Error('Failed to fetch');
      return res.json();
    }
  });

  return (
    <div>
      <h1 style={{ ...heading, fontSize: 32, marginBottom: 32 }}>Inbox & Requests</h1>
      
      <div style={{ display: "grid", gap: 24 }}>
        {contactsLoading ? (
          <div style={{ color: GR }}>Loading messages...</div>
        ) : contacts?.length === 0 ? (
          <div style={{ background: SURF, padding: 40, borderRadius: 16, border: `1px solid ${BD}`, textAlign: "center", color: GR }}>
            No messages yet.
          </div>
        ) : (
          contacts?.map((c: any) => (
            <div key={c.id} style={{ background: SURF, padding: 24, borderRadius: 16, border: `1px solid ${BD}`, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{c.name}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 14, color: GR }}>
                    {c.company && <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Building size={14} /> {c.company}</span>}
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Mail size={14} /> {c.email}</span>
                    {c.phone && <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Phone size={14} /> {c.phone}</span>}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: GR, display: "flex", alignItems: "center", gap: 4 }}>
                  <Calendar size={12} /> {new Date(c.createdAt).toLocaleDateString()}
                </div>
              </div>
              
              <div style={{ padding: 16, background: "rgba(255,255,255,0.02)", borderRadius: 8, fontSize: 14, lineHeight: 1.6, color: "#e5e5e5" }}>
                {c.message}
              </div>
              
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <span style={{ padding: "4px 10px", background: "rgba(200,165,77,0.1)", color: G, borderRadius: 999, fontSize: 12, fontWeight: 600 }}>
                  Service: {c.service || "N/A"}
                </span>
                <span style={{ padding: "4px 10px", background: "rgba(255,255,255,0.05)", color: "#aaa", borderRadius: 999, fontSize: 12, fontWeight: 600 }}>
                  Budget: {c.budget || "N/A"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
