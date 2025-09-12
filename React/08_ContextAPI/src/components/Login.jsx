// This component is used to access the data
// useContext help us to fetch the vales from UserContext
import React, { useState, useContext } from "react";
import Usercontext from "../context/Usercontext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // here we have passed the values "UserContext" inside props
  const { setUser } = useContext(Usercontext);  
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({username, password});
  };

  return (
      <div>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        /><br/>
        <input
          type="text"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br/>
        <button onClick={handleSubmit}>Submit</button>
      </div>
  );
}

export default Login;
