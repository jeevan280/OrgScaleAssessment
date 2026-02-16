"use client";

import { Card, Typography, Space, Tag } from "antd";
import React, { useMemo } from "react";
import { primaryColor } from "../page";

const { Title, Text } = Typography;

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;
}

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

const useWalletBalances = (): WalletBalance[] => [
  { currency: "ETH", amount: 1.5, blockchain: "Ethereum" },
  { currency: "OSMO", amount: 100, blockchain: "Osmosis" },
  { currency: "ARB", amount: 0, blockchain: "Arbitrum" },
  { currency: "ZIL", amount: 500, blockchain: "Zilliqa" },
];

const usePrices = (): Record<string, number> => ({
  ETH: 2500,
  OSMO: 0.8,
  ARB: 1.1,
  ZIL: 0.02,
});

const PRIORITY_MAP: Record<string, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
};

const getPriority = (blockchain: string): number =>
  PRIORITY_MAP[blockchain] ?? -99;

const WalletPage: React.FC = () => {
  const balances = useWalletBalances();
  const prices = usePrices();

  const formattedBalances = useMemo(() => {
    return balances
      .filter((b) => getPriority(b.blockchain) > -99 && b.amount > 0)
      .sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain))
      .map((b) => ({ ...b, formatted: b.amount.toFixed(2) }));
  }, [balances]);

  return (
    <div style={{ width: "100%" }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ color: primaryColor, marginBottom: 0 }}>
          Problem 3: Wallet Balances
        </Title>
        <Text type="secondary">Messy React</Text>
      </div>

      <Space orientation="vertical" style={{ width: "100%" }}>
        {formattedBalances.map((b) => (
          <Card
            key={`${b.blockchain}-${b.currency}`}
            size="small"
            style={{
              borderRadius: 12,
              border: "1px solid #333",
              color: "#fff",
            }}
          >
            <Text strong style={{ marginRight: 12 }}>
              {b.currency}
            </Text>
            <Tag>{b.blockchain}</Tag>
            <div style={{ marginTop: 8 }}>
              <Text>Amount: {b.formatted}</Text> |{" "}
              <Text>USD: ${(prices[b.currency] * b.amount).toFixed(2)}</Text>
            </div>
          </Card>
        ))}
      </Space>
    </div>
  );
};

export default WalletPage;
