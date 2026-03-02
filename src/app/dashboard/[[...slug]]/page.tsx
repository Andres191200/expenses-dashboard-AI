"use client";

import { notFound } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { use, type ReactNode } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import { MetricBox } from "@/components/ui/MetricBox";
import { ExpenseTable } from "@/components/expenses/ExpenseTable";
import { ExpenseForm } from "@/components/expenses/ExpenseForm";
import { ExpenseChart } from "@/components/expenses/ExpenseChart";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import styles from "./page.module.scss";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

// Dashboard Home Content
function DashboardContent() {
  const { expenses, isLoading, addExpense, deleteExpense, getMetrics } = useExpenses();
  const metrics = getMetrics();

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Track and manage your expenses</p>
      </header>

      <section className={styles.metrics}>
        <MetricBox
          title="Total Expenses"
          value={formatCurrency(metrics.total)}
          color="pink"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          }
        />
        <MetricBox
          title="Weekly Expenses"
          value={formatCurrency(metrics.weekly)}
          color="mint"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          }
        />
      </section>

      <section className={styles.chart}>
        <ExpenseChart expenses={expenses} />
      </section>

      <section className={styles.form}>
        <ExpenseForm onSubmit={addExpense} />
      </section>

      <section className={styles.table}>
        <h2 className={styles.sectionTitle}>All Expenses</h2>
        <ExpenseTable expenses={expenses} onDelete={deleteExpense} isLoading={isLoading} />
      </section>
    </div>
  );
}

// Settings Content
function SettingsContent() {
  return (
    <div className={styles.settings}>
      <header className={styles.header}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Customize your experience</p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Appearance</h2>
        <div className={styles.card}>
          <div className={styles.setting}>
            <div className={styles.settingInfo}>
              <h3>Theme</h3>
              <p>Switch between light and dark mode</p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </section>
    </div>
  );
}

// Profile Content
function ProfileContent() {
  const { data: session } = useSession();

  if (!session?.user) {
    return null;
  }

  const { name, email, image } = session.user;

  return (
    <div className={styles.profile}>
      <header className={styles.header}>
        <h1 className={styles.title}>Profile</h1>
        <p className={styles.subtitle}>Your account information</p>
      </header>

      <div className={styles.card}>
        <div className={styles.avatar}>
          {image ? (
            <Image src={image} alt={name || "User"} width={80} height={80} className={styles.avatarImage} />
          ) : (
            <div className={styles.avatarFallback}>
              {name?.charAt(0) || email?.charAt(0) || "U"}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <div className={styles.field}>
            <label>Name</label>
            <span>{name || "Not provided"}</span>
          </div>
          <div className={styles.field}>
            <label>Email</label>
            <span>{email || "Not provided"}</span>
          </div>
        </div>

        <div className={styles.actions}>
          <Button variant="danger" onClick={() => signOut({ callbackUrl: "/" })}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}

// Route mapping
const routes: Record<string, () => ReactNode> = {
  "": DashboardContent,
  settings: SettingsContent,
  profile: ProfileContent,
};

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default function DashboardCatchAllPage({ params }: PageProps) {
  const { slug } = use(params);
  const route = slug?.join("/") ?? "";

  const Content = routes[route];

  if (!Content) {
    notFound();
  }

  return <Content />;
}
