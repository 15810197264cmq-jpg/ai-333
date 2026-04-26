export interface Spot {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  guide: string;
}

export interface ItineraryDay {
  day: number;
  activities: {
    time: string;
    spotName: string;
    description: string;
  }[];
  accommodation: {
    name: string;
    reason: string;
  };
}

export interface AIPlanningResult {
  itinerary: ItineraryDay[];
  seasonalAdvice: string;
}
