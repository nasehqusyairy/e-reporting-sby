import { createContext } from "react-router";
import type { ICategory } from "./models/schema";

// Create a context for user data
export const mastersContext = createContext({
    years: [] as number[],
    categories: [] as ICategory[],
    categoryLookup: {} as Record<string, ICategory>
});
