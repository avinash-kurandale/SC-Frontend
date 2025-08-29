import React from 'react';
import { Link } from 'react-router-dom';
import FooterLine from "../FooterLine"; 

function Hero() {
    return (  
        <div className='container p-10'>
            <div className='row text-center'>
                <img src="/media/images/homeHero.png" alt="Home Hero" style={{height: "100%" , width:"100%" , objectFit: "cover" , borderRadius:"12px"}} className='b-1' />
                <h1 className='mt=5'>StudyCrate</h1>
                <p>
                   Modern platform for adaptive learning.
                   Learn smarter, not harder.
                   Flat 0 cost for materials, and personalized learning powered by ML.
                </p>
               <Link to="/Signup" className="p-2 btn btn-primary fs-5" style={{ width: "20%", margin: "0 auto" }}>
                Signup Now
                </Link>
            </div>
            <FooterLine />
        </div>
    );
}

export default Hero;