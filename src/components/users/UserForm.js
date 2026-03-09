import React, { useState } from "react";

const UserFrom = ({ onAddUser }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email);
    onAddUser({ name, email });
    setEmail('')
    setName('')
  };
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">NAME</label>
        <input
          id="name"
          type="text"
          placeholder="enter name......."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="email">EMAIL</label>
        <input
          id="email"
          type="email"
          placeholder="enter email......."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <button>ADD USER</button>
    </form>
  );
};

export default UserFrom;
