import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./navbar";
import Signin from "./Signin";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="/Signin" element={<Signin />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
