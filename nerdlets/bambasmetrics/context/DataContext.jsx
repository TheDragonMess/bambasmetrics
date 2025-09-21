import React, { createContext, useContext, useEffect, useState } from "react";
import { NerdGraphQuery } from "nr1";
import queries from "../tools/queries";
import useQueryData from "../hooks/useQueryData";
import transformPannelData from "../tools/transformPannelData";
const DataContext = createContext();
export const useData = () => useContext(DataContext);
const { pannelsData } = queries;
const accountId = 7131997;

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Bee Pannels -Journey Indicators
  const [jurneyData, setJurneyData] = useState([]);
  // Left Section => businessObjectiveDataLeft "Combustible"
  const [businessObjectiveDataLeft, setBusinessObjectiveDataLeft] = useState({
    goalPerformanceIndicator: "",
    riskIndicator: "",
    answers: []
  });
  // Center Section => businessObjectiveDataCenter "Llantas"
  const [businessObjectiveDataCenter, setBusinessObjectiveDataCenter] = useState({
    goalPerformanceIndicator: "",
    riskIndicator: "",
    answers: []
  });
  // Right => businessObjectiveDataRight "Produccion"
  const [businessObjectiveDataRight, setBusinessObjectiveDataRight] = useState({
    goalPerformanceIndicator: "",
    riskIndicator: "",
    answers: []
  });

  const limits = {
    DesiredRpm: { lower: 700, upper: 1960 },
    DifferentialTempEngine: { lower: -90, upper: 58980.598 },
    rpm: { lower: 0, upper: 1995.5 },
    throttlePosEngine: { lower: 0, upper: 100 },
    fuelPressEngine: { lower: 24.656, upper: 103.702 },
    groundSpeedTrans: { lower: 0, upper: 24.5 },
    oilPressEngine: { lower: 0, upper: 95.507 },
    coolantTempEngine: { lower: 167, upper: 190.4 },
    WorkingDistCommunication: { lower: 0, upper: 7.146 },
    avgConsumption: { lower: 0, upper: 206.081 }
  };
  const rest = useQueryData(accountId, pannelsData, 9000000000000);

  useEffect(() => {
    if (rest && Array.isArray(rest)) {
      const transformed = transformPannelData(rest, limits);
      setJurneyData(transformed);
    }
  }, [rest]);
  console.log(jurneyData);
  return (
    <DataContext.Provider
      value={{
        data,
        selectedItem,
        isModalOpen,
        jurneyData,
        modalOpen: (x) => {
          setIsModalOpen(true);
          setSelectedItem(x);
        },
        closeModal: () => {
          setSelectedItem(null);
          setIsModalOpen(false);
        }
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
