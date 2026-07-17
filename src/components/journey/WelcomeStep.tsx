import type { JourneyBusiness } from "@/types/journey";

type WelcomeStepProps = {
  business: JourneyBusiness;
  onContinue: () => void;
};

export default function WelcomeStep({
  business,
  onContinue,
}: WelcomeStepProps) {
  return (
    <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
      {business.logoUrl ? (
        <img
          src={business.logoUrl}
          alt={`Logo de ${business.name}`}
          className="mx-auto mb-6 h-24 w-24 rounded-full object-cover"
        />
      ) : (
        <div
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full text-4xl font-bold text-white"
          style={{ backgroundColor: business.primaryColor }}
        >
          {business.name.charAt(0).toUpperCase()}
        </div>
      )}

      <p className="mb-2 text-sm font-medium text-gray-500">
        Bienvenido a
      </p>

      <h1 className="mb-4 text-3xl font-bold text-gray-900">
        {business.name}
      </h1>

      <p className="mb-8 leading-7 text-gray-600">
        {business.welcomeMessage}
      </p>

      <button
        type="button"
        onClick={onContinue}
        className="w-full rounded-2xl px-6 py-4 text-lg font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
        style={{ backgroundColor: business.primaryColor }}
      >
        Comenzar
      </button>

      <p className="mt-6 text-xs text-gray-400">
        Solo te tomará unos segundos.
      </p>
    </section>
  );
}