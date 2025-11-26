

import React from "react";

export default function DatePickerAPOD({ onPick }) {
  return (
    <div className="card">
      <h3>Select APOD Date</h3>
      <input
        type="date"
        max={new Date().toISOString().slice(0, 10)}
        onChange={(e) => onPick(e.target.value)}
      />
    </div>
  );
}
