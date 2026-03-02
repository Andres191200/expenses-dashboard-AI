"use client";

import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import { SignInButton } from "@/components/auth/SignInButton";
import styles from "./page.module.scss";

function LoginContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Check if we're in an OAuth callback flow
  const isCallback = searchParams.has("code") || searchParams.has("error");

  useEffect(() => {
    if (session) {
      router.push("/dashboard");
    }
  }, [session, router]);

  // Show loading state during auth process or callback
  if (status === "loading" || isCallback) {
    return (
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.loading}>
            <div className={styles.spinner} />
            <span>Signing you in...</span>
          </div>
        </div>
      </main>
    );
  }

  if (session) {
    return null;
  }

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <h1 className={styles.title}>Expenses Dashboard</h1>
          <p className={styles.subtitle}>Track and manage your expenses with ease</p>
        </div>

        <div className={styles.providers}>
          <SignInButton provider="github" />
        </div>

        <p className={styles.terms}>
          By signing in, you agree to our terms of service and privacy policy.
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.main}>
          <div className={styles.card}>
            <div className={styles.loading}>
              <div className={styles.spinner} />
              <span>Loading...</span>
            </div>
          </div>
        </main>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
