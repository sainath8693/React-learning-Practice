// This component is used to send the data
import React, { useContext } from "react";
import UserContext from "../context/Usercontext";

function Profile() {
  const { user } = useContext(UserContext);

  if (user.username==null || user.password==null) {
    return <div>Please Login</div>;
  } else {
    return (
      <div>
        <h2>Welcome: {user.username}</h2>
        <p>Password: {user.password}</p>
      </div>
    );
  }
}
export default Profile;