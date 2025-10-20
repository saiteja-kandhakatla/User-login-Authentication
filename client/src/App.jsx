import { Route, Routes } from "react-router-dom";
import Navbar from "./NavBar";
import SignIn from "./SignIn";
import SignUp from "./SignUp";


function App() {
  return (
   <div className="App">
    <Navbar/>
    <Routes>
      <Route path="/" element={<h1>About</h1>} />
      <Route path="/signin" element={<SignIn/>} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/home" element={<h1>Home</h1>} />
    </Routes>
   </div>
  );
}

export default App;
