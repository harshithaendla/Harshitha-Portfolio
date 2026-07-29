import "./About.css";
import profile from "../../assets/my-photo.jpeg";

function About() {
  return (
    <section id="about" className="about-section">
      <h2>About Me</h2>

      <div className="about-container">
        <img
          src={profile}
          alt="Harshitha"
          className="profile-image"
        />

        <div className="about-content">
          <h3>Harshitha</h3>

          <p>
            I am a passionate web developer from Bengaluru who enjoys building
            responsive and user-friendly websites. I love learning new
            technologies and creating modern web applications.
          </p>

          <p>
            Currently, I am improving my skills in HTML, CSS, JavaScript,
            React, and frontend development while working on personal projects.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;