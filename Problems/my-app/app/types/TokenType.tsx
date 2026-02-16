export type PriceApiResponse = Record<string, { price?: number }>;

export interface PriceItem {
  currency: string;
  date: string;
  price: number;
}

export type PriceMap = Record<string, number>;

export interface TokenSelectProps {
  tokens: string[];
  token: string;
  setToken: (v: string) => void;
}

export interface TokenInputProps {
  label: string;
  tokens: string[];
  token: string;
  setToken: (v: string) => void;
  amount: string;
  setAmount: (v: string) => void;
}

export interface TokenDisplayProps {
  label: string;
  token: string;
  amount: string;
  tokens: string[];
  setToken: (v: string) => void;
}
