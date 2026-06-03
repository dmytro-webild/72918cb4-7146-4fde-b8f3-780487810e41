"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TeamCardSix from '@/components/sections/team/TeamCardSix';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Github, Linkedin, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="fluid"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Skills",
          id: "#skills",
        },
        {
          name: "Projects",
          id: "#projects",
        },
        {
          name: "Experience",
          id: "#experience",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Fardhan Maulana"
    />
  </div>

  <div id="home" data-section="home">
      <HeroLogoBillboard
      background={{
        variant: "animated-grid",
      }}
      logoText="Fardhan Maulana Yunandar"
      description="Junior Web Developer | Crafting responsive and dynamic web experiences with a passion for clean code and modern frameworks."
      buttons={[
        {
          text: "View Projects",
          href: "#projects",
        },
        {
          text: "Contact Me",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/businesswoman-analyzing-financial-growth-report-typing-company-strategy-computer-keyboard-executive-manager-working-late-night-marketing-project-startup-office-close-up_482257-74982.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="About Fardhan Maulana Yunandar"
    />
  </div>

  <div id="skills" data-section="skills">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Front-End Development",
          description: "Building intuitive user interfaces with modern frameworks like React and Next.js, ensuring responsive and engaging experiences.",
          imageSrc: "http://img.b2bpic.net/free-vector/frontend-developer-typographic-header-website-interface-design-improvement-web-page-programming-coding-testing-it-profession-isolated-flat-vector-illustration_613284-304.jpg",
        },
        {
          title: "Back-End Development",
          description: "Developing robust server-side applications and APIs using Node.js and Express.js for seamless data management.",
          imageSrc: "http://img.b2bpic.net/free-photo/big-data-ai-learning-concept-server-center-3d-render_482257-27721.jpg",
        },
        {
          title: "Database Management",
          description: "Designing and managing efficient databases with MongoDB and PostgreSQL to store and retrieve data reliably.",
          imageSrc: "http://img.b2bpic.net/free-photo/admin-data-center-running-error-checking-utilities-tablet-fix-hardware-bugs_482257-89857.jpg",
        },
        {
          title: "Development Tools",
          description: "Leveraging essential tools such as Git for version control and VS Code for efficient and organized coding.",
          imageSrc: "http://img.b2bpic.net/free-photo/tools-settings-configuration-setup-concept_53876-31450.jpg",
        },
        {
          title: "UI/UX Principles",
          description: "Applying best practices in UI/UX design, utilizing Tailwind CSS and Bootstrap for elegant and functional interfaces.",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-paper-people-cut-out-notebook_23-2149382389.jpg",
        },
        {
          title: "Deployment & Hosting",
          description: "Experience with deploying applications to platforms like Vercel and Netlify for scalable and accessible web solutions.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-supply-chain-representation_23-2149827316.jpg",
        },
      ]}
      title="My Expertise"
      description="Proficient in a range of front-end and back-end technologies, I bring a versatile skill set to every project."
    />
  </div>

  <div id="projects" data-section="projects">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "project-1",
          name: "E-commerce Storefront",
          price: "View Demo",
          imageSrc: "http://img.b2bpic.net/free-vector/fashion-shopping-app-template-collection_23-2148654437.jpg",
          imageAlt: "E-commerce Storefront project screenshot",
        },
        {
          id: "project-2",
          name: "Analytics Dashboard",
          price: "View Demo",
          imageSrc: "http://img.b2bpic.net/free-photo/sales-assistant-planning-business-charts-digital-laptop-working-with-e-commerce-e-shopping-management-company-office-manager-using-statistics-develop-creative-project_482257-39076.jpg",
          imageAlt: "Analytics Dashboard project screenshot",
        },
        {
          id: "project-3",
          name: "Personal Blog Platform",
          price: "View Demo",
          imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-cms-concept-landing-page-illustrated_23-2148796511.jpg",
          imageAlt: "Personal Blog Platform project screenshot",
        },
        {
          id: "project-4",
          name: "Developer Portfolio",
          price: "View Demo",
          imageSrc: "http://img.b2bpic.net/free-photo/pink-adhesive-notes-ruler-white-background_23-2147875633.jpg",
          imageAlt: "Developer Portfolio project screenshot",
        },
        {
          id: "project-5",
          name: "Social Media Clone",
          price: "View Demo",
          imageSrc: "http://img.b2bpic.net/free-photo/social-network-connection-communication-icon_53876-21355.jpg",
          imageAlt: "Social Media Clone project screenshot",
        },
        {
          id: "project-6",
          name: "Utility Web App",
          price: "View Demo",
          imageSrc: "http://img.b2bpic.net/free-photo/calculator-front-side-with-white-background_187299-39741.jpg",
          imageAlt: "Utility Web App project screenshot",
        },
      ]}
      title="Featured Projects"
      description="A collection of my recent web development projects, showcasing my skills in building dynamic and interactive applications."
    />
  </div>

  <div id="achievements" data-section="achievements">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",
          value: "2+",
          title: "Years of Experience",
          items: [
            "Consistent learning",
            "Practical application",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/network-connection-graphic-overlay-notebook_53876-133693.jpg",
        },
        {
          id: "metric-2",
          value: "10+",
          title: "Projects Completed",
          items: [
            "Diverse tech stack",
            "Real-world solutions",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/calendar-check-sign-front-side_187299-39400.jpg",
        },
        {
          id: "metric-3",
          value: "5+",
          title: "Technologies Mastered",
          items: [
            "Front-end & Back-end",
            "Database proficiency",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-experts-working-with-tech-devices-neon-lights_23-2151645631.jpg",
        },
        {
          id: "metric-4",
          value: "High",
          title: "Problem-Solving Rate",
          items: [
            "Analytical approach",
            "Efficient debugging",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/miniature-workmen-repairing-laptop-keyboard_1252-849.jpg",
        },
      ]}
      title="My Development Journey & Achievements"
      description="Driven by a passion for technology, I am constantly expanding my knowledge and delivering quality work."
    />
  </div>

  <div id="experience" data-section="experience">
      <TeamCardSix
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      members={[
        {
          id: "exp-1",
          name: "Web Development Intern",
          role: "Tech Solutions Inc.",
          imageSrc: "http://img.b2bpic.net/free-photo/multiple-lightbulb-designs_53876-16171.jpg",
          imageAlt: "Tech Solutions Inc. logo",
        },
        {
          id: "exp-2",
          name: "Freelance Developer",
          role: "Independent Projects",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nzgdr4",
          imageAlt: "Freelance development icon",
        },
        {
          id: "exp-3",
          name: "Personal Projects Contributor",
          role: "Self-Directed Learning",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-school-essentials-with-apple-pencils_23-2148587217.jpg",
          imageAlt: "Personal projects icon",
        },
      ]}
      title="Work & Learning Experience"
      description="My journey includes hands-on experience in various roles and collaborative projects, shaping me into a versatile developer."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t-1",
          title: "Dedicated & Quick Learner",
          quote: "Fardhan demonstrated remarkable dedication and a quick grasp of complex concepts during his internship. He's a valuable asset to any team.",
          name: "Budi Santoso",
          role: "Senior Developer, Tech Solutions Inc.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2532.jpg",
        },
        {
          id: "t-2",
          title: "Collaborative Team Player",
          quote: "Working with Fardhan was a pleasure. He's a great communicator and always willing to go the extra mile to ensure project success.",
          name: "Siti Aminah",
          role: "Peer Developer",
          imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2533.jpg",
        },
        {
          id: "t-3",
          title: "Reliable & Professional",
          quote: "Fardhan helped us build a fantastic landing page for our small business. He was professional, met deadlines, and delivered beyond our expectations.",
          name: "Joko Susilo",
          role: "CEO, Local Business Solutions",
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-showing-hand-close-up_23-2148336939.jpg",
        },
        {
          id: "t-4",
          title: "Strong Foundational Skills",
          quote: "His understanding of core web technologies is solid, and his eagerness to learn new frameworks is truly impressive for a junior developer.",
          name: "Dewi Wijaya",
          role: "Technical Lead",
          imageSrc: "http://img.b2bpic.net/free-photo/old-woman-relaxing-couch-holding-cup-coffee_482257-6494.jpg",
        },
        {
          id: "t-5",
          title: "Problem Solver",
          quote: "Fardhan tackles challenges with a positive attitude and finds creative solutions. He's an excellent problem solver.",
          name: "Rizky Pratama",
          role: "Fellow Developer",
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-smiling-man-casual-outfit-sitting-table-working-laptop_285396-9078.jpg",
        },
      ]}
      title="What Others Say"
      description="Feedback from mentors and collaborators highlights my dedication and skills."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Get In Touch"
      description="Have a project idea or just want to connect? Feel free to reach out!"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-office-desk-with-smartphone-medical-mask_23-2148804401.jpg"
      mediaPosition="left"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Fardhan Maulana"
      copyrightText="© 2024 Fardhan Maulana. All rights reserved."
      socialLinks={[
        {
          icon: Github,
          href: "https://github.com/fardhanmaulana",
          ariaLabel: "GitHub profile",
        },
        {
          icon: Linkedin,
          href: "https://linkedin.com/in/fardhan-maulana",
          ariaLabel: "LinkedIn profile",
        },
        {
          icon: Twitter,
          href: "https://twitter.com/fardhanmaulana",
          ariaLabel: "Twitter profile",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
