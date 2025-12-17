
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [userValues, setUserValues] = useState({
    username: "",
  });

  useEffect(() => {
   const state = JSON.parse(localStorage.getItem("users")) || [];
   setUsers(state);
  }, []);

  const add = () => {
    const newUser = [...users, userValues];
    setUsers(newUser);
    localStorage.setItem("users", JSON.stringify(newUser));
    setUserValues({
      username: "",
    });
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setUserValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <input
        type="text"
        name="username"
        onChange={onChange}
        value={userValues.username}
        id="username"
      />
      <button onClick={add}>add</button>

      <div>
        {users?.map((user, i) => (
          <div key={i}>
            <h2>{user.username}</h2>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

