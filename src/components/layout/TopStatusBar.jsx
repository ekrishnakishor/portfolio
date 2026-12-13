import React from "react";
import styles from "./TopStatusBar.module.css";

const TopStatusBar = ({
  location = "12.9716° N, 77.5946° E • BENGALURU, IND",
  status = "AVAILABLE FOR SELECT COMMISSIONS",
  statusColor = "var(--accent-green)",
}) => {
  return (
    <header className={styles.statusBar}>
      <div className={styles.leftMeta}>
        <span className={styles.name}>KRISHNAKISHOR ERUVAT</span>
        <span className={styles.divider}>//</span>
        <span className={styles.coords}>{location}</span>
      </div>

      <div className={styles.rightMeta}>
        <span
          className={styles.statusDot}
          style={{ backgroundColor: statusColor }}
        />
        <span className={styles.statusText}>STATUS // {status}</span>
      </div>
    </header>
  );
};

export default TopStatusBar;