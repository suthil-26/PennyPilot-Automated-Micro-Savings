/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/
import React, { useState } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import Navbar from "./components/layout/Navbar";
import Login from "./components/Login";
import ErrorHandler from "./components/ErrorHandler";
import SavingGoalForm from "./components/SavingGoal/SavingGoalForm";
import SavingGoalList from "./components/SavingGoal/SavingGoalList";
import SavingRuleForm from "./components/SavingRule/SavingRuleForm";
import SavingRuleList from "./components/SavingRule/SavingRuleList";
import Dashboard from "./components/Dashboard";
import Alert from "./components/Alert";

function App() {
  const [alertStatus, setAlertStatus] = useState(null);

  return (
    <Provider store={store}>
      <div className="App">
        <h1>Smart Savings Management</h1>
        <Navbar />
        <Login />
        <ErrorHandler error={null} />

        <section>
          <h2>Saving Goals</h2>
          <SavingGoalForm goalId={1} />
          <SavingGoalList isAdmin={true} />
        </section>

        <section>
          <h2>Saving Rules</h2>
          <SavingRuleForm ruleId={1} />
          <SavingRuleList isAdmin={true} />
        </section>

        <Dashboard />

        <button onClick={() => setAlertStatus("success")}>Trigger Success</button>
        <button onClick={() => setAlertStatus("warning")}>Trigger Warning</button>
        {alertStatus && <Alert status={alertStatus} />}
      </div>
    </Provider>
  );
}

export default App;
