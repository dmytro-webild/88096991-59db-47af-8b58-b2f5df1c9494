import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="Transition Movements SL"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Architecting the Future with Intelligence"
          description="Transition Movements SL bridges traditional construction and AI to build smarter infrastructure."
          primaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/aerial-view-cityscape_116348-14.jpg"
          imageAlt="aerial view of city buildings"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Our Mission"
          title="We specialize in merging structural excellence with automated efficiency. From urban planning to AI-driven site optimization, we build foundations that think and adapt."
          button={{
            text: "Learn More",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/aerial-view-city-buildings-night_23-2151963050.jpg"
          imageAlt="Aerial view of city buildings at night"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Innovation in Motion"
          hoverLabel="View Project"
          button={{
            text: "Send Inquiry",
            href: "#contact"
          }}
          items={[
            {
              title: "Industrial AI Systems",
              imageSrc: "https://img.b2bpic.net/free-photo/heavy-machinery-units-high-tech-solar-panel-warehouse-3d-illustration_482257-77941.jpg",
              imageAlt: "Heavy machinery units in high tech solar panel warehouse 3D illustration"
            },
            {
              title: "Construction Analytics",
              imageSrc: "https://img.b2bpic.net/free-photo/man-researching-new-photovoltaics-materials-using-chroma-key-pc_482257-124303.jpg",
              imageAlt: "Man researching new photovoltaics materials using chroma key PC"
            },
            {
              title: "Neural Planning Phase",
              imageSrc: "https://img.b2bpic.net/free-photo/pc-desk-empty-photovoltaics-factory-monitoring-system-performance-closeup_482257-118100.jpg",
              imageAlt: "PC on desk in empty photovoltaics factory monitoring system performance closeup"
            },
            {
              title: "Smart Logistics Hub",
              imageSrc: "https://img.b2bpic.net/free-photo/urban-scenery_1359-352.jpg",
              imageAlt: "Urban Scenery"
            },
            {
              title: "Urban Grid Integration",
              imageSrc: "https://img.b2bpic.net/free-photo/chicago-dusk_649448-5107.jpg",
              imageAlt: "Chicago at dusk"
            },
            {
              title: "Modular Energy Units",
              imageSrc: "https://img.b2bpic.net/free-photo/electric-farm-with-panels-producing-clean-ecologic-energy_169016-17846.jpg",
              imageAlt: "Electric farm with panels for producing clean ecologic energy"
            },
            {
              title: "Automated Site Operations",
              imageSrc: "https://img.b2bpic.net/free-photo/distribution-warehouse-building-interior-large-storage-area-with-goods-shelf_342744-1452.jpg",
              imageAlt: "Distribution warehouse building interior and large storage area with goods on the shelf"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsRingPanel" data-webild-section-id="MetricsRingPanel-1" data-section="metrics">
        <MetricsRingPanel
          title="Delivering Results"
          items={[
            {
              value: "150+",
              label: "Projects Completed"
            },
            {
              value: "45%",
              label: "Efficiency Improvement"
            },
            {
              value: "12+",
              label: "AI Models Deployed"
            },
            {
              value: "99.8%",
              label: "On-Time Completion"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="What Clients Say"
          description="Trust is built on every project we deliver."
          items={[
            {
              name: "Molly Murphy",
              role: "Site Manager",
              quote: "Transition Movements SL transformed our site workflow completely.",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-old-architect-with-safety-equipment_23-2148269395.jpg",
              imageAlt: "Medium shot old architect with safety equipment"
            },
            {
              name: "Owen Foster",
              role: "Architectural Lead",
              quote: "Their AI planning solutions are simply industry leading.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-holding-notes_1368-6370.jpg",
              imageAlt: "Man holding notes"
            },
            {
              name: "Rachel Turner",
              role: "Project Engineer",
              quote: "Exceptional precision in construction and project management.",
              imageSrc: "https://img.b2bpic.net/free-photo/black-developer-creating-machine-parts_482257-127095.jpg",
              imageAlt: "Black developer creating machine parts"
            },
            {
              name: "Tyler Shaw",
              role: "Logistics Lead",
              quote: "Reliable experts for our complex urban build projects.",
              imageSrc: "https://img.b2bpic.net/free-photo/data-center-software-developer-using-pc-monitor-neural-network-ai-visualization-woman-working_482257-135341.jpg",
              imageAlt: "Data center software developer using pc to monitor neural network ai visualization woman working in"
            },
            {
              name: "Chloe Barnes",
              role: "Operations Director",
              quote: "Highest quality standards meet intelligent tech integration.",
              imageSrc: "https://img.b2bpic.net/free-photo/photovoltaics-factory-programmer-analyzing-data-with-machine-learning-tech_482257-118050.jpg",
              imageAlt: "woman working on dual computer monitors"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="FAQ"
          title="Common Questions"
          description="Answers about our process and capabilities."
          button={{
            text: "Contact us",
            href: "#contact"
          }}
          items={[
            {
              title: "What areas do you serve?",
              description: "We currently serve regional and international clients for both construction and AI software services."
            },
            {
              title: "Can I request AI services separately?",
              description: "Yes, we provide standalone AI integration services for existing infrastructure."
            },
            {
              title: "How do you integrate construction and AI?",
              description: "We combine IoT sensors, predictive analytics, and structural expertise for end-to-end automation."
            },
            {
              title: "What compliance standards do your construction projects meet?",
              description: "All our construction management workflows follow international safety, structural integrity, and environmental sustainability benchmarks."
            },
            {
              title: "How long does a typical AI infrastructure deployment take?",
              description: "Initial diagnostic audits take two weeks, followed by full software deployment and sensor integration within two to three months."
            },
            {
              title: "Do you offer post-construction maintenance and software updates?",
              description: "Yes, we provide continuous monitoring, automated AI model retraining, and scheduled maintenance support for all smart developments."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Send Your Project Inquiry"
          submitText="Send Inquiry"
          successText="Thank you. Our team will contact you shortly."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/engineering-concept-with-plans_23-2147704227.jpg",
              imageAlt: "Engineering concept with plans"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/database-designer-writing-code-using-laptop-with-green-screen-chroma-key-mockup-sitting-desk-busy-developers-agency-programer-looking-multiple-screens-with-programming-language_482257-41854.jpg",
              imageAlt: "Database designer writing code using laptop with green screen chroma key mockup sitting at desk in busy developers agency. Programer looking at multiple screens with programming language."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/ceo-management-team-gathering-boardroom-project-briefing_482257-122918.jpg",
              imageAlt: "The CEO and management team gathering in boardroom for a project briefing"
            }
          ]}
          sendingText="Sending inquiry..."
          errorText="Failed to send. Please try again."
          labels={{
            name: "Full Name",
            company: "Company Name",
            email: "Work Email",
            message: "Project Details"
          }}
        />
      </div>
    </>
  );
}
