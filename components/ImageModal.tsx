"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import Image from "next/image";

interface ImageModalProps {
  itemName: string;
  onClose: () => void;
}

export default function ImageModal({ itemName, onClose }: ImageModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    generateImage();
  }, [itemName]);

  const generateImage = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: itemName }),
      });

      const data = await response.json();
      
      if (data.success && data.imageUrl) {
        setImageUrl(data.imageUrl);
      } else {
        setError(data.error || "Failed to generate image");
      }
    } catch (err) {
      console.error("Error generating image:", err);
      setError("Failed to generate image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 pr-10">
          {itemName}
        </h3>

        {/* Image Content */}
        <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden flex items-center justify-center">
          {loading && (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-12 h-12 animate-spin text-primary-600" />
              <p className="text-gray-600 dark:text-gray-400">Generating image...</p>
            </div>
          )}

          {error && (
            <div className="text-center p-6">
              <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
              <button
                onClick={generateImage}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {imageUrl && !loading && !error && (
            <Image
              src={imageUrl}
              alt={itemName}
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Regenerate Button */}
        {imageUrl && !loading && (
          <button
            onClick={generateImage}
            className="mt-4 w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
          >
            Regenerate Image
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
