
import internalImage from "./images/welcome.jpg";  // Import internal image

function App() {

  console.log("React app started");

  const userName = "Rahul";

  const headingStyle = {
    color: "#169ccd",
    fontWeight: "bold",
    fontSize: "24px"
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      
      <div className="card shadow p-4 text-center" style={{ width: "400px" }}>
        
    
        <h2 style={headingStyle}>
          Welcome to React Learning, {userName}
        </h2>


        <img
          src={internalImage}
          alt="Internal"
          className="img-fluid my-3"
          style={{ width: "200px" }}
        />


        <img
          src="https://images.unsplash.com/photo-1633356122544-f134324a6cee"
          alt="External"
          className="img-fluid mb-3"
        />

  
        <p className="text-success fw-semibold">
          This is your first card with images and styles!
        </p>

      </div>

    </div>
  );
}

export default App;