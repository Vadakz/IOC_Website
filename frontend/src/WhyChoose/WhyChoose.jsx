import "./WhyChoose.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const strengths = [
  {
    number: "01",
    title: "Operational Excellence",
    description:
      "Efficient, reliable and performance-driven services designed to support continuous business operations.",
    points: [
      "Reliable service delivery",
      "Continuous improvement",
      "Performance-focused operations",
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 4.5 13h6L9.8 22 19.5 10h-6L13 2Z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Quality & Compliance",
    description:
      "Our operations follow strict quality, safety and regulatory standards across every service.",
    points: [
      "Safety-first approach",
      "Quality control systems",
      "Regulatory compliance",
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2 4.5 5v6.2c0 4.7 3.1 8.9 7.5 10.8 4.4-1.9 7.5-6.1 7.5-10.8V5L12 2Zm-1.1 14.2-3.2-3.1 1.4-1.4 1.8 1.8 4.1-4.1 1.4 1.4-5.5 5.4Z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Experienced Team",
    description:
      "Skilled professionals and experienced operational teams committed to delivering dependable results.",
    points: [
      "Qualified professionals",
      "Dedicated support teams",
      "Industry experience",
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3ZM8 11c1.7 0 3-1.3 3-3S9.7 5 8 5 5 6.3 5 8s1.3 3 3 3Zm0 2c-3.3 0-6 1.7-6 4v2h12v-2c0-2.3-2.7-4-6-4Zm8 0c-.5 0-1 .1-1.5.1 1 .9 1.5 2.2 1.5 3.9v2h6v-2c0-2.3-2.7-4-6-4Z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Nationwide Capability",
    description:
      "Strategic operational presence supporting clients across major commercial and industrial cities.",
    points: [
      "Riyadh and Jeddah",
      "Dammam and Jubail",
      "Flexible service deployment",
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a8 8 0 0 0-8 8c0 5.7 8 12 8 12s8-6.3 8-12a8 8 0 0 0-8-8Zm0 11.2A3.2 3.2 0 1 1 12 6.8a3.2 3.2 0 0 1 0 6.4Z" />
      </svg>
    ),
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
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

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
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

export default function WhyChoose() {
  const { t } = useTranslation();
  const localizedStrengths = t("whyChoose.strengths", {
    returnObjects: true,
  });

  return (
    <section className="why-choose-section" id="why-choose">
      <div className="why-choose-container">
        <motion.div
          className="why-choose-header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className="why-choose-heading"
            variants={fadeLeft}
          >
            <span className="why-choose-label">
              {t("whyChoose.label")}
            </span>

            <h2>
              {t("whyChoose.title")}
              <span> {t("whyChoose.titleAccent")}</span>
            </h2>
          </motion.div>

          <motion.div
            className="why-choose-intro"
            variants={fadeRight}
          >
            <p>{t("whyChoose.intro")}</p>

            <div className="why-choose-highlight">
              <strong>40+</strong>
              <span>{t("whyChoose.years")}</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="why-choose-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {strengths.map((strength, index) => {
            const content = localizedStrengths[index];

            return (
              <motion.article
                className="why-choose-card"
                key={content.title}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="why-choose-card-top">
                  <div className="why-choose-icon">{strength.icon}</div>
                  <span className="why-choose-number">{strength.number}</span>
                </div>

                <h3>{content.title}</h3>

                <p>{content.description}</p>

                <ul>
                  {content.points.map((point) => (
                    <li key={point}>
                      <span></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="why-choose-bottom">
          <div>
            <span className="why-choose-status-dot"></span>

            <p>
              {t("whyChoose.bottom")}
            </p>
          </div>

          <Link to="/industries" >
            {t("whyChoose.industriesLink")}
            <span aria-hidden="true">{t("common.arrow")}</span>
          </Link>

        </div>
      </div>
    </section>
  );
}
