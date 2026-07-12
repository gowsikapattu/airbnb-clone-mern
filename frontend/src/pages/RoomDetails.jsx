import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
function RoomDetails() {

  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const navigate = useNavigate();

  const API = "https://airbnb-clone-mern-xa1s.onrender.com";

useEffect(() => {
  axios
    .get(`${API}/rooms/${id}`)
    .then((res) => setRoom(res.data))
    .catch((err) => console.log(err));
}, [id]);

  if (!room) {
    return <h1 className="text-center text-3xl mt-10">Loading...</h1>;
  }

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Image */}
      <img
        src={room.image}
        alt={room.title}
        className="w-full h-[500px] object-cover"
      />

      <div className="max-w-6xl mx-auto p-8">

        <h1 className="text-5xl font-bold">
          {room.title}
        </h1>

        <p className="text-2xl text-gray-600 mt-2">
          📍 {room.location}
        </p>

        <p className="text-3xl font-bold text-red-500 mt-4">
          ₹ {room.price} / Night
        </p>

        {/* Rating */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-yellow-500 text-2xl">
            ⭐⭐⭐⭐⭐
          </span>

          <span className="font-semibold">
            4.9 (356 Reviews)
          </span>
        </div>

        {/* Description */}
        <h2 className="text-3xl font-bold mt-10">
          About this place
        </h2>

        <p className="text-xl leading-9 text-gray-700 mt-5">
          Escape to this luxurious beach house located just a few
          steps away from the beautiful beaches of Goa.

          Enjoy breathtaking sea views, peaceful surroundings,
          free Wi-Fi, air-conditioned rooms, a private balcony,
          modern kitchen, swimming pool, and free parking.

          Perfect for families, couples, and friends looking
          for a relaxing vacation.
        </p>

        {/* Amenities */}
        <h2 className="text-3xl font-bold mt-10">
          Amenities
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-5 text-lg">
          <p>🏊 Swimming Pool</p>
          <p>📶 Free Wi-Fi</p>
          <p>🚗 Free Parking</p>
          <p>🍽 Kitchen</p>
          <p>❄ Air Conditioning</p>
          <p>📺 Smart TV</p>
          <p>☕ Free Breakfast</p>
          <p>🏖 Beach Access</p>
          <p>🛏 King Size Bed</p>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex gap-4 flex-wrap">

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(room.location)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            📍 Open in Google Maps
          </a>

  

          <button
            onClick={() =>
              navigate("/payment", {
                state: { room },
              })
            }
            className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-3 rounded-xl font-bold hover:scale-105 duration-300"
          >
            Book Now
          </button>

        </div>

      </div>

    </div>
  );
}

export default RoomDetails;