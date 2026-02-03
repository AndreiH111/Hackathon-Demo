"use client";
import React from "react";
import { supabase } from "../supabase-client";
function App() {
  const [newUser, setNewUser] = React.useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { error } = await supabase.from("users").insert(newUser);

    if (error) {
      console.error("Error inserting user:", error);
    }
    setNewUser({ username: "", email: "", password: "" });
  };

  return (
    <div>
      <h1>Welcome to the Login Page</h1>
      <form
        style={{
          marginBottom: "1rem",
          border: "1px solid #ccc",
          padding: "1rem",
        }}
      >
        <h2>Login</h2>
        <input type="text" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>
      <form
        style={{
          marginBottom: "1rem",
          border: "1px solid #ccc",
          padding: "1rem",
        }}
        onSubmit={handleSubmit}
      >
        <h2>Sign up</h2>
        <input
          type="text"
          value={newUser.username ?? ""}
          onChange={(e) =>
            setNewUser((prev) => ({ ...prev, username: e.target.value }))
          }
          placeholder="Username"
        />
        <input
          type="text"
          value={newUser.email ?? ""}
          onChange={(e) =>
            setNewUser((prev) => ({ ...prev, email: e.target.value }))
          }
          placeholder="Email"
        />
        <input
          type="password"
          value={newUser.password ?? ""}
          onChange={(e) =>
            setNewUser((prev) => ({ ...prev, password: e.target.value }))
          }
          placeholder="Password"
        />
        <button type="submit">Sign up</button>
      </form>
      <h2>List of Users</h2>
      <ul
        style={{
          marginBottom: "1rem",
          border: "1px solid #ccc",
          padding: "1rem",
        }}
      >
        <li>Test Item 1</li>
        <li>Test Item 2</li>
        <li>Test Item 3</li>
      </ul>
    </div>
  );
}
export default App;
