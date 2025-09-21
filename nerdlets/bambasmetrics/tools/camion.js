const oht_truck_payload_state_communication_gateway__2___ = [
  "Traveling Loaded",
  "Stopped Empty",
  "Loading",
  "Traveling Empty",
  "Fully Loaded"
];

const camion = {
  mph: "transmission_input_speed_trans_ctrl__rpm_",
  rpm: "rpm",
  Tclt: "temp_coolant",
  Poil: "pres_aceite",
  Afr1: "air_filter__1_restriction_engine__psi_",
  Ttra: "temp_trans",
  Tdif: "temp_dif",
  Pdf: "differential__axle__lube_pressure_brake_ecm__psi_",
  Pfue: "fuel_rail_pressure_engine__psi_",
  Tiat: "intake_manifold_air_temperature_engine__deg_f_",
  Fuel_Consumption_Rate_Engine: "cons_comb"
};

// mph = Ground Speed-Trans Ctrl (mph)
// rpm = Engine Speed-Engine (rpm)
// Tclt = Engine Coolant Temperature-Engine (Deg F)
// Poil = Engine Oil Pressure-Engine (psi)
// Afr1 = Air Filter #1 Restriction-Engine (psi)
// Ttra = Transmission Oil Temperature-Trans Ctrl (Deg F)
// Tdif = Differential Oil Temperature-Brake ECM (Deg F)
// Pdf = Fuel Filter Differential Pressure-Engine (psi)
// Pfue = Fuel Pressure-Engine (psi)
// Tiat = Intake Manifold Air Temperature-Engine (Deg F)
