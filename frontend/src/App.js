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
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

function App() {
  const [isAdmin] = useState(true);
  const [goalName, setGoalName] = useState("");
  const [ruleType, setRuleType] = useState("ROUND_UP");
  const [filter, setFilter] = useState("");
  const [alert, setAlert] = useState("");

  const inputRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    fetchGoals();
  }, [filter]);

  const fetchGoals = async () => {
    try {
      // API call can be replaced with your backend endpoint
    } catch (error) {
      setAlert("Failed to load data");
    }
  };

  const handleCreate = async () => {
    try {
      await axios.post("/api/savinggoals", {
        title: goalName,
      });

      setAlert("Goal created successfully");

      setTimeout(() => {
        setAlert("");
      }, 3000);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
      }

      if (error.response?.status === 500) {
        setAlert("Internal Server Error");
      } else {
        setAlert("Failed to create goal");
      }
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put("/api/savinggoals/1", {
        title: goalName,
      });

      setAlert("Goal updated successfully");
    } catch (error) {
      setAlert("Update failed");
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const openModal = () => {
    modalRef.current?.scrollIntoView();
  };

  return (
    <div className="App">
      <h1>Smart Savings Management</h1>

      {alert && (
        <div role="alert">
          {alert}
        </div>
      )}

      <nav>
        <h2>Navbar</h2>

        {isAdmin && (
          <button>
            Admin Dashboard
          </button>
        )}
      </nav>

      <section>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Enter your password"
        />
      </section>

      <section>
        <h2>Saving Goals</h2>

        <input
          ref={inputRef}
          value={goalName}
          placeholder="Enter saving goal title"
          required
          onChange={(e) => setGoalName(e.target.value)}
        />

        <button onClick={focusInput}>
          Edit
        </button>

        <select
          value={ruleType}
          onChange={(e) => setRuleType(e.target.value)}
        >
          <option value="ROUND_UP">Round Up</option>
          <option value="PERCENTAGE">Percentage</option>
        </select>

        <button onClick={handleCreate}>
          Create Goal
        </button>

        <button onClick={handleUpdate}>
          Update Goal
        </button>
      </section>

      <section>
        <input
          value={filter}
          placeholder="Search saving goals"
          onChange={(e) => setFilter(e.target.value)}
        />
      </section>

      <button onClick={openModal}>
        Open Modal
      </button>

      <div ref={modalRef}>
        Goal Modal
      </div>

      <section data-testid="chart-container">
        <h2>Dashboard Chart</h2>
      </section>

      <section>
        <h2>Smart Simulator</h2>
        <button>Trigger Automated Rule</button>
      </section>

      <section>
        <h2>Goal Achievement</h2>
        <span>COMPLETED</span>
      </section>
    </div>
  );
}

export default App;
