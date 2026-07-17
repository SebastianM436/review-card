"use client";

import { useState } from "react";
import WelcomeStep from "./WelcomeStep";
import RatingStep from "./RatingStep";
import { JourneyService } from "@/services/journeyService";
import {
  JourneyStep,
  type JourneyBusiness,
  type JourneyCard,
} from "@/types/journey";

type JourneyProps = {
  business: JourneyBusiness;
  card: JourneyCard;
};

export default function Journey({
  business,
  card,
}: JourneyProps) {
  const [currentStep, setCurrentStep] = useState<JourneyStep>(
    JourneyService.getInitialStep()
  );

  const [rating, setRating] = useState<number | null>(null);

  function handleWelcomeContinue() {
    setCurrentStep(JourneyService.getStepAfterWelcome());
  }

  function handleRatingSelected(selectedRating: number) {
    setRating(selectedRating);

    const nextStep =
      JourneyService.getStepAfterRating(selectedRating);

    setCurrentStep(nextStep);
  }

  return (
    <main
      className="flex min-h-screen items-center justify-center px-5 py-10"
      style={{
        background: `linear-gradient(
          180deg,
          ${business.primaryColor}18 0%,
          #ffffff 55%
        )`,
      }}
    >
      {currentStep === JourneyStep.WELCOME && (
        <WelcomeStep
          business={business}
          onContinue={handleWelcomeContinue}
        />
      )}

      {currentStep === JourneyStep.RATING && (
        <RatingStep
          business={business}
          onRatingSelected={handleRatingSelected}
        />
      )}

      {currentStep === JourneyStep.GOOGLE && (
        <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
          <div className="mb-5 text-6xl">🎉</div>

          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            ¡Gracias por tu calificación!
          </h1>

          <p className="mb-3 text-gray-600">
            Seleccionaste {rating} estrellas.
          </p>

          <p className="text-sm text-gray-400">
            Aquí colocaremos el paso de Google Reviews.
          </p>
        </section>
      )}

      {currentStep === JourneyStep.PRIVATE_FEEDBACK && (
        <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
          <div className="mb-5 text-6xl">💬</div>

          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            Queremos mejorar
          </h1>

          <p className="mb-3 text-gray-600">
            Seleccionaste {rating} estrellas.
          </p>

          <p className="text-sm text-gray-400">
            Aquí colocaremos la encuesta privada.
          </p>
        </section>
      )}

      <span className="sr-only">
        Tarjeta utilizada: {card.name}
      </span>
    </main>
  );
}