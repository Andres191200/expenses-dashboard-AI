"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import type { CreateExpenseInput } from "@/types";
import styles from "./ExpenseForm.module.scss";

interface ExpenseFormProps {
  onSubmit: (input: CreateExpenseInput) => Promise<boolean>;
}

export function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !amount) return;

    setIsSubmitting(true);
    const success = await onSubmit({
      name: name.trim(),
      amount: parseFloat(amount),
    });
    setIsSubmitting(false);

    if (success) {
      setName("");
      setAmount("");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>Add New Expense</h3>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="expense-name">Name</label>
          <input
            id="expense-name"
            type="text"
            placeholder="e.g., Groceries"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="expense-amount">Amount ($)</label>
          <input
            id="expense-amount"
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <Button type="submit" isLoading={isSubmitting} className={styles.submitButton}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Expense
        </Button>
      </div>
    </form>
  );
}
