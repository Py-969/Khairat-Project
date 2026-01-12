import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function Contact() {

  const position = [3.191472, 101.626556];

  useEffect(() => {
     
    if (window.AOS) {
      window.AOS.init({
        duration: 800, 
        easing: "ease-in-out",
        once: true,  
      });
    }
  }, []);
  // const items = Array.from({ length: 8 }); // 8 boxes
  return( 
        <section> 



           <div className="container-fluid bg-warning mb-5">
              <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight:"200px"}}>
                <h3 className="display-3 fw-bold text-black">Contact Us</h3>
              </div> 
           </div>

          <div className="container-fluid">
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      <div style={{padding:"10px"}}>
                        <h3 className="fw-bold">Our Office</h3>
                        <div className="mb-4">
                            <div className="contact-country">
                              Malaysia
                            </div>
                        </div>

                        <div className="container"> 
                          <div className="row">
                            <div className="col-md-6" style={{minHeight:"400px"}}>
                                
{/* test */}
                              <h4 class="fw-bold mb-4 text-DARK">SAUFIE'S PROJECT</h4>

                                <p class="mb-3 fs-6 d-inline-flex">
                                  <i class="fa-regular fa-compass me-2"></i>
                                  <span>Menara Menjalara, Kepong, Bandar Menjalara, 52200 Kuala Lumpur, Federal Territory of Kuala Lumpur</span>
                                </p>
 
                                <p class="mb-4 fs-6">
                                  <i class="fa-solid fa-phone"></i>
                                  +6011-70158327
                                </p>

                                {/* <p class="mb-4 fs-6">
                                  <i class="bi bi-printer-fill me-2 text-primary"></i>
                                  +603 2241 1616
                                </p> */}
                                  <div className="container">
                                    <div class="row g-3"> 
                                      <div class="col-md-6">
                                        <div class="p-3 border rounded bg-light h-100 d-flex flex-column justify-content-center">
                                          <h6 class="fw-semibold text-secondary mb-2">ENQUIRY FOR OUR SERVICE</h6>
                                          <a href="mailto:r4zor8080@gmail.com" class="text-decoration-none fw-bold text-primary">r4zor8080@gmail.com</a>
                                        </div>
                                      </div>
                                      <div class="col-md-6">
                                        <div class="p-3 border rounded bg-light h-100 d-flex flex-column justify-content-center">
                                          <h6 class="fw-semibold text-secondary mb-2">ENQUIRY FOR ANYTHING</h6>
                                          <a href="mailto:r4zor8080@gmail.com" class="text-decoration-none fw-bold text-primary">r4zor8080@gmail.com<data value=""></data></a>
                                        </div>
                                      </div>
                                      {/* <div class="col-md-6 col-lg-3">
                                        <div class="p-3 border rounded bg-light h-100 d-flex flex-column justify-content-center">
                                          <h6 class="fw-semibold text-secondary mb-2">ENQUIRY FOR INVESTOR RELATIONS</h6>
                                          <a href="mailto:ir@n2nconnect.com" class="text-decoration-none fw-bold text-primary">ir@n2nconnect.com</a>
                                        </div>
                                      </div>
                                      <div class="col-md-6 col-lg-3">
                                        <div class="p-3 border rounded bg-light h-100 d-flex flex-column justify-content-center">
                                          <h6 class="fw-semibold text-secondary mb-2">GENERAL ENQUIRY</h6>
                                          <a href="mailto:n2n_admin@n2nconnect.com" class="text-decoration-none fw-bold text-primary">n2n_admin@n2nconnect.com</a>
                                        </div>
                                      </div> */}
                                    </div>
                                  </div>
                               
{/* endtest */}

                            </div>
                            <div className="col-md-6">
                              <MapContainer
                                  center={position}
                                  zoom={17}
                                  style={{ height: "400px", width: "100%" }}
                                >
                                  <TileLayer
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    attribution="&copy; OpenStreetMap contributors"
                                  />
                                  <Marker position={position}>
                                    <Popup>
                                      We are here 📍
                                    </Popup>
                                  </Marker>
                              </MapContainer>
                            </div> 
                          </div>
                        </div>
                         

                               
                      </div>
                    </div>
                  </div>
                </div>
          </div>


          

            <div className="container" style={{display:"flex", gap:"50px"}}> 
                <a href="#" className="def-button mrt10">Contact us</a> 
            </div>
            
           
            <div className="row">
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="0">Hi</div>
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="150">Hi</div>
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="300">Hi</div>
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="450">Hi</div>
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="600">Hi</div>
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="750">Hi</div>
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="900">Hi</div>
                <div className="col-md-3 col-sm-6 col-6 home-icon-old" data-aos="fade-up" data-aos-delay="1050">Hi</div>
            </div>
            

 

        </section> 
  ); 
}

export default Contact;

const styles = {
  place:{
    width: '100',
    backgroundColor: '#171C8E',
    margin:'15px 0',
    padding: '10px 20px', 
    color: '#ffffff',
    fontWeight: '#ffffff'
  } 
}