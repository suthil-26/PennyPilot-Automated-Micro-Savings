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