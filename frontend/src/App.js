import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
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
import NotificationStack from "./components/NotificationStack";

function App() {
  const role = localStorage.getItem("role");

  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar role={role} />

        <NotificationStack />

        <Routes>
          {/* Authentication */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* Dashboard */}
          <Route
            path="/"
            element={<Dashboard />}
          />

          {/* Saving Goals */}
          <Route
            path="/goals"
            element={
              <div>
                <SavingGoalForm />
                <SavingGoalList />
              </div>
            }
          />

          {/* Saving Rules */}
          <Route
            path="/rules"
            element={
              <div>
                <SavingRuleForm />
                <SavingRuleList />
              </div>
            }
          />

          {/* Bank Accounts */}
          <Route
            path="/accounts"
            element={
              <div>
                <BankAccountForm />
                <BankAccountList />
              </div>
            }
          />

          {/* Transfers */}
          <Route
            path="/transfers"
            element={
              role === "ADMIN" ? (
                <div>
                  <TransferForm />
                  <TransferList role={role} />
                </div>
              ) : (
                <Navigate
                  to="/"
                  replace
                />
              )
            }
          />

          {/* Simulation */}
          <Route
            path="/simulation"
            element={<SimulationTool />}
          />

          {/* Unknown URL */}
          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;