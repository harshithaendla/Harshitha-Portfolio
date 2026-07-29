import "./Projects.css";
import ProjectCard from "./ProjectCard";

import weather from "../../assets/weather-app.avif";
import travel from "../../assets/travelexplorer.jpg";
import attendance from "../../assets/attendance.png";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Weather App",
      image: weather,
      description: "Real-time weather dashboard using OpenWeather API.",
      tech: ["React", "API"],
      demo: "#",
      github: "#",
    },
    {
      id: 2,
      title: "Travel Explorer",
      image: travel,
      description:
        "A travel website featuring destinations, tour packages and gallery.",
      tech: ["React", "API"],
      demo: "#",
      github: "#",
    },
    {
      id: 3,
      title: "Student Attendance Portal",
      image: attendance,
      description:
        "A website to display student attendance records and class details.",
      tech: ["React", "API"],
      demo: "#",
      github: "#",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;