
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import "./services.css";
import services from "../../data/services";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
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

export default function Services() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.resolvedLanguage?.startsWith("ar");

  return (
    <section className="services-section" id="services">
      <div className="container">

        {/* SECTION HEADING */}

        <motion.div
          className="services-heading"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span variants={fadeUp}>
            {t("servicesSection.label")}
          </motion.span>

          <motion.h2 variants={fadeUp}>
            {t("servicesSection.title")}
          </motion.h2>

          <motion.p variants={fadeUp}>
            {t("servicesSection.description")}
          </motion.p>
        </motion.div>

        {/* SERVICES GRID */}

        <motion.div
          className="services-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            const localizedService = isArabic
              ? {
                  ...service,
                  ...t(`serviceItems.${service.slug}`, {
                    returnObjects: true,
                  }),
                }
              : service;

            return (
              <motion.div
                key={service.id}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25 },
                }}
              >
                <Link
                  className="service-card"
                  to={`/services/${service.slug}`}
                  aria-label={t("servicesSection.viewLabel", {
                    service: localizedService.title,
                  })}
                >
                  <span className="service-card-number">
                    {String(service.id).padStart(2, "0")}
                  </span>

                  <div className="service-icon">
                    <Icon />
                  </div>

                  <span className="service-card-category">
                    {localizedService.category}
                  </span>

                  <h3>{localizedService.title}</h3>

                  <p>{localizedService.shortDescription}</p>

                  <span className="service-link">
                    {t("servicesSection.learnMore")}
                    <span aria-hidden="true">
                      {t("common.arrow")}
                    </span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
