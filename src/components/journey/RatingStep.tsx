"use client";

import { useState } from "react";
import type { JourneyBusiness } from "@/types/journey";

type RatingStepProps = {
  business: JourneyBusiness;
  onRatingSelected: (rating: number) => void;
};

const ratingMessages: Record<number, { emoji: string; text: string }> = {
  1: {
    emoji: "😞",
    text: "Lamentamos que no haya sido una buena experiencia",
  },
  2: {
    emoji: "🙁",
    text: "Queremos saber cómo podemos mejorar",
  },
  3: {
    emoji: "😐",
    text: "Gracias por compartir tu opinión",
  },
  4: {
    emoji: "😊",
    text: "¡Nos alegra saber que te gustó!",
  },
  5: {
    emoji: "😍",
    text: "¡Qué bueno que disfrutaste tu experiencia!",
  },
};

export default function RatingStep({
  business,
  onRatingSelected,
}: RatingStepProps) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const visibleRating = hoveredRating || selectedRating;

  function handleSelect(rating: number) {
    if (isProcessing) {
      return;
    }

    setSelectedRating(rating);
    setIsProcessing(true);

    window.setTimeout(() => {
      onRatingSelected(rating);
    }, 600);
  }

  return (
    <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
      <p className="mb-2 text-sm font-medium text-gray-500">
        {business.name}
      </p>

      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        ¿Cómo estuvo tu experiencia?
      </h1>

      <div
        className="mb-5 min-h-20 text-6xl"
        aria-hidden="true"
      >
        {visibleRating ? ratingMessages[visibleRating].emoji : "🙂"}
      </div>

      <div
        className="mb-7 flex justify-center gap-2"
        onMouseLeave={() => setHoveredRating(0)}
      >
        {[1, 2, 3, 4, 5].map((rating) => {
          const isActive = rating <= visibleRating;

          return (
            <button
              key={rating}
              type="button"
              disabled={isProcessing}
              aria-label={`${rating} ${
                rating === 1 ? "estrella" : "estrellas"
              }`}
              onMouseEnter={() => setHoveredRating(rating)}
              onFocus={() => setHoveredRating(rating)}
              onBlur={() => setHoveredRating(0)}
              onClick={() => handleSelect(rating)}
              className="text-5xl transition duration-150 hover:scale-110 disabled:cursor-not-allowed"
              style={{
                color: isActive ? business.primaryColor : "#d1d5db",
              }}
            >
              ★
            </button>
          );
        })}
      </div>

      <p className="min-h-14 text-sm leading-6 text-gray-500">
        {visibleRating
          ? ratingMessages[visibleRating].text
          : "Selecciona una calificación para continuar"}
      </p>
    </section>
  );
}