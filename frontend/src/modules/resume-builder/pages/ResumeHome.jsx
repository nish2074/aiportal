import React from "react";
import { useNavigate } from "react-router-dom";

function ResumeHome() {

  const navigate = useNavigate();

  return (

    <div style={{ padding: "40px" }}>

      <h1>AI Resume Builder</h1>

      <button
        onClick={() => navigate("/builder")}
        style={{
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Build Resume
      </button>

    </div>

  );

}

export default ResumeHome;