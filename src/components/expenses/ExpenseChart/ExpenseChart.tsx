"use client";

import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Expense } from "@/types";
import { useTheme } from "@/context/ThemeContext";
import styles from "./ExpenseChart.module.scss";

interface ExpenseChartProps {
  expenses: Expense[];
}

interface ChartData {
  date: string;
  amount: number;
  fullDate: string;
}

export function ExpenseChart({ expenses }: ExpenseChartProps) {
  const { theme } = useTheme();

  const chartData = useMemo(() => {
    // Group expenses by date
    const groupedByDate = expenses.reduce<Record<string, number>>((acc, expense) => {
      const date = new Date(expense.createdAt).toISOString().split("T")[0];
      acc[date] = (acc[date] || 0) + expense.amount;
      return acc;
    }, {});

    // Convert to array and sort by date
    const data: ChartData[] = Object.entries(groupedByDate)
      .map(([date, amount]) => ({
        date: new Date(date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        fullDate: date,
        amount,
      }))
      .sort((a, b) => a.fullDate.localeCompare(b.fullDate));

    return data;
  }, [expenses]);

  const colors = {
    line: theme === "dark" ? "hsl(210, 75%, 60%)" : "hsl(210, 65%, 55%)",
    grid: theme === "dark" ? "hsl(0, 0%, 22%)" : "hsl(0, 0%, 92%)",
    text: theme === "dark" ? "hsl(0, 0%, 64%)" : "hsl(0, 0%, 45%)",
    tooltipBg: theme === "dark" ? "hsl(0, 0%, 14%)" : "#ffffff",
    tooltipBorder: theme === "dark" ? "hsl(0, 0%, 22%)" : "hsl(0, 0%, 92%)",
  };

  if (expenses.length === 0) {
    return (
      <div className={styles.container}>
        <h3 className={styles.title}>Expense Trend</h3>
        <div className={styles.empty}>
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          <p>No data to display</p>
          <span>Add expenses to see your spending trend</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Expense Trend</h3>
      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
            <XAxis
              dataKey="date"
              tick={{ fill: colors.text, fontSize: 12 }}
              tickLine={{ stroke: colors.grid }}
              axisLine={{ stroke: colors.grid }}
            />
            <YAxis
              tick={{ fill: colors.text, fontSize: 12 }}
              tickLine={{ stroke: colors.grid }}
              axisLine={{ stroke: colors.grid }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: colors.tooltipBg,
                border: `1px solid ${colors.tooltipBorder}`,
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              labelStyle={{ color: colors.text, marginBottom: "4px" }}
              formatter={(value) => [`$${Number(value).toFixed(2)}`, "Amount"]}
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke={colors.line}
              strokeWidth={2}
              dot={{ fill: colors.line, strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: colors.line }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
