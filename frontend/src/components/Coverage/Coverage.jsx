import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./Coverage.css";

/* Current IOC operational locations */
const locations = [
  { key: "Riyadh", icon: "riyadh" },
  { key: "Jeddah", icon: "jeddah" },
  { key: "Dammam", icon: "dammam" },
  { key: "Jubail", icon: "jubail" },
];

function CityIcon({ type }) {
  const common = {
    className: "coverage-city-icon",
    viewBox: "0 0 48 48",
    "aria-hidden": "true",
  };

  if (type === "riyadh") {
    return (
      <svg {...common}>
        <path d="M9 40V15l10-5v30M19 40V7l10-3v36M29 40V17l10-4v27" />
        <path d="M14 20h1m-1 6h1m-1 6h1m10-20h1m-1 6h1m-1 6h1m-1 6h1m10-9h1m-1 6h1m-1 6h1M6 40h36" />
      </svg>
    );
  }

  if (type === "jeddah") {
    return (
      <svg {...common}>
        <path d="M18 40h12M21 40V16h6v24M19 16h10l-2-5h-6zM22 11V6h4v5M20 23h8M20 29h8M20 35h8" />
        <path d="M24 3v3m-8 34 3-3m14 3-3-3" />
      </svg>
    );
  }

  if (type === "dammam") {
    return (
      <svg {...common}>
        <path d="M24 5 36 11 30 25 24 42 18 25 12 11z" />
        <path d="m12 11 12 5 12-5M18 25h12M24 16v26M20 31h8" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M8 40h33M11 40V25h9v15M20 40V16h9v24M29 40V8h9v32" />
      <path d="M14 29h3m-3 5h3m7-14h3m-3 6h3m-3 6h3m7-19h3m-3 6h3m-3 6h3" />
      <path d="m7 19 8-5 6 3 8-9" />
      <path d="M27 8h2v2" />
    </svg>
  );
}

const revealLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const revealRight = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/* City rows reveal sequentially from top to bottom */
const cityListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.12,
    },
  },
};

const cityRowVariants = {
  hidden: {
    opacity: 0,
    y: -18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Coverage() {
  const { t } = useTranslation();

  return (
    <section id="coverage" className="coverage-section">
      <div className="coverage-container">
        <div className="coverage-content">
          <motion.div
            className="coverage-copy"
            variants={revealLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="coverage-eyebrow">
              <span />
              {t("coverage.label")}
            </div>

            <h2 className="coverage-title">
              {t("coverage.title")} {t("coverage.titleAccent")}
            </h2>

            <p className="coverage-intro">
              {t("coverage.description")}
            </p>

            <motion.div
              className="coverage-city-list"
              variants={cityListVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
            >
              {locations.map((location) => (
                <motion.div
                  className="coverage-city-row"
                  key={location.key}
                  variants={cityRowVariants}
                >
                  <div className="coverage-city-icon-wrap">
                    <CityIcon type={location.icon} />
                  </div>

                  <div className="coverage-city-text">
                    <h3>
                      {t(`coverage.locations.${location.key}.name`)}
                    </h3>
                    <p>
                      {t(`coverage.locations.${location.key}.region`)}
                    </p>
                  </div>

                  <span className="coverage-city-arrow" aria-hidden="true">
                    {t("common.arrow")}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="coverage-map-illustration"
            variants={revealRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/coverage-saudi-map.png`}
              alt={t("coverage.mapAlt", {
                defaultValue: "Map of Saudi Arabia showing IOC operational locations in Riyadh, Jeddah, Dammam and Jubail",
              })}
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
