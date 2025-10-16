import React, { useState, useEffect } from "react";
import "./ResponsiveStudentInfo.css";

const ResponsiveStudentInfo = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "Renuka Raya",
    roll: "2400031751",
    course: "B.Tech - CSE (AI & ML)",
    year: "2nd Year",
  };

  return (
    <div className={`student-info ${isMobile ? "mobile" : "desktop"}`}>
      <div className="student-card">
        <img
          src="https://via.placeholder.com/100"
          alt="student"
          className="student-image"
        />
        <div className="student-details">
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Roll No:</strong> {student.roll}</p>
          <p><strong>Course:</strong> {student.course}</p>
          <p><strong>Year:</strong> {student.year}</p>
        </div>
      </div>
    </div>
  );
};

export default ResponsiveStudentInfo;
