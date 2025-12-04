export interface Trip {
  id: string;
  destination: string;
  title: string;
  dates: string;
  budget: number;
  image: string;
  tags: string[];
  description: string;
  host: {
    name: string;
    avatar: string;
    verified: boolean;
    rating: number;
  };
}