import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import RoomDetails from "./pages/RoomDetails";
import Payment from "./pages/Payment";
import MapPage from "./pages/MapPage";
import AddRoom from "./pages/AddRoom";
import ForgotPassword from "./pages/ForgotPassword";
import PaymentSuccess from "./pages/PaymentSuccess";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/room/:id" element={<RoomDetails />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/add-room" element={<AddRoom />} />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />
        <Route
  path="/payment-success"
  element={<PaymentSuccess />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;