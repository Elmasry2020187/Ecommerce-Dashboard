import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import OrderPage from "./pages/OrderPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Parent Route */}
        <Route path="/" element={<Layout className="text-2xl bg-green-500" />}>
          <Route index element={<Dashboard />} />

          {/* Nested Route */}
         <Route path="/orders" element={<OrderPage />} />
        </Route>
             <Route path="signin" element={<h1>Sign in</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
