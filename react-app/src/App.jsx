import React from "react";
import Home from "./components/Home";

import { UserProvider } from "./Usecontext/UserInterface";
import Nav from "./components/Nav";
const App = () => {
  return (
    <UserProvider>
      <Nav />
      <div className="pt-24">
        <Home />
      </div>
    </UserProvider>
  );
};

export default App;
