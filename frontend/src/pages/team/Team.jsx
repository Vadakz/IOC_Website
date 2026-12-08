
/* ==========================================================
   IMPORTS
========================================================== */

import "./Team.css";

import { useTranslation } from "react-i18next";
import { FaUserTie, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

import PageTransition from "../../components/PageTransition";

import fdPhoto from "../../assets/images/team/FD.png";
import mdPhoto from "../../assets/images/team/md.png";
import salesManagerPhoto from "../../assets/images/team/sales-manager.png";
import operationsManagerPhoto from "../../assets/images/team/operations-manager.png";
import femalePlaceholder from "../../assets/images/team/female placeholder.jpg";


/* ==========================================================
   ANIMATION VARIANTS
========================================================== */

const teamContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

const teamItem = {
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

const teamLeft = {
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

const teamRight = {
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
   TEAM PAGE
========================================================== */

export default function Team() {
  const { t } = useTranslation();

  /* ========================================================
     MANAGEMENT TEAM
  ======================================================== */

  const leadershipTeam = [
    {
      key: "finance",
      photo: fdPhoto,
      linkedin: "https://www.linkedin.com/in/rajesh-kulkarni-30419a90/",
    },
    {
      key: "sales",
      photo: salesManagerPhoto,
      linkedin: "https://www.linkedin.com/in/saif-k-almajali-250b8626/",
    },
    {
      key: "operations",
      photo: operationsManagerPhoto,
      linkedin: "https://www.linkedin.com/in/ramy-youssef-/",
    },
    {
      key: "hrAdmin",
      photo: femalePlaceholder,
      linkedin: "https://www.linkedin.com/in/arwa-bin-ashban-aphri-2844021b6/",
    },
  ];

  /* ========================================================
     MANAGING DIRECTOR LINKEDIN
  ======================================================== */

  const managingDirectorLinkedin =
    "https://www.linkedin.com/in/charbel-keyrouz-77614a124/";

  return (
    <PageTransition>
      <main className="team-page">

        {/* ======================================================
            01. HERO SECTION
        ====================================================== */}

        <section className="team-hero">
          <motion.div
            className="team-container"
            variants={teamContainer}
            initial="hidden"
            animate="visible"
          >

            <motion.span
              className="team-eyebrow"
              variants={teamItem}
            >
              {t("team.hero.label")}
            </motion.span>

            <motion.h1 variants={teamItem}>
              {t("team.hero.title")}
              <span> {t("team.hero.accent")}</span>
            </motion.h1>

            <motion.p variants={teamItem}>
              {t("team.hero.description")}
            </motion.p>

          </motion.div>
        </section>


        {/* ======================================================
            02. LEADERSHIP SECTION
        ====================================================== */}

        <section className="team-leadership">
          <div className="team-container">

            {/* SECTION HEADING */}

            <motion.div
              className="team-section-heading"
              variants={teamContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >

              <motion.div variants={teamLeft}>
                <span className="team-eyebrow">
                  {t("team.leadership.label")}
                </span>

                <h2>
                  {t("team.leadership.title")}
                </h2>
              </motion.div>

              <motion.p variants={teamRight}>
                {t("team.leadership.description")}
              </motion.p>

            </motion.div>


            {/* ==================================================
                MANAGING DIRECTOR
            ================================================== */}

            <motion.article
              className="team-ceo-card"
              variants={teamItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >

              <motion.div
                className="team-ceo-photo"
                variants={teamLeft}
              >
                <img
                  src={mdPhoto}
                  alt={t("team.managingDirector.name")}
                  className="team-md-image"
                />
              </motion.div>

              <motion.div
                className="team-ceo-content"
                variants={teamRight}
              >

                <span className="team-position-label">
                  {t("team.managingDirector.position")}
                </span>

                <h3>
                  {t("team.managingDirector.name")}
                </h3>

                <p>
                  {t("team.managingDirector.description")}
                </p>

                {managingDirectorLinkedin && (
                  <a
                    href={managingDirectorLinkedin}
                    className="team-linkedin-button"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t("team.managingDirector.name")} LinkedIn Profile`}
                  >
                    <FaLinkedin aria-hidden="true" />
                    <span>
                      {t("team.linkedinButton")}
                    </span>
                  </a>
                )}

              </motion.div>

            </motion.article>


            {/* ==================================================
                MANAGEMENT TEAM
            ================================================== */}

            <motion.div
              className="team-management-grid"
              variants={teamContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >

              {leadershipTeam.map((member) => (
                <motion.article
                  className="team-member-card"
                  key={member.key}
                  variants={teamItem}
                >

                  <div className="team-member-photo">

                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={t(`team.members.${member.key}.name`)}
                        className={`team-member-image ${
                          member.key === "hrAdmin"
                            ? "team-placeholder-image"
                            : ""
                        }`}
                      />
                    ) : (
                      <div className="team-photo-placeholder">
                        <FaUserTie aria-hidden="true" />
                        <span>
                          {t("team.photoPlaceholder")}
                        </span>
                      </div>
                    )}

                  </div>


                  <div className="team-member-content">

                    <span>
                      {t(`team.members.${member.key}.position`)}
                    </span>

                    <h3>
                      {t(`team.members.${member.key}.name`)}
                    </h3>

                    <p>
                      {t(`team.members.${member.key}.description`)}
                    </p>

                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        className="team-linkedin-button"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t(`team.members.${member.key}.name`)} LinkedIn Profile`}
                      >
                        <FaLinkedin aria-hidden="true" />
                        <span>
                          {t("team.linkedinButton")}
                        </span>
                      </a>
                    )}

                  </div>

                </motion.article>
              ))}

            </motion.div>

          </div>
        </section>


       
      </main>
    </PageTransition>
  );
}
