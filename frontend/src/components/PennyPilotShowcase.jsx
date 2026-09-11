import React from "react";
import "./PennyPilotShowcase.css";

const panels = [
  {
    active: "Home",
    title: "Dashboard Overview",
    subtitle:
      "Track your personal savings progress, automated velocity, and account liquidity.",
    topBarUser: "praveen (ADMIN)",
    showDashboard: true,
  },
  {
    active: "Goals",
    title: "Create Saving Goal",
    subtitle: "Set your financial target and start building wealth.",
    topBarUser: "praveen (ADMIN)",
    showGoals: true,
  },
  {
    active: "Rules",
    title: "Saving Rule",
    subtitle:
      "Automate contributions based on purchase round-ups or percentage allocation.",
    topBarUser: "praveen (ADMIN)",
    showRules: true,
  },
  {
    active: "Accounts",
    title: "Bank Account",
    subtitle: "Add and manage your bank accounts securely.",
    topBarUser: "praveen (ADMIN)",
    showAccounts: true,
  },
];

function Sidebar({ active }) {
  return (
    <aside className="pp-sidebar">
      <div>
        <div className="pp-brand">
          <div className="pp-brand-mark">PP</div>
          <span>PennyPilot</span>
        </div>

        <nav className="pp-nav">
          {["Home", "Goals", "Rules", "Accounts", "Simulator"].map((item) => (
            <div
              key={item}
              className={`pp-nav-item ${active === item ? "active" : ""}`}
            >
              <span className="pp-nav-icon" />
              {item}
            </div>
          ))}
        </nav>
      </div>

      <div className="pp-footer">
        <div className="pp-footer-leaf">🌱</div>
        <div>
          <strong>Save Today</strong>
          <span>Secure Tomorrow</span>
        </div>
        <small>v1.0.0</small>
      </div>
    </aside>
  );
}

function TopBar({ user }) {
  return (
    <header className="pp-topbar">
      <div className="pp-topbar-left">
        <div className="pp-topbar-mark">PP</div>
        <strong>PennyPilot</strong>
      </div>

      <div className="pp-topbar-right">
        <span className="pp-bell">🔔</span>
        <div className="pp-avatar">P</div>
        <div className="pp-user">
          <span>{user}</span>
          <span className="pp-caret">▾</span>
        </div>
      </div>
    </header>
  );
}

function Panel({ active, user, children }) {
  return (
    <section className="pp-panel">
      <Sidebar active={active} />
      <div className="pp-main">
        <TopBar user={user} />
        <div className="pp-content">{children}</div>
      </div>
    </section>
  );
}

