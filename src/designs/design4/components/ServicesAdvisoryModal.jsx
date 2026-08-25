import { Modal } from "react-bootstrap";
import {
  FiArrowRight,
  FiBarChart2,
  FiMapPin,
  FiDollarSign,
  FiTrendingUp,
  FiActivity,
  FiUsers,
  FiX,
} from "react-icons/fi";

import "../ServicesAdvisoryModal.css";

const services = [
  {
    // number: "01",
    title: "Valuation",
    description:
      "Independent, data-backed valuation of properties, land, projects and real estate portfolios using market evidence and financial analysis.",
    tone: "teal",
    type: "valuation",
  },
  {
    // number: "02",
    title: "TEV",
    description:
      "Techno-Economic Viability assessment covering technical feasibility, market potential, project economics, risks and the overall commercial viability.",
    tone: "teal",
    type: "tev",
  },
  {
    // number: "03",
    title: "Catchment Intelligence (MMA)",
    description:
      "Micro-market and catchment analytics covering demand, supply, demographics, pricing, competition, infrastructure and location-driven opportunities.",
    tone: "orange",
    type: "catchment",
  },
  {
    // number: "04",
    title: "Feasibility",
    description:
      "Integrated development feasibility analysis across regulations, product mix, pricing, revenue, costs, returns, scenarios and project risks.",
    tone: "purple",
    type: "feasibility",
  },
];

/* =========================================================
   VALUATION ILLUSTRATION
   ========================================================= */

function ValuationArt() {
  return (
    <div className="sa-art sa-valuation-art">
      <div className="sa-platform platform-one" />
      <div className="sa-platform platform-two" />

      <div className="sa-value-glow" />

      <div className="sa-money-cube">
        <FiDollarSign />
      </div>

      <div className="sa-value-ring ring-one" />
      <div className="sa-value-ring ring-two" />

      <span className="sa-art-particle p1" />
      <span className="sa-art-particle p2" />
      <span className="sa-art-particle p3" />
    </div>
  );
}

/* =========================================================
   TEV ILLUSTRATION
   ========================================================= */

function TEVArt() {
  return (
    <div className="sa-art sa-tev-art">
      <div className="sa-desk">
        <div className="sa-desk-screen screen-one">
          <FiBarChart2 />
          <span />
          <span />
          <span />
        </div>

        <div className="sa-desk-screen screen-two">
          <FiActivity />
          <span />
          <span />
        </div>

        <div className="sa-desk-panel">
          <FiTrendingUp />
        </div>
      </div>

      <div className="sa-desk-leg" />
      <div className="sa-desk-base" />
    </div>
  );
}

/* =========================================================
   CATCHMENT ILLUSTRATION
   ========================================================= */

function CatchmentArt() {
  return (
    <div className="sa-art sa-catchment-art">
      <div className="sa-map-grid" />

      <div className="sa-map-ring map-ring-one" />
      <div className="sa-map-ring map-ring-two" />
      <div className="sa-map-ring map-ring-three" />

      <div className="sa-location-pin">
        <FiMapPin />
      </div>

      <div className="sa-location-node node-1">
        <FiUsers />
      </div>

      <div className="sa-location-node node-2">
        <FiUsers />
      </div>

      <div className="sa-location-node node-3">
        <FiUsers />
      </div>

      <div className="sa-location-node node-4">
        <FiUsers />
      </div>

      <span className="sa-map-pulse" />
    </div>
  );
}

/* =========================================================
   FEASIBILITY ILLUSTRATION
   ========================================================= */

function FeasibilityArt() {
  const bars = [35, 48, 62, 78, 95];

  return (
    <div className="sa-art sa-feasibility-art">
      <div className="sa-chart-panel">
        <div className="sa-chart-label">Demand outlook</div>

        <div className="sa-bars">
          {bars.map((height, index) => (
            <span
              key={index}
              style={{ "--bar-height": `${height}%` }}
            />
          ))}
        </div>

        <div className="sa-chart-axis" />
      </div>

      <div className="sa-chart-glow" />
    </div>
  );
}

/* =========================================================
   ART SELECTOR
   ========================================================= */

function ServiceArt({ type }) {
  switch (type) {
    case "valuation":
      return <ValuationArt />;

    case "tev":
      return <TEVArt />;

    case "catchment":
      return <CatchmentArt />;

    case "feasibility":
      return <FeasibilityArt />;

    default:
      return null;
  }
}

/* =========================================================
   SERVICE ITEM
   ========================================================= */

function ServiceItem({ service }) {
  return (
    <article
      className={`sa-service sa-${service.tone}`}
      data-service={service.type}
    >
      {/* number */}
      {/* <div className="sa-number">
        {service.number}
      </div> */}

      {/* illustration */}
      <div className="sa-illustration">
        <ServiceArt type={service.type} />
      </div>

      {/* divider */}
      <div className="sa-divider" />

      {/* content */}
      <div className="sa-content">
        <div className="sa-title-row">
          <h3>{service.title}</h3>
        </div>

        <div className="sa-title-accent" />

        <p>{service.description}</p>

        <button className="sa-explore" type="button">
          <span>Explore capability</span>
          <FiArrowRight />
        </button>
      </div>

      {/* subtle hover glow */}
      <div className="sa-hover-glow" />
    </article>
  );
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export function ServicesAdvisoryModal({ show, onHide }) {
  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="xl"
      dialogClassName="sa-dialog"
      contentClassName="sa-modal"
      backdropClassName="sa-backdrop"
    >
    <section className="service-advisory" aria-labelledby="services-advisory-title">

      <button className="sa-close" type="button" onClick={onHide} aria-label="Close service advisory modal">
        <FiX />
      </button>

      {/* background effects */}
      <div className="sa-background-grid" />
      <div className="sa-background-glow glow-left" />
      <div className="sa-background-glow glow-right" />

      {/* HEADER */}
      <header className="sa-header">

        <div className="sa-heading">

          <div className="sa-eyebrow">
            SERVICES ADVISORY
          </div>

          <h1 id="services-advisory-title">
            Decision-ready real estate{" "}
            <span>advisory.</span>
          </h1>

          <p>
            Specialist intelligence and analytics for valuation,
            viability, markets and development decisions.
          </p>

          <div className="sa-header-line" />

        </div>

        <img
          className="sa-header-illustration"
          src="/smartcityglobe.png"
          alt=""
          aria-hidden="true"
        />

      </header>

      {/* SERVICES */}
      <div className="sa-grid">
        {services.map((service) => (
          <ServiceItem
            key={service.number}
            service={service}
          />
        ))}
      </div>

    </section>
    </Modal>
  );
}

export default ServicesAdvisoryModal;
