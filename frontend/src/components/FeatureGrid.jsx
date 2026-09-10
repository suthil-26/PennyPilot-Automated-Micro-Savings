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
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Optional header section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">PennyPilot Modules</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore the core features designed to automate your savings and manage your finances effortlessly.
          </p>
        </div>

        {/* 
          RESPONSIVE GRID: 
          grid-cols-1 (Mobile) 
          md:grid-cols-2 (Tablet) 
          lg:grid-cols-3 (Desktop)
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
            >
              {/* Icon / Image Placeholder */}
              <div className="h-32 w-full bg-gray-50 rounded-lg flex items-center justify-center text-5xl mb-6 border border-gray-100">
                {feature.icon}
              </div>
              
              {/* Text Content */}
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-3 font-serif tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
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