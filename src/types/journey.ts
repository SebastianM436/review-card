export enum JourneyStep {
  WELCOME = "WELCOME",
  RATING = "RATING",
  GOOGLE = "GOOGLE",
  PRIVATE_FEEDBACK = "PRIVATE_FEEDBACK",
  INSTAGRAM = "INSTAGRAM",
  THANK_YOU = "THANK_YOU",
}

export type JourneyBusiness = {
  id: string;
  name: string;
  logoUrl: string | null;
  primaryColor: string;
  welcomeMessage: string;
  googleReviewUrl: string;
  instagramUsername: string | null;
};

export type JourneyCard = {
  id: string;
  publicCode: string;
  name: string;
};