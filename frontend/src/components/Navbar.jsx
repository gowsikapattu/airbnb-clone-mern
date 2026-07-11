function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-5 shadow-md">

      <h1 className="text-3xl font-bold text-red-500">
        Airbnb
      </h1>

      <div className="flex gap-8 font-medium">
        <p className="cursor-pointer">Home</p>
        <p className="cursor-pointer">Rooms</p>
        <p className="cursor-pointer">About</p>
      </div>

      <button className="bg-red-500 text-white px-5 py-2 rounded-lg">
        Login
      </button>

    </div>
  )
}

export default Navbar