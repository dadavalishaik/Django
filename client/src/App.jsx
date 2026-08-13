import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Layout from "./components/Layout";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        {/* Register */}
        <Route path="/register" element={<Register />} />
        {/* Dashboard with Layout */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
