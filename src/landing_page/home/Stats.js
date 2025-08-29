import React from 'react';
import FooterLine from "../FooterLine"; 

function Stats() {
    return ( 
        <div className='container mt-5 mb-5' >
            <div className='row'>
                <div className='col-6 row-6 p-3'>
                        <div className='mt-5 mb-5 '>
                            <div>
                                <h1 className='fs-1 mb-5'>The StudyCrate Advantage</h1>

                                <h3 className='fs-4'>Personalized learning path</h3>
                                <p className='text-muted'>Every learner is unique. Get recommendations and content tailored to your goals, level, and progress.
                                </p>

                                <h3 className='fs-4'>Practice that works</h3>
                                <p className='text-muted'>
                                    Regular quizzes, coding exercises, and instant feedback help you master concepts the right way.
                                </p>
                                <h3 className='fs-4'>Always improving</h3>
                                <p className='text-muted'>
                                    We listen to your feedback and constantly upgrade our platform so you always learn with the best tools.
                                </p>
                                <h3 className='fs-4'>Learn anytime, anywhere</h3>
                                <p className='text-muted'>
                                    With mobile-friendly design and offline access, your learning never stops — whether you’re at home or on the go.
                                </p>


                            </div>
                        </div>
                </div>
                <div className='col-6 row-6 p-5'>
                    <img src='media\images\ecosystem.png'  alt='ecosystem img' style={{width:"90%"}}></img>
                </div>
            </div>
            <FooterLine />
        </div>
     );
}

export default Stats;