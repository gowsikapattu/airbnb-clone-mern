import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Payment() {
const location = useLocation();

const room = location.state?.room;
  const navigate = useNavigate();

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = () => {
    if (!cardName || !cardNumber || !expiry || !cvv) {
      alert("Please fill all fields");
      return;
    }

    alert("🎉 Payment Successful!\nRoom Booked Successfully.");

    navigate("/booking-success");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-5">
      <div className="bg-white rounded-3xl shadow-2xl w-[450px] p-8">

        <h1 className="text-3xl font-bold text-center mb-2">
          💳 Secure Payment
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Complete your booking
        </p>

        <div className="bg-gray-100 rounded-xl p-4 mb-6">
          <h2 className="text-xl font-semibold">Goa Beach House</h2>
          <p>📍 Goa, India</p>
          <p className="mt-2 text-green-600 font-bold">
            Total Amount: ₹3,500
          </p>
        </div>

        <input
          type="text"
          placeholder="Card Holder Name"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4"
          maxLength={16}
        />

        <div className="flex gap-4 mb-4">
          <input
            type="text"
            placeholder="MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="w-1/2 border p-3 rounded-xl"
          />

          <input
            type="password"
            placeholder="CVV"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            className="w-1/2 border p-3 rounded-xl"
            maxLength={3}
          />
        </div>

        <button
  onClick={() => {
    alert("Processing Payment...");

    setTimeout(() => {
      navigate("/payment-success");
    }, 2000);
  }}
  className="bg-green-600 text-white px-8 py-3 rounded-xl"
>
  Pay Now
</button>

      </div>
    </div>
  );
}

export default Payment;