import React from 'react';
import FooterLine from "../FooterLine"; 

function Awards() {
    return (  
        <div className='container mt-5 mb-5'>
            <div className='row '>
                <div className='col-6 p-5'>
                    <img src='media/images/features.png' alt='home Award' style={{ maxWidth: "100%", height: "auto", objectFit: "contain" }}  />
                    
                </div>
                <div className='col-6  mb-5 text-center p-5'>
                    <h1>Why Learners Choose StudyCrate</h1>
                    <br />
                    <p className='mb=5 mt-3'>That’s why thousands of learners trust StudyCrate for their education journey.
                    With AI-powered adaptive learning, personalized study materials, and 0-cost resources,
                    we help students learn smarter, faster, and more effectively.</p>
                    <br />
                    <br />

                    <div className='row mb-4 '>
                        <div className='col-6'>
                            <ul>
                                <li>Free Learning Materials</li>
                                <br />
                                <li>Fast & Adaptive Lessons</li>
                                <br />
                                <li>Real-time Progress Tracking</li>
                                <br />
                                
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>Secure & Reliable Platform</li>
                                <br />
                                <li>User-Friendly Interface</li>
                                <br />
                                <li>Instant Mentor Support</li>
                                <br />
                            </ul>

                        </div>
                        
                    </div>    

                    
                    <img src='media/images/pressLogos.png' alt='press icons' style={{width:"90%"}}/> 
                    

                </div>
            </div>
            <FooterLine />
        </div>
    );
}

export default Awards;