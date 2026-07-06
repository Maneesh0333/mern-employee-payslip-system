import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Payslips from "./pages/Payslips";
import Register from "./pages/Register";
import HaveToken from "./components/HaveToken";
import NotFound from "./components/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <HaveToken>
            <Dashboard />
          </HaveToken>
        }
      />
      <Route
        path="/employees"
        element={
          <HaveToken>
            <Employees />
          </HaveToken>
        }
      />

      <Route
        path="/payslips"
        element={
          <HaveToken>
            <Payslips />
          </HaveToken>
        }
      />
       <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
