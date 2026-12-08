
import "./Journey.css";

import { useTranslation } from "react-i18next";
import mawaridLogo from "../../assets/images/mawarid-logo.png";
import ecoLogo from "../../assets/images/eco-logo.png";
import iocLogo from "../../assets/images/ioc-logo.png";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
    FaArrowRight,
    FaBuilding,
    FaLeaf,
    FaShieldAlt,
    FaGlobeAsia,
    FaUsers,
    FaClock,
} from "react-icons/fa";

import PageTransition from "../../components/PageTransition";


/* ==========================================================
   IOC TODAY STATS
========================================================== */

const journeyStats = [
    { key: "years", icon: FaClock },
    { key: "clients", icon: FaUsers },
    { key: "coverage", icon: FaGlobeAsia },
];


/* ==========================================================
   JOURNEY ANIMATION VARIANTS
========================================================== */

const journeyContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.16,
            delayChildren: 0.1,
        },
    },
};

const journeyItem = {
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

const journeyLeft = {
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

const journeyRight = {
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


/* ==========================================================
   JOURNEY PAGE
========================================================== */

export default function Journey() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const goToServices = () => {
        navigate("/#services");

        setTimeout(() => {
            const servicesSection = document.getElementById("services");

            if (servicesSection) {
                servicesSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        }, 300);
    };

    return (
        <PageTransition>
            <main className="journey-page">

                {/* ======================================================
                    HERO SECTION
                ====================================================== */}

                <section className="journey-hero">
                    <motion.div
                        className="journey-container journey-hero-content"
                        variants={journeyContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.span
                            className="journey-eyebrow"
                            variants={journeyItem}
                        >
                            {t("journey.hero.label")}
                        </motion.span>

                        <motion.h1 variants={journeyItem}>
                            {t("journey.hero.title")}
                            <span> {t("journey.hero.accent")}</span>
                        </motion.h1>

                        <motion.p variants={journeyItem}>
                            {t("journey.hero.description")}
                        </motion.p>

                        <motion.div
                            className="journey-hero-years"
                            variants={journeyItem}
                        >
                            <span>1968</span>

                            <div className="journey-hero-line">
                                <span />
                            </div>

                            <span>{t("journey.hero.today")}</span>
                        </motion.div>
                    </motion.div>
                </section>


                {/* ======================================================
                    FOUNDATION SECTION
                    MAWARID HOLDING — 1968
                ====================================================== */}

                <section className="journey-foundation">
                    <motion.div
                        className="journey-container"
                        variants={journeyContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <motion.div
                            className="journey-section-heading"
                            variants={journeyItem}
                        >
                            <div>
                                <span className="journey-eyebrow">
                                    {t("journey.foundation.label")}
                                </span>

                                <h2>
                                    {t("journey.foundation.title")}
                                </h2>
                            </div>

                            <p>
                                {t("journey.foundation.description")}
                            </p>
                        </motion.div>

                        <motion.div
                            className="journey-foundation-card"
                            variants={journeyItem}
                        >
                            <div className="journey-foundation-year">
                                <span>1968</span>
                            </div>

                            <div className="journey-foundation-logo">
                                <img
                                    src={mawaridLogo}
                                    alt="Mawarid Holding"
                                />
                            </div>

                            <div className="journey-foundation-content">
                                <span>
                                    {t("journey.foundation.companyType")}
                                </span>

                                <h3>
                                    {t("journey.foundation.company")}
                                </h3>

                                <p>
                                    {t("journey.foundation.text")}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </section>


                {/* ======================================================
                    ECO + IOC CONNECTION
                ====================================================== */}

                <section className="journey-connection">
                    <div className="journey-container">

                        <motion.div
                            className="journey-connection-heading"
                            variants={journeyContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            <motion.span
                                className="journey-eyebrow"
                                variants={journeyItem}
                            >
                                {t("journey.connection.label")}
                            </motion.span>

                            <motion.h2 variants={journeyItem}>
                                {t("journey.connection.title")}
                            </motion.h2>

                            <motion.p variants={journeyItem}>
                                {t("journey.connection.description")}
                            </motion.p>
                        </motion.div>


                        {/* ==================================================
                            MAWARID HOLDING
                        ================================================== */}

                        <motion.div
                            className="journey-group-structure"
                            variants={journeyContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                        >

                            <motion.div
                                className="journey-parent-company"
                                variants={journeyItem}
                            >
                                <div className="journey-company-mark">
                                    <img
                                        src={mawaridLogo}
                                        alt="Mawarid Holding"
                                    />
                                </div>

                                <div>
                                    <span>
                                        {t("journey.connection.holdingLabel")}
                                    </span>

                                    <h3>
                                        Mawarid Holding
                                    </h3>
                                </div>
                            </motion.div>


                            {/* CONNECTION LINE */}

                            <motion.div
                                className="journey-connection-line"
                                variants={journeyItem}
                            >
                                <span />
                            </motion.div>


                            {/* ==================================================
                                SISTER COMPANIES
                            ================================================== */}

                            <motion.div
                                className="journey-sister-companies"
                                variants={journeyContainer}
                            >

                                {/* ================= ECO ================= */}

                                <motion.article
                                    className="journey-company-card journey-eco-card"
                                    variants={journeyLeft}
                                >
                                    <div className="journey-company-top">

                                        <div className="journey-company-mark">
                                            <img
                                                src={ecoLogo}
                                                alt="ECO"
                                            />
                                        </div>

                                        <span className="journey-company-badge">
                                            {t("journey.connection.sisterCompany")}
                                        </span>

                                    </div>

                                    <h3>
                                        {t("journey.eco.name")}
                                    </h3>

                                    <p className="journey-company-full-name">
                                        {t("journey.eco.fullName")}
                                    </p>

                                    <p>
                                        {t("journey.eco.description")}
                                    </p>

                                    <div className="journey-company-note">
                                        {t("journey.eco.note")}
                                    </div>
                                </motion.article>


                                {/* ================= IOC ================= */}

                                <motion.article
                                    className="journey-company-card journey-ioc-card"
                                    variants={journeyRight}
                                >
                                    <div className="journey-company-top">

                                        <div className="journey-company-mark journey-company-mark-ioc">
                                            <img
                                                src={iocLogo}
                                                alt="IOC"
                                            />
                                        </div>

                                        <span className="journey-company-badge">
                                            {t("journey.connection.sisterCompany")}
                                        </span>

                                    </div>

                                    <h3>
                                        {t("journey.ioc.name")}
                                    </h3>

                                    <p className="journey-company-full-name">
                                        {t("journey.ioc.fullName")}
                                    </p>

                                    <p>
                                        {t("journey.ioc.description")}
                                    </p>

                                    <div className="journey-company-note">
                                        {t("journey.ioc.note")}
                                    </div>
                                </motion.article>

                            </motion.div>
                        </motion.div>
                    </div>
                </section>


                {/* ======================================================
                    YOU MAY KNOW US THROUGH ECO
                ====================================================== */}

                <section className="journey-legacy">
                    <div className="journey-container">

                        <motion.div
                            className="journey-legacy-card"
                            variants={journeyItem}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            <div className="journey-legacy-icon">
                                <FaShieldAlt />
                            </div>

                            <div className="journey-legacy-content">

                                <span className="journey-eyebrow">
                                    {t("journey.legacy.label")}
                                </span>

                                <h2>
                                    {t("journey.legacy.title")}
                                </h2>

                                <p>
                                    {t("journey.legacy.description")}
                                </p>

                                <div className="journey-legacy-highlight">
                                    {t("journey.legacy.highlight")}
                                </div>

                            </div>
                        </motion.div>
                    </div>
                </section>



                {/* ======================================================
    IOC TODAY
====================================================== */}

                <section className="journey-today">
                    <div className="journey-container">

                        <motion.div
                            className="journey-today-layout"
                            variants={journeyContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                        >

                            {/* LEFT CONTENT */}

                            <motion.div
                                className="journey-today-content"
                                variants={journeyLeft}
                            >

                                <motion.span
                                    className="journey-eyebrow"
                                    variants={journeyItem}
                                >
                                    {t("journey.today.label")}
                                </motion.span>

                                <motion.h2 variants={journeyItem}>
                                    {t("journey.today.title")}
                                    <span>
                                        {" "}
                                        {t("journey.today.accent")}
                                    </span>
                                </motion.h2>

                                <motion.p variants={journeyItem}>
                                    {t("journey.today.description")}
                                </motion.p>

                                <motion.div
                                    className="journey-sustainability"
                                    variants={journeyItem}
                                >
                                    <FaLeaf />

                                    <div>
                                        <span>
                                            {t("journey.today.sustainabilityLabel")}
                                        </span>

                                        <strong>
                                            {t("journey.today.sustainability")}
                                        </strong>
                                    </div>
                                </motion.div>

                            </motion.div>


                            {/* RIGHT STATISTICS */}

                            <motion.div
                                className="journey-stats"
                                variants={journeyContainer}
                            >

                                {journeyStats.map((stat) => {
                                    const Icon = stat.icon;

                                    return (
                                        <motion.div
                                            className="journey-stat-card"
                                            key={stat.key}
                                            variants={journeyRight}
                                        >

                                            <Icon />

                                            <strong>
                                                {t(
                                                    `journey.today.stats.${stat.key}.value`
                                                )}
                                            </strong>

                                            <span>
                                                {t(
                                                    `journey.today.stats.${stat.key}.label`
                                                )}
                                            </span>

                                        </motion.div>
                                    );
                                })}

                            </motion.div>

                        </motion.div>

                    </div>
                </section>



                {/* ======================================================
                    FINAL CTA
                ====================================================== */}

                <section className="journey-cta">
                    <motion.div
                        className="journey-container journey-cta-content"
                        variants={journeyContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <motion.div variants={journeyLeft}>
                            <span>
                                {t("journey.cta.label")}
                            </span>

                            <h2>
                                {t("journey.cta.title")}
                            </h2>

                            <p>
                                {t("journey.cta.description")}
                            </p>
                        </motion.div>

                        <motion.button
                            type="button"
                            onClick={goToServices}
                            className="journey-cta-button"
                            variants={journeyRight}
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            {t("journey.cta.button")}

                            <span aria-hidden="true">
                                <FaArrowRight />
                            </span>
                        </motion.button>
                    </motion.div>
                </section>

            </main>
        </PageTransition>
    );
}
