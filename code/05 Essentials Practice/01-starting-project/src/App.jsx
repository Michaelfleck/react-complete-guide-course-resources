import Header from "./components/Header";
import UserInput from "./components/UserInput";
import Results from "./components/Results";

import { useState } from "react";
import { useEffect } from "react";

function App() {
  const [initInvestment, setInitInvestment] = useState(10000);
  const [annInvestment, setAnnInvestment] = useState(1200);
  const [expReturn, setExpReturn] = useState(6);
  const [duration, setDuration] = useState(10);
  // const [initInvestment, setInitInvestment] = useState(0);
  // const [annInvestment, setAnnInvestment] = useState(0);
  // const [expReturn, setExpReturn] = useState(0);
  // const [duration, setDuration] = useState(0);



  return (
    <>
      <Header />
      <UserInput
        initInvestment={initInvestment}
        setInitInvestment={setInitInvestment}
        annInvestment={annInvestment}
        setAnnInvestment={setAnnInvestment}
        expReturn={expReturn}
        setExpReturn={setExpReturn}
        duration={duration}
        setDuration={setDuration}
      />
      <Results
        initInvestment={initInvestment}
        annInvestment={annInvestment}
        expReturn={expReturn}
        duration={duration}
      />
    </>
  );
}

export default App;
