// import React, {
//   useState
// } from "react";

// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate
// } from "react-router-dom";

// import { Provider } from "react-redux";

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

// import {
//   NotificationProvider
// } from "./components/NotificationStack";

// function GoalsPage() {
//   const [editingGoal, setEditingGoal] =
//     useState(null);

//   const [refreshKey, setRefreshKey] =
//     useState(0);

//   const refresh = () => {
//     setEditingGoal(null);

//     setRefreshKey(
//       (value) => value + 1
//     );
//   };

//   return (
//     <main>
//       <SavingGoalForm
//     editId={editingGoal?.id}
//     onClose={refresh}
// />

//       <SavingGoalList
//         onEdit={setEditingGoal}
//         refreshKey={refreshKey}
//       />
//     </main>
//   );
// }

// function RulesPage() {
//   const [editingRule, setEditingRule] =
//     useState(null);

//   const [refreshKey, setRefreshKey] =
//     useState(0);

//   const refresh = () => {
//     setEditingRule(null);

//     setRefreshKey(
//       (value) => value + 1
//     );
//   };

//   return (
//     <main>
//       <SavingRuleForm
//         rule={editingRule}
//         onSaved={refresh}
//       />

//       <SavingRuleList
//         onEdit={setEditingRule}
//         refreshKey={refreshKey}
//       />
//     </main>
//   );
// }

// function AccountsPage() {
//   const [editingAccount, setEditingAccount] =
//     useState(null);

//   const [refreshKey, setRefreshKey] =
//     useState(0);

//   const refresh = () => {
//     setEditingAccount(null);

//     setRefreshKey(
//       (value) => value + 1
//     );
//   };

//   return (
//     <main>
//       <BankAccountForm
//         account={editingAccount}
//         onSaved={refresh}
//       />

//       <BankAccountList
//         onEdit={setEditingAccount}
//         refreshKey={refreshKey}
//       />
//     </main>
//   );
// }

// function TransfersPage() {
//   const [refreshKey, setRefreshKey] =
//     useState(0);

//   const refresh = () => {
//     setRefreshKey(
//       (value) => value + 1
//     );
//   };

//   return (
//     <main>
//       <TransferForm
//         onSaved={refresh}
//       />

//       <TransferList
//         role="ADMIN"
//         isAdmin={true}
//         refreshKey={refreshKey}
//       />
//     </main>
//   );
// }

// function App() {
//   const role =
//     localStorage.getItem("role");
  
  

//   const isAdmin =
//     String(role || "")
//       .toUpperCase() ===
//     "ADMIN";

//   return (
//     <Provider store={store}>
//       <BrowserRouter>
//         <NotificationProvider>
//           <Navbar
//             role={role}
//             isAdmin={isAdmin}
//           />

//           <Routes>
//             <Route
//               path="/login"
//               element={<Login />}
//             />

//             <Route
//               path="/register"
//               element={<Register />}
//             />

//             <Route
//   path="/"
//   element={
//     <Dashboard
//       isAdmin={isAdmin}
//     />
//   }
// />

//             <Route
//               path="/goals"
//               element={<GoalsPage />}
//             />

//             <Route
//               path="/rules"
//               element={<RulesPage />}
//             />

//             <Route
//               path="/accounts"
//               element={<AccountsPage />}
//             />

//             <Route
//               path="/transfers"
//               element={
//                 isAdmin ? (
//                   <TransfersPage />
//                 ) : (
//                   <Navigate
//                     to="/"
//                     replace
//                   />
//                 )
//               }
//             />

//             <Route
//               path="/simulation"
//               element={
//                 <SimulationTool />
//               }
//             />

//             <Route
//               path="*"
//               element={
//                 <Navigate
//                   to="/"
//                   replace
//                 />
//               }
//             />
//           </Routes>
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
import { NotificationProvider } from "./components/NotificationStack";

function GoalsPage() {
  const [editingGoal, setEditingGoal] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setEditingGoal(null);
    setRefreshKey((value) => value + 1);
  };

  return (
    <main>
      <SavingGoalForm editId={editingGoal?.id} onClose={refresh} />
      <SavingGoalList onEdit={setEditingGoal} refreshKey={refreshKey} />
    </main>
  );
}

function RulesPage() {
  const [editingRule, setEditingRule] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setEditingRule(null);
    setRefreshKey((value) => value + 1);
  };

  return (
    <main>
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
    setRefreshKey((value) => value + 1);
  };

  return (
    <main>
      <BankAccountForm
        account={editingAccount}
        onSaved={refresh}
      />

      <BankAccountList
        onEdit={setEditingAccount}
        refreshKey={refreshKey}
      />
    </main>
  );
}

function TransfersPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setRefreshKey((value) => value + 1);
  };

  return (
    <main>
      <TransferForm onSaved={refresh} />
      <TransferList role="ADMIN" isAdmin={true} refreshKey={refreshKey} />
    </main>
  );
}

function App() {
  const role = localStorage.getItem("role");
  const isAdmin = String(role || "").toUpperCase() === "ADMIN";

  return (
    <Provider store={store}>
      <BrowserRouter>
        <NotificationProvider>
          <Navbar role={role} isAdmin={isAdmin} />

          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Dashboard isAdmin={isAdmin} />} />
            <Route path="/goals" element={<GoalsPage />} />
            <Route path="/rules" element={<RulesPage />} />
            <Route path="/accounts" element={<AccountsPage />} />
            <Route
              path="/transfers"
              element={
                isAdmin ? (
                  <TransfersPage />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route path="/simulation" element={<SimulationTool />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </NotificationProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;