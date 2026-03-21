import React from "react";

const Dashboard = () => {
  const cards = [
    { title: "Services", count: 12 },
    { title: "Users", count: 45 },
    { title: "Orders", count: 30 },
    { title: "Revenue", count: "$5,000" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition text-center"
        >
          <h2 className="text-xl font-bold mb-2">{card.title}</h2>
          <p className="text-gray-600 text-2xl">{card.count}</p>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
