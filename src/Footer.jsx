import React from 'react';
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css'; // We'll add custom CSS for gradient and hover

function Footer(){
    return(

    <footer className="footer-animated text-light py-4 mt-auto">
      <div className="container">
        <div className="row">

          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3">About Us</h5>
            <p>
              We build Khairat Kelantan to ease the people of Kelantan that lost their beloved people
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none link-hover">Home</a></li>
              <li><a href="/about" className="text-light text-decoration-none link-hover">About</a></li>
              <li><a href="/services" className="text-light text-decoration-none link-hover">Services</a></li>
              <li><a href="/contact" className="text-light text-decoration-none link-hover">Contact</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3">Contact</h5>
            <p>Email: r4zor8080@gmail.com</p>
            <p>Phone: +60 (11) 70158327</p>
            <div className="d-flex gap-3 mt-2">
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaLinkedinIn /></a>
            </div>
          </div>

        </div>

        <hr className="bg-light" />

        <p className="text-center mb-0">&copy; {new Date().getFullYear()} Khairat Kelantan. All rights reserved.</p>
      </div>
    </footer>



    //     <footer className="bg-dark text-light py-4 mt-auto">
    //   <div className="container">
    //     <div className="row">
    //       {/* About Section */}
    //       <div className="col-md-4 mb-3">
    //         <h5>About Us</h5>
    //         <p>
    //           We create awesome websites and apps. Connect with us for amazing projects!
    //         </p>
    //       </div>

    //       {/* Links Section */}
    //       <div className="col-md-4 mb-3">
    //         <h5>Quick Links</h5>
    //         <ul className="list-unstyled">
    //           <li><a href="/" className="text-light text-decoration-none">Home</a></li>
    //           <li><a href="/about" className="text-light text-decoration-none">About</a></li>
    //           <li><a href="/services" className="text-light text-decoration-none">Services</a></li>
    //           <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
    //         </ul>
    //       </div>

    //       {/* Contact Section */}
    //       <div className="col-md-4 mb-3">
    //         <h5>Contact</h5>
    //         <p>Email: info@example.com</p>
    //         <p>Phone: +1 (555) 123-4567</p>
    //         <div>
    //           <a href="#" className="text-light me-2">🐦</a>
    //           <a href="#" className="text-light me-2">📘</a>
    //           <a href="#" className="text-light">📸</a>
    //         </div>
    //       </div>
    //     </div>

    //     <hr className="bg-light" />

    //     <p className="text-center mb-0">&copy; {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
    //   </div>
    // </footer>


        // <footer>
        //         <div className="container-fluid bg-dark text-white-50 py-5 px-sm-3 px-md-5" style={{marginTop:"90px"}}>
        //             <div className="row pt-5">
        //                 <div className="col-lg-3 col-md-6 mb-5">
        //                     <a href="#" className="navbar-brand">
        //                         <img src="/newpic.png" alt width="100" className="img-fluid mt-5 mt-lg-0 rounded"></img>
        //                     </a>
        //                 </div>
        //                 <div className="col-lg-4 col-md-6 mb-5">
        //                     <h4 className="text-uppercase text-white mb-4">hubungi</h4>
        //                     <p>
        //                         <i className="fa fa-map-marker-alt text-white mr-2">Lot 1305, Jalan PCB, 15350 Kota Bharu, Kelantan</i>
        //                     </p>
        //                     <p>
        //                         <i className="text-white mr-2">
        //                             +6012345679
        //                         </i>
        //                     </p>
        //                     <p>
        //                         <i className="text-white mr-2">
        //                             example@no-reply.com
        //                         </i>
        //                     </p>
        //                 </div>
        //                 <div className="col-lg-2 col-md-6 mb-5">
        //                       <h4 className="text-uppercase text-white mb-4">pautan lain</h4>
        //                       <div className="d-flex flex-column justify-content-start">
        //                         <a className="text-white-50 mb-2" href="#">
        //                             <i className="text-white mr-2">Utama</i>
        //                         </a>
        //                         <a className="text-white-50 mb-2" href="#">
        //                             <i className="text-white mr-2">Pengenalan</i>
        //                         </a>
        //                         <a className="text-white-50 mb-2" href="#">
        //                             <i className="text-white mr-2">Semakan/Permohonan</i>
        //                         </a>
        //                         <a className="text-white-50 mb-2" href="#">
        //                             <i className="text-white mr-2">Soalan Lazim (FAQ)</i>
        //                         </a>
        //                         <a className="text-white-50 mb-2" href="#">
        //                             <i className="text-white mr-2">Hubungi</i>
        //                         </a>
        //                         <a className="text-white-50 mb-2" href="#">
        //                             <i className="text-white mr-2">Log Masuk Admin</i>
        //                         </a>
        //                       </div>
        //                 </div>
        //                 <div className="col-lg-3 col-md-6 mb-5">
        //                     <h4 className="text-uppercase text-white mb-4">Ikuti kami</h4>
        //                     <div className="d-flex justify-content-start">
        //                         <a className="btn btn-lg btn-primary btn-lg-square mr-2">
        //                             <i className="fab fa-twitter"></i>
        //                         </a>
        //                         <a className="btn btn-lg btn-primary btn-lg-square mr-2">
        //                             <i className="fab fa-twitter"></i>
        //                         </a>
        //                         <a className="btn btn-lg btn-primary btn-lg-square mr-2">
        //                             <i className="fab fa-twitter"></i>
        //                         </a>
        //                         <a className="btn btn-lg btn-primary btn-lg-square mr-2">
        //                             <i className="fab fa-twitter"></i>
        //                         </a>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        // </footer>
    );
}


export default Footer