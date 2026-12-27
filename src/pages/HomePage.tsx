import HeroBrandShowcase from "@/components/sections/hero/HeroBrandShowcase";
import EditorialImageBand from "@/components/sections/about/EditorialImageBand";
import SectorsBand from "@/components/sections/about/SectorsBand";
import SummaryStatementBand from "@/components/sections/about/SummaryStatementBand";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

const SECTORS = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Marina and Special Use",
  "Retail",
  "Mixed Use and Re-Use",
  "Leisure",
  "Co-Living / Co-Working",
  "Student Housing",
  "Distressed Assets",
  "Income Property",
  "Masterplanned Communities",
  "Urban Development",
];

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns brand="Transition Movements" />

      <div id="hero" data-webild-section="HeroBrandShowcase" data-webild-section-id="HeroBrandShowcase-1" data-section="hero" data-scene>
        <HeroBrandShowcase
          welcomeTitle="Welcome to Transition Movements"
          pillars={["Management", "Investment", "Acquisition", "Development"]}
          primaryButton={{
            text: "Send Inquiry",
            href: "#contact",
          }}
          imageSrc="photo://monochrome abstract curved modern concrete architecture facade"
          imageAlt="Sculptural curved modern architectural facade in monochrome"
          introDelay={1.7}
        />
      </div>

      <div id="who-are-we" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-1" data-section="who-are-we">
        <EditorialImageBand
          label="About"
          title="Who Are We?"
          paragraphs={[
            "Transition Movements SL is a portal of professional companies; private equity & business advisory, law, architecture & development and real estate. Transition Movements provides turnkey solutions for prime real estate developments with a European focus.",
          ]}
          imageSrc="photo://minimalist white ribbed architectural ceiling skylight daylight"
          imageAlt="Minimalist ribbed white architectural ceiling lit by a central skylight"
        />
      </div>

      <div id="what-we-do" data-webild-section="SectorsBand" data-webild-section-id="SectorsBand-1" data-section="what-we-do">
        <SectorsBand
          label="Sectors"
          title="What We Do?"
          sectors={SECTORS}
          imageSrc="photo://twilight coastal marina harbor mediterranean buildings mountains"
          imageAlt="Coastal marina harbor at twilight framed by waterfront buildings and hills"
        />
      </div>

      <div id="philosophy" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-2" data-section="philosophy">
        <EditorialImageBand
          label="Approach"
          title="Our Philosophy"
          paragraphs={[
            "Our philosophy rests on providing nimble, responsive and bespoke delivery services to suit the unique demands of our clients and our own projects.",
          ]}
          imageSrc="photo://modern glass high rise city skyline clouds daylight"
          imageAlt="Modern glass high-rise skyline rising beneath dramatic clouds"
        />
      </div>

      <div id="finance" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-3" data-section="finance">
        <EditorialImageBand
          label="Capital"
          title="Finance and Investment"
          paragraphs={[
            "Transition Movements maintains close working relationships with an international network of investors including UHNW individuals, private equity funds, specialist real estate funds, hedge funds and banks.",
          ]}
          imageSrc="photo://minimalist concrete wall living room neutral sofa interior architecture"
          imageAlt="Minimalist neutral architectural living room with textured concrete wall and soft seating"
        />
      </div>

      <div id="acquisition" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-4" data-section="acquisition">
        <EditorialImageBand
          label="Strategy"
          title="Acquisition"
          paragraphs={[
            "Our focus is distressed and special situations whereby Transition Movements can apply its broad service capacity to increase profitability through strong asset and development management services.",
          ]}
          imageSrc="photo://bright minimalist modern white office desk floor to ceiling windows"
          imageAlt="Bright minimalist modern office interior with glass walls and clean white desk"
        />
      </div>

      <div id="development" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-5" data-section="development">
        <EditorialImageBand
          label="Delivery"
          title="Development and Execution"
          paragraphs={[
            "Transition Movements is formed of multiple professional service companies and supported by a network of specialist partners that service projects across an extended network of regional markets. We deliver bespoke on-the-ground delivery teams to respond to the demands of a given project, and allocate 3rd party professional oversight to ensure projects are executed to international standards.",
          ]}
          imageSrc="photo://looking up glass skyscrapers golden reflection blue sky architecture"
          imageAlt="Upward view of modern glass skyscrapers reflecting warm daylight against a clear sky"
        />
      </div>

      <div id="management" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-6" data-section="management">
        <EditorialImageBand
          label="Oversight"
          title="Management"
          paragraphs={[
            "Transition Movements brings decades of specialist asset and development management experience within top-tier international firms, and has forged relationships with world-class specialist partner organisations. We take a hands-on entrepreneurial approach to realising projects for clients, working as an extension of the business.",
          ]}
        />
      </div>

      <div id="overview" data-webild-section="SummaryStatementBand" data-webild-section-id="SummaryStatementBand-1" data-section="overview">
        <SummaryStatementBand
          title="Transition Movements"
          leadParagraph="A complete delivery company investing, funding and crafting prime real estate development projects. We support financiers, investors and owners to help achieve their goals by applying market intelligence, conservative analysis and hands-on local executional capacity to international standard."
          secondaryParagraph="Transition Movements targets distressed and under-performing assets and allocates executional services from a wide range of industry specialists to create high-quality investments with strong returns. We maintain close working relationships within a global network of specialist investors to realise our projects."
          button={{
            text: "Send Inquiry",
            href: "#contact",
          }}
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
              imageAlt: "Engineering concept with architectural plans",
            },
            {
              imageSrc: "photo://modern architectural glass building facade minimalist daylight",
              imageAlt: "Contemporary glass architectural building facade in natural daylight",
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/ceo-management-team-gathering-boardroom-project-briefing_482257-122918.jpg",
              imageAlt: "Management team gathering in boardroom for a project briefing",
            },
          ]}
          sendingText="Sending inquiry..."
          errorText="Failed to send. Please try again."
          labels={{
            name: "Full Name",
            company: "Company Name",
            email: "Work Email",
            message: "Project Details",
          }}
        />
      </div>
    </>
  );
}
