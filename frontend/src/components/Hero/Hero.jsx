import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./Hero.css";
import heroBackground from "../../assets/images/hero-bg.jpg";
import CountUp from "../../components/CountUp";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Statistics enter from the right, one card at a time.
// The reversed delay makes the rightmost card appear first.
const statCardReveal = {
  hidden: {
    opacity: 0,
    x: 65,
  },
  visible: (delayOrder) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay: delayOrder * 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero() {
  const { t } = useTranslation();

  const statistics = t("hero.stats", {
    returnObjects: true,
  });

  const badges = t("hero.badges", {
    returnObjects: true,
  });

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      <div className="hero-overlay" />

      <motion.div
        className="hero-decoration hero-decoration-one"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
      />

      <motion.div
        className="hero-decoration hero-decoration-two"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.2 }}
      />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-eyebrow" variants={fadeUp}>
            <span className="hero-eyebrow-line" />
            {t("hero.label")}
          </motion.div>

          <motion.h1 variants={fadeUp}>
            {t("hero.titleFirst")}
            <span>{t("hero.titleSecond")}</span>
          </motion.h1>

          <motion.p className="hero-description" variants={fadeUp}>
            {t("hero.description")}
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <button
              type="button"
              className="hero-button hero-button-primary"
              onClick={() => scrollToSection("services")}
            >
              {t("hero.explore")}
              <span aria-hidden="true">{t("common.arrow")}</span>
            </button>

            <Link to="/contact" className="hero-button hero-button-secondary">
              {t("hero.requestQuote")}
            </Link>
          </motion.div>

          <motion.div
            className="hero-certifications"
            variants={staggerContainer}
          >
            {badges.map((badge) => (
              <motion.span key={badge} variants={fadeUp}>
                {badge}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-statistics"
          initial="hidden"
          animate="visible"
        >
          {statistics.map((stat, index) => (
            <motion.article
              className="hero-stat-card"
              key={stat.label}
              custom={statistics.length - index - 1}
              variants={statCardReveal}
              whileHover={{
                y: -8,
                transition: { duration: 0.25 },
              }}
            >
              <strong>
                <CountUp value={stat.value} duration={2200} />
              </strong>

              <span>{stat.label}</span>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="hero-scroll"
        aria-label={t("hero.scrollLabel")}
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span>{t("hero.scroll")}</span>
        <span className="hero-scroll-line" />
      </motion.button>
    </section>
  );
}
