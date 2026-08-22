 import React from "react";

function ErrorHandler({ alerts = [] }) {

  return (

    <div>

      {alerts.map((alert, index) => (

        <div key={index}>

          {alert.message}

        </div>

      ))}

    </div>

  );

}

export default ErrorHandler;