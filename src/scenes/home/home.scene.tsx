import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ApproachPod } from "@/pods/approach/approach.pod";
import { HeroPod } from "@/pods/hero/hero.pod";
import { ProjectsPod } from "@/pods/projects/projects.pod";
import { AboutPod } from "@/pods/about/about.pod";
import { SkillsPod } from "@/pods/skills/skills.pod";
import { ExperiencePod } from "@/pods/experience/experience.pod";
import { EducationPod } from "@/pods/education/education.pod";
import { ContactPod } from "@/pods/contact/contact.pod";
import { HomeMotion } from "./home.motion";
export function HomeScene() {
  return <SmoothScroll><HomeMotion><Navbar /><main id="main" tabIndex={-1}><HeroPod /><ApproachPod /><ProjectsPod /><AboutPod /><SkillsPod /><ExperiencePod /><EducationPod /><ContactPod /></main><Footer /></HomeMotion></SmoothScroll>;
}
