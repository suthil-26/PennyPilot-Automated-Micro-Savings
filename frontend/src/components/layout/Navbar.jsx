import React from "react";

function Navbar({ isAdmin = false }) {

  return (

    <nav>

      <h2>MyBank</h2>


      <button>
        Dashboard
      </button>


      <button>
        Accounts
      </button>


      {isAdmin && (

        <button>
          Admin Panel
        </button>

      )}


    </nav>

  );

}

export default Navbar;