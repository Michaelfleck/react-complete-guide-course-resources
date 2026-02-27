import React from "react";
import { useState } from "react";
import { useEffect } from "react";

import { calculateInvestmentResults, formatter } from "../util/investment";

export default function Results({
  initInvestment,
  annInvestment,
  expReturn,
  duration,
}) {
  // <tr> <td>

  const [count, setCount] = useState(0);

  const [calc, setCalc] = useState([]);

  useEffect(() => {
    setCalc(
      calculateInvestmentResults({
        initialInvestment: initInvestment,
        annualInvestment: annInvestment,
        expectedReturn: expReturn,
        duration: duration,
      }),
    );

    setCount(0);
  }, [initInvestment, annInvestment, expReturn, duration]);

  useEffect(() => {
    if (count < duration) {
      const timer = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 200);
      return () => clearInterval(timer);
    }
  }, [count, duration]); 

  return (
    <table id="result">
      <thead>
        <th>Year</th>
        <th>Investment Value</th>
        <th>Interest (Year)</th>
        <th>Total Interest</th>
        <th>Invested Capital</th>
      </thead>
      <tbody>
        {calc.slice(0,count).map((i) => (
          <>
            <tr key={i.year} className="fade-in">
              <td>{i.year}</td>
              <td>{formatter.format(i.valueEndOfYear)}</td>
              <td>{formatter.format(i.interest)}</td>
              <td>{formatter.format(i.totalInterest)}</td>
              <td>{formatter.format(i.investedCapital)}</td>
            </tr>
          </>
        ))}
      </tbody>
    </table>
  );
}
