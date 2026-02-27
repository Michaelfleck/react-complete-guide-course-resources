import React from "react";

export default function UserInput({
  initInvestment,
  setInitInvestment,
  annInvestment,
  setAnnInvestment,
  expReturn,
  setExpReturn,
  duration,
  setDuration,
}) {
  function updateInitInvestment(e) {
    setInitInvestment(e);
  }

  function updateAnnInvestment(e) {
    setAnnInvestment(e);
  }

  function updateExpReturn(e) {
    setExpReturn(e);
  }

  function updateDuration(e) {
    setDuration(e);
  }

  return (
    <div id="user-input">
      <div className="input-group">
        <p>
          <label>INITIAL INVESTMENT</label>
          <input
            className="no-spinner"
            type="number"
            id="input"
            value={initInvestment}
            onChange={(e) => updateInitInvestment(e.target.value)}
          />
        </p>
        <p>
          <label>ANNUAL INVESTMENT</label>
          <input
            className="no-spinner"
            type="number"
            value={annInvestment}
            onChange={(e) => updateAnnInvestment(e.target.value)}
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>EXPECTED RETURN</label>
          <input
            value={expReturn}
            onChange={(e) => updateExpReturn(e.target.value)}
          />
        </p>
        <p>
          <label>DURATION</label>
          <input
            id="input"
            type="number"
            min="1"
            step="1"
            value={duration}
            onChange={(e) => updateDuration(e.target.value)}
          />
        </p>
      </div>
    </div>
  );
}
