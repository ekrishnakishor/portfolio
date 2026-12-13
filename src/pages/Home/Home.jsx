import React, { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import StatTile from "../../components/ui/StatTile";
import { statsData, featuredProjects } from "../../data/projects";
import styles from "./Home.module.css";

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex(
      (prev) =>
        (prev + newDirection + featuredProjects.length) %
        featuredProjects.length
    );
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50) paginate(1);
    else if (info.offset.x > 50) paginate(-1);
  };

  const project = featuredProjects[currentIndex];

  return (
    <main className={styles.homeGrid}>
      {/* Centered Left Column: Hero + HUD Stats */}
      <section className={styles.leftCol}>
        <div className={styles.heroBlock}>
          <h1 className={styles.headline}>KRISHNA</h1>
          <p className={styles.subtitle}>FRONTEND ENGINEER // PRODUCT BUILDER</p>
          <p className={styles.bio}>
            Crafting high-performance digital experiences. Specializing in
            modular React architecture, interactive systems, and meticulous UI
            craftsmanship.
          </p>
        </div>

        <div className={styles.statsRow}>
          {statsData.map((stat) => (
            <StatTile key={stat.id} {...stat} />
          ))}
        </div>
      </section>

      {/* Right Column: Single Highlighted Swipeable Card */}
      <section className={styles.rightCol}>
        <div className={styles.carouselWrapper}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={project.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className={styles.projectCard}
            >
              <div className={styles.cardHeader}>
                <span>
                  {project.index} / 0{featuredProjects.length} // FEATURED WORK
                </span>
                <div className={styles.cardControls}>
                  <button
                    onClick={() => paginate(-1)}
                    className={styles.navBtn}
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    onClick={() => paginate(1)}
                    className={styles.navBtn}
                    aria-label="Next project"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              <div className={styles.imageWrap}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={styles.image}
                  draggable="false"
                />
              </div>

              <div className={styles.cardBody}>
                <h2 className={styles.projectTitle}>{project.title}</h2>
                <div className={styles.tagRow}>{project.tags.join(" • ")}</div>
                <p className={styles.projectDesc}>{project.desc}</p>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.projectLink}
                >
                  VIEW PROJECT <ArrowRight size={14} />
                </a>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Indicator Dots */}
          <div className={styles.dotsRow}>
            {featuredProjects.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`${styles.dot} ${
                  idx === currentIndex ? styles.activeDot : ""
                }`}
                aria-label={`View ${item.title}`}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;