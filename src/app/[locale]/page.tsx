import React from "react";
import Header from "../../components/header";
import Hero from "../../components/hero";
import About from "../../components/about";
import Services from "../../components/services";
import Projects from "../../components/projects";
import Contact from "../../components/contact";
import Footer from "../../components/foot";

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  await params; // Ensure params is awaited (even though we don't use it here)
  return (
    <main className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
