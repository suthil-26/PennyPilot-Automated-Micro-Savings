 import React from "react";

function SavingGoalList() {

  const goals = [
    {
      id: 1,
      name: "Emergency Fund",
      status: "COMPLETED"
    }
  ];


  return (

    <div>

      <h2>Saving Goals</h2>


      {goals.map((goal) => (

        <div key={goal.id}>

          <h3>{goal.name}</h3>


          {goal.status === "COMPLETED" && (

            <span>
              COMPLETED
            </span>

          )}

        </div>

      ))}


    </div>

  );

}


export default SavingGoalList;