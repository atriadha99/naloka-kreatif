import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ClerkProvider } from "@clerk/clerk-react";

import App from "./app/App.tsx";
import AdminLayout from "./app/admin/AdminLayout.tsx";
import AdminDashboard from "./app/admin/AdminDashboard.tsx";
import AdminInbox from "./app/admin/AdminInbox.tsx";

import "./styles/index.css";

const queryClient = new QueryClient();

// In development, this will be empty if not set in .env
// You must set VITE_CLERK_PUBLISHABLE_KEY in .env for Clerk to work
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || "pk_test_placeholder";

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="inbox" element={<AdminInbox />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </ClerkProvider>
);