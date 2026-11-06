import { Navbar, Footer } from './components';
import { Hero, About, Skills, Projects, Experience, Contact } from './sections';
import { personalInfo } from './data/personalInfo.js';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer 
        name={personalInfo.name}
        socialLinks={personalInfo}
      />
    </div>
  );
}

export default App;
