import React from "react";
import { useData } from "../context/DataContext";
import Button from "./Button";

const GoalPerfomanceIndicatorFuel = ({ title }) => {
  const { jurneyData, modalOpen } = useData();

  const formatNumber = (num) =>
    new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
      num
    );

  const getButtonClass = (count) => {
    if (count === 0) return "btn-green";
    if (count > 0 && count < 10) return "btn-orange";
    return "btn-red";
  };
  return (
    <div>
      <h3>{title}</h3>
      <div className="performance-section">
        <button
          onClick={() => modalOpen(jurneyData)}
          className={getButtonClass(jurneyData.avgConsumptionViolations)}
        >
          <div>{formatNumber(jurneyData.totalAvgConsumption)}</div>
          <div>Gal/hrs</div>
        </button>
      </div>
    </div>
  );
};

export default GoalPerfomanceIndicatorFuel;
