import { useState } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import Hero from "../components/portfolio/Hero";
import Projects from "../components/portfolio/Projects";
import About from "../components/portfolio/About";
import Skills from "../components/portfolio/Skills";
import Certificates from "../components/portfolio/Certificates";
import Journey from "../components/portfolio/Journey";
import Contact from "../components/portfolio/Contact";
import AdminLoginModal from "../components/admin/AdminLoginModal";
import AdminDrawer from "../components/admin/AdminDrawer";
import { usePortfolio } from "../context/PortfolioContext";

const Home = () => {
  const { isAdmin, error } = usePortfolio();
  const [loginOpen, setLoginOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("projects");
  const [editingProject, setEditingProject] = useState(null);

  const handleOpenAdmin = (tab = "projects") => {
    setActiveTab(tab);
    if (isAdmin) {
      setDrawerOpen(true);
    } else {
      setLoginOpen(true);
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setActiveTab("projects");
    if (isAdmin) {
      setDrawerOpen(true);
    } else {
      setLoginOpen(true);
    }
  };

  return (
    <div className="min-h-screen text-slate-100">
      <Navbar onOpenAdmin={() => handleOpenAdmin("projects")} />

      {error && (
        <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-center text-xs text-amber-200">
          {error}
        </div>
      )}

      <main>
        <Hero />

        <div className="section-depth-alt">
          <Projects
            onOpenManageProjects={() => handleOpenAdmin("projects")}
            onEditProject={handleEditProject}
          />
        </div>

        <About />

        <div className="section-depth-alt">
          <Skills onOpenManageSkills={() => handleOpenAdmin("skills")} />
        </div>

        <Certificates />

        <div className="section-depth-alt">
          <Journey />
        </div>

        <Contact />
      </main>

      <Footer />

      <AdminLoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={() => setDrawerOpen(true)}
      />

      <AdminDrawer
        isOpen={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setEditingProject(null);
        }}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        editingProject={editingProject}
        onClearEditingProject={() => setEditingProject(null)}
      />
    </div>
  );
};

export default Home;