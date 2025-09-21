import React from "react";
import { DataProvider, useData } from "./context/DataContext";
import DataList from "./components/DataList";
import Modal from "./components/Modal";
import GoalPerfomanceIndicatorFuel from "./components/GoalPerfomanceIndicatorFuel";
import GoalPerfomanceIndicatorProduction from "./components/GoalPerfomanceIndicatorProduction";
const GlobalUI = () => {
  const { selectedItem, isModalOpen, closeModal } = useData();
  return (
    <>
      <DataList />
      {isModalOpen && <Modal item={selectedItem} onClose={closeModal} />}
      <div className="performanceIndicator-section">
        <GoalPerfomanceIndicatorFuel title="Combustible" />
        <GoalPerfomanceIndicatorFuel title="Llantas" />
        <GoalPerfomanceIndicatorProduction title="Production" />
      </div>
    </>
  );
};

const BambasmetricsNerdlet = () => {
  return (
    <DataProvider>
      <GlobalUI />
    </DataProvider>
  );
};
export default BambasmetricsNerdlet;
