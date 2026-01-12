import MovingText from "./MovingText";   

function SoalanLazim(){
  const images = [
    "leaves.jpg",
    "bg.jpg",
    "bluebg.jpg",
    "kelate.jpg"
  ];

  const height = "100px"; 
    return(
        <section>
            <div className="container-fluid py-5 px-5" style={{backgroundColor:"#f1f1f2"}}> 
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <h1>
                                Welcome to my project
                            </h1>   
                            <MovingText 
                                texts={["Hello world", "I like coding", "Welcome to my website"]} 
                                speed={80} 
                                pause={1000} 
                            />
                        </div>
                        <div className="col-md-6">
                            <div className="image-marquee-container">
                                <div className="image-marquee-track">
                                    {images.map((src, index) => (
                                    <img key={index} src={src} alt={`img-${index}`} className="marquee-image mx-3" style={{ height }} />
                                    ))}
                                    {images.map((src, index) => (
                                    <img key={index + images.length} src={src} alt={`img-dup-${index}`} className="marquee-image mx-3" style={{ height }} />
                                    ))}
                                </div>
                            </div>
                            
                        </div> 
                    </div>
                </div>
                
                
            </div>
            

            <div className="container-fluid">
                <div className="container py-5 d-flex justify-content-center align-items-center">
                        <div className="row text-center g-2"> 
                            <h5 className="text-secondary">FAQ</h5>
                            <h1>Frequently Asked Questions</h1>
                            <h5 className="text-secondary">
                                Have a question about the project? I will be answering them!
                            </h5> 

                            {/* Accordion-Start */}
                            <div className="accordion" id="accordionExample">

                                {/* Accordion Item 1 */}
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingOne">
                                    <button
                                        className="accordion-button collapsed   "
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapseOne"
                                    >
                                        What is this website?
                                    </button>
                                    </h2>
                                    <div
                                    id="collapseOne"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                    >
                                    <div className="accordion-body">
                                        This website mainly for learning React and ASP.NET Core but potentially to be made a commercial website.
                                    </div>
                                    </div>
                                </div>

                                {/* Accordion Item 2 */}
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingTwo">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapseTwo"
                                    >
                                        Who is this website for?
                                    </button>
                                    </h2>
                                    <div
                                    id="collapseTwo"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                    >
                                    <div className="accordion-body">
                                        This site is designed for a relatives of mine, he asked me to build a Khairat for Kelantan, and i thought it was a good chance
                                        to learn React because before I was working with Blazor Server App in my previous role as Programmer.
                                    </div>
                                    </div>
                                </div>

                                {/* Accordion Item 3 */}
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingThree">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapseThree"
                                    >
                                        About the creator
                                    </button>
                                    </h2>
                                    <div
                                    id="collapseThree"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                    >
                                    <div className="accordion-body">
                                        This website was created by me, with the help of AI, and I took some ideas from other websites as well (Khairat Selangor, N2N, etc). 
                                        My name is <strong>Saufie Amir</strong>. I built it for a relative of mine and for learning purpose.
                                        Looking forward for a <strong>Software Developer</strong> Role!.
                                    </div>
                                    </div>
                                </div>

                            </div>
                            {/* Accordion-End */}

                        </div>
                </div> 
            </div>

            {/* <MovingText text="Welcome to my website" speed={80}/> */}
            {/* <MovingText text={texts} speed={100}/> */}
            

        </section>
        
    );
}


export default SoalanLazim