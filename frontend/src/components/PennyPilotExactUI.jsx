import React from "react";

const styles = `
  * { box-sizing: border-box; }
  html, body, #root { min-height: 100%; }
  body {
    margin: 0;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    color: #0f172a;
    background:
      radial-gradient(circle at top left, rgba(59,130,246,.12), transparent 22%),
      radial-gradient(circle at bottom right, rgba(20,184,166,.12), transparent 22%),
      linear-gradient(180deg, #eef4ff 0%, #f8fbff 100%);
  }

  .pp-page {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    padding: 14px;
    min-height: 100vh;
  }

  .pp-panel {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
    min-height: 52rem;
    border-radius: 22px;
    overflow: hidden;
    border: 1px solid rgba(226,232,240,.9);
    background: #fff;
    box-shadow: 0 22px 40px rgba(15, 23, 42, 0.08);
  }

  .pp-sidebar {
    background: linear-gradient(180deg, #0f172a 0%, #111827 100%);
    color: #fff;
    padding: 20px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .pp-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.05rem;
    font-weight: 800;
  }

  .pp-brand-mark {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    display: grid;
    place-items: center;
    box-shadow: 0 10px 18px rgba(37,99,235,.25);
    flex: 0 0 auto;
  }

  .pp-nav {
    display: grid;
    gap: 10px;
    margin: 22px 0;
  }

  .pp-nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #cbd5e1;
    padding: 11px 12px;
    border-radius: 12px;
    font-size: .95rem;
    user-select: none;
  }

  .pp-nav-item.active {
    background: rgba(59,130,246,.95);
    color: #fff;
  }

  .pp-nav-icon {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 2px solid currentColor;
    opacity: .8;
    flex: 0 0 auto;
  }

  .pp-footer {
    display: grid;
    gap: 6px;
    color: #e2e8f0;
    font-size: .9rem;
  }

  .pp-footer strong {
    display: block;
    font-size: 1rem;
  }

  .pp-footer small {
    opacity: .7;
    margin-top: 4px;
  }

  .pp-footer-leaf {
    font-size: 1.4rem;
  }

  .pp-main {
    background: linear-gradient(180deg, #f8fbff, #fff);
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .pp-topbar {
    height: 60px;
    padding: 0 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #edf2f7;
    background: rgba(255,255,255,.86);
    backdrop-filter: blur(10px);
  }

  .pp-topbar-left,
  .pp-topbar-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .pp-topbar-mark {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: #fff;
    font-weight: 800;
    font-size: .88rem;
    flex: 0 0 auto;
  }

  .pp-topbar-right {
    color: #0f172a;
  }

  .pp-avatar {
    width: 30px;
    height: 30px;
    border-radius: 999px;
    background: linear-gradient(135deg, #2563eb, #60a5fa);
    color: #fff;
    display: grid;
    place-items: center;
    font-weight: 700;
    font-size: .85rem;
    flex: 0 0 auto;
  }

  .pp-user {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: .88rem;
  }

  .pp-caret {
    font-size: .9rem;
  }

  .pp-content {
    padding: 20px;
    overflow: auto;
  }

  .pp-heading {
    margin-bottom: 18px;
  }

  .pp-heading h1 {
    font-size: 2rem;
    letter-spacing: -.04em;
    color: #0f172a;
    margin: 0 0 6px;
  }

  .pp-heading p {
    color: #64748b;
    line-height: 1.6;
  }

  .pp-heading.split {
    display: grid;
    grid-template-columns: 1.1fr .9fr;
    gap: 14px;
  }

  .pp-aside,
  .pp-side {
    background: linear-gradient(180deg, #f8fbff, #eefaf7);
    border: 1px solid #e2e8f0;
    border-radius: 18px;
    padding: 20px;
  }

  .pp-aside h3,
  .pp-side h3 {
    color: #0f172a;
    margin: 10px 0 8px;
    font-size: 1.15rem;
  }

  .pp-aside p,
  .pp-side p {
    color: #64748b;
    margin-bottom: 10px;
  }

  .pp-aside ul,
  .pp-side ul {
    margin: 0;
    padding-left: 18px;
    color: #0f172a;
    line-height: 1.7;
  }

  .pp-target {
    width: 92px;
    height: 92px;
    border-radius: 24px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, rgba(37,99,235,.14), rgba(20,184,166,.10));
    font-size: 2.6rem;
    margin-bottom: 8px;
  }

  .pp-toolbar {
    display: grid;
    grid-template-columns: 1fr auto auto auto;
    gap: 12px;
    align-items: center;
    padding: 14px;
    border: 1px solid #e2e8f0;
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 12px 28px rgba(15,23,42,.06);
    margin-bottom: 18px;
  }

  .pp-toolbar.list-toolbar {
    grid-template-columns: 1fr auto;
    margin-top: 16px;
  }

  .pp-search {
    display: flex;
    align-items: center;
    gap: 10px;
    border: 1px solid #dbe3ef;
    border-radius: 14px;
    padding: 0 14px;
    min-height: 52px;
    background: #f8fbff;
  }

  .pp-search input,
  .pp-toolbar select,
  .pp-field input,
  .pp-field select {
    width: 100%;
    border: 0;
    outline: none;
    background: transparent;
    font: inherit;
    color: #0f172a;
  }

  .pp-toolbar select,
  .pp-field select {
    min-height: 52px;
    border: 1px solid #dbe3ef;
    border-radius: 14px;
    padding: 0 14px;
    background: #fff;
  }

  .pp-primary,
  .pp-secondary,
  .pp-outline,
  .pp-danger {
    border: 0;
    border-radius: 14px;
    padding: 14px 18px;
    font-weight: 700;
    cursor: default;
    transition: transform .2s ease, box-shadow .2s ease;
    font-family: inherit;
  }

  .pp-primary {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: #fff;
    box-shadow: 0 14px 26px rgba(37,99,235,.22);
  }

  .pp-primary.small {
    padding: 12px 16px;
  }

  .pp-secondary {
    background: linear-gradient(135deg, #3b82f6, #60a5fa);
    color: #fff;
  }

  .pp-outline {
    background: #edf4ff;
    color: #2563eb;
    border: 1px solid #cfe0ff;
  }

  .pp-danger {
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: #fff;
    box-shadow: 0 12px 20px rgba(220,38,38,.15);
  }

  .pp-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 18px;
  }

  .pp-stat {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 18px;
    padding: 16px;
    display: flex;
    gap: 12px;
    align-items: center;
    box-shadow: 0 10px 24px rgba(15,23,42,.05);
  }

  .pp-stat-icon {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 1.2rem;
    color: #fff;
    flex: 0 0 auto;
  }

  .pp-stat-icon.green { background: linear-gradient(135deg, #2dd4bf, #14b8a6); }
  .pp-stat-icon.purple { background: linear-gradient(135deg, #8b5cf6, #6d28d9); }
  .pp-stat-icon.blue { background: linear-gradient(135deg, #3b82f6, #2563eb); }
  .pp-stat-icon.navy { background: linear-gradient(135deg, #60a5fa, #2563eb); }

  .pp-stat h3 {
    font-size: .9rem;
    color: #334155;
    margin-bottom: 6px;
  }

  .pp-stat strong {
    display: block;
    font-size: 1.15rem;
    color: #0f172a;
  }

  .pp-stat strong span {
    color: #16a34a;
    font-size: .8rem;
    margin-left: 6px;
  }

  .pp-stat small {
    color: #64748b;
  }

  .pp-grid-two {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .pp-card,
  .pp-form-card,
  .pp-account-top {
    border-radius: 20px;
    background: #fff;
    border: 1px solid #e2e8f0;
    box-shadow: 0 12px 30px rgba(15,23,42,.05);
    padding: 18px;
  }

  .pp-card-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 16px;
  }

  .pp-card-head h2 {
    color: #0f172a;
    font-size: 1.2rem;
    margin-bottom: 4px;
  }

  .pp-card-head p {
    color: #64748b;
  }

  .pp-card-head a {
    color: #2563eb;
    font-weight: 700;
    text-decoration: none;
  }

  .pp-progress-row {
    display: grid;
    grid-template-columns: 170px 1fr;
    gap: 18px;
    align-items: center;
  }

  .pp-ring {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: conic-gradient(#2f6cf7 0 120deg, #dbe7ff 120deg 360deg);
    display: grid;
    place-items: center;
  }

  .pp-ring span {
    width: 104px;
    height: 104px;
    border-radius: 50%;
    background: #fff;
    display: grid;
    place-items: center;
    font-size: 1.4rem;
    font-weight: 800;
    color: #0f172a;
  }

  .pp-progress-copy strong {
    display: block;
    font-size: 1.4rem;
    color: #0f172a;
    margin-bottom: 6px;
  }

  .pp-progress-copy p {
    color: #64748b;
    margin-bottom: 12px;
  }

  .pp-legend {
    display: grid;
    gap: 8px;
    color: #334155;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    display: inline-block;
    margin-right: 8px;
  }

  .dot.current { background: #2563eb; }
  .dot.remaining { background: #cfe0ff; }

  .pp-activity-list {
    display: grid;
    gap: 12px;
  }

  .pp-activity {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 12px;
    align-items: center;
    background: #f8fbff;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 12px;
  }

  .pp-activity strong {
    display: block;
    color: #0f172a;
  }

  .pp-activity span,
  .pp-activity small {
    color: #64748b;
    font-size: .85rem;
  }

  .pp-activity-icon {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-size: 1rem;
    color: #fff;
    flex: 0 0 auto;
  }

  .pp-activity-icon.green { background: linear-gradient(135deg, #2dd4bf, #14b8a6); }
  .pp-activity-icon.blue { background: linear-gradient(135deg, #3b82f6, #2563eb); }
  .pp-activity-icon.purple { background: linear-gradient(135deg, #8b5cf6, #6d28d9); }

  .pp-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 7px 12px;
    border-radius: 999px;
    font-size: .8rem;
    font-weight: 700;
  }

  .pp-badge.success {
    color: #15803d;
    background: #dcfce7;
  }

  .pp-form-grid {
    display: grid;
    gap: 14px;
    width: 100%;
  }

  .pp-form-grid.goals-grid {
    grid-template-columns: 1fr;
  }

  .pp-form-grid.rules-grid {
    grid-template-columns: 1.2fr 1fr 1fr auto;
    align-items: end;
  }

  .pp-form-grid.account-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pp-field {
    display: grid;
    gap: 8px;
  }

  .pp-field.wide {
    grid-column: 1 / -1;
  }

  .pp-field label {
    font-size: .88rem;
    font-weight: 700;
    color: #334155;
  }

  .pp-field input,
  .pp-field select {
    min-height: 48px;
    border-radius: 14px;
    border: 1px solid #dbe3ef;
    background: #f8fbff;
    padding: 0 14px;
  }

  .pp-checkbox {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    color: #334155;
  }

  .pp-checkbox input {
    width: 20px;
    height: 20px;
    accent-color: #2563eb;
  }

  .pp-link {
    color: #2563eb;
    font-size: .85rem;
    font-weight: 700;
  }

  .pp-filter {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #334155;
    font-weight: 700;
  }

  .pp-rule-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 10px;
  }

  .pp-rule-item {
    background: #f8fbff;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .pp-rule-item h3 {
    color: #0f172a;
    margin-bottom: 4px;
  }

  .pp-rule-item p {
    color: #64748b;
  }

  .pp-table {
    width: 100%;
    border-collapse: collapse;
    border-radius: 16px;
    overflow: hidden;
  }

  .pp-table thead th {
    text-align: left;
    font-size: .72rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: #475569;
    background: linear-gradient(180deg, #f8fafc, #eef2ff);
    padding: 14px;
    border-bottom: 1px solid #e2e8f0;
  }

  .pp-table td {
    padding: 14px;
    border-bottom: 1px solid #edf2f7;
    color: #0f172a;
  }

  .pp-mini-progress {
    width: 120px;
    height: 10px;
    border-radius: 999px;
    background: #e6eefb;
    overflow: hidden;
    margin-bottom: 6px;
  }

  .pp-mini-progress span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
  }

  .pp-actions {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
  }

  .pp-account-top {
    display: grid;
    grid-template-columns: 1.4fr .6fr;
    gap: 14px;
    align-items: start;
    margin-bottom: 18px;
  }

  .pp-side {
    min-height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: linear-gradient(180deg, #f8fbff, #eefaf7);
    border: 1px solid #e2e8f0;
    border-radius: 18px;
    padding: 20px;
  }

  .pp-form-card {
    margin-bottom: 18px;
  }

  @media (max-width: 1280px) {
    .pp-page {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 960px) {
    .pp-panel {
      grid-template-columns: 1fr;
    }

    .pp-grid-two,
    .pp-account-top,
    .pp-heading.split,
    .pp-rule-grid,
    .pp-form-grid.rules-grid,
    .pp-form-grid.account-grid,
    .pp-toolbar {
      grid-template-columns: 1fr;
    }

    .pp-stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .pp-progress-row {
      grid-template-columns: 1fr;
      justify-items: center;
      text-align: center;
    }
  }

  @media (max-width: 640px) {
    .pp-stats {
      grid-template-columns: 1fr;
    }

    .pp-card-head {
      flex-direction: column;
    }

    .pp-actions {
      flex-wrap: wrap;
    }
  }
`;

