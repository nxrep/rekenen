export type SumsList = {
  sum1: number;
  sum2: number;
  user: number;
  result: "" | "Goed" | "Fout";
  key: number;
};

export type GameState = "START" | "PLAYING" | "RESULTS";

export type Mode = "+" | "-" | "x";
