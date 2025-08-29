import React from 'react';
import { Link } from 'react-router-dom';
import FooterLine from './FooterLine';

function OpenAccount() {
    return ( 
        <div className='container p-5'>
            <div className='row text-center'>
               
                <h1 className='mt=5'>StudyCrate</h1>
                <p>
                    Modern platform for adaptive learning.
                    Flat 0 cost for materials, and personalized learning powered by ML.
                </p>
                <Link to="/Signup" className="p-2 btn btn-primary fs-5" style={{ width: "20%", margin: "0 auto" }}>
                Sign up now
                </Link>
            </div>
            <FooterLine />
        </div>
     );
}

export default OpenAccount;


