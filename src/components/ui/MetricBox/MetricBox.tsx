"use client";

import type { ReactNode } from "react";
import styles from "./MetricBox.module.scss";

type MetricColor = "pink" | "peach" | "yellow" | "mint" | "cyan" | "sky" | "lavender" | "rose";

interface MetricBoxProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  color?: MetricColor;
}

export function MetricBox({ title, value, icon, color = "sky" }: MetricBoxProps) {
  return (
    <div className={`${styles.box} ${styles[color]}`}>
      {icon && <div className={styles.icon}>{icon}</div>}
      <div className={styles.content}>
        <span className={styles.title}>{title}</span>
        <span className={styles.value}>{value}</span>
      </div>
    </div>
  );
}
