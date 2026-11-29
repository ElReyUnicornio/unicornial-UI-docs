import { createContext } from "react";
import type { PlaygroundMode } from "../types/playground";

export const PlaygroundModeContext = createContext<PlaygroundMode>({ role: "inline" });
