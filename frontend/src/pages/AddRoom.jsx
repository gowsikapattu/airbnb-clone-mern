import { useState } from "react";
import axios from "axios";

function AddRoom() {
  const [room, setRoom] = useState({
    title: "",
    location: "",
    price: "",
    image: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e) => {
    setRoom({
      ...room,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://airbnb-clone-mern-xa1s.onrender.com/add-room", roomData)
      alert("Room Added Successfully ✅");

      setRoom({
        title: "",
        location: "",
        price: "",
        image: "",
        latitude: "",
        longitude: "",
      });
    } catch (err) {
      console.log(err);
      alert("Failed to Add Room ❌");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto" }}>
      <h2>Add New Room</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Room Title"
          value={room.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={room.location}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={room.price}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={room.image}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          step="any"
          name="latitude"
          placeholder="Latitude"
          value={room.latitude}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          step="any"
          name="longitude"
          placeholder="Longitude"
          value={room.longitude}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">Add Room</button>
      </form>
    </div>
  );
}

export default AddRoom;