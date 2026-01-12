// import React from "react";

// function Pengenalan(){

//     return(
//         <section>
//             <div className="container-fluid bg-warning  mb-5"> 
//                 <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight:"200px"}}>
//                     <h3 className="display-3 fw-bold font-weight-bold text-black">PENGENALAN</h3>
//                 </div>
//             </div>


                
//             <div className="container-fluid  py-5 mb-5">
//                 <div className="container">
//                     <div className="row align-items-center">
//                         <div className="col-lg-6">
//                             <img src="/kelate.jpg" className="img-fluid rounded" alt="responsive image"/>
//                         </div>
//                         <div className="col-lg-6">
//                             <div className="row gap-1 justify-content-center text-center">
//                                 <img src="logoreal.png" className="img-fluid rounded w-50"/>
//                                 <p>This is my project made in react, going forward to learn more about react. This is my new year's new year new me
//                                     . So basically next i am going to implement the backend using ASP.Net Core and the payment systems. So stay tuned!. <strong>I hope that I can become successful Software Engineer</strong>
//                                 </p>
//                             </div>
//                         </div>
//                         <div>
//                             <br/>
//                             <center>
//                                 <div className="container-fluid bg-primary mb-5">
//                                     <h3>Maklumat Khairat Kelantan</h3>
//                                 </div>
//                             </center> 
//                         </div>
//                     </div>
//                 </div>
//             </div> 


//             <h1>Hello</h1>

//             <div className="container-fluid py-5 mb-5">
//                 <div className="container py-5">
//                     <p className="bg-warning fw-bold">Maklumat Khairat Kelantan</p>
//                 </div>
//             </div>
            
//         </section>
//     );
// }


// export default Pengenalan




import React from "react";

function Pengenalan() {
    return (
        <section>
            <div className="container-fluid bg-warning mb-5">
                <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "200px" }}>
                    <h3 className="display-3 fw-bold text-black">PENGENALAN</h3>
                </div>
            </div>

             
            <div className="container-fluid">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <img
                                src="/kelate.jpg"
                                className="img-fluid rounded"
                                alt="Kelantan"
                            />
                        </div>

                        <div className="col-lg-6">
                            <div className="row gap-1 justify-content-center text-center">
                                <img
                                    src="logoreal.png"
                                    className="img-fluid rounded w-50"
                                    alt="Logo"
                                />
                                <p>
                                    This is my project made in React, going forward to learn more about React.
                                    I plan to implement the backend using ASP.Net Core and payment systems.
                                    <strong> Looking forward to become a part of your team!</strong>
                                </p>
                            </div>
                        </div>

                        <div className="text-center mt-4">
                            <div className="container-fluid bg-primary mb-5">
                                <h3>Maklumat Khairat Kelantan</h3> 
                            </div>
                            <div className="container text-start">
                                <p>
                                    This is a project I made for my Uncle, because he requested that I made a website for a Khairat where people
                                    can <strong>contribute money</strong> for the needs especially in <strong>Kampung Pauh, Kelantan</strong>
                                </p> 
                               <p>
                                    The user that wants to contribute may register first and they can make payments using <strong>BILLPLZ(coming soon)</strong>
                                </p>

                                <p>The design of the website I took from many resources, so I wont take credit for myself. One of the websites that
                                    I take inspiration is from <strong>Khairat Darul Selangor</strong>
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default Pengenalan;
