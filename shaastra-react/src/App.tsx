import React, { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Logging in");
  };

  return (
    <div className="logincontainer">
      <form className="loginform" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <div className="inputgroup">
          <label htmlFor="username">Username</label>
          <input
            name="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="inputgroup">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
        <div className="bottomtext">
          <p>
            Don't have an account? <a href="/signup">Sign up</a>
          </p>
          <p>
            <a href="/forgotpassword">Forgot password?</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default App;
