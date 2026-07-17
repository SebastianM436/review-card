import { JourneyStep } from "@/types/journey";

type JourneyConfiguration = {
  googleReviewsEnabled: boolean;
  privateFeedbackEnabled: boolean;
  instagramEnabled: boolean;
};

const defaultConfiguration: JourneyConfiguration = {
  googleReviewsEnabled: true,
  privateFeedbackEnabled: true,
  instagramEnabled: true,
};

export const JourneyService = {
  getInitialStep(): JourneyStep {
    return JourneyStep.WELCOME;
  },

  getStepAfterWelcome(): JourneyStep {
    return JourneyStep.RATING;
  },

  getStepAfterRating(
    rating: number,
    configuration: JourneyConfiguration = defaultConfiguration
  ): JourneyStep {
    if (rating >= 4 && configuration.googleReviewsEnabled) {
      return JourneyStep.GOOGLE;
    }

    if (rating <= 3 && configuration.privateFeedbackEnabled) {
      return JourneyStep.PRIVATE_FEEDBACK;
    }

    return this.getStepAfterMainAction(configuration);
  },

  getStepAfterMainAction(
    configuration: JourneyConfiguration = defaultConfiguration
  ): JourneyStep {
    if (configuration.instagramEnabled) {
      return JourneyStep.INSTAGRAM;
    }

    return JourneyStep.THANK_YOU;
  },

  getStepAfterInstagram(): JourneyStep {
    return JourneyStep.THANK_YOU;
  },
};