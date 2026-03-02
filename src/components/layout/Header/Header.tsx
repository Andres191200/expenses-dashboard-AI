"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import styles from "./Header.module.scss";

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export function Header({ title, onMenuClick }: HeaderProps) {
  const { data: session } = useSession();

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuButton} onClick={onMenuClick} aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <h1 className={styles.title}>{title}</h1>
      </div>

      <div className={styles.right}>
        {session?.user && (
          <div className={styles.user}>
            <span className={styles.userName}>{session.user.name}</span>
            {session.user.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name || "User"}
                width={36}
                height={36}
                className={styles.avatar}
              />
            ) : (
              <div className={styles.avatarFallback}>
                {session.user.name?.charAt(0) || "U"}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
