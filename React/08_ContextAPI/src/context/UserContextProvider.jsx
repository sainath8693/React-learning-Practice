import React, { useState } from "react";
import UserContext from "./Usercontext";

const UserContextProvider = ({ children }) => {
const  [user, setUser] = React.useState({username:null, password:null});
  return (
    // children it is a components it may be anything div, h1, etc.
    // we have passed object inside props.here we have passed the props this are the values for which we want to give the access to the chilren i.e. components
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