function Sidebar({ active }) {
  const items = ["Home", "Goals", "Rules", "Accounts", "Simulator"];

  return (
    <aside className="pp-sidebar">
      <div>
        <div className="pp-brand">
          <div className="pp-brand-mark">PP</div>
          <span>PennyPilot</span>
        </div>

        <nav className="pp-nav">
          {items.map((item) => (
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
        <span>🔔</span>
        <div className="pp-avatar">P</div>
        <div className="pp-user">
          <span>{user}</span>
          <span className="pp-caret">▼</span>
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
        <p>
          Track your personal savings progress, automated velocity, and account
          liquidity.
        </p>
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
            <strong>
              $10 <span>+12%</span>
            </strong>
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
                <span>
                  <i className="dot current" /> Current Amount
                </span>
                <span>
                  <i className="dot remaining" /> Remaining
                </span>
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
              <td>
                <strong>fotbal</strong>
              </td>
              <td>$30</td>
              <td>$10</td>
              <td>
                <div className="pp-mini-progress">
                  <span style={{ width: "33%" }} />
                </div>
                <small>33%</small>
              </td>
              <td>
                <span className="pp-badge success">Active</span>
              </td>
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
        <p>
          Automate contributions based on purchase round-ups or percentage
          allocation.
        </p>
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
              <td>
                <strong>SBI</strong>
              </td>
              <td>1234567890</td>
              <td>Suthil</td>
              <td>Savings</td>
              <td>
                <strong>$1,000</strong>
              </td>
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

function PanelPage({ active, user, children }) {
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

export default function PennyPilotExactUI() {
  return (
    <main className="pp-page">
      <style>{styles}</style>

      <PanelPage active="Home" user="praveen (ADMIN)">
        <DashboardPanel />
      </PanelPage>

      <PanelPage active="Goals" user="praveen (ADMIN)">
        <GoalsPanel />
      </PanelPage>

      <PanelPage active="Rules" user="praveen (ADMIN)">
        <RulesPanel />
      </PanelPage>

      <PanelPage active="Accounts" user="praveen (ADMIN)">
        <AccountsPanel />
      </PanelPage>
    </main>
  );
}