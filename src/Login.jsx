import { useState } from "react";
import { Link } from "react-router-dom";

function Login(){

    // const [name, setName] = useState(""); 
    // const [email, setEmail] = useState(""); 


    const [setForm, setFormData] = useState({email:"", password:""}); 

    const handleChange = (e)=>{
        setFormData({...setForm, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{
            const response = await fetch("https://localhost:7046/api/login",{
                method:"POST",
                headers:{
                    "Content-Type" : "application/json"
                },  
                body: JSON.stringify(setForm)
            });

        }
        catch{

        }
    }

     


    return(

        
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card shadow p-4" style={{ width: "400px" }}>
                <h3 className="text-center mb-4">Login</h3>

                <form onSubmit={handleSubmit}>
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
                        Login
                    </button>

                    <p className="text-center mt-3 mb-0">
                        Don’t have an account? <Link to="/register">Register</Link>
                    </p>

                    {/* {message && (
                        <div className="alert alert-danger mt-3 text-center">
                        {message}
                        </div>
                    )} */}
                </form>
            </div>
        </div>  
    );
}


export default Login