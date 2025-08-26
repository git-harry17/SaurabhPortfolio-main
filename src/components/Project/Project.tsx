import { Container } from "./styles";
import githubIcon from "../../assets/github.svg"
import externalLink from "../../assets/external-link.svg"
import ScrollAnimation from "react-animate-on-scroll";

export function Project() {
  return (
    <Container id="project">
      <h2>My Projects</h2>
      <div className="projects">

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/git-harry17/Leafy.git" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Leafy</h3>
              <p>
                I developed Leafy, a full-stack blogging platform built entirely with JavaScript across the frontend and backend. The backend was powered by Node.js and Express.js, where I created RESTful APIs for blog post and user management, while the frontend was designed in React.js with modern CSS3 and Tailwind for responsive styling and smooth animations. I emphasized UI/UX best practices by ensuring clear navigation, readable typography, and accessible interactions. Additionally, I integrated Firebase Authentication for secure Google sign-in and used MongoDB for efficient CRUD operations and scalable data management.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>React.js</li>
                <li>Express.js</li>
                <li>Node.js</li>
                <li>REST API</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/git-harry17/Gesture-controled-volume-button.git" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Hand Tracker Module</h3>
              <p>
                I implemented a real-time hand tracking system using OpenCV and MediaPipe to detect 21 hand landmarks and recognize gestures based on the distance between the thumb and index finger. The gesture distance, measured between 50–300 pixels, was mapped to system volume levels using Pycaw in the range of -60 dB to 0 dB. This project resulted in a hands-free interface that enables intuitive volume control for smart home and media systems.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                {/* <li>React.js</li>
                <li>Express.js</li>
                <li>MongoDB</li>
                <li>Node.js</li>
                <li>REST API</li> */}
                <li>Python</li>
                <li>Machine Learning</li>
                <li>OpenCv</li>
                <li>MediaPipe</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/git-harry17/CustomCompiler.git" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Custom Compiler</h3>
              <p>
              
I developed a compiler in C++ for a custom programming language, supporting basic syntax and semantics. The compiler utilized a recursive descent parser and a custom lexer to process source code, ultimately generating x86-64 assembly code compatible with the NASM assembler. To ensure efficiency, I implemented an arena allocator for optimized memory management of the AST and symbol data.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>C++</li>
                <li>NASM</li>
                
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/git-harry17/Sentimental_Analyser.git" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Youtube Comment Analyzer</h3>
              <p>
               I developed a sentiment analysis model for YouTube comments using NLP techniques to classify opinions effectively. The project involved exploratory data analysis (EDA) and visualization of insights using Matplotlib. To enhance performance, I applied and compared different classification algorithms to improve prediction accuracy.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Python</li>
                <li>Natural Language Processing</li>
                
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        {/* <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/saurabhbisht076/Aichromextension" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>AI Chrome Extension</h3>
              <p>
                An intelligent browser extension utilizing modern JavaScript frameworks and AI integration. Features a React.js frontend and Express.js backend for enhanced browsing capabilities.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>React.js</li>
                <li>Express.js</li>
                <li>Chrome API</li>
                <li>REST API</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/saurabhbisht076/chatbot2" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Chatbot2</h3>
              <p>
                An interactive chatbot application built with JavaScript. Features real-time conversation capabilities, natural language processing, and a responsive user interface for seamless interaction.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>JavaScript</li>
                <li>Node.js</li>
                <li>Express.js</li>
                <li>REST API</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation> */}

      </div>
    </Container>
  );
}