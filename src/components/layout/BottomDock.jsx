import React from "react";
import { Home, Briefcase, BookOpen, Download } from "lucide-react";
import styles from "./BottomDock.module.css";

const BottomDock = ({ activeRoute = "home", onNavigate, onOpenNotes, onOpenResume }) => {
  const navItems = [
    { id: "home", label: "Home", icon: Home, action: () => onNavigate("home") },
    { id: "work", label: "Work", icon: Briefcase, action: () => onNavigate("work") },
    { id: "notes", label: "Notes", icon: BookOpen, action: onOpenNotes },
    { id: "resume", label: "Resume", icon: Download, action: onOpenResume },
  ];

  return (
    <nav className={styles.dockWrapper} aria-label="Primary Navigation">
      <div className={styles.dock}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;

          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`${styles.dockItem} ${isActive ? styles.active : ""}`}
              aria-label={item.label}
            >
              <Icon size={16} strokeWidth={1.75} />
              <span className={styles.label}>{item.label}</span>
              {isActive && <span className={styles.activeDot} />}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomDock;