import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./layout/Layout";   // ✅ ADD THIS

import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Models from "./pages/Models";
import Insights from "./pages/Insights";
import Simulations from "./pages/Simulations";
import DatasetUpload from "./pages/DatasetUpload";
import AISimulation from "./pages/AISimulation";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar only for public pages */}
      <Routes>

        {/* ===== PUBLIC ROUTES ===== */}
        <Route path="/" element={<><Navbar /><Welcome /></>} />
        <Route path="/login" element={<><Navbar /><Login /></>} />
        <Route path="/register" element={<><Navbar /><Register /></>} />

        {/* ===== PROTECTED ROUTES WITH SIDEBAR LAYOUT ===== */}

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/models" element={
          <ProtectedRoute>
            <Layout>
              <Models />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/insights" element={
          <ProtectedRoute>
            <Layout>
              <Insights />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/simulations" element={
          <ProtectedRoute>
            <Layout>
              <Simulations />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/upload" element={
          <ProtectedRoute>
            <Layout>
              <DatasetUpload />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/ai" element={
          <ProtectedRoute>
            <Layout>
              <AISimulation />
            </Layout>
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;