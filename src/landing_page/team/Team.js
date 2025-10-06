import React from 'react';
function Team() {
    return (
      <>
        <div className="container">
          <div className="row p-3 mb-2">
            <h1 className="fs-2 text-center">Meet the StudyCreate Team</h1>
          </div>

          <div
            className="row p-5 mb-5 border-top text-muted fs-6"
            style={{ lineHeight: "1.5" }}
          >
            <div className="col-3 ">
              
                <img src="media/images/adityag.jpg" style={{ borderRadius: "80%", width: "50%" }} />
                <h4 className="mt-2">Aditya Gadilkar</h4>
                <h6>Role: MERN developer</h6>

        
            </div>
            <div className="col-3 ">
                
                <img src="media/images/avinash.jpg" style={{ borderRadius: "80%", width: "60%" }} />
                <h4 className="mt-2">Avinash Kurandale</h4>
                <h6>Role: MERN developer</h6>


            </div>
            <div className="col-3 ">
                

                <img src="media/images/aditya.jpg" style={{ borderRadius: "80%", width: "50%" }} />
                <h4 className="mt-2">Aditya Yadav</h4>
                <h6>Role: Al Ml Developer</h6>


            </div>
            <div className="col-3 ">
              
                <img src="media/images/shree.jpg" style={{ borderRadius: "80%", width: "50%" }} />
                <h4 className="mt-2">Sreeparvati Nambiar</h4>
                <h6>Role: Al Ml Developer</h6>


            </div>
          </div>
        </div>
      </>
    );
        
}

export default Team;