"use client";

import { useState, useEffect, useCallback } from "react";
import { sileo } from "sileo";
import type { Expense, CreateExpenseInput, ExpenseMetrics } from "@/types";

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExpenses = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/expenses");
      if (!response.ok) throw new Error("Failed to fetch expenses");
      const data = await response.json();
      setExpenses(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const addExpense = async (input: CreateExpenseInput): Promise<boolean> => {
    try {
      const response = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!response.ok) throw new Error("Failed to create expense");

      const newExpense = await response.json();
      setExpenses((prev) => [newExpense, ...prev]);
      sileo.success({ title: "Expense added successfully" });
      return true;
    } catch (err) {
      sileo.error({
        title: "Failed to add expense",
        description: err instanceof Error ? err.message : "Please try again",
      });
      return false;
    }
  };

  const deleteExpense = async (id: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete expense");

      setExpenses((prev) => prev.filter((e) => e.id !== id));
      sileo.success({ title: "Expense deleted" });
      return true;
    } catch (err) {
      sileo.error({
        title: "Failed to delete expense",
        description: err instanceof Error ? err.message : "Please try again",
      });
      return false;
    }
  };

  const getMetrics = useCallback((): ExpenseMetrics => {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const weekly = expenses
      .filter((e) => new Date(e.createdAt) >= oneWeekAgo)
      .reduce((sum, e) => sum + e.amount, 0);

    return {
      total,
      weekly,
      count: expenses.length,
    };
  }, [expenses]);

  return {
    expenses,
    isLoading,
    error,
    addExpense,
    deleteExpense,
    refetch: fetchExpenses,
    getMetrics,
  };
}
