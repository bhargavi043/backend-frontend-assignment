import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [loggedIn,setLoggedIn] = useState(!!localStorage.getItem("token"));

  return (
    <div style={{padding:"20px"}}>
      {!loggedIn && (
        <>
          <Register />
          <hr />
          <Login onLogin={()=>setLoggedIn(true)}/>
        </>
      )}
      {loggedIn && <Dashboard />}
    </div>
  )
}

export default App;
