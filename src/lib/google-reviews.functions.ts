import { createServerFn } from "@tanstack/react-start";

export const GOOGLE_PLACE_ID = "ChIJ1chycDLzTDoR-UCYB1-ZvgM";

export type GoogleReview = {
  author: string;
  photo: string | null;
  authorUri: string | null;
  rating: number;
  text: string;
  date: string | null;
  relative: string | null;
};
export type GoogleReviewsResult = {
  ok: boolean;
  rating: number | null;
  total: number | null;
  mapsUri: string | null;
  reviews: GoogleReview[];
};

type GooglePlacesReview = {
  authorAttribution?: {
    displayName?: string;
    photoUri?: string;
    uri?: string;
  };
  rating?: number;
  originalText?: { text?: string };
  text?: { text?: string };
  publishTime?: string;
  relativePublishTimeDescription?: string;
};

type GooglePlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlacesReview[];
};

let cache: { at: number; data: GoogleReviewsResult; ttl: number } | null = null;

export const getGoogleReviews = createServerFn({ method: "GET" }).handler(
  async (): Promise<GoogleReviewsResult> => {
    if (cache && Date.now() - cache.at < cache.ttl) return cache.data;
    const empty: GoogleReviewsResult = {
      ok: false,
      rating: null,
      total: null,
      mapsUri: null,
      reviews: [],
    };
    const maps = process.env["GOOGLE_MAPS_API_KEY"];
    if (!maps) {
      console.error("Google reviews unavailable: GOOGLE_MAPS_API_KEY is not configured.");
      return empty;
    }
    try {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}`,
        {
          headers: {
            "X-Goog-Api-Key": maps,
            "X-Goog-FieldMask":
              "rating,userRatingCount,googleMapsUri,reviews.authorAttribution,reviews.rating,reviews.text,reviews.originalText,reviews.publishTime,reviews.relativePublishTimeDescription",
          },
        },
      );
      if (!res.ok) {
        console.error(`Google reviews failed [${res.status}]: ${await res.text()}`);
        return empty;
      }
      const place = (await res.json()) as GooglePlaceResponse;
      const data: GoogleReviewsResult = {
        ok: true,
        rating: place.rating ?? null,
        total: place.userRatingCount ?? null,
        mapsUri: place.googleMapsUri ?? null,
        reviews: (place.reviews ?? []).map((review) => ({
          author: review.authorAttribution?.displayName ?? "Google user",
          photo: review.authorAttribution?.photoUri ?? null,
          authorUri: review.authorAttribution?.uri ?? null,
          rating: review.rating ?? 0,
          text: review.originalText?.text ?? review.text?.text ?? "",
          date: review.publishTime ?? null,
          relative: review.relativePublishTimeDescription ?? null,
        })),
      };
      cache = {
        at: Date.now(),
        data,
        ttl: data.reviews.length > 0 ? 6 * 60 * 60 * 1000 : 5 * 60 * 1000,
      };
      return data;
    } catch (e) {
      console.error("Google reviews error", e);
      return empty;
    }
  },
);
