 
// import { Link } from "react-router-dom";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header(){

    const[count, setCount] = useState(0); 
    return(

       
        <header className="shadow-sm sticky-top">
            <nav className="navbar navbar-expand-lg navbar-light bg-white py-3">
                <div className="container">
                <NavLink className="navbar-brand fw-bold fs-4 text-primary" to="/">
                    Khairat Negeri Kelantan
                </NavLink>
                
                <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

                
                {/* <li className="nav-item">
                    <NavLink
                    to="/daftarlasial"
                    className={({ isActive }) =>
                        `nav-link   text-dark ${isActive ? "active fw-semibold" : ""}`
                    }
                    >
                    Register
                    </NavLink>
                </li> */}

                <li className="nav-item">
                    <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `nav-link   text-dark ${isActive ? "active fw-semibold" : ""}`
                    }
                    >
                    Utama
                    </NavLink>
                </li>
                
                <li className="nav-item">
                    <NavLink
                    to="/pengenalan"
                    className={({ isActive }) =>
                        `nav-link text-dark ${isActive ? "active fw-semibold" : ""}`
                    }
                    >
                    Pengenalan
                    </NavLink>
                </li>
                
                <li className="nav-item">
                    <NavLink
                    to="/semakan"
                    className={({ isActive }) =>
                        `nav-link text-dark ${isActive ? "active fw-semibold" : ""}`
                    }
                    >
                    Semakan / Permohonan
                    </NavLink>
                </li>
                
                <li className="nav-item">
                    <NavLink
                    to="/faq"
                    className={({ isActive }) =>
                        `nav-link text-dark ${isActive ? "active fw-semibold" : ""}`
                    }
                    >
                    Soalan Lazim
                    </NavLink>
                </li>
                
                <li className="nav-item">
                    <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                        `nav-link text-dark ${isActive ? "active fw-semibold" : ""}`
                    }
                    >
                    Contact
                    </NavLink>
                </li>
                
                <li className="nav-item ms-lg-3">
                    <NavLink
                    to="/reg"
                    className="btn btn-primary px-4 rounded-pill"
                    >
                    Daftar
                    </NavLink>
                </li>
                </ul>

                </div>
            </nav>
        </header>
         

       

        // <header className="shadow-sm sticky-top">
        //     <nav className="navbar navbar-expand-lg navbar-light bg-white py-3">
        //         <div className="container">
        //         <Link className="navbar-brand fw-bold fs-4 text-primary" to="/">
        //             Khairat Negeri Kelantan
        //         </Link>

        //         <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
        //             <li className="nav-item">
        //             <Link className="nav-link active fw-semibold text-dark" to="/">
        //                 Utama
        //             </Link>
        //             </li>  
        //             <li className="nav-item">
        //             <Link className="nav-link text-dark" to="/pengenalan">
        //                 Pengenalan
        //             </Link>
        //             </li>
        //             <li className="nav-item">
        //             <Link className="nav-link text-dark" to="/semakan">
        //                 Semakan / Permohonan
        //             </Link>
        //             </li>
        //             <li className="nav-item">
        //             <Link className="nav-link text-dark" to="/faq">
        //                 Soalan Lazim
        //             </Link>
        //             </li>
        //             <li className="nav-item">
        //             <Link className="nav-link text-dark" to="/contact">
        //                 Contact
        //             </Link>
        //             </li>

        //             <li className="nav-item ms-lg-3">
        //             <Link className="btn btn-primary px-4 rounded-pill" to="/daftar">
        //                 Daftar
        //             </Link>
        //             </li>
        //         </ul>
        //         </div>
        //     </nav>
        // </header>


        // ####################################################


         // <header className="shadow-sm  sticky-top">
        //     <nav className="navbar  navbar-expand-lg navbar-light bg-white  py-3">
        //             <div className="container">
        //                 <a className="navbar-brand fw-bold fs-4 text-primary" href="#">
        //                     Khairat Negeri Kelantan
        //                 </a>
        //                 <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
        //                     <li className="nav-item">
        //                         <a className="nav-link active fw-semibold" href="#">Utama</a>
        //                     </li>
        //                     <li className="nav-item">
        //                          <a className="nav-link" href="#">Pengenalan</a>
        //                     </li>
        //                     <li className="nav-item">
        //                          <a className="nav-link" href="#">Semakan / Permohonan</a>
        //                     </li>
        //                     <li className="nav-item">
        //                          <a className="nav-link" href="#">Soalan Lazim</a>
        //                     </li>
        //                     <li className="nav-item">
        //                          <a className="nav-link" href="#">Hubungi</a>
        //                     </li>

                             
        //                     <li className="nav-item ms-lg-3">
        //                         <a className="btn btn-primary px-4 rounded-pill" href="#">
        //                             Daftar
        //                         </a>
        //                     </li>
        //                 </ul> 
        //             </div>
        //     </nav>
        // </header>



        // ########################################################


        // <header className="shadow-sm  sticky-top">
        //     <nav className="navbar  navbar-expand-lg navbar-light bg-white  py-3">
        //             <div className="container">
        //                 <a className="navbar-brand fw-bold fs-4 text-primary" href="#">
        //                     Khairat Negeri Kelantan
        //                 </a>
        //                 <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
        //                     <li className="nav-item"> 
        //                          <Link to="/" className="nav-link-black">Utama</Link>
        //                     </li>
        //                     <li className="nav-item"> 
        //                          <Link to="/pengenalan" className="nav-link-black">Pengenalan</Link>
        //                     </li>
        //                     <li className="nav-item"> 
        //                          <Link to="/semakan" className="nav-link-black">Semakan / Permohonan</Link>
        //                     </li>
        //                     <li className="nav-item">
        //                          <Link to="/faq" className="nav-link-black">Soalan Lazim</Link>
        //                     </li>
        //                     <li className="nav-item">
        //                          <Link to="/hubungi" className="nav-link-black">Hubungi</Link>
        //                     </li>

                             
        //                     <li className="nav-item ms-lg-3">
        //                         <a className="btn btn-primary px-4 rounded-pill" href="#">
        //                             Daftar
        //                         </a>
        //                     </li>
        //                 </ul> 
        //             </div> 
        //     </nav>
            
        // </header>

          
    );
}


export default Header