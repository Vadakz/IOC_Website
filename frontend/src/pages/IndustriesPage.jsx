import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import clients from "../data/clients";
import PageTransition from "../components/PageTransition";

import "./IndustriesPage.css";

/* ==========================================================
   INDUSTRIES DATA
========================================================== */

const industries = [
  {
    title: "Commercial",
    description:
      "Integrated facility management solutions for offices, corporate buildings and business centres.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 21V3h11v6h5v12h-7v-4h-2v4H4Zm3-14h2V5H7v2Zm4 0h2V5h-2v2ZM7 11h2V9H7v2Zm4 0h2V9h-2v2Zm-4 4h2v-2H7v2Zm8-2v2h2v-2h-2Zm0 6h2v-2h-2v2Z" />
      </svg>
    ),
  },
  {
    title: "Industrial",
    description:
      "Reliable operational support for factories, warehouses and industrial facilities.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 21V9l6 3V9l6 3V5h4v16H3Zm3-3h2v-3H6v3Zm5 0h2v-3h-2v3Zm5 0h2v-3h-2v3Z" />
      </svg>
    ),
  },
  {
    title: "Healthcare",
    description:
      "Safe, hygienic and compliant facility services for hospitals, clinics and medical centres.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3h6v4h4v6h-4v4H9v-4H5V7h4V3Zm2 2v4H7v2h4v4h2v-4h4V9h-4V5h-2Z" />
      </svg>
    ),
  },
  {
    title: "Hospitality",
    description:
      "Professional facility support for hotels, accommodation facilities and hospitality properties.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 19v-7h2V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v5h2v7h-2v-2H6v2H4Zm4-7h8V7a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v5Zm-2 3h12v-1H6v1Z" />
      </svg>
    ),
  },
  {
    title: "Education",
    description:
      "Clean, safe and efficient environments for schools, colleges and universities.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 10 5-10 5L4 9v6H2V8l10-5Zm-6 9.5 6 3 6-3V17c0 2-2.7 4-6 4s-6-2-6-4v-4.5Z" />
      </svg>
    ),
  },
  {
    title: "Retail",
    description:
      "Responsive facility management for shopping malls, showrooms and retail outlets.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3h14l2 5v2a3 3 0 0 1-1 2.2V21H4v-8.8A3 3 0 0 1 3 10V8l2-5Zm1.3 2-1.2 3h13.8l-1.2-3H6.3ZM6 13v6h12v-6a4.8 4.8 0 0 1-2-.4 4.8 4.8 0 0 1-4 0 4.8 4.8 0 0 1-4 0 4.8 4.8 0 0 1-2 .4Z" />
      </svg>
    ),
  },
];

const MotionLink = motion(Link);

const ease = [0.22, 1, 0.36, 1];

const revealUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
};

const revealFromLeft = {
  hidden: { opacity: 0, x: -35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease },
  },
};

const revealFromRight = {
  hidden: { opacity: 0, x: 35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, x: 45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease },
  },
};

export default function IndustriesPage() {
  const { t } = useTranslation();

  const movingClients = [...clients, ...clients];

  const localizedIndustries = t("industries.items", {
    returnObjects: true,
  });

  return (
    <PageTransition>
      <main className="industries-page">

        {/* CLIENTS SECTION */}

        <section className="clients-section" id="clients">
          <div className="industries-page-container">
            <motion.div
              className="clients-section-header"
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div>
                <span>{t("industries.clientsLabel")}</span>
                <h2>{t("industries.clientsTitle")}</h2>
              </div>

              <p>{t("industries.clientsDescription")}</p>
            </motion.div>
          </div>

          {/* Keep the existing CSS marquee movement unchanged. */}
          <motion.div
            className="clients-marquee"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease,
            }}
          >
            <div className="clients-track">
              {movingClients.map((client, index) => (
                <motion.article
                  className="client-logo-card"
                  key={`${client.name}-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.55,
                    delay: (index % clients.length) * 0.07,
                    ease,
                  }}
                >
                  <img
                    src={client.logo}
                    alt={t("industries.clientLogoAlt", {
                      client: client.name,
                    })}
                  />

                  <span>{client.name}</span>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* INDUSTRIES OVERVIEW SECTION */}

        <section
          className="industries-overview"
          id="industry-list"
        >
          <div className="industries-page-container industries-overview-layout">

            {/* LEFT CONTENT */}

            <motion.div
              className="industries-overview-copy"
              variants={revealFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <span className="industries-section-label">
                {t("industries.expertiseLabel")}
              </span>

              <h1>
                {t("industries.expertiseTitle")}
              </h1>

              <p>
                {t("industries.expertiseDescription")}
              </p>

              {/*<Link
                to="/contact"
                className="industries-explore-button"
              >
                {t("industries.partnerButton")}
                <span aria-hidden="true">
                  {t("common.arrow")}
                </span>
              </Link>*/}

              <motion.div
                className="industries-copy-decoration"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.14, delayChildren: 0.25 },
                  },
                }}
              >
                {[0, 1, 2].map((item) => (
                  <motion.span
                    key={item}
                    variants={{
                      hidden: { opacity: 0, scaleX: 0 },
                      visible: {
                        opacity: 1,
                        scaleX: 1,
                        transition: { duration: 0.5, ease },
                      },
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT INDUSTRY CARDS */}

            <div className="industries-page-grid">
              {industries.map((industry, index) => {
                const translatedIndustry = localizedIndustries[index];

                return (
                  <motion.article
                    className="industries-page-card"
                    key={industry.title}
                    initial={{ opacity: 0, x: 70 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.3,
                      ease,
                    }}
                  >
                    <motion.div
                      className="industries-page-icon"
                      initial={{ opacity: 0, scale: 0.75 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: 0.12 + index * 0.04,
                        ease,
                      }}
                    >
                      {industry.icon}
                    </motion.div>

                    <div className="industries-card-text">
                      <h3>{translatedIndustry.title}</h3>
                      <p>{translatedIndustry.description}</p>
                    </div>

                    <span className="industries-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.article>
                );
              })}
            </div>

          </div>
        </section>

        {/* CONTACT CTA */}

        <section className="industries-cta">
          <motion.div
            className="industries-page-container industries-cta-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={staggerContainer}
          >
            <motion.div variants={revealFromLeft}>
              <span>{t("industries.partnerLabel")}</span>
              <h2>{t("industries.partnerTitle")}</h2>
            </motion.div>

            <MotionLink
              to="/contact"
              variants={revealFromRight}
            >
              {t("industries.partnerButton")}
              <span aria-hidden="true">
                {t("common.arrow")}
              </span>
            </MotionLink>
          </motion.div>
        </section>

      </main>
    </PageTransition>
  );
}
