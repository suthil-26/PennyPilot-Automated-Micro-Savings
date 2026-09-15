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
//     <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
//     <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
//     <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
//       <BankAccountForm account={editingAccount} onSaved={refresh} onClose={refresh} />
//       <BankAccountList onEdit={setEditingAccount} refreshKey={refreshKey} />
//     </main>
//   );
// }

// function TransfersPage() {
//   const [refreshKey, setRefreshKey] = useState(0);
//   const role = String(useSelector((state) => state.auth?.role) || "").toUpperCase();
//   const isAdmin = role === "ADMIN";

//   const refresh = () => {
//     setRefreshKey((v) => v + 1);
//   };

//   return (
//     <main style={{ maxWidth: "1200px", margin: "0 auto" }}>
//       {!isAdmin && <TransferForm onSaved={refresh} />}
//       <TransferList role={role} isAdmin={isAdmin} refreshKey={refreshKey} />
//     </main>
//   );
// }

// // Professional Sidebar Shell Component with Dynamic Role Header
// // Professional Sidebar Shell Component with Dynamic Session Header
// function DashboardSidebarLayout({ children }) {
//   const location = useLocation();
  
//   // Pull auth data directly from Redux store with fallback to localStorage
//   const auth = useSelector((state) => state.auth) || {};
//   const currentRole = String(auth.role || localStorage.getItem("role") || "USER").toUpperCase();
  
//   const user = auth.user || JSON.parse(localStorage.getItem("user") || "{}");
  
//   // Accurately capture your username without any hardcoded fallbacks
//   const username = 
//     user.username || 
//     user.name || 
//     localStorage.getItem("username") || 
//     (user.email ? user.email.split("@")[0] : null) || 
//     "User";

//   const navItems = [
//     { name: "Home", path: "/dashboard", icon: "🏠" },
//     { name: "Goals", path: "/goals", icon: "🎯" },
//     { name: "Rules", path: "/rules", icon: "⚡" },
//     { name: "Accounts", path: "/accounts", icon: "💳" },
//     { name: "Transfers", path: "/transfers", icon: "🔄" },
//     { name: "Simulator", path: "/simulation", icon: "📊" },
//   ];

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8fafc", fontFamily: "Inter, sans-serif" }}>
//       {/* Professional Dark Left Sidebar */}
//       <aside style={{ width: "260px", backgroundColor: "#0f172a", color: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "1.5rem 1rem", position: "fixed", height: "100vh", boxSizing: "border-box", zIndex: 100 }}>
//         <div>
//           {/* Brand Logo */}
//           <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "2.5rem", paddingLeft: "0.5rem" }}>
//             <div style={{ backgroundColor: "#2563eb", color: "#fff", fontWeight: "bold", padding: "8px 12px", borderRadius: "8px" }}>PP</div>
//             <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>PennyPilot</span>
//           </div>

//           {/* Navigation Links */}
//           <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
//             {navItems.map((item) => {
//               const active = location.pathname === item.path;
//               return (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: "12px",
//                     padding: "0.75rem 1rem",
//                     borderRadius: "0.5rem",
//                     color: active ? "#ffffff" : "#94a3b8",
//                     backgroundColor: active ? "#2563eb" : "transparent",
//                     textDecoration: "none",
//                     fontWeight: active ? "600" : "500",
//                     transition: "all 0.2s"
//                   }}
//                 >
//                   <span>{item.icon}</span>
//                   {item.name}
//                 </Link>
//               );
//             })}
//           </nav>
//         </div>

//         {/* Sidebar Footer */}
//         <div style={{ paddingLeft: "0.5rem", borderTop: "1px solid #1e293b", paddingTop: "1rem" }}>
//           <p style={{ fontSize: "0.85rem", fontWeight: "600", color: "#e2e8f0", margin: 0 }}>Save Today</p>
//           <p style={{ fontSize: "0.75rem", color: "#64748b", margin: "2px 0 8px 0" }}>Secure Tomorrow</p>
//         </div>
//       </aside>

