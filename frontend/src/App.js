import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { Provider } from "react-redux";
import { store } from "./store";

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

import {
  NotificationProvider
} from "./components/NotificationStack";

function App() {
  const role = localStorage.getItem("role");

  const isAdmin =
    String(role || "").toUpperCase() === "ADMIN";

  return (
    <Provider store={store}>
      <BrowserRouter>
        <NotificationProvider>
          <Navbar
            role={role}
            isAdmin={isAdmin}
          />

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
              element={<Dashboard />}
            />

            <Route
              path="/goals"
              element={
                <div>
                  <SavingGoalForm />
                  <SavingGoalList />
                </div>
              }
            />

            <Route
              path="/rules"
              element={
                <div>
                  <SavingRuleForm />
                  <SavingRuleList />
                </div>
              }
            />

            <Route
              path="/accounts"
              element={
                <div>
                  <BankAccountForm />
                  <BankAccountList />
                </div>
              }
            />

            <Route
              path="/transfers"
              element={
                isAdmin ? (
                  <div>
                    <TransferForm />
                    <TransferList
                      role={role}
                    />
                  </div>
                ) : (
                  <Navigate
                    to="/"
                    replace
                  />
                )
              }
            />

            <Route
              path="/simulation"
              element={<SimulationTool />}
            />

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
        </NotificationProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;