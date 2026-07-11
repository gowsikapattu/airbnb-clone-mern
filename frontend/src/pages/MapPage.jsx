import { useLocation } from "react-router-dom";

function MapPage() {
  const location = useLocation();

  const lat = location.state?.lat || 11.0168;
  const lng = location.state?.lng || 76.9558;

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <iframe
        title="Google Map"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        src={`https://www.google.com/maps?q=${lat},${lng}&output=embed`}
      />
    </div>
  );
}

export default MapPage;