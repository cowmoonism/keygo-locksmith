import type { CitySlug } from "./cities";
import type { ServiceSlug } from "./services";

export interface LocalJob {
  readonly id: string;
  readonly city: CitySlug;
  readonly service: ServiceSlug;
  readonly title: string;
  readonly summary: string;
  readonly date?: string;
  readonly vehicle?: {
    readonly year?: string;
    readonly make?: string;
    readonly model?: string;
  };
  readonly image?: string;
  readonly published: boolean;
}

// Intentionally empty until the owner supplies a real job record and publication permission.
export const localJobs: readonly LocalJob[] = [];

export function publishedLocalJobsForCity(city: CitySlug): readonly LocalJob[] {
  return localJobs.filter((job) => job.city === city && job.published);
}
