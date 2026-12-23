import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Industries } from './components/Industries';
import { Certificates } from './components/Certificates';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';
import { portfolioData } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';

const TRACKED_SECTION_IDS = portfolioData.navigation.map((item) => item.id);

export function App() {
  const activeSection = useActiveSection(TRACKED_SECTION_IDS);

  return (
    <div className="portfolio-app">
      <Navbar
        brandName={portfolioData.personal.brandName}
        fullName={portfolioData.personal.fullName}
        links={portfolioData.navigation}
        activeSection={activeSection}
      />

      <main>
        <Hero
          personal={portfolioData.personal}
          contact={portfolioData.contact}
          resumePath={portfolioData.resume.filePath}
          resumeFileName={portfolioData.resume.fileName}
        />
        <About
          about={portfolioData.about}
          projectsCount={portfolioData.projects.items.length}
          skillsCount={portfolioData.skills.items.length}
          certificatesCount={portfolioData.certificates.items.length}
        />
        <Skills skills={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Certificates certificates={portfolioData.certificates} />
        <Process process={portfolioData.process} />
        <Industries industries={portfolioData.industries} />
        <Education data={portfolioData.educationAndExperience} />
        <Resume
          resume={portfolioData.resume}
          fullName={portfolioData.personal.fullName}
          brandName={portfolioData.personal.brandName}
        />
        <Contact
          contact={portfolioData.contact}
          fullName={portfolioData.personal.fullName}
        />
      </main>

      <Footer
        personal={portfolioData.personal}
        navigation={portfolioData.navigation}
        contact={portfolioData.contact}
        footer={portfolioData.footer}
      />

      <FloatingContact
        brandName={portfolioData.personal.brandName}
        fullName={portfolioData.personal.fullName}
        recipientEmail={portfolioData.contact.email}
      />
    </div>
  );
}

export default App;
