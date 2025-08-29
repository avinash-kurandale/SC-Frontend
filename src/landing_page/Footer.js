import React from "react";

function Footer() {
  return (
    <footer className="" style={{ backgroundColor: "#e9ecef	" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <div className="">
              <img
                src="media\images\logo.jpg"
                style={{ width: "50%" }}
                alt="logo"
              />
              <p className="text-muted fs-15">
                @ 2025-2026, Team Study Crate. All rights reserved.
              </p>
              <ul class="d-flex list-unstyled gap-3 fa-2x">
                <li>
                  <i class="fa-brands fa-instagram"></i>
                </li>
                <li>
                  <i class="fa-brands fa-telegram"></i>
                </li>
                <li>
                  <i class="fa-brands fa-whatsapp"></i>
                </li>
                <li>
                  <i class="fa-brands fa-facebook"></i>
                </li>
              </ul>
            </div>
          </div>
          <div className="col foot-a ">
            <p>About StudyCrate</p>
            <a href=" ">Project Overview</a> <br />
            <a href=" ">Team Meamber</a> <br />
            <a href=" ">Reserch Paper / Report</a>
            <br />
            
          </div>
          <div className="col foot-a ">
            <p>Community</p>
            <a href=" ">GitHub</a> <br />
            <a href=" ">Linkedin</a> <br />
            <a href=" ">Contact Us</a> <br />
          
          </div>
          <div className="col foot-a ">
            <p>Support</p>
            <a href=""> Report Problem</a> <br />
            <a href=""> FAQs</a> <br />
            <a href=""> Report a Problem</a> <br />
          </div>
        </div>
        <div className="row">
          <div className="mt-5 fs-10 text-muted">
            <p>
              StudyCrate is an innovative adaptive learning platform developed
              as part of a final year engineering project. The platform
              leverages the power of machine learning to transform the way
              students learn by offering personalized study paths tailored to
              each individual’s strengths, weaknesses, and pace of learning.
              Unlike traditional learning systems that follow a
              one-size-fits-all approach, StudyCrate intelligently adapts
              content and assessments to provide a more focused, efficient, and
              engaging study experience.
            </p>
            <p>
              At the core of StudyCrate lies a recommendation engine powered by
              machine learning models. These models analyze user activity, test
              performance, and study behavior to predict areas where improvement
              is needed and to suggest targeted resources such as notes,
              quizzes, and practice tests. By doing so, the platform ensures
              that students spend their time more effectively, focusing on
              concepts that require attention rather than revisiting what they
              already know
            </p>
            <p>
              All content, data, and features are intended for academic
              demonstration purposes only. StudyCrate represents a vision of how
              personalized education can be scaled using technology, ensuring
              that no student is left behind in the learning journey.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
