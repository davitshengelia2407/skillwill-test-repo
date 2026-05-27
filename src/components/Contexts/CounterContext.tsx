import { createContext, type Dispatch, type SetStateAction } from "react";

type ThemeContextType = {
  number: number;
  setNumber: Dispatch<SetStateAction<number>>;
};

const CounterContexxt = createContext<ThemeContextType | null>(null);

export { CounterContexxt };