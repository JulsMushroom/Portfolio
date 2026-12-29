import { designSystemCase } from "./design-system";
import type { EditorialCase } from "./types";

/** Every editorial case study, in home-page order. */
export const editorialCases: readonly EditorialCase[] = [designSystemCase].sort((a, b) => a.order - b.order);
