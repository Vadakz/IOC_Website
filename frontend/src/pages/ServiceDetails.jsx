
import { Link, useParams } from "react-router-dom";

import {
  FaArrowRight,
  FaCheck,
  FaChevronLeft,
} from "react-icons/fa";

import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import services from "../data/services";

import PageTransition from "../components/PageTransition";

import wasteManagementImage from "../assets/images/services/waste-management-hero-v2.webp";
import softFacilityImage from "../assets/images/services/soft-facility-management.png";
import pestControlImage from "../assets/images/services/pest-control.png";
import janitorialImage from "../assets/images/services/janitorial.png";
import mepImage from "../assets/images/services/mep.png";
import hardFacilityImage from "../assets/images/services/hard-facility-management.png";

import wasteContainerRange from "../assets/images/services/waste-container-range.png";
import wasteFleetCompactors from "../assets/images/services/waste-fleet-compactors.png";
import sewageDisposalFleet from "../assets/images/services/sewage-disposal-fleet.png";

import "./ServiceDetails.css";

export default function ServiceDetails() {
  const { t, i18n } = useTranslation();
  const { slug } = useParams();

  const isArabic = i18n.resolvedLanguage?.startsWith("ar");

  const service = services.find(
    (item) => item.slug === slug
  );

  /* ==========================================================
     SERVICE NOT FOUND
  ========================================================== */

  if (!service) {
    return (
      <main className="service-not-found">
        <span>404</span>

        <h1>
          {t("serviceDetails.notFound")}
        </h1>

        <p>
          {t("serviceDetails.notFoundDescription")}
        </p>

        <Link to="/">
          {t("serviceDetails.returnHome")}
        </Link>
      </main>
    );
  }

  /* ==========================================================
     SERVICE TYPES
  ========================================================== */

  const isWasteManagement =
    service.slug === "WasteManagement";

  const isSoftFacility =
    service.slug === "Soft-Facility-Management";

  const isPestControl =
    service.slug === "PestControl";

  const isJanitorial =
    service.slug === "Janitorial";

  const isHardFacility =
    service.slug === "Hard-Facility-Management";

  /* ==========================================================
     SERVICE ANIMATION COMPONENTS
     Enabled for Waste Management and Soft Facility Management.
  ========================================================== */

  const shouldAnimateService =
    isWasteManagement ||
    isSoftFacility ||
    isPestControl ||
    isJanitorial;

  const MotionDiv = shouldAnimateService ? motion.div : "div";
  const MotionFigure = shouldAnimateService ? motion.figure : "figure";
  const MotionAside = shouldAnimateService ? motion.aside : "aside";
  const MotionArticle = isWasteManagement ? motion.article : "article";
  const MotionOl = shouldAnimateService ? motion.ol : "ol";
  const MotionLi = shouldAnimateService ? motion.li : "li";
  const MotionSection = isSoftFacility ? motion.section : "section";

  /* ==========================================================
     HERO ANIMATIONS
  ========================================================== */

  const heroTextAnimation = shouldAnimateService
    ? {
      initial: { opacity: 0, y: 28 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.8,
        delay: 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }
    : {};

  const heroImageAnimation = shouldAnimateService
    ? {
      initial: { opacity: 0, x: 45 },
      animate: { opacity: 1, x: 0 },
      transition: {
        duration: 1,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1],
      },
    }
    : {};

  const heroOutcomesAnimation = shouldAnimateService
    ? {
      initial: { opacity: 0, y: 25 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.75,
        delay: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    }
    : {};

  /* ==========================================================
     SCROLL REVEAL ANIMATION
  ========================================================== */

  const scrollReveal = shouldAnimateService
    ? {
      initial: { opacity: 0, y: 35 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.2 },
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    }
    : {};

  /* ==========================================================
     CAPABILITIES CARD — RIGHT TO LEFT REVEAL
  ========================================================== */

  const featureBoxReveal = shouldAnimateService
    ? {
      initial: { opacity: 0, x: 60 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: true, amount: 0.2 },
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      },
    }
    : {};

  /* ==========================================================
     MEP SERVICE CARDS — RIGHT TO LEFT, ONE BY ONE
  ========================================================== */

  const mepCardVariants = {
    hidden: { opacity: 0, x: 55 },
    visible: (delay = 0) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  /* ==========================================================
     MEP SUPPORT TABS — SEQUENTIAL REVEAL
  ========================================================== */

  const mepSupportContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.14,
      },
    },
  };

  const mepSupportItem = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  /* ==========================================================
     EQUIPMENT ANIMATION
  ========================================================== */

  const equipmentAnimation = (delay = 0) =>
    isWasteManagement
      ? {
        initial: { opacity: 0, y: 35 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: {
          duration: 0.75,
          delay,
          ease: [0.22, 1, 0.36, 1],
        },
      }
      : {};

  /* ==========================================================
     PROCESS STAGGER ANIMATION
  ========================================================== */

  const processContainer = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0.16,
      },
    },
  };

  const processItem = {
    hidden: {
      opacity: 0,
      y: 25,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  /* ==========================================================
     SERVICE ICON
  ========================================================== */

  const Icon = service.icon;

  /* ==========================================================
     HERO IMAGE
  ========================================================== */

  const heroImage = isWasteManagement
    ? wasteManagementImage
    : isSoftFacility
      ? softFacilityImage
      : isPestControl
        ? pestControlImage
        : isJanitorial
          ? janitorialImage
          : isHardFacility
            ? hardFacilityImage
            : null;

  /* ==========================================================
     LOCALIZED SERVICE
  ========================================================== */

  const localizedService = isArabic
    ? {
      ...service,
      ...t(`serviceItems.${service.slug}`, {
        returnObjects: true,
      }),
    }
    : service;

  /* ==========================================================
     HERO STYLE
  ========================================================== */

  const heroModifierClass =
    isWasteManagement || isSoftFacility
      ? "service-details-hero--soft"
      : isPestControl
        ? "service-details-hero--pest"
        : isJanitorial
          ? "service-details-hero--janitorial"
          : isHardFacility
            ? "service-details-hero--hard"
            : "";

  /* ==========================================================
     HERO IMAGE STYLE
  ========================================================== */

  const heroVisualModifierClass =
    isWasteManagement || isSoftFacility
      ? "service-hero-visual--soft"
      : isPestControl
        ? "service-hero-visual--pest"
        : isJanitorial
          ? "service-hero-visual--janitorial"
          : isHardFacility
            ? "service-hero-visual--hard"
            : "";

  return (
    <PageTransition>
      <main className="service-details-page">

        {/* ======================================================
           HERO
        ====================================================== */}

        <section
          className={`service-details-hero ${heroModifierClass}`}
        >
          <div
            className="service-details-orb"
            aria-hidden="true"
          />

          <div className="container">

            {/* Back To Services */}

            <Link
              to="/#services"
              className="service-back-link"
            >
              <FaChevronLeft aria-hidden="true" />

              {t("serviceDetails.allServices")}
            </Link>

            <div className="service-hero-grid">

              {/* ==================================================
                 HERO CONTENT
              ================================================== */}

              <MotionDiv
                className="service-hero-copy"
                {...heroTextAnimation}
              >
                <div
                  className="service-details-icon"
                  aria-hidden="true"
                >
                  <Icon />
                </div>

                <span className="service-eyebrow">
                  {localizedService.category}
                </span>

                <h1>
                  {localizedService.title}
                </h1>

                <p>
                  {localizedService.shortDescription}
                </p>

                <Link
                  to="/contact"
                  className="service-hero-cta"
                >
                  {t("serviceDetails.discuss")}

                  <FaArrowRight
                    aria-hidden="true"
                  />
                </Link>
              </MotionDiv>

              {/* ==================================================
                 HERO IMAGE
              ================================================== */}

              {heroImage && (
                <MotionFigure
                  className={`service-hero-visual ${heroVisualModifierClass}`}
                  {...heroImageAnimation}
                >
                  <img
                    className="service-hero-image"
                    src={heroImage}
                    alt={localizedService.title}
                  />

                  {/* ==================================================
                     WASTE MANAGEMENT LOGO
                  ================================================== */}

                  {isWasteManagement && (
                    <img
                      className="service-vehicle-logo"
                      src={`${import.meta.env.BASE_URL}images/ioc-eco-logo.png`}
                      alt="IOC ECO Logo"
                    />
                  )}
                </MotionFigure>
              )}

              {/* ==================================================
                 SERVICE OUTCOMES
              ================================================== */}

              <MotionAside
                className="service-outcomes"
                aria-label={t(
                  "serviceDetails.benefitsLabel"
                )}
                {...heroOutcomesAnimation}
              >
                <span>
                  {t("serviceDetails.expect")}
                </span>

                <ul>
                  {localizedService.outcomes.map(
                    (outcome) => (
                      <li key={outcome}>
                        <FaCheck aria-hidden="true" />

                        {outcome}
                      </li>
                    )
                  )}
                </ul>
              </MotionAside>

            </div>
          </div>
        </section>

        {/* ======================================================
           SERVICE OVERVIEW + CAPABILITIES
        ====================================================== */}

        <section className="service-details-content">

          <div className="container service-details-grid">

            {/* ==================================================
               OVERVIEW
            ================================================== */}

            <MotionDiv
              className="service-overview"
              {...scrollReveal}
            >
              <span className="service-details-label">
                {t("serviceDetails.overview")}
              </span>

              <h2>
                {localizedService.overviewTitle}
              </h2>

              <p>
                {localizedService.description}
              </p>

              {/* ================================================
                 SECTORS
              ================================================= */}

              <div className="service-sectors">

                <h3>
                  {t("serviceDetails.sectors")}
                </h3>

                <div>
                  {localizedService.sectors.map(
                    (sector) => (
                      <span key={sector}>
                        {sector}
                      </span>
                    )
                  )}
                </div>

              </div>
            </MotionDiv>

            {/* ==================================================
               CAPABILITIES
            ================================================== */}

            <MotionAside
              className="service-feature-box"
              {...featureBoxReveal}
            >
              <span className="service-feature-kicker">
                {t("serviceDetails.capabilities")}
              </span>

              <h3>
                {t("serviceDetails.provide")}
              </h3>

              <ul>
                {localizedService.features.map(
                  (feature) => (
                    <li key={feature}>

                      <span aria-hidden="true">
                        <FaCheck />
                      </span>

                      {feature}

                    </li>
                  )
                )}
              </ul>
            </MotionAside>

          </div>
        </section>

        {/* ======================================================
           SOFT FACILITY MANAGEMENT
           INTEGRATED MEP
        ====================================================== */}

        {isSoftFacility && (
          <MotionSection
            className="soft-mep-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <div className="container">

              {/* ==================================================
                 MEP HEADER
              ================================================== */}

              <MotionDiv
                className="soft-mep-header"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >

                <div>

                  <span className="service-details-label">
                    {t("serviceDetails.softMep.label")}
                  </span>

                  <h2>
                    MEP{" "}
                    <span>
                      {t("serviceDetails.softMep.title")}
                    </span>
                  </h2>

                </div>

                <p>
                  {t(
                    "serviceDetails.softMep.description"
                  )}
                </p>

              </MotionDiv>

              {/* ==================================================
                 MEP CONTENT
              ================================================== */}

              <div className="soft-mep-content">

                {/* ==============================================
                   MEP IMAGE
                ============================================== */}

                <MotionDiv
                  className="soft-mep-image"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >

                  <img
                    src={mepImage}
                    alt={t(
                      "serviceDetails.softMep.imageAlt"
                    )}
                  />

                  <div className="soft-mep-image-overlay">

                    <span>
                      {t(
                        "serviceDetails.softMep.imageKicker"
                      )}
                    </span>

                    <strong>
                      {t(
                        "serviceDetails.softMep.imageTitle"
                      )}
                    </strong>

                  </div>

                </MotionDiv>

                {/* ==============================================
                   MEP SERVICES
                ============================================== */}

                <MotionDiv
                  className="soft-mep-list"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={{
                    hidden: {},
                    visible: {},
                  }}
                >

                  {/* Mechanical */}

                  <motion.div
                    className="soft-mep-item"
                    custom={0.14}
                    variants={mepCardVariants}
                  >

                    <span>
                      01
                    </span>

                    <div>

                      <h3>
                        {t(
                          "serviceDetails.softMep.mechanical.title"
                        )}
                      </h3>

                      <p>
                        {t(
                          "serviceDetails.softMep.mechanical.description"
                        )}
                      </p>

                    </div>

                  </motion.div>

                  {/* Electrical */}

                  <motion.div
                    className="soft-mep-item"
                    custom={0}
                    variants={mepCardVariants}
                  >

                    <span>
                      02
                    </span>

                    <div>

                      <h3>
                        {t(
                          "serviceDetails.softMep.electrical.title"
                        )}
                      </h3>

                      <p>
                        {t(
                          "serviceDetails.softMep.electrical.description"
                        )}
                      </p>

                    </div>

                  </motion.div>

                  {/* Plumbing */}

                  <motion.div
                    className="soft-mep-item"
                    custom={0.42}
                    variants={mepCardVariants}
                  >

                    <span>
                      03
                    </span>

                    <div>

                      <h3>
                        {t(
                          "serviceDetails.softMep.plumbing.title"
                        )}
                      </h3>

                      <p>
                        {t(
                          "serviceDetails.softMep.plumbing.description"
                        )}
                      </p>

                    </div>

                  </motion.div>

                  {/* HVAC */}

                  <motion.div
                    className="soft-mep-item"
                    custom={0.28}
                    variants={mepCardVariants}
                  >

                    <span>
                      04
                    </span>

                    <div>

                      <h3>
                        {t(
                          "serviceDetails.softMep.hvac.title"
                        )}
                      </h3>

                      <p>
                        {t(
                          "serviceDetails.softMep.hvac.description"
                        )}
                      </p>

                    </div>

                  </motion.div>

                </MotionDiv>

              </div>

              {/* ==================================================
                 MEP SUPPORT AREAS
              ================================================== */}

              <MotionDiv
                className="soft-mep-bottom"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={mepSupportContainer}
              >

                <motion.span variants={mepSupportItem}>
                  {t(
                    "serviceDetails.softMep.support.preventive"
                  )}
                </motion.span>

                <motion.span variants={mepSupportItem}>
                  {t(
                    "serviceDetails.softMep.support.inspections"
                  )}
                </motion.span>

                <motion.span variants={mepSupportItem}>
                  {t(
                    "serviceDetails.softMep.support.repairs"
                  )}
                </motion.span>

                <motion.span variants={mepSupportItem}>
                  {t(
                    "serviceDetails.softMep.support.building"
                  )}
                </motion.span>

              </MotionDiv>

            </div>
          </MotionSection>
        )}

        {/* ======================================================
           WASTE MANAGEMENT
           FLEET & EQUIPMENT
        ====================================================== */}

        {isWasteManagement && (
          <section className="waste-equipment-section">

            <div className="container">

              {/* ==================================================
                 SECTION HEADER
              ================================================== */}

              <MotionDiv
                className="waste-equipment-heading"
                {...scrollReveal}
              >
                <span className="service-details-label">
                  {t(
                    "serviceDetails.wasteEquipment.label"
                  )}
                </span>

                <h2>

                  {t(
                    "serviceDetails.wasteEquipment.title"
                  )}

                  <span>
                    {" "}

                    {t(
                      "serviceDetails.wasteEquipment.titleAccent"
                    )}

                  </span>

                </h2>

                <p>
                  {t(
                    "serviceDetails.wasteEquipment.description"
                  )}
                </p>

              </MotionDiv>

              {/* ==================================================
                 01. CONTAINER SOLUTIONS
              ================================================== */}

              <MotionArticle
                className="waste-equipment-block"
                {...equipmentAnimation(0)}
              >
                <div className="waste-equipment-block-heading">

                  <span>
                    01
                  </span>

                  <div>

                    <h3>
                      {t(
                        "serviceDetails.wasteEquipment.containers.title"
                      )}
                    </h3>

                    <p>
                      {t(
                        "serviceDetails.wasteEquipment.containers.description"
                      )}
                    </p>

                  </div>

                </div>

                <div className="waste-equipment-image-card">

                  <img
                    src={wasteContainerRange}
                    alt={t(
                      "serviceDetails.wasteEquipment.containers.alt"
                    )}
                  />

                </div>

              </MotionArticle>

              {/* ==================================================
                 02. COLLECTION & COMPACTION
              ================================================== */}

              <MotionArticle
                className="waste-equipment-block"
                {...equipmentAnimation(0.12)}
              >
                <div className="waste-equipment-block-heading">

                  <span>
                    02
                  </span>

                  <div>

                    <h3>
                      {t(
                        "serviceDetails.wasteEquipment.fleet.title"
                      )}
                    </h3>

                    <p>
                      {t(
                        "serviceDetails.wasteEquipment.fleet.description"
                      )}
                    </p>

                  </div>

                </div>

                <div className="waste-equipment-image-card">

                  <img
                    src={wasteFleetCompactors}
                    alt={t(
                      "serviceDetails.wasteEquipment.fleet.alt"
                    )}
                  />

                </div>

              </MotionArticle>

              {/* ==================================================
                 03. SEWAGE DISPOSAL
              ================================================== */}

              <MotionArticle
                className="waste-equipment-block"
                {...equipmentAnimation(0.24)}
              >
                <div className="waste-equipment-block-heading">

                  <span>
                    03
                  </span>

                  <div>

                    <h3>
                      {t(
                        "serviceDetails.wasteEquipment.sewage.title"
                      )}
                    </h3>

                    <p>
                      {t(
                        "serviceDetails.wasteEquipment.sewage.description"
                      )}
                    </p>

                  </div>

                </div>

                <div className="waste-equipment-image-card">

                  <img
                    src={sewageDisposalFleet}
                    alt={t(
                      "serviceDetails.wasteEquipment.sewage.alt"
                    )}
                  />

                </div>

              </MotionArticle>

            </div>

          </section>
        )}

        {/* ======================================================
           SERVICE PROCESS
        ====================================================== */}

        <section className="service-process-section">

          <div className="container">

            <MotionDiv
              className="service-process-heading"
              {...scrollReveal}
            >

              <div>

                <span className="service-details-label">
                  {t(
                    "serviceDetails.processLabel"
                  )}
                </span>

                <h2>
                  {t(
                    "serviceDetails.processTitle"
                  )}
                </h2>

              </div>

              <p>
                {t(
                  "serviceDetails.processDescription"
                )}
              </p>

            </MotionDiv>

            <MotionOl
              className="service-process-grid"
              variants={
                shouldAnimateService
                  ? processContainer
                  : undefined
              }
              initial={
                shouldAnimateService
                  ? "hidden"
                  : false
              }
              whileInView={
                shouldAnimateService
                  ? "visible"
                  : undefined
              }
              viewport={
                shouldAnimateService
                  ? { once: true, amount: 0.2 }
                  : undefined
              }
            >

              {localizedService.process.map(
                (step, index) => (

                  <MotionLi
                    key={step.title}
                    variants={
                      shouldAnimateService
                        ? processItem
                        : undefined
                    }
                  >

                    <span>
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <h3>
                      {step.title}
                    </h3>

                    <p>
                      {step.text}
                    </p>

                  </MotionLi>

                )
              )}

            </MotionOl>

          </div>

        </section>

      </main>
    </PageTransition>
  );
}
