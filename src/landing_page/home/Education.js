import React from "react";
import FooterLine from "../FooterLine";

function Education() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row ">
        <div className="col-6 p-5">
          <img src="media/images/education.png" alt="home education" />
        </div>
        <div className="col-6  mb-5 mt-5  p-3">
          <div className="row  ">
            <h1>Free and open learning education</h1>

            <div className="mt-5">
              <p className="text-muted">
                Varsity, the largest online learning hub covering everything from the basics to advanced subjects.
              </p>

              <a href="#" style={{ textDecoration: "none" }}>
                Versity{" "}
                <i
                  className="fa-solid fa-arrow-right"
                  style={{ color: "#74C0FC" }}
                ></i>
              </a>
            </div>
            <div className="mt-5">
              <p className="text-muted">
                StudyCrate Q&A, the most active student and mentor community for all your learning and career-related queries.
              </p>

              <a href="#" style={{ textDecoration: "none" }}>
                StudyCrate Q&A{" "}
                <i
                  className="fa-solid fa-arrow-right"
                  style={{ color: "#74C0FC", width: "90%" }}
                ></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <FooterLine />
    </div>
  );
}

export default Education;
