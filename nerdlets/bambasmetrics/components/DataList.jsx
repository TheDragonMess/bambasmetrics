import React from "react";
import { useData } from "../context/DataContext";
import Button from "./Button";

const DataList = () => {
  const { jurneyData, openModalWithData, modalOpen } = useData();
  console.log(jurneyData);
  return (
    <div>
      <h3>Data from New Relic</h3>
      <div className="pannel-section">
        {jurneyData?.data?.map((item, idx) => (
          <div key={idx} className="pannel">
            <Button onClick={() => modalOpen(item)}>
              <div>{item.facet}</div>
              <div>{100 - item.outOfRangeCount * 10}%</div>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataList;
