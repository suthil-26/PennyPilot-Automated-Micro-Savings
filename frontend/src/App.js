// import React, { useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   Link,
// } from "react-router-dom";
// import { Provider, useSelector } from "react-redux";
// import store from "./store";

// import Navbar from "./components/layout/Navbar";
// import Login from "./components/Login";
// import Register from "./components/Register";
// import Dashboard from "./components/Dashboard";

// import SavingGoalForm from "./components/SavingGoal/SavingGoalForm";
// import SavingGoalList from "./components/SavingGoal/SavingGoalList";

// import SavingRuleForm from "./components/SavingRule/SavingRuleForm";
// import SavingRuleList from "./components/SavingRule/SavingRuleList";

// import BankAccountForm from "./components/BankAccount/BankAccountForm";
// import BankAccountList from "./components/BankAccount/BankAccountList";

// import TransferForm from "./components/Transfer/TransferForm";
// import TransferList from "./components/Transfer/TransferList";

// import SimulationTool from "./components/SimulationTool";
// import { NotificationProvider } from "./components/NotificationStack";

// function AuthLanding() {
//   return (
//     <main className="auth-landing">
//       <section className="auth-landing__left">
//         <div className="auth-brand">
//           <div className="auth-brand__logo">PP</div>
//           <span>PennyPilot</span>
//         </div>

//         <div className="auth-landing__content">
//           <div className="auth-pill">Smart Personal Finance</div>
//           <h1>PennyPilot</h1>
//           <p>
//             Manage savings goals, automate rules, track bank accounts, and
//             simulate future growth in one clean dashboard.
//           </p>

//           <div className="auth-features">
//             <div>
//               <strong>Goals</strong>
//               <span>Track progress</span>
//             </div>
//             <div>
//               <strong>Rules</strong>
//               <span>Automate savings</span>
//             </div>
//             <div>
//               <strong>Simulation</strong>
//               <span>Forecast results</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       <aside className="auth-landing__right">
//         <Link to="/login" className="auth-cta auth-cta--login">
//           <div className="auth-cta__arrow">→</div>
//           <h2>Login</h2>
//           <p>Already have an account? Sign in here.</p>
//           <span>Go to Login</span>
//         </Link>

//         <Link to="/register" className="auth-cta auth-cta--register">
//           <div className="auth-cta__arrow">✦</div>
//           <h2>Register</h2>
//           <p>New here? Create your account and get started.</p>
//           <span>Go to Register</span>
//         </Link>
//       </aside>
//     </main>
//   );
// }

// function GoalsPage() {
//   const [editingGoal, setEditingGoal] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   const refresh = () => {
//     setEditingGoal(null);
//     setRefreshKey((v) => v + 1);
//   };

//   return (
//     <main>
//       <SavingGoalForm editId={editingGoal?.id} onClose={refresh} />
//       <SavingGoalList onEdit={setEditingGoal} refreshKey={refreshKey} />
//     </main>
//   );
// }

// function RulesPage() {
//   const [editingRule, setEditingRule] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   const refresh = () => {
//     setEditingRule(null);
//     setRefreshKey((v) => v + 1);
//   };

//   return (
//     <main>
//       <SavingRuleForm rule={editingRule} onSaved={refresh} />
//       <SavingRuleList onEdit={setEditingRule} refreshKey={refreshKey} />
//     </main>
//   );
// }

// function AccountsPage() {
//   const [editingAccount, setEditingAccount] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   const refresh = () => {
//     setEditingAccount(null);
//     setRefreshKey((v) => v + 1);
//   };

//   return (
//     <main>
//       <BankAccountForm account={editingAccount} onSaved={refresh} />
//       <BankAccountList onEdit={setEditingAccount} refreshKey={refreshKey} />
//     </main>
//   );
// }

// function TransfersPage() {
//   const [refreshKey, setRefreshKey] = useState(0);

//   const refresh = () => {
//     setRefreshKey((v) => v + 1);
//   };

//   return (
//     <main>
//       <TransferForm onSaved={refresh} />
//       <TransferList role="ADMIN" isAdmin={true} refreshKey={refreshKey} />
//     </main>
//   );
// }

// function AppContent() {
//   const token = useSelector((state) => state.auth.token);
//   const role = useSelector((state) => state.auth.role);
//   const isAdmin = String(role || "").toUpperCase() === "ADMIN";

//   return (
//     <>
//       {token ? <Navbar role={role} isAdmin={isAdmin} /> : null}

//       <Routes>
//         <Route
//           path="/"
//           element={token ? <Dashboard isAdmin={isAdmin} /> : <AuthLanding />}
//         />

