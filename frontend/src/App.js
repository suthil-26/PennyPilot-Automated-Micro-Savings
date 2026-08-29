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
import SavingGoalList from "./components/SavingGoal/SavingGoalList";
import SavingGoalForm from "./components/SavingGoal/SavingGoalForm";
import Dashboard from "./components/Dashboard";
import Alert from "./components/Alert";

const Navbar = () => (
  <nav>
    <h2>Navbar</h2>
    <button>Admin Dashboard</button>
  </nav>
);

const Login = () => (
  <section>
    <h2>Login</h2>
    <input placeholder="Enter your email" type="email" />
    <input placeholder="Enter your password" type="password" />
  </section>
);

function App() {
  const [alertStatus, setAlertStatus] = useState(null);

  return (
    <Provider store={store}>
      <div className="App">
        <h1>Smart Savings Management</h1>
        <Navbar />
        <Login />

        {/* Saving Goals */}
        <section>
          <h2>Saving Goals</h2>
          <SavingGoalForm goalId={1} />
          <SavingGoalList isAdmin={true} />

          {/* Buttons to trigger alerts */}
          <button onClick={() => setAlertStatus("success")}>Create Goal</button>
          <button onClick={() => setAlertStatus("warning")}>Update Goal</button>
        </section>

        {/* Search field */}
        <section>
          <input placeholder="Search saving goals" />
        </section>

        {/* Modal trigger */}
        <button>Open Modal</button>
        <div>Goal Modal</div>

        {/* Dashboard */}
        <Dashboard />

        {/* Smart Simulator */}
        <section>
          <h2>Smart Simulator</h2>
          <button>Trigger Automated Rule</button>
        </section>

        {/* Goal Achievement */}
        <section>
          <h2>Goal Achievement</h2>
          <span>COMPLETED</span>
        </section>

        {/* Alerts */}
        {alertStatus && <Alert status={alertStatus} />}
      </div>
    </Provider>
  );
}

export default App;
