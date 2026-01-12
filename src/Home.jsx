import MovingText from "./MovingText";
import { texts } from "./texts";

function Home() {
  return(
<div>
        <section
            className="container-fluid bg-warning py-5 px-0"
            style={{ marginBottom: "90px" }}>  
            <div className="container">
                <div className="row">
 
                    <div className="col-md-6 d-flex flex-column align-items-center">
                        <div className="p-3 display-10 text-uppercase mb-1 text-black text-center text-lg-left">
                            <h1>Khairat Darul Naim</h1>
                            <h6>Selamat datang ke Website Saya</h6>
                            <button className="bg-dark text-white mt-3">
                            Mohon Sekarang
                            </button>
                        </div>
                    </div>

                    {/* <div className="col-md-6">
                        <div className="p-3 text-center text-lg-left">
                            <h1 className="mb-2">Khairat Darul Naim</h1>
                            <h6 className="mb-3">Selamat datang ke Website Saya</h6>
                            <button className="bg-dark text-white">Mohon Sekarang</button>
                        </div>
                    </div> */}
 
                    <div className="col-lg-6  col-md-6 px-0 text-center">
                        <img class="img-fluid mt-5 mt-lg-0 rounded shadow border border-light shadow-lg border-primary" src="/kelate.jpg" alt=""></img>
                    </div>
                </div>
            </div> 
        </section>

        <section>
          <div className="container-fluid">
              <div className="container">
                  <div className="row align-items-center">
                      <div className="col-lg-6"> 
                          <h1 className="display-4 fw-bold text-uppercase mb-4">Pengenalan</h1>
                          <img src="/newpic.png"></img>
                          <h5 className="py-4" style={{ color: '#555' }}>
                              Khairat Kelantan(KE) merupakan program Kampung Pauh yang 
                              diwujudkan bagi meringankan beban keluarga apabila berlaku kematian, dengan 
                              menyediakan bantuan khairat kepada penduduk <b>Kampung Pauh</b> berusia 
                              50 tahun ke atas dan golongan OKU yang berdaftar sebagai pengundi serta menetap 
                              di Kelantan
                          </h5>
                      </div>
                      <div className="col-lg-6">
                            <img className="img-fluid" src="/wargaemas3.jpg"></img>
                      </div>
                  </div>
              </div>

          </div>
        </section>

        <div>
          <section>
                <div className="container-fluid py-5"> 
                        <div className="container pt-5 pb-3">
                            <div className="row">
            
                                <div className="col-lg-3">
                                    <div className="items-avail rounded p-5 mb-4 text-center"> 
                                        <a href="#">KHIDMAT SAUFIE</a>
                                    </div>
                                </div>
                                <div className="col-lg-3">
                                    <div className="items-avail rounded p-5 mb-4 text-center">
                                        <a href="#">KHIDMAT SAUFIE</a>
                                    </div>
                                </div>
                                <div className="col-lg-3">
                                    <div className="items-avail rounded p-5 mb-4 text-center">
                                        <a href="#">KHIDMAT SAUFIE</a>
                                    </div>
                                </div>
                                <div className="col-lg-3">
                                    <div className="items-avail rounded p-5 mb-4 text-center">
                                        <a href="#">KHIDMAT SAUFIE</a>
                                    </div>
                                </div> 
                            </div>

                        </div> 
                </div>
            </section>
        </div>


        <section class="numbers-highlights-cover numbers-section-padding">  
            <div className="container-fluid">
                <div class="white-txt partner-text-cover">
                    <h2 className="fw-bold">OUT MONTHLY STATISTICS</h2>
                </div>
                <div className="row  numbers">
                  <div className="col-sm-3">
                    <div className="number-item">
                      <h2 style={{display:"inline-block"}}><span className="fw-bold">3</span>+</h2>
                      <span style={{display:"inline-block"}} className="fw-bold">Million</span>
                      <h6>ORDERS SUBMITTED</h6>
                    </div>
                  </div>
                  <div className="col-sm-3">
                    <div className="number-item">
                      <h2 style={{display:"inline-block"}}><span className="value">3</span>+</h2>
                      <span style={{display:"inline-block"}}>Million</span>
                      <h6>ORDERS SUBMITTED</h6>
                    </div>
                  </div>
                  <div className="col-sm-3">
                    <div className="number-item">
                      <h2 style={{display:"inline-block"}}><span className="value">3</span>+</h2>
                      <span style={{display:"inline-block"}}>Million</span>
                      <h6>ORDERS SUBMITTED</h6>
                    </div>
                  </div>
                  <div className="col-sm-3">
                    <div className="number-item">
                      <h2 style={{display:"inline-block"}}><span className="value">3</span>+</h2>
                      <span style={{display:"inline-block"}}>Million</span>
                      <h6>ORDERS SUBMITTED</h6>
                    </div>
                  </div>
                </div>
            </div>  
            
        </section>
</div>
    
   
  ); 
}

export default Home;