//         <Route
//           path="/login"
//           element={token ? <Navigate to="/" replace /> : <Login />}
//         />

//         <Route
//           path="/register"
//           element={token ? <Navigate to="/" replace /> : <Register />}
//         />

//         <Route
//           path="/goals"
//           element={token ? <GoalsPage /> : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/rules"
//           element={token ? <RulesPage /> : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/accounts"
//           element={token ? <AccountsPage /> : <Navigate to="/login" replace />}
//         />

//         <Route
//           path="/transfers"
//           element={
//             token ? (
//               isAdmin ? <TransfersPage /> : <Navigate to="/" replace />
//             ) : (
//               <Navigate to="/login" replace />
//             )
//           }
//         />

//         <Route
//           path="/simulation"
//           element={token ? <SimulationTool /> : <Navigate to="/login" replace />}
//         />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </>
//   );
// }

// function App() {
//   return (
//     <Provider store={store}>
//       <BrowserRouter>
//         <NotificationProvider>
//           <AppContent />
//         </NotificationProvider>
//       </BrowserRouter>
//     </Provider>
//   );
// }

// export default App;

import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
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

import PageShell from "./components/layout/PageShell";
import "./components/layout/PageShell.css";

function GoalsPage({ role, displayName }) {
  const [editingGoal, setEditingGoal] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setEditingGoal(null);
    setRefreshKey((value) => value + 1);
  };

  return (
    <PageShell active="Goals" role={role} user={displayName}>
      <SavingGoalForm editId={editingGoal?.id} onClose={refresh} />
      <SavingGoalList onEdit={setEditingGoal} refreshKey={refreshKey} />
    </PageShell>
  );
}

function RulesPage({ role, displayName }) {
  const [editingRule, setEditingRule] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setEditingRule(null);
    setRefreshKey((value) => value + 1);
  };

  return (
    <PageShell active="Rules" role={role} user={displayName}>
      <SavingRuleForm rule={editingRule} onSaved={refresh} />
      <SavingRuleList onEdit={setEditingRule} refreshKey={refreshKey} />
    </PageShell>
  );
}

function AccountsPage({ role, displayName }) {
  const [editingAccount, setEditingAccount] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setEditingAccount(null);
    setRefreshKey((value) => value + 1);
  };

  return (
    <PageShell active="Accounts" role={role} user={displayName}>
      <BankAccountForm account={editingAccount} onSaved={refresh} />
      <BankAccountList onEdit={setEditingAccount} refreshKey={refreshKey} />
    </PageShell>
  );
}

function DashboardPage({ role, displayName, isAdmin }) {
  return (
    <PageShell active="Home" role={role} user={displayName}>
      <Dashboard isAdmin={isAdmin} />
    </PageShell>
  );
}

function TransfersPage({ role, displayName, isAdmin }) {
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setRefreshKey((value) => value + 1);
  };

  return (
    <PageShell active="Simulator" role={role} user={displayName}>
      <TransferForm onSaved={refresh} />
      <TransferList role={role} isAdmin={isAdmin} refreshKey={refreshKey} />
    </PageShell>
  );
}

function SimulationPage({ role, displayName }) {
  return (
    <PageShell active="Simulator" role={role} user={displayName}>
      <SimulationTool />
    </PageShell>
  );
}

function App() {
  const role = String(localStorage.getItem("role") || "USER").toUpperCase();
  const email = localStorage.getItem("email") || "";
  const displayName = email ? email.split("@")[0] : "User";
  const isAdmin = role === "ADMIN";
  const token = localStorage.getItem("token") || "";

  return (
    <Provider store={store}>
      <BrowserRouter>
        <NotificationProvider>
          {token ? <Navbar role={role} isAdmin={isAdmin} /> : null}

          <Routes>
            <Route
              path="/login"
              element={token ? <Navigate to="/" replace /> : <Login />}
            />
            <Route
              path="/register"
              element={token ? <Navigate to="/" replace /> : <Register />}
            />

            <Route
              path="/"
              element={
                token ? (
                  <DashboardPage
                    role={role}
                    displayName={displayName}
                    isAdmin={isAdmin}
                  />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/goals"
              element={
                token ? (
                  <GoalsPage role={role} displayName={displayName} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/rules"
              element={
                token ? (
                  <RulesPage role={role} displayName={displayName} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/accounts"
              element={
                token ? (
                  <AccountsPage role={role} displayName={displayName} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/transfers"
              element={
                token ? (
                  isAdmin ? (
                    <TransfersPage
                      role={role}
                      displayName={displayName}
                      isAdmin={isAdmin}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/simulation"
              element={
                token ? (
                  <SimulationPage role={role} displayName={displayName} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </NotificationProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;