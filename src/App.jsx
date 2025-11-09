import { BrowserRouter } from "react-router-dom";
import Navbar from "./Navbar";
import NavRoutes from "./NavRoutes";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar></Navbar>
        <NavRoutes></NavRoutes>
      </BrowserRouter>
    </>
  );
}

export default App;
