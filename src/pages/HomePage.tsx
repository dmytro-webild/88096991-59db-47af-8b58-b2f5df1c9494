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
          imageSrc="https://img.b2bpic.net/free-photo/monochromatic-urban-minimal-landscape_23-2151011496.jpg"
          imageAlt="Monochromatic urban minimal landscape"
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
          imageSrc="https://img.b2bpic.net/free-photo/minimal-architect-background-blue-skye_53876-123078.jpg"
          imageAlt="Minimal architect background and blue skye"
        />
      </div>

      <div id="what-we-do" data-webild-section="SectorsBand" data-webild-section-id="SectorsBand-1" data-section="what-we-do">
        <SectorsBand
          label="Sectors"
          title="What We Do?"
          sectors={SECTORS}
          imageSrc="https://img.b2bpic.net/free-photo/sunset-bay_23-2147670170.jpg"
          imageAlt="Sunset at bay"
        />
      </div>

      <div id="philosophy" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-2" data-section="philosophy">
        <EditorialImageBand
          label="Approach"
          title="Our Philosophy"
          paragraphs={[
            "Our philosophy rests on providing nimble, responsive and bespoke delivery services to suit the unique demands of our clients and our own projects.",
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/detail-shot-modern-business-buildings_1359-111.jpg"
          imageAlt="detail shot of modern business buildings"
        />
      </div>

      <div id="finance" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-3" data-section="finance">
        <EditorialImageBand
          label="Capital"
          title="Finance and Investment"
          paragraphs={[
            "Transition Movements maintains close working relationships with an international network of investors including UHNW individuals, private equity funds, specialist real estate funds, hedge funds and banks.",
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/empty-modern-room-with-furniture_23-2149178889.jpg"
          imageAlt="Empty modern room with furniture"
        />
      </div>

      <div id="acquisition" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-4" data-section="acquisition">
        <EditorialImageBand
          label="Strategy"
          title="Acquisition"
          paragraphs={[
            "Our focus is distressed and special situations whereby Transition Movements can apply its broad service capacity to increase profitability through strong asset and development management services.",
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/creative-flat-lay-photo-workspace-desk_7861-945.jpg"
          imageAlt="Creative flat lay photo of workspace desk"
        />
      </div>

      <div id="development" data-webild-section="EditorialImageBand" data-webild-section-id="EditorialImageBand-5" data-section="development">
        <EditorialImageBand
          label="Delivery"
          title="Development and Execution"
          paragraphs={[
            "Transition Movements is formed of multiple professional service companies and supported by a network of specialist partners that service projects across an extended network of regional markets. We deliver bespoke on-the-ground delivery teams to respond to the demands of a given project, and allocate 3rd party professional oversight to ensure projects are executed to international standards.",
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/building_1127-3359.jpg"
          imageAlt="building"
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
              imageSrc: "https://img.b2bpic.net/free-photo/tall-glass-business-building-urban-city_181624-3791.jpg",
              imageAlt: "Tall glass business building in an urban city",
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
