// import React, { useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   useLocation,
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
//       <SavingGoalForm
//         key={editingGoal?.id || "new"}
//         goal={editingGoal}
//         editId={editingGoal?.id}
//         onSaved={refresh}
//         onClose={refresh}
//         onCancel={refresh}
//       />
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
//     <main className="p-6">
//       <BankAccountForm account={editingAccount} onSaved={refresh} onClose={refresh} />
//       <BankAccountList onEdit={setEditingAccount} refreshKey={refreshKey} />
//     </main>
//   );
// }

// function TransfersPage() {
//   const [refreshKey, setRefreshKey] = useState(0);

//   // Get the role from Redux store to check if the user is an admin
//   const role = String(useSelector((state) => state.auth?.role) || "").toUpperCase();
//   const isAdmin = role === "ADMIN";

//   const refresh = () => {
//     setRefreshKey((v) => v + 1);
//   };

//   return (
//     <main className="p-6">
//       {/* Only regular users/savers see the manual transfer form to transfer their amounts */}
//       {!isAdmin && <TransferForm onSaved={refresh} />}

//       {/* Both admins and users can view transfer history, but admin manages records */}
//       <TransferList role={role} isAdmin={isAdmin} refreshKey={refreshKey} />
//     </main>
//   );
// }

// function AppContent() {
//   const location = useLocation();

//   const token = useSelector((state) => state.auth?.token || "");
//   const role = String(useSelector((state) => state.auth?.role) || "").toUpperCase();
//   const isAdmin = role === "ADMIN";

//   const showNavbar =
//     !!token &&
//     location.pathname !== "/" &&
//     location.pathname !== "/login" &&
//     location.pathname !== "/register";

//   return (
//     <>
//       {showNavbar ? <Navbar role={role} isAdmin={isAdmin} /> : null}

//       <Routes>
//         <Route path="/" element={<AuthLanding />} />

//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         <Route
//           path="/dashboard"
//           element={token ? <Dashboard isAdmin={isAdmin} /> : <Navigate to="/login" replace />}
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
//             token ? <TransfersPage /> : <Navigate to="/login" replace />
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
  useLocation,
  Link,
} from "react-router-dom";
import { Provider, useSelector } from "react-redux";
import store from "./store";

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

function AuthLanding() {
  return (
    <main className="auth-landing">
      <section className="auth-landing__left">
        <div className="auth-brand">
          <div className="auth-brand__logo">PP</div>
          <span>PennyPilot</span>
        </div>

        <div className="auth-landing__content">
          <div className="auth-pill">Smart Personal Finance</div>
          <h1>PennyPilot</h1>
          <p>
            Manage savings goals, automate rules, track bank accounts, and
            simulate future growth in one clean dashboard.
          </p>

          <div className="auth-features">
            <div>
              <strong>Goals</strong>
              <span>Track progress</span>
            </div>
            <div>
              <strong>Rules</strong>
              <span>Automate savings</span>
            </div>
            <div>
              <strong>Simulation</strong>
              <span>Forecast results</span>
            </div>
          </div>
        </div>
      </section>

      <aside className="auth-landing__right">
        <Link to="/login" className="auth-cta auth-cta--login">
          <div className="auth-cta__arrow">→</div>
          <h2>Login</h2>
          <p>Already have an account? Sign in here.</p>
          <span>Go to Login</span>
        </Link>

        <Link to="/register" className="auth-cta auth-cta--register">
          <div className="auth-cta__arrow">✦</div>
          <h2>Register</h2>
          <p>New here? Create your account and get started.</p>
          <span>Go to Register</span>
        </Link>
      </aside>
    </main>
  );
}

function GoalsPage() {
  const [editingGoal, setEditingGoal] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setEditingGoal(null);
    setRefreshKey((v) => v + 1);
  };

  return (
    <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <SavingGoalForm
        key={editingGoal?.id || "new"}
        goal={editingGoal}
        editId={editingGoal?.id}
        onSaved={refresh}
        onClose={refresh}
        onCancel={refresh}
      />
      <SavingGoalList onEdit={setEditingGoal} refreshKey={refreshKey} />
    </main>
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
    <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <SavingRuleForm rule={editingRule} onSaved={refresh} />
      <SavingRuleList onEdit={setEditingRule} refreshKey={refreshKey} />
    </main>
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
    <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <BankAccountForm account={editingAccount} onSaved={refresh} onClose={refresh} />
      <BankAccountList onEdit={setEditingAccount} refreshKey={refreshKey} />
    </main>
  );
}

function TransfersPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const role = String(useSelector((state) => state.auth?.role) || "").toUpperCase();
  const isAdmin = role === "ADMIN";

  const refresh = () => {
    setRefreshKey((v) => v + 1);
  };

  return (
    <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
      {!isAdmin && <TransferForm onSaved={refresh} />}
      <TransferList role={role} isAdmin={isAdmin} refreshKey={refreshKey} />
    </main>
  );
}
// Professional Sidebar Shell Component matching your reference design
function DashboardSidebarLayout({ children, role, isAdmin }) {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const username = user.email ? user.email.split("@")[0] : "praveen";
  const userRoleStr = role || "ADMIN";

  const navItems = [
    { name: "Home", path: "/dashboard", icon: "🏠" },
    { name: "Goals", path: "/goals", icon: "🎯" },
    { name: "Rules", path: "/rules", icon: "⚡" },
    { name: "Accounts", path: "/accounts", icon: "💳" },
    { name: "Transfers", path: "/transfers", icon: "🔄" },
    { name: "Simulator", path: "/simulation", icon: "📊" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8fafc", fontFamily: "Inter, sans-serif" }}>
      {/* Professional Dark Left Sidebar */}
      <aside style={{ width: "260px", backgroundColor: "#0f172a", color: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "1.5rem 1rem", position: "fixed", height: "100vh", boxSizing: "border-box", zIndex: 100 }}>
        <div>
          {/* Brand Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "2.5rem", paddingLeft: "0.5rem" }}>
            <div style={{ backgroundColor: "#2563eb", color: "#fff", fontWeight: "bold", padding: "8px 12px", borderRadius: "8px" }}>PP</div>
            <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>PennyPilot</span>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "0.75rem 1rem",
                    borderRadius: "0.5rem",
                    color: active ? "#ffffff" : "#94a3b8",
                    backgroundColor: active ? "#2563eb" : "transparent",
                    textDecoration: "none",
                    fontWeight: active ? "600" : "500",
                    transition: "all 0.2s"
                  }}
                >
                  <span>{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div style={{ paddingLeft: "0.5rem", borderTop: "1px solid #1e293b", paddingTop: "1rem" }}>
          <p style={{ fontSize: "0.85rem", fontWeight: "600", color: "#e2e8f0", margin: 0 }}>Save Today</p>
          <p style={{ fontSize: "0.75rem", color: "#64748b", margin: "2px 0 8px 0" }}>Secure Tomorrow</p>
        </div>
      </aside>

      {/* Main Content Area Offset by Sidebar Width */}
      <div style={{ marginLeft: "260px", flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Top Header Bar */}
        <header style={{ height: "70px", backgroundColor: "#ffffff", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 2rem", gap: "1rem", position: "sticky", top: 0, zIndex: 10 }}>
          <span style={{ fontSize: "0.9rem", color: "#475569", fontWeight: "600", backgroundColor: "#f1f5f9", padding: "0.35rem 0.75rem", borderRadius: "9999px" }}>
            {username} ({userRoleStr})
          </span>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            style={{ backgroundColor: "#dc2626", color: "#fff", border: "none", padding: "0.5rem 1rem", borderRadius: "0.375rem", cursor: "pointer", fontWeight: "600", fontSize: "0.85rem" }}
          >
            Logout
          </button>
        </header>

        {/* Dynamic Page Body */}
        <main style={{ padding: "2rem", flex: 1, boxSizing: "border-box" }}>{children}</main>
      </div>
    </div>
  );
}

function AppContent() {
  const location = useLocation();

  const token = useSelector((state) => state.auth?.token || "");
  const role = String(useSelector((state) => state.auth?.role) || "").toUpperCase();
  const isAdmin = role === "ADMIN";

  const showSidebar =
    !!token &&
    location.pathname !== "/" &&
    location.pathname !== "/login" &&
    location.pathname !== "/register";

  return (
    <>
      {showSidebar ? (
        <DashboardSidebarLayout role={role} isAdmin={isAdmin}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard isAdmin={isAdmin} />} />
            <Route path="/goals" element={<GoalsPage />} />
            <Route path="/rules" element={<RulesPage />} />
            <Route path="/accounts" element={<AccountsPage />} />
            <Route path="/transfers" element={<TransfersPage />} />
            <Route path="/simulation" element={<SimulationTool />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </DashboardSidebarLayout>
      ) : (
        <Routes>
          <Route path="/" element={<AuthLanding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;