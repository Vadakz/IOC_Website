import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import "./Insights.css";

const articles = [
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
    featured: true,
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
  {
    id: 4,
    category: "Technology",
    date: "October 2026",
    readTime: "5 min read",
    title: "Technology Transforming Facility Management",
    description:
      "From digital monitoring to smarter maintenance planning, technology is changing how facilities are managed and maintained.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    category: "Workplace",
    date: "September 2026",
    readTime: "4 min read",
    title: "Creating Better Workplace Environments",
    description:
      "A well-managed workplace supports employee comfort, safety, productivity and the overall experience of building occupants.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    category: "Facility Management",
    date: "September 2026",
    readTime: "5 min read",
    title: "The Importance of Preventive Maintenance",
    description:
      "Understand how planned inspections and preventive maintenance can help reduce unexpected downtime and extend asset life.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
  },
];

const categories = [
  { value: "All", translationKey: "all" },
  { value: "Facility Management", translationKey: "facilityManagement" },
  { value: "Operations", translationKey: "operations" },
  { value: "Sustainability", translationKey: "sustainability" },
  { value: "Technology", translationKey: "technology" },
  { value: "Workplace", translationKey: "workplace" },
];

function Insights() {
  const { t, i18n } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("All");
  const isArabic = i18n.resolvedLanguage?.startsWith("ar");

  const reveal = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const slideFromRight = {
    hidden: { opacity: 0, x: 55 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const featuredArticle = articles.find((article) => article.featured);

  const filteredArticles =
    activeCategory === "All"
      ? articles.filter((article) => !article.featured)
      : articles.filter(
        (article) =>
          article.category === activeCategory && !article.featured
      );

  const articleTranslation = (article, field) => {
    const key = `insights.articles.${article.id}.${field}`;

    return i18n.getResource(
      i18n.resolvedLanguage || i18n.language,
      "translation",
      key
    ) || article[field];
  };

  const categoryTranslationKey = {
    "Facility Management": "facilityManagement",
    Operations: "operations",
    Sustainability: "sustainability",
    Technology: "technology",
    Workplace: "workplace",
  };

  const translatedCategory = (category) => {
    const key = categoryTranslationKey[category];
    return key
      ? t(`insights.categories.${key}`, category)
      : category;
  };

  return (
    <main className="insights-page" dir={isArabic ? "rtl" : "ltr"}>
      {/* PAGE HERO */}
      <section className="insights-hero">
        <div className="insights-hero-overlay"></div>

        <div className="insights-container insights-hero-content">
          <motion.span
            className="insights-eyebrow"
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            {t("insights.eyebrow", "KNOWLEDGE. PERSPECTIVES. INNOVATION.")}
          </motion.span>

          <motion.h1
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.12 }}
          >
            {t("insights.title", "Blogs &")}{" "}
            <span>{t("insights.titleHighlight", "Insights")}</span>
          </motion.h1>

          <motion.p
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.22 }}
          >
            {t(
              "insights.subtitle",
              "Ideas, insights and perspectives on facility management, operations, sustainability and the future of our industry."
            )}
          </motion.p>
        </div>

        <div className="insights-hero-decoration"></div>
      </section>

      {/* FEATURED ARTICLE */}
      {featuredArticle && (
        <section className="insights-featured-section">
          <div className="insights-container">
            <motion.div
              className="insights-section-heading"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div>
                <span className="insights-section-label">
                  {t("insights.featuredLabel", "EDITOR'S PICK")}
                </span>
                <h2>
                  {t("insights.featuredTitle", "Featured Article")}
                </h2>
              </div>
            </motion.div>

            <motion.article
              className="insights-featured-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
            >
              <div className="insights-featured-image">
                <img
                  src={featuredArticle.image}
                  alt={articleTranslation(featuredArticle, "title")}
                  loading="lazy"
                />

                <span className="insights-featured-badge">
                  {t("insights.featuredBadge", "Featured")}
                </span>
              </div>

              <div className="insights-featured-content">
                <div className="insights-article-meta">
                  <span>{translatedCategory(featuredArticle.category)}</span>
                  <span>{articleTranslation(featuredArticle, "date")}</span>
                </div>

                <h3>{articleTranslation(featuredArticle, "title")}</h3>

                <p>{articleTranslation(featuredArticle, "description")}</p>

                <div className="insights-featured-footer">
                  <span>{articleTranslation(featuredArticle, "readTime")}</span>
                  <span className="insights-coming-soon">
                    {t("insights.comingSoon", "Article coming soon")}
                  </span>
                </div>
              </div>
            </motion.article>
          </div>
        </section>
      )}

      {/* ARTICLES */}
      <section
        className="insights-articles-section"
        id="insights-articles"
      >
        <div className="insights-container">
          <motion.div
            className="insights-section-heading insights-list-heading"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div>
              <span className="insights-section-label">
                {t("insights.latestLabel", "STAY INFORMED")}
              </span>

              <h2>{t("insights.latestTitle", "Latest Articles")}</h2>

              <p>
                {t(
                  "insights.latestDescription",
                  "Explore our perspectives on the topics shaping our industry."
                )}
              </p>
            </div>
          </motion.div>

          {/* CATEGORY FILTERS */}
          <motion.div
            className="insights-filters"
            aria-label={
              isArabic
                ? "تصفية المقالات حسب الفئة"
                : "Filter articles by category"
            }
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.07 } },
            }}
          >
            {categories.map((category) => (
              <motion.button
                variants={reveal}
                key={category.value}
                type="button"
                className={
                  activeCategory === category.value
                    ? "insights-filter active"
                    : "insights-filter"
                }
                onClick={() => setActiveCategory(category.value)}
                aria-pressed={activeCategory === category.value}
              >
                {t(
                  `insights.categories.${category.translationKey}`,
                  category.value
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* ARTICLE GRID */}
          {filteredArticles.length > 0 ? (
            <div className="insights-article-grid">
              {filteredArticles.map((article, index) => (
                <motion.article
                  className="insights-article-card"
                  key={article.id}
                  variants={slideFromRight}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.75,
                    delay: (filteredArticles.length - index - 1) * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="insights-card-image">
                    <img
                      src={article.image}
                      alt={articleTranslation(article, "title")}
                      loading="lazy"
                    />

                    <span className="insights-card-category">
                      {translatedCategory(article.category)}
                    </span>
                  </div>

                  <div className="insights-card-content">
                    <div className="insights-card-meta">
                      <span>{articleTranslation(article, "date")}</span>
                      <span>{articleTranslation(article, "readTime")}</span>
                    </div>

                    <h3>{articleTranslation(article, "title")}</h3>

                    <p>{articleTranslation(article, "description")}</p>

                    <div className="insights-card-footer">
                      <span className="insights-coming-soon">
                        {t("insights.comingSoon", "Article coming soon")}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="insights-empty-state">
              <h3>{t("insights.noArticles", "No articles found")}</h3>
              <p>
                {t(
                  "insights.noArticlesDescription",
                  "There are currently no articles in this category."
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="insights-cta">
        <motion.div
          className="insights-container insights-cta-content"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div>
            <span className="insights-cta-label">
              {t("insights.ctaLabel", "LET'S CONNECT")}
            </span>

            <h2>
              {t(
                "insights.ctaTitle",
                "Looking for a reliable operations partner?"
              )}
            </h2>

            <p>
              {t(
                "insights.ctaDescription",
                "Get in touch with our team to learn more about our services and capabilities."
              )}
            </p>
          </div>

          <Link to="/contact" className="insights-cta-button">
            {t("insights.ctaButton", "Contact Us")}
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

export default Insights;
