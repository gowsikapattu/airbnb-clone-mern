import { Link } from "react-router-dom";

function BookingSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center">

        <h1 className="text-6xl mb-4">🎉</h1>

        <h2 className="text-3xl font-bold text-green-600">
          Booking Successful!
        </h2>

        <p className="mt-4 text-gray-600">
          Thank you for choosing StayScape.
        </p>

        <Link to="/home">
          <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl">
            Go Home
          </button>
        </Link>

      </div>
    </div>
  );
}

export default BookingSuccess;