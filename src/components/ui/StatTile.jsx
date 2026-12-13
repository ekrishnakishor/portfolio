import React from "react";
import styles from "./StatTile.module.css";

const StatTile = ({ value, label, accent, progress = "75%" }) => {
  return (
    <div className={styles.tile}>
      <div className={styles.value}>{value}</div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{
            width: progress,
            backgroundColor: accent,
            boxShadow: `0 0 10px ${accent}`,
          }}
        />
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
};

export default StatTile;