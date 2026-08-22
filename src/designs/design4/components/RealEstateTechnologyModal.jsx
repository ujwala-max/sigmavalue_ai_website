import { Button, Modal } from "react-bootstrap";
import { FiArrowRight, FiBarChart2, FiCloud, FiDatabase, FiHome, FiMapPin, FiRefreshCw, FiShield, FiUsers, FiWifi, FiX, FiZap } from "react-icons/fi";
import "./RealEstateTechnologyModal.css";

const capabilities = [
  { number: "01", title: "Real Estate Digital Transformation", description: "Digitize and automate real estate processes across acquisition, development, sales, leasing, property management and project management.", icon: FiRefreshCw, image: "01" },
  { number: "02", title: "Real Estate Data, AI & Intelligence", description: "Implement AI, automation, GIS, data platforms, analytics and decision intelligence to improve operational efficiency and business decisions.", icon: FiDatabase, image: "02" },
  { number: "03", title: "Technology Integration & Platform Modernization", description: "Modernize legacy systems and integrate ERP, CRM, GIS, PMS, financial systems and other enterprise applications into a connected digital ecosystem.", icon: FiZap, image: "03" },
];

const benefits = [
  { title: "Smarter Operations", description: "Streamline workflows and boost productivity.", icon: FiHome },
  { title: "Data-Driven Decisions", description: "Leverage intelligent insights for better outcomes.", icon: FiBarChart2 },
  { title: "Connected Experiences", description: "Deliver seamless experiences across the real estate lifecycle.", icon: FiUsers },
  { title: "Sustainable Growth", description: "Build future-ready businesses with scalable technology.", icon: FiShield },
];

function SmartCityVisual() {
  const buildings = [
    [6, 48, 130], [62, 58, 163], [130, 54, 193], [194, 48, 152], [252, 72, 225],
    [335, 56, 173], [401, 52, 204], [462, 60, 150], [532, 46, 185],
  ];
  const signals = [
    { label: "Cloud", left: "14%", top: "22%", icon: FiCloud },
    { label: "Location", left: "72%", top: "28%", icon: FiMapPin },
    { label: "Signal", left: "83%", top: "55%", icon: FiWifi },
  ];

  return (
    <div className="ret-visual">
      <div className="ret-ground-line" />
      <div className="ret-ground-orbit ret-ground-orbit-large" />
      <div className="ret-ground-orbit ret-ground-orbit-small" />
      {buildings.map(([x, width, height], index) => (
        <div key={index} className="ret-building" style={{ left: `${x / 6.2}%`, width: `${width / 6.2}%`, height: `${height / 1.15}px` }}>
          <div className="ret-windows">{Array.from({ length: 18 }).map((_, windowIndex) => <span key={windowIndex} />)}</div>
        </div>
      ))}
      <div className="ret-tower"><span className="ret-tower-spire" /><span className="ret-tower-light" /></div>
      {signals.map(({ label, left, top, icon: Icon }) => <span className="ret-signal" style={{ left, top }} title={label} key={label}><Icon /></span>)}
      <svg className="ret-network" viewBox="0 0 800 310" preserveAspectRatio="none" aria-hidden="true">
        <path d="M60 255 C180 185, 240 270, 360 175 S610 135, 755 60" />
        <path className="ret-network-dashed" d="M120 75 C240 130, 350 50, 470 105 S650 230, 750 185" />
      </svg>
    </div>
  );
}

export function RealEstateTechnologyModal({ show, onHide, onExplore }) {
  return (
    <Modal show={show} onHide={onHide} centered size="xl" dialogClassName="ret-dialog" contentClassName="ret-modal" backdropClassName="ret-backdrop">
      <Button variant="link" className="ret-close" onClick={onHide} aria-label="Close Real Estate Technology"><FiX /></Button>
      <section className="ret-theme">
        <div className="ret-glow ret-glow-left" /><div className="ret-glow ret-glow-right" />
        <div className="ret-container">
          <div className="ret-main-grid">
            <div className="ret-hero-copy">
              <div className="ret-eyebrow">Real Estate Technology</div>
              <h2>Transform every stage of real estate <span>operations.</span></h2>
              <div className="ret-orange-line" />
              <p>Connected technology, intelligent data and modern platforms for the complete real estate lifecycle.</p>
            </div>
            <SmartCityVisual />
            <div className="ret-capability-grid">
              {capabilities.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article
                    className={`ret-capability-card${index === 2 ? " ret-capability-orange" : ""}`}
                    key={item.number}
                  >
                    <div className="ret-capability-heading"><strong>{item.number}</strong><span className="ret-capability-icon"><Icon /></span></div>
                    <h3>{item.title}</h3><p>{item.description}</p>
                    <button type="button" onClick={() => onExplore?.(item, index)}>Explore capability <FiArrowRight /></button>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="ret-benefits">
            {benefits.map(({ title, description, icon: Icon }, index) => (
              <div className={`ret-benefit${index < benefits.length - 1 ? " ret-benefit-bordered" : ""}`} key={title}>
                <span><Icon /></span><div><h4>{title}</h4><p>{description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Modal>
  );
}
