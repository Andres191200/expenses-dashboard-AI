import type { User as PrismaUser, Expense as PrismaExpense } from "@/generated/prisma/client";

export type User = PrismaUser;
export type Expense = PrismaExpense;

export interface ExpenseWithUser extends Expense {
  user: User;
}

export interface CreateExpenseInput {
  name: string;
  amount: number;
}

export interface ExpenseMetrics {
  total: number;
  weekly: number;
  count: number;
}

export type Theme = "light" | "dark";

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// NextAuth type extensions
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}
