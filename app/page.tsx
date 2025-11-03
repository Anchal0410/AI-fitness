"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import UserForm from "@/components/UserForm";
import FitnessPlan from "@/components/FitnessPlan";
import ThemeToggle from "@/components/ThemeToggle";
import { Dumbbell } from "lucide-react";

export default function Home() {
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGeneratePlan = async (userData: any) => {
    setLoading(true);
    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      if (data.success) {
        setPlan(data.plan);
        // Save to localStorage
        localStorage.setItem("fitness-plan", JSON.stringify(data.plan));
        localStorage.setItem("user-data", JSON.stringify(userData));
      } else {
        alert("Error generating plan: " + data.error);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    setPlan(null);
    localStorage.removeItem("fitness-plan");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div className="flex items-center gap-3">
            <Dumbbell className="w-10 h-10 text-primary-600 dark:text-primary-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              AI Fitness Coach
            </h1>
          </div>
          <ThemeToggle />
        </motion.div>

        {/* Main Content */}
        {!plan ? (
          <UserForm onSubmit={handleGeneratePlan} loading={loading} />
        ) : (
          <FitnessPlan plan={plan} onRegenerate={handleRegenerate} />
        )}
      </div>
    </main>
  );
}
