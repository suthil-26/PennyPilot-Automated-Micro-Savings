import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import { Provider } from "react-redux";
import store from "./store";

import Navbar from "./components/layout/Navbar";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

import SavingGoalForm from "./components/SavingGoal/SavingGoalForm";
import SavingGoalList from "./components/SavingGoal/SavingGoalList";

import SavingRuleForm from "./components/SavingRule/SavingRuleForm";
import SavingRuleList from "./components/SavingRule/SavingRuleList";

import BankAccountForm from "./components/BankAccount/BankAccountForm";
import BankAccountList from "./components/BankAccount/BankAccountList";

import TransferForm from "./components/Transfer/TransferForm";
import TransferList from "./components/Transfer/TransferList";

import SimulationTool from "./components/SimulationTool";

import { NotificationProvider } from "./components/NotificationStack";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}

function Layout() {
  const location = useLocation();

  const role = localStorage.getItem("role");

  const isAdmin =
    String(role || "").toUpperCase() === "ADMIN";

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  function GoalsPage() {
    const [editingGoal, setEditingGoal] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const refresh = () => {
      setEditingGoal(null);
      setRefreshKey((v) => v + 1);
    };

    return (
      <>
        <SavingGoalForm
          goal={editingGoal}
          onSaved={refresh}
          onCancel={() => setEditingGoal(null)}
        />

        <SavingGoalList
          onEdit={setEditingGoal}
          refreshKey={refreshKey}
        />
      </>
    );
  }

  function RulesPage() {
    const [editingRule, setEditingRule] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const refresh = () => {
      setEditingRule(null);
      setRefreshKey((v) => v + 1);
    };

    return (
      <>
        <SavingRuleForm
          rule={editingRule}
          onSaved={refresh}
        />

        <SavingRuleList
          onEdit={setEditingRule}
          refreshKey={refreshKey}
        />
      </>
    );
  }

  function AccountsPage() {
    const [editingAccount, setEditingAccount] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const refresh = () => {
      setEditingAccount(null);
      setRefreshKey((v) => v + 1);
    };

    return (
      <>
        <BankAccountForm
          account={editingAccount}
          onSaved={refresh}
        />

        <BankAccountList
          onEdit={setEditingAccount}
          refreshKey={refreshKey}
        />
      </>
    );
  }

  function TransfersPage() {
    const [refreshKey, setRefreshKey] = useState(0);

    return (
      <>
        <TransferForm
          onSaved={() => setRefreshKey((v) => v + 1)}
        />

        <TransferList
          role="ADMIN"
          isAdmin={true}
          refreshKey={refreshKey}
        />
      </>
    );
  }

  return (
    <>
      {!hideNavbar && (
        <Navbar role={role} isAdmin={isAdmin} />
      )}

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard isAdmin={isAdmin} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/goals"
          element={
            <ProtectedRoute>
              <GoalsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/rules"
          element={
            <ProtectedRoute>
              <RulesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/accounts"
          element={
            <ProtectedRoute>
              <AccountsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transfers"
          element={
            <ProtectedRoute>
              <TransfersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/simulation"
          element={
            <ProtectedRoute>
              <SimulationTool />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <NotificationProvider>
          <Layout />
        </NotificationProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;