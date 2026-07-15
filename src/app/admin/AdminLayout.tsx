import { Outlet, Navigate } from "react-router-dom";
import { SignedIn, SignedOut, SignIn, UserButton, useUser } from "@clerk/clerk-react";
import { LayoutDashboard, FolderKanban, Star, Settings, MessageSquare } from "lucide-react";
import { G, BG, SURF, BD } from "@/app/lib/tokens";

export default function AdminLayout() {
  return (
    <div style={{ minHeight: "100vh", background: BG, color: "#fff", display: "flex" }}>
      <SignedOut>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <SignIn routing="hash" />
        </div>
      </SignedOut>
      <SignedIn>
        {/* Sidebar */}
        <aside style={{ width: 280, background: SURF, borderRight: `1px solid ${BD}`, padding: 24, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: G, marginBottom: 40, fontFamily: "'Space Grotesk', sans-serif" }}>
            Naloka Admin
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            <AdminLink icon={LayoutDashboard} label="Dashboard" href="/admin" />
            <AdminLink icon={FolderKanban} label="Portfolio" href="/admin/portfolio" />
            <AdminLink icon={Settings} label="Services" href="/admin/services" />
            <AdminLink icon={Star} label="Testimonials" href="/admin/testimonials" />
            <AdminLink icon={MessageSquare} label="Inbox" href="/admin/inbox" />
          </nav>
          <div style={{ marginTop: "auto", borderTop: `1px solid ${BD}`, paddingTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
            <UserButton />
            <span style={{ fontSize: 14, fontWeight: 500 }}>Admin User</span>
          </div>
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, padding: 40, overflowY: "auto", height: "100vh" }}>
          <Outlet />
        </main>
      </SignedIn>
    </div>
  );
}

function AdminLink({ icon: Icon, label, href }: { icon: React.ElementType, label: string, href: string }) {
  // In a real app we'd use NavLink, keeping it simple for now
  return (
    <a href={href} style={{
      display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
      borderRadius: 12, color: "#fff", textDecoration: "none",
      transition: "background 0.2s",
      background: window.location.pathname === href ? "rgba(200,165,77,0.15)" : "transparent",
      fontWeight: window.location.pathname === href ? 600 : 500,
    }}>
      <Icon size={18} color={window.location.pathname === href ? G : "#A9A9A9"} />
      {label}
    </a>
  );
}
