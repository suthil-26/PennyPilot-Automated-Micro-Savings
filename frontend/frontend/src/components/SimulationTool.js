import React, { useState } from "react";

function SimulationTool() {

  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");


  const triggerRule = () => {

    if (Number(amount) > 0) {

      setMessage("Automated Rule Triggered");

    } else {

      setMessage("Enter valid amount");

    }

  };


  return (

    <div>

      <h2>Smart Simulator</h2>


      <input

        placeholder="Enter amount"

        value={amount}

        onChange={(e) => setAmount(e.target.value)}

      />


      <button onClick={triggerRule}>

        Trigger Rule

      </button>


      {message && (

        <p>

          {message}

        </p>

      )}


    </div>

  );

}


export default SimulationTool;