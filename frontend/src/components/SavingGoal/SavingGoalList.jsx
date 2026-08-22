import React, { useState } from "react";

function SavingGoal() {

  const [goalCompleted, setGoalCompleted] = useState(true);


  return (

    <div>

      <h2>Saving Goal</h2>


      {goalCompleted && (

        <span>

          COMPLETED

        </span>

      )}


    </div>

  );

}

export default SavingGoal;