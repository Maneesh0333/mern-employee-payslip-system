import React from "react";

const StatsCard = ({ title, description }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
      <h2 className="text-slate-500 text-sm font-medium mb-2">{title}</h2>

      <p className="text-4xl font-bold text-slate-800">{description}</p>
    </div>
  );
};

export default StatsCard;