function DashboardPanel() {
  return (
    <>
      <div className="pp-heading">
        <h1>Dashboard Overview</h1>
        <p>Track your personal savings progress, automated velocity, and account liquidity.</p>
      </div>

      <div className="pp-toolbar">
        <div className="pp-search">
          <span>⌕</span>
          <input placeholder="Search by SavingGoal Title or BankAccount Name.." />
        </div>
        <select>
          <option>All Goals</option>
        </select>
        <button className="pp-primary">+ Add SavingGoal</button>
        <button className="pp-secondary">Trigger Automated Rule</button>
      </div>

      <div className="pp-stats">
        <div className="pp-stat">
          <div className="pp-stat-icon green">💼</div>
          <div>
            <h3>Total Savings</h3>
            <strong>$10 <span>+12%</span></strong>
            <small>Across all goals</small>
          </div>
        </div>

        <div className="pp-stat">
          <div className="pp-stat-icon purple">👥</div>
          <div>
            <h3>Active Goals</h3>
            <strong>1</strong>
            <small>Set and saving</small>
          </div>
        </div>

        <div className="pp-stat">
          <div className="pp-stat-icon blue">⚙️</div>
          <div>
            <h3>Active Rules</h3>
            <strong>2</strong>
            <small>Automating for you</small>
          </div>
        </div>

        <div className="pp-stat">
          <div className="pp-stat-icon navy">🏦</div>
          <div>
            <h3>Total Liquidity</h3>
            <strong>$1,000</strong>
            <small>Across 3 accounts</small>
          </div>
        </div>
      </div>

      <div className="pp-grid-two">
        <div className="pp-card">
          <h2>Savings Progress</h2>
          <div className="pp-progress-row">
            <div className="pp-ring">
              <span>33%</span>
            </div>
            <div className="pp-progress-copy">
              <strong>$10 of $30</strong>
              <p>Total Goal Progress</p>
              <div className="pp-legend">
                <span><i className="dot current" /> Current Amount</span>
                <span><i className="dot remaining" /> Remaining</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pp-card">
          <div className="pp-card-head">
            <h2>Recent Activity</h2>
            <a href="#view">View All</a>
          </div>

          <div className="pp-activity-list">
            <div className="pp-activity">
              <div className="pp-activity-icon green">👜</div>
              <div>
                <strong>Created goal fotbal</strong>
                <span>2 hours ago</span>
              </div>
              <small>$30 target</small>
            </div>

            <div className="pp-activity">
              <div className="pp-activity-icon blue">🏛️</div>
              <div>
                <strong>Added bank account SBI</strong>
                <span>3 hours ago</span>
              </div>
              <small>$1,000 balance</small>
            </div>

            <div className="pp-activity">
              <div className="pp-activity-icon purple">⚡</div>
              <div>
                <strong>Activated rule ROUND_UP</strong>
                <span>4 hours ago</span>
              </div>
              <small className="pp-badge success">Active</small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function GoalsPanel() {
  return (
    <>
      <div className="pp-heading split">
        <div>
          <h1>Create Saving Goal</h1>
          <p>Set your financial target and start building wealth.</p>
        </div>
        <div className="pp-aside">
          <div className="pp-target">🎯</div>
          <h3>Small steps. Big dreams.</h3>
          <p>Let’s make it happen!</p>
          <ul>
            <li>Track your progress</li>
            <li>Stay consistent</li>
            <li>Achieve your goals</li>
          </ul>
        </div>
      </div>

      <div className="pp-form-card">
        <div className="pp-form-grid goals-grid">
          <div className="pp-field">
            <label>Goal Title</label>
            <input placeholder="Enter goal title (e.g. Travel, Car, House)" />
          </div>
          <div className="pp-field">
            <label>Target Amount</label>
            <input placeholder="Enter target amount" />
          </div>
          <div className="pp-field">
            <label>Current Amount</label>
            <input placeholder="Enter current amount (optional)" />
          </div>
        </div>
        <button className="pp-primary">Save SavingGoal</button>
      </div>

      <div className="pp-card">
        <div className="pp-card-head">
          <div>
            <h2>SavingGoal List</h2>
            <p>Manage and track progress across all financial milestones.</p>
          </div>
          <button className="pp-primary small">+ Add SavingGoal</button>
        </div>

        <div className="pp-toolbar list-toolbar">
          <div className="pp-search">
            <span>⌕</span>
            <input placeholder="Search by goal title..." />
          </div>
          <select>
            <option>All Goals</option>
          </select>
        </div>

        <table className="pp-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Target Amount</th>
              <th>Current Amount</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><strong>fotbal</strong></td>
              <td>$30</td>
              <td>$10</td>
              <td>
                <div className="pp-mini-progress"><span style={{ width: "33%" }} /></div>
                <small>33%</small>
              </td>
              <td><span className="pp-badge success">Active</span></td>
              <td className="pp-actions">
                <button className="pp-outline">Edit</button>
                <button className="pp-danger">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

function RulesPanel() {
  return (
    <>
      <div className="pp-heading">
        <h1>Saving Rule</h1>
        <p>Automate contributions based on purchase round-ups or percentage allocation.</p>
      </div>

      <div className="pp-form-card">
        <div className="pp-form-grid rules-grid">
          <div className="pp-field">
            <label>Rule Name</label>
            <input placeholder="Enter saving rule name" />
          </div>
          <div className="pp-field">
            <label>Rule Type</label>
            <select>
              <option>ROUND_UP</option>
              <option>PERCENTAGE</option>
            </select>
            <small className="pp-link">ROUND_UP</small>
          </div>
          <div className="pp-field">
            <label>Match Percentage</label>
            <input placeholder="Enter match percentage" />
          </div>
          <div className="pp-checkbox">
            <input type="checkbox" defaultChecked />
            <span>Active</span>
          </div>
          <button className="pp-primary full">Save Saving Rule</button>
        </div>
      </div>

      <div className="pp-card">
        <div className="pp-card-head">
          <div>
            <h2>Saving Rules</h2>
            <p>Configured automated saving rules and triggers.</p>
          </div>
          <div className="pp-filter">
            <span>Filter Rules</span>
            <select>
              <option>All</option>
            </select>
          </div>
        </div>

        <div className="pp-rule-grid">
          <div className="pp-rule-item">
            <div>
              <h3>string</h3>
              <p>string · Active</p>
            </div>
            <div className="pp-actions">
              <button className="pp-outline">Edit</button>
              <button className="pp-danger">Delete</button>
            </div>
          </div>

          <div className="pp-rule-item">
            <div>
              <h3>rule1</h3>
              <p>ROUND_UP · Active</p>
            </div>
            <div className="pp-actions">
              <button className="pp-outline">Edit</button>
              <button className="pp-danger">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function AccountsPanel() {
  return (
    <>
      <div className="pp-heading">
        <h1>Bank Account</h1>
        <p>Add and manage your bank accounts securely.</p>
      </div>

      <div className="pp-account-top">
        <div className="pp-form-grid account-grid">
          <div className="pp-field">
            <label>Account Number</label>
            <input placeholder="Enter account number" />
          </div>
          <div className="pp-field">
            <label>Bank Name</label>
            <input placeholder="Enter bank name" />
          </div>
          <div className="pp-field">
            <label>Account Holder Name</label>
            <input placeholder="Enter account holder name" />
          </div>
          <div className="pp-field">
            <label>Account Type</label>
            <select>
              <option>Select account type</option>
              <option>Savings</option>
              <option>Current</option>
            </select>
          </div>
          <div className="pp-field wide">
            <label>Balance</label>
            <input placeholder="Enter balance" />
          </div>
        </div>

        <div className="pp-side">
          <div className="pp-target">🏛️</div>
          <h3>Your accounts, under control.</h3>
          <ul>
            <li>Track balances</li>
            <li>Manage multiple banks</li>
            <li>Keep your data secure</li>
          </ul>
        </div>
      </div>

      <div className="pp-card">
        <div className="pp-card-head">
          <div>
            <h2>Bank Accounts</h2>
            <p>Overview of registered bank accounts and available balances.</p>
          </div>
          <button className="pp-primary small">+ Add Bank Account</button>
        </div>

        <table className="pp-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Bank Name</th>
              <th>Account Number</th>
              <th>Account Holder</th>
              <th>Account Type</th>
              <th>Balance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><strong>SBI</strong></td>
              <td>1234567890</td>
              <td>Suthil</td>
              <td>Savings</td>
              <td><strong>$1,000</strong></td>
              <td className="pp-actions">
                <button className="pp-outline">Edit</button>
                <button className="pp-danger">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function PennyPilotShowcase() {
  return (
    <main className="pp-showcase">
      {panels.map((panel) => (
        <Panel key={panel.active} active={panel.active} user={panel.topBarUser}>
          {panel.showDashboard && <DashboardPanel />}
          {panel.showGoals && <GoalsPanel />}
          {panel.showRules && <RulesPanel />}
          {panel.showAccounts && <AccountsPanel />}
        </Panel>
      ))}
    </main>
  );
}