import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {

  // States
  const [rooms, setRooms] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
  title: "",
  location: "",
  price: "",
  image: "",
  latitude: "",
  longitude: "",
});
  // Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // Fetch Rooms
  const fetchRooms = async () => {

    try {

      const res = await axios.get("https://airbnb-clone-mern-xa1s.onrender.com/rooms")

      setRooms(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  // Add Room
  const addRoom = async () => {

    try {

      await axios.post(
        "http://localhost:5000/add-room",
        formData
      );

      fetchRooms();

      setFormData({
        title: "",
        location: "",
        price: "",
        image: "",
      });

    } catch (error) {

      console.log(error);

    }

  };

  // Delete Room
  const deleteRoom = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/delete-room/${id}`
      );

      fetchRooms();

    } catch (error) {

      console.log(error);

    }

  };

  // Edit Room
  const editRoom = (room) => {

    setFormData({
      title: room.title,
      location: room.location,
      price: room.price,
      image: room.image,
    });

    setEditingId(room._id);

  };

  // Update Room
  const updateRoom = async () => {

    try {

      await axios.put(
        `http://localhost:5000/update-room/${editingId}`,
        formData
      );

      fetchRooms();

      setEditingId(null);

      setFormData({
        title: "",
        location: "",
        price: "",
        image: "",
      });

    } catch (error) {

      console.log(error);

    }

  };

  // Wishlist
  const toggleWishlist = (id) => {

    if (wishlist.includes(id)) {

      setWishlist(
        wishlist.filter((item) => item !== id)
      );

    } else {

      setWishlist([...wishlist, id]);

    }

  };

  // Load Rooms
  useEffect(() => {

    fetchRooms();

  }, []);

  return (

    <div
      className={
        darkMode
          ? "bg-black text-white min-h-screen"
          : "bg-gray-100 min-h-screen"
      }
    >

      {/* Navbar */}

      <div className="bg-white shadow p-5 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-red-500">
          Airbnb Clone
        </h1>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="bg-black text-white px-4 py-2 rounded"
        >
          {darkMode
            ? "☀️ Light"
            : "🌙 Dark"}
        </button>

      </div>

      {/* Search */}

      <div className="p-5">

        <input
          type="text"
          placeholder="Search by location..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border p-3 rounded w-full text-black"
        />

      </div>

      {/* Form */}

      <div className="bg-white p-6 m-5 rounded-2xl shadow">

        <h2 className="text-2xl font-bold mb-5 text-black">
          Add New Room
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            type="text"
            name="title"
            placeholder="Room Title"
            value={formData.title}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="border p-3 rounded"
          />

        </div>

        <button
          onClick={
            editingId
              ? updateRoom
              : addRoom
          }
          className="bg-red-500 text-white px-6 py-3 rounded-full mt-5"
        >
          {editingId
            ? "Update Room"
            : "Add Room"}
        </button>

      </div>

      {/* Rooms */}

      <div className="grid md:grid-cols-3 gap-6 p-10">

        {rooms
          .filter((room) =>
            room.location
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
          )
          .map((room) => (

            <div
              key={room._id}
              className="bg-white rounded-2xl shadow overflow-hidden hover:scale-105 duration-300"
            >

              <img
                src={
                  room.image ||
                  "https://picsum.photos/500/300"
                }
                alt=""
                className="h-60 w-full object-cover"
              />

              <div className="p-4 text-black">

                <h2 className="text-2xl font-bold">
                  {room.title}
                </h2>

                <p className="text-gray-500 mt-1">
                  {room.location}
                </p>

                <p className="text-xl font-semibold mt-3">
                  ₹ {room.price}
                 
</p>
<button
  onClick={() => alert("Room Booked Successfully ✅")}
  className="bg-green-500 text-white px-4 py-2 rounded mt-4"
>
  Book Now
</button>
      {/* Buttons */}

                <div className="flex gap-2 mt-4 flex-wrap">

                  <button
                    onClick={() =>
                      editRoom(room)
                    }
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      toggleWishlist(room._id)
                    }
                    className="bg-pink-500 text-white px-4 py-2 rounded"
                  >
                    {wishlist.includes(room._id)
                      ? "❤️ Saved"
                      : "🤍 Save"}
                  </button>

                  <button
                    onClick={() =>
                      deleteRoom(room._id)
                    }
                    className="bg-black text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>

                  <Link
                    to={`/room/${room._id}`}
                    className="bg-green-500 text-white px-4 py-2 rounded"
                  > 
                    <button>view </button>
                   </Link>

                </div>

              </div>

            </div>

          ))}

      </div>

    </div>

  );

}

export default Home;