"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  RefreshCw,
  Volume2,
  Dumbbell,
  UtensilsCrossed,
  Sparkles,
  Image as ImageIcon,
} from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ImageModal from "./ImageModal";

interface FitnessPlanProps {
  plan: any;
  onRegenerate: () => void;
}

export default function FitnessPlan({ plan, onRegenerate }: FitnessPlanProps) {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);

  const handleExportPDF = async () => {
    setIsGeneratingPDF(true);
    try {
      const element = document.getElementById("fitness-plan-content");
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("fitness-plan.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleSpeak = async (section: "workout" | "diet") => {
    const text = section === "workout" 
      ? plan.workoutPlan 
      : plan.dietPlan;

    try {
      const response = await fetch("/api/text-to-speech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (response.ok) {
        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        audio.play();
      } else {
        alert("Text-to-speech is not available. Please check your API keys.");
      }
    } catch (error) {
      console.error("Error with text-to-speech:", error);
      alert("Failed to generate speech. Please try again.");
    }
  };

  const handleImageGeneration = (itemName: string) => {
    setSelectedItem(itemName);
    setShowImageModal(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto"
    >
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mb-6 justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleExportPDF}
          disabled={isGeneratingPDF}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg transition-all disabled:opacity-50"
        >
          <Download className="w-5 h-5" />
          {isGeneratingPDF ? "Generating..." : "Export as PDF"}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleSpeak("workout")}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition-all"
        >
          <Volume2 className="w-5 h-5" />
          Read Workout Plan
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleSpeak("diet")}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-lg transition-all"
        >
          <Volume2 className="w-5 h-5" />
          Read Diet Plan
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRegenerate}
          className="flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg shadow-lg transition-all"
        >
          <RefreshCw className="w-5 h-5" />
          Regenerate Plan
        </motion.button>
      </div>

      {/* Plan Content */}
      <div
        id="fitness-plan-content"
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-8"
      >
        {/* Motivation Quote */}
        {plan.motivationQuote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-primary-500 to-purple-500 p-6 rounded-xl text-white text-center"
          >
            <Sparkles className="w-8 h-8 mx-auto mb-3" />
            <p className="text-xl font-semibold italic">"{plan.motivationQuote}"</p>
          </motion.div>
        )}

        {/* Workout Plan */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Dumbbell className="w-8 h-8 text-primary-600" />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
              Workout Plan
            </h2>
          </div>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <div
              dangerouslySetInnerHTML={{
                __html: plan.workoutPlan.replace(/\n/g, "<br/>"),
              }}
              className="whitespace-pre-wrap text-gray-700 dark:text-gray-300"
            />
          </div>
          
          {/* Image Generation Buttons for Exercises */}
          <div className="mt-4 flex flex-wrap gap-2">
            {extractExercises(plan.workoutPlan).map((exercise, idx) => (
              <button
                key={idx}
                onClick={() => handleImageGeneration(exercise)}
                className="flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 transition-all"
              >
                <ImageIcon className="w-4 h-4" />
                {exercise}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Diet Plan */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <UtensilsCrossed className="w-8 h-8 text-green-600" />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
              Diet Plan
            </h2>
          </div>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <div
              dangerouslySetInnerHTML={{
                __html: plan.dietPlan.replace(/\n/g, "<br/>"),
              }}
              className="whitespace-pre-wrap text-gray-700 dark:text-gray-300"
            />
          </div>

          {/* Image Generation Buttons for Meals */}
          <div className="mt-4 flex flex-wrap gap-2">
            {extractMeals(plan.dietPlan).map((meal, idx) => (
              <button
                key={idx}
                onClick={() => handleImageGeneration(meal)}
                className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-all"
              >
                <ImageIcon className="w-4 h-4" />
                {meal}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Lifestyle Tips */}
        {plan.lifestyleTips && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-xl border-l-4 border-yellow-500"
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
              💡 Lifestyle Tips
            </h3>
            <div
              dangerouslySetInnerHTML={{
                __html: plan.lifestyleTips.replace(/\n/g, "<br/>"),
              }}
              className="text-gray-700 dark:text-gray-300"
            />
          </motion.div>
        )}
      </div>

      {/* Image Modal */}
      {showImageModal && selectedItem && (
        <ImageModal
          itemName={selectedItem}
          onClose={() => {
            setShowImageModal(false);
            setSelectedItem(null);
          }}
        />
      )}
    </motion.div>
  );
}

// Helper functions to extract exercises and meals from the plan text
function extractExercises(workoutText: string): string[] {
  const exercises: string[] = [];
  const lines = workoutText.split("\n");
  
  for (const line of lines) {
    // Look for exercise names (typically after a dash or number)
    const match = line.match(/[-•]\s*([A-Z][a-zA-Z\s]+?)(?:\s*[-:]\s*\d+|$)/);
    if (match && match[1]) {
      const exercise = match[1].trim();
      if (exercise.length > 3 && exercise.length < 40 && !exercises.includes(exercise)) {
        exercises.push(exercise);
      }
    }
  }
  
  return exercises.slice(0, 5); // Limit to first 5 exercises
}

function extractMeals(dietText: string): string[] {
  const meals: string[] = [];
  const lines = dietText.split("\n");
  
  for (const line of lines) {
    // Look for meal items (typically after a dash or in lists)
    const match = line.match(/[-•]\s*([A-Z][a-zA-Z\s,&]+?)(?:\s*[-:(]\s*|$)/);
    if (match && match[1]) {
      const meal = match[1].trim();
      if (meal.length > 3 && meal.length < 50 && !meals.includes(meal)) {
        meals.push(meal);
      }
    }
  }
  
  return meals.slice(0, 5); // Limit to first 5 meals
}
