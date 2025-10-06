import React from "react";
function Hero() {
  return (
    <>
      <div className="container">
        <div className="row p-5 mb-5">
          <h1 className="fs-2 text-center">
            Adaptive Learning Meets Emotional Intelligence.
          </h1>
        </div>

        <div
          className="row p-5 mb-5 border-top text-muted fs-6"
          style={{ lineHeight: "1.5" }}
        >
          <div className="col-6 p-6">
            <p>
              StudyCreate is an innovative platform that blends Artificial
              Intelligence (AI), Machine Learning (ML), and the MERN stack to
              create a smarter, more human-centered learning experience. It acts
              as both a study tracker and an emotion-aware learning system,
              designed to help students learn efficiently and stay emotionally
              balanced while studying.
            </p>
    
          </div>
          <div className="col-6 p-6">
            <p>
              Through intelligent algorithms, StudyCreate analyzes user
              performance, engagement patterns, and emotional responses to
              personalize study recommendations, track progress, and provide
              real-time feedback. By understanding how students feel and learn,
              StudyCreate bridges the gap between technology and human emotion —
              making education adaptive, empathetic, and effective.
            </p>
            
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
