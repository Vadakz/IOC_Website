import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import "./InsightsPreview.css";

const previewArticles = [
  {
    id: 1,
    category: "Facility Management",
    date: "November 2026",
    readTime: "5 min read",
    title: "The Future of Integrated Facility Management",
    description:
      "Discover how integrated facility management brings multiple services together to improve operational efficiency, service quality and business performance.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    category: "Sustainability",
    date: "November 2026",
    readTime: "4 min read",
    title: "Building a More Sustainable Future",
    description:
      "Explore the importance of sustainable practices in facility operations, resource management and responsible business growth.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    category: "Operations",
    date: "October 2026",
    readTime: "6 min read",
    title: "Why Operational Excellence Matters",
    description:
      "Learn how structured processes, skilled teams and consistent service delivery contribute to reliable operational performance.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
  },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 35 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: index * 0.16,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function InsightsPreview() {
  const { t } = useTranslation();

  return (
    <section className="home-insights-section" aria-labelledby="home-insights-title">
      <div className="home-insights-container">
        <motion.div
          className="home-insights-heading"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="home-insights-heading-copy">
            <span className="home-insights-eyebrow">
              {t("insights.latestLabel", "STAY INFORMED")}
            </span>
            <h2 id="home-insights-title">
              {t("insights.latestTitle", "Latest Articles")}
            </h2>
            <p>
              {t(
                "insights.latestDescription",
                "Explore our perspectives on the topics shaping our industry."
              )}
            </p>
          </div>

          <Link to="/insights" className="home-insights-view-all">
            {t("insights.viewAll", "View All Insights")}
            <span aria-hidden="true">{t("common.arrow", "→")}</span>
          </Link>
        </motion.div>

        <div className="home-insights-grid">
          {previewArticles.map((article, index) => (
            <motion.article
              className="home-insights-card"
              key={article.id}
              custom={index}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              whileHover={{ y: -7 }}
            >
              <div className="home-insights-card-image">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                />
                <span className="home-insights-card-category">
                  {article.category}
                </span>
              </div>

              <div className="home-insights-card-content">
                <div className="home-insights-card-meta">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <span className="home-insights-coming-soon">
                  {t("insights.comingSoon", "Article coming soon")}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
