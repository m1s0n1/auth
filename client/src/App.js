import React from "react";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";

function App() {
  return (
    <div className="App">
      <h1>Authentication</h1>
      <RegisterForm />
      <LoginForm />
    </div>
  );
}

export default App;
