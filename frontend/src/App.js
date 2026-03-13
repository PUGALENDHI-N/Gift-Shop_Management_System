import { BrowserRouter, Routes, Route } from "react-router-dom";
import Order from "./pages/Order";
import Login from "./pages/Login";
import Footer from "./pages/footer";
import Admin from "./pages/Admin";
import Shop from "./pages/Shop";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/order" element={<Order />} />
          <Route path="/Admin" element={<Admin />} />
          <Route path="/Shop" element={<Shop/>} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
}

export default App;
