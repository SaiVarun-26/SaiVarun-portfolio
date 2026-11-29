import { Layout } from "@/components/Layout";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WorkExperience } from "@/components/sections/WorkExperience";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";
import { Fitness } from "@/components/sections/Fitness";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <WorkExperience />
      <Projects />
      <Resume />
      <Fitness />
      <Contact />
      <Footer />
    </Layout>
  );
};

export default Index;
