import React from 'react';

const FeaturesGrid = () => {
  // Array holding the data from your image for easy rendering
  const features = [
    {
      title: "Dashboard",
      description: "Financial summary, interactive charts, and personalized savings insights.",
      icon: "📊" // Replace these emojis with actual <img> tags pointing to your sketch assets if you have them
    },
    {
      title: "Saving Goals",
      description: "Create, update, monitor progress, and mark completion.",
      icon: "🎯"
    },
    {
      title: "Saving Rules",
      description: "Rule-based automation that allocates funds to goals on triggers or schedules.",
      icon: "🔄"
    },
    {
      title: "Bank Accounts",
      description: "Add accounts, track balances, and reconcile transactions.",
      icon: "🏦"
    },
    {
      title: "Transfer Module",
      description: "One-off and scheduled transfers with full transaction history.",
      icon: "💸"
    },
    {
      title: "Simulation Tool",
      description: "Forecast future savings, estimate goal completion dates, and test scenarios.",
      icon: "📈"
    }
  ];

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>
      <div>
        {/* Optional header section */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.75rem", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.025em", margin: 0 }}>
            PennyPilot Modules
          </h2>
          <p style={{ marginTop: "0.5rem", color: "#64748b", fontSize: "0.9375rem", maxWidth: "600px", margin: "0.5rem auto 0 auto" }}>
            Explore the core features designed to automate your savings and manage your finances effortlessly.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem"
          }}
        >
          {features.map((feature, index) => (
            <div 
              key={index} 
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "0.75rem",
                padding: "1.75rem",
                border: "1px solid #e2e8f0",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.2s ease, transform 0.2s ease"
              }}
            >
              {/* Icon / Image Placeholder */}
              <div
                style={{
                  height: "100px",
                  width: "100%",
                  backgroundColor: "#f8fafc",
                  borderRadius: "0.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "3rem",
                  marginBottom: "1.25rem",
                  border: "1px solid #f1f5f9"
                }}
              >
                {feature.icon}
              </div>
              
              {/* Text Content */}
              <div style={{ flexGrow: 1 }}>
                <h3 style={{ fontSize: "1.2rem", fontWeight: "700", color: "#0f172a", marginBottom: "0.5rem" }}>
                  {feature.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.5, margin: 0 }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesGrid;