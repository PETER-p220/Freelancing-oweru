import React from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { OverviewPage } from "./pages/OverviewPage";
import { JobsPage } from "./pages/JobsPage";
import { StoresPage } from "./pages/StoresPage";
import { MessagesPage } from "./pages/MessagesPage";
import { PaymentsPage } from "./pages/PaymentsPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { AdminPage } from "./pages/AdminPage";

const App: React.FC = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/stores" element={<StoresPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Route>
    </Routes>
  );
};

export default App;