//       {/* Main Content Area Offset by Sidebar Width */}
//       <div style={{ marginLeft: "260px", flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
//         {/* Top Header Bar with Live Account Role & Name */}
//         <header style={{ height: "70px", backgroundColor: "#ffffff", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 2rem", gap: "1rem", position: "sticky", top: 0, zIndex: 10 }}>
//           <span style={{ fontSize: "0.9rem", color: "#475569", fontWeight: "600", backgroundColor: "#f1f5f9", padding: "0.35rem 0.75rem", borderRadius: "9999px" }}>
//             {username} ({currentRole})
//           </span>
//           <button
//             onClick={() => {
//               localStorage.clear();
//               window.location.href = "/login";
//             }}
//             style={{ backgroundColor: "#dc2626", color: "#fff", border: "none", padding: "0.5rem 1rem", borderRadius: "0.375rem", cursor: "pointer", fontWeight: "600", fontSize: "0.85rem" }}
//           >
//             Logout
//           </button>
//         </header>

//         {/* Dynamic Page Body */}
//         <main style={{ padding: "2rem", flex: 1, boxSizing: "border-box" }}>{children}</main>
//       </div>
//     </div>
//   );
// }

// function AppContent() {
//   const location = useLocation();

//   const token = useSelector((state) => state.auth?.token || "");
//   const reduxRole = useSelector((state) => state.auth?.role);

// const role = String(
//     reduxRole ||
//     localStorage.getItem("role") ||
//     "USER"
// ).toUpperCase();

// const isAdmin = role === "ADMIN";

//   const showSidebar =
//     !!token &&
//     location.pathname !== "/" &&
//     location.pathname !== "/login" &&
//     location.pathname !== "/register";

//   return (
//     <>
//       {showSidebar ? (
//         <DashboardSidebarLayout>
//           <Routes>
//             <Route path="/dashboard" element={<Dashboard isAdmin={isAdmin} />} />
//             <Route path="/goals" element={<GoalsPage />} />
//             <Route path="/rules" element={<RulesPage />} />
//             <Route path="/accounts" element={<AccountsPage />} />
//             <Route path="/transfers" element={<TransfersPage />} />
//             <Route path="/simulation" element={<SimulationTool />} />
//             <Route path="*" element={<Navigate to="/dashboard" replace />} />
//           </Routes>
//         </DashboardSidebarLayout>
//       ) : (
//         <Routes>
//           <Route path="/" element={<AuthLanding />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       )}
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
    <main className="auth-landing" style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)" }}>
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

