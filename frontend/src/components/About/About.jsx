
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import "./About.css";
import aboutImage from "../../assets/images/about/about-40-years.png";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

export default function About() {
  const { t } = useTranslation();

  const highlights = t("about.highlights", {
    returnObjects: true,
  });

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">

          {/* IMAGE */}

          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.img
              src={aboutImage}
              alt={t("about.imageAlt")}
              className="about-image"
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.4,
                ease: "easeOut",
              }}
            />
          </motion.div>

          {/* CONTENT */}

          <motion.div
            className="about-content"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span
              className="about-label"
              variants={fadeUp}
            >
              {t("about.label")}
            </motion.span>

            <motion.h2 variants={fadeUp}>
              {t("about.title")}
              <span>{t("about.titleAccent")}</span>
            </motion.h2>

            <motion.p variants={fadeUp}>
              {t("about.paragraphOne")}
            </motion.p>

            <motion.p variants={fadeUp}>
              {t("about.paragraphTwo")}
            </motion.p>

            {/* HIGHLIGHTS */}

            <motion.div
              className="about-highlights"
              variants={staggerContainer}
            >
              {highlights.map((highlight) => (
                <motion.div
                  className="about-highlight"
                  key={highlight.label}
                  variants={fadeUp}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.25 },
                  }}
                >
                  <strong>{highlight.value}</strong>
                  <span>{highlight.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* LEARN MORE */}

            <motion.div variants={fadeUp}>
              <Link
                to="/journey"
                className="about-button"
              >
                {t("about.button")}

                <span aria-hidden="true">
                  {t("common.arrow")}
                </span>
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
