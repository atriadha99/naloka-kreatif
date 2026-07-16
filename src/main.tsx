import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ClerkProvider } from "@clerk/clerk-react";

import App from "./app/App.tsx";
import AdminLayout from "./app/admin/AdminLayout.tsx";
import AdminDashboard from "./app/admin/AdminDashboard.tsx";
import AdminInbox from "./app/admin/AdminInbox.tsx";

import "./styles/index.css";

const queryClient = new QueryClient();

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || "";

const AdminWrapper = () => {
  if (!PUBLISHABLE_KEY || PUBLISHABLE_KEY === "pk_test_placeholder") {
    return (
      <div style={{ color: "white", padding: 40, fontFamily: "sans-serif" }}>
        <h2>Missing Clerk API Key</h2>
        <p>You must set <code>VITE_CLERK_PUBLISHABLE_KEY</code> in your <code>.env</code> file to access the Admin dashboard.</p>
      </div>
    );
  }
  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
      <Outlet />
    </ClerkProvider>
  );
};

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/admin" element={<AdminWrapper />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="inbox" element={<AdminInbox />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
);