// Professional Sidebar Shell Component with Exact Target Background Styling
function DashboardSidebarLayout({ children }) {
  const location = useLocation();
  
  const auth = useSelector((state) => state.auth) || {};
  const currentRole = String(auth.role || localStorage.getItem("role") || "USER").toUpperCase();
  const user = auth.user || JSON.parse(localStorage.getItem("user") || "{}");
  
  const username = 
    user.username || 
    user.name || 
    localStorage.getItem("username") || 
    (user.email ? user.email.split("@")[0] : null) || 
    "User";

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
      <aside style={{ width: "260px", backgroundColor: "#0b0f19", color: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "1.75rem 1rem", position: "fixed", height: "100vh", boxSizing: "border-box", zIndex: 100, borderRight: "1px solid #1e293b", boxShadow: "4px 0 24px rgba(0, 0, 0, 0.04)" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "2.5rem", paddingLeft: "0.5rem" }}>
            <div style={{ backgroundColor: "#2563eb", color: "#fff", fontWeight: "bold", padding: "8px 12px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)" }}>PP</div>
            <span style={{ fontSize: "1.25rem", fontWeight: "700", letterSpacing: "-0.025em" }}>PennyPilot</span>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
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
                    borderRadius: "0.625rem",
                    color: active ? "#ffffff" : "#94a3b8",
                    backgroundColor: active ? "#2563eb" : "transparent",
                    textDecoration: "none",
                    fontWeight: active ? "600" : "500",
                    fontSize: "0.925rem",
                    boxShadow: active ? "0 4px 12px rgba(37, 99, 235, 0.25)" : "none",
                    transition: "all 0.2s ease"
                  }}
                >
                  <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div style={{ paddingLeft: "0.5rem", borderTop: "1px solid #1e293b", paddingTop: "1.25rem" }}>
          <p style={{ fontSize: "0.85rem", fontWeight: "600", color: "#f1f5f9", margin: 0 }}>Save Today</p>
          <p style={{ fontSize: "0.75rem", color: "#64748b", margin: "2px 0 0 0" }}>Secure Tomorrow</p>
        </div>
      </aside>

      {/* Main Content Area with Exact Target Reference Background Waves, Watermarks & Tree */}
      <div style={{ 
        marginLeft: "260px", 
        flex: 1, 
        display: "flex", 
        flexDirection: "column", 
        minWidth: 0,
        background: "linear-gradient(135deg, #eef3ff 0%, #f4f8fe 50%, #f9fbff 100%)",
        position: "relative",
        overflowX: "hidden"
      }}>
        {/* Soft Flowing Abstract Wave Background Layer 1 (Top Left Glow) */}
        <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(59, 130, 246, 0.10) 0%, rgba(20, 184, 166, 0.04) 50%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

        {/* Soft Flowing Abstract Wave Background Layer 2 (Bottom Right Wave Curve) */}
        <div style={{ position: "absolute", bottom: "0", right: "0", width: "500px", height: "400px", background: "radial-gradient(ellipse at bottom right, rgba(16, 185, 129, 0.10) 0%, rgba(59, 130, 246, 0.08) 55%, transparent 80%)", borderTopLeftRadius: "100%", pointerEvents: "none", zIndex: 0 }} />

        {/* Top-Right Cursive Watermark Text ("Small Steps Big Dreams") */}
        <div style={{ position: "absolute", top: "40px", right: "50px", fontFamily: "cursive, sans-serif", fontSize: "1.5rem", fontWeight: "700", color: "#a5b4fc", opacity: 0.55, transform: "rotate(3deg)", pointerEvents: "none", zIndex: 0, lineHeight: "1.2", textAlign: "right" }}>
          Small Steps<br />Big Dreams
        </div>

        {/* Bottom-Left Vertical Text Watermark ("BETTER HABITS BRIGHTER TOMORROW") */}
        <div style={{ position: "absolute", bottom: "60px", left: "45px", fontFamily: "sans-serif", fontSize: "0.8rem", fontWeight: "800", color: "#94a3b8", opacity: 0.45, letterSpacing: "0.15em", pointerEvents: "none", zIndex: 0, lineHeight: "1.5" }}>
          BETTER<br />HABITS<br />BRIGHTER TOMORROW
        </div>

        {/* Bottom-Right Minimalist Tree / Leaf Illustration Vector */}
        <div style={{ position: "absolute", bottom: "10px", right: "25px", opacity: 0.6, pointerEvents: "none", zIndex: 0 }}>
          <svg width="120" height="150" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 130V45M50 45C32 45 15 28 15 15C15 32 32 48 50 45ZM50 45C68 45 85 28 85 15C85 32 68 48 50 45Z" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round"/>
            <path d="M50 85C38 85 22 72 22 58C22 72 38 88 50 85Z" fill="#34d399" opacity="0.5"/>
            <path d="M50 65C62 65 78 52 78 38C78 52 62 68 50 65Z" fill="#34d399" opacity="0.5"/>
          </svg>
        </div>

        {/* Top Header Bar */}
        <header style={{ height: "76px", backgroundColor: "#ffffff", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 2.5rem", gap: "1.25rem", position: "sticky", top: 0, zIndex: 10, boxShadow: "0 1px 3px rgba(0, 0, 0, 0.02)" }}>
          <span style={{ fontSize: "0.875rem", color: "#334155", fontWeight: "600", backgroundColor: "#f1f5f9", padding: "0.45rem 0.9rem", borderRadius: "9999px", border: "1px solid #e2e8f0" }}>
            👤 {username} <span style={{ color: "#2563eb", fontWeight: "700" }}>({currentRole})</span>
          </span>

          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            style={{ backgroundColor: "#ef4444", color: "#fff", border: "none", padding: "0.5rem 1.1rem", borderRadius: "0.5rem", cursor: "pointer", fontWeight: "600", fontSize: "0.85rem", boxShadow: "0 2px 4px rgba(239, 68, 68, 0.2)", transition: "background-color 0.2s" }}
          >
            Logout
          </button>
        </header>

        {/* Dynamic Page Body Content */}
        <main style={{ padding: "2.5rem", flex: 1, boxSizing: "border-box", position: "relative", zIndex: 1 }}>{children}</main>
      </div>
    </div>
  );
}

function AppContent() {
  const location = useLocation();

  const token = useSelector((state) => state.auth?.token || "");
  const reduxRole = useSelector((state) => state.auth?.role);

  const role = String(
    reduxRole ||
    localStorage.getItem("role") ||
    "USER"
  ).toUpperCase();

  const isAdmin = role === "ADMIN";

  const showSidebar =
    !!token &&
    location.pathname !== "/" &&
    location.pathname !== "/login" &&
    location.pathname !== "/register";

  return (
    <>
      {showSidebar ? (
        <DashboardSidebarLayout>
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