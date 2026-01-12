import { useState } from "react";
import { Link } from "react-router-dom";


export default function Register() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://localhost:7046/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.text();
        setMessage(errorData || "Error registering user");
        return;
      }

      const data = await response.json();
      setMessage(data.message);
    } catch (err) {
      setMessage("Error registering user");
    }
  };

  return (
    // <div className="container d-flex justify-content-center py-5">
    //     <form onSubmit={handleSubmit}>
    //       <div className="row gap-4" style={{width:"400px"}}>
    //           <input name="username" placeholder="Username" onChange={handleChange} required />
    //           <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
    //           <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
    //           <button className="btn btn-primary" type="submit">Register</button>
    //           <p>
    //             Already registered?{" "}
    //             <span className="text-end">
    //               <a href="#">Login</a>
    //             </span>
    //           </p>

              
    //           {message && <p>{message}</p>}
    //       </div> 
    //     </form>
       
    // </div>
    
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow p-4" style={{ width: "400px" }}>
          <h3 className="text-center mb-4">Create Account</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                className="form-control"
                placeholder="Enter username"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter email"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter password"
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Register
            </button>

            <p className="text-center mt-3 mb-0">
              Already registered? <Link to="/merepek">Login</Link>
            </p>

            {message && (
              <div className="alert alert-info mt-3 text-center">
                {message}
              </div>
            )}
          </form>
        </div>  
      </div>
    
  
  );
}
