import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";

function PaymentSuccess() {
const navigate = useNavigate();
  const bookingId = "BK" + Math.floor(Math.random() * 1000000);

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-[500px] text-center">

        <div className="text-7xl mb-4">
          ✅
        </div>

        <h1 className="text-4xl font-bold text-green-600">
          Payment Successful
        </h1>

        <p className="mt-4 text-gray-600">
          Your booking has been confirmed successfully.
        </p>

        <div className="bg-gray-100 rounded-xl p-5 mt-8 text-left">

          <p><b>Booking ID:</b> {bookingId}</p>

          <p><b>Status:</b> Confirmed ✅</p>

          <p><b>Payment:</b> Successful</p>

          <p><b>Thank You for choosing StayScape ❤️</b></p>

        </div>

        <div className="flex gap-4 justify-center mt-8">

          <Link
            to="/home"
            className="bg-red-500 text-white px-6 py-3 rounded-xl"
          >
            Back Home
          </Link>

          <button
            onClick={() => window.print()}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Print Receipt
          </button>

        </div>

      </div>

    </div>
  );
}

export default PaymentSuccess;