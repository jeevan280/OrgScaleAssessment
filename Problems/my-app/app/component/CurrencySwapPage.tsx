"use client";

import { SwapOutlined } from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { Button, Empty, message, Row, Space, Spin, Typography } from "antd";
import { FC, useEffect, useMemo, useState } from "react";
import { primaryColor } from "../page";
import { PriceApiResponse, PriceItem, PriceMap } from "../types/TokenType";
import { TokenDisplay, TokenInput } from "./Token";

const { Title, Text } = Typography;

const PRICE_URL = "https://interview.switcheo.com/prices.json";

async function fetchPrices(): Promise<PriceApiResponse> {
  const res = await fetch(PRICE_URL);
  if (!res.ok) throw new Error("Failed to fetch prices");
  const data: PriceItem[] = await res.json();
  const map: PriceApiResponse = {};
  data.forEach((p) => {
    map[p.currency] = { price: p.price };
  });
  return map;
}

const CurrencySwapPage: FC = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [fromToken, setFromToken] = useState<string>("");
  const [toToken, setToToken] = useState<string>("");
  const [fromAmount, setFromAmount] = useState<string>("");

  const { data, isLoading, isError } = useQuery<PriceApiResponse>({
    queryKey: ["token-prices"],
    queryFn: fetchPrices,
  });

  const prices: PriceMap = useMemo(() => {
    if (!data) return {};
    return Object.entries(data).reduce<PriceMap>((acc, [token, v]) => {
      if (v.price !== undefined) acc[token] = v.price;
      return acc;
    }, {});
  }, [data]);

  const tokens: string[] = useMemo(() => Object.keys(prices).sort(), [prices]);

  const rate: number = useMemo(() => {
    if (!fromToken || !toToken) return 0;
    if (!prices[fromToken] || !prices[toToken]) return 0;
    return prices[fromToken] / prices[toToken];
  }, [fromToken, toToken, prices]);

  const toAmount: string = useMemo(() => {
    const num = parseFloat(fromAmount);
    if (!num || !rate) return "";
    return (num * rate).toFixed(2);
  }, [fromAmount, rate]);

  const swapTokens = (): void => {
    setFromToken(toToken);
    setToToken(fromToken);
  };

  const handleSwap = (): void => {
    if (!fromAmount || Number(fromAmount) <= 0) {
      messageApi.warning("Enter a valid amount");
      return;
    }
    messageApi.success(
      `Swapped ${fromAmount} ${fromToken} → ${toAmount} ${toToken}`,
    );
  };

  useEffect(() => {
    if (tokens.length && !fromToken && !toToken) {
      setFromToken(tokens[0]);
      setToToken(tokens[1] || tokens[0]);
    }
  }, [tokens, fromToken, toToken]);

  return (
    <>
      {contextHolder}

      <Spin
        spinning={isLoading}
        description="Loading token prices..."
        size="large"
        styles={{
          indicator: {
            color: primaryColor,
          },
          description: {
            color: primaryColor,
          },
        }}
      >
        <Space orientation="vertical" size="large" style={{ width: "100%" }}>
          {isError ? (
            <Empty
              description="Failed to load token prices."
              styles={{
                description: {
                  color: primaryColor,
                  fontWeight: 500,
                },
              }}
            />
          ) : (
            <>
              <div>
                <Title
                  level={3}
                  style={{
                    color: primaryColor,
                    fontWeight: 700,
                    marginBottom: 0,
                  }}
                >
                  Problem 2: Currency Swap
                </Title>
                <Text type="secondary">Fancy Form</Text>
              </div>

              <TokenInput
                label="From"
                tokens={tokens}
                token={fromToken}
                setToken={setFromToken}
                amount={fromAmount}
                setAmount={setFromAmount}
              />

              <Row justify="center">
                <Button
                  shape="circle"
                  icon={<SwapOutlined />}
                  onClick={swapTokens}
                />
              </Row>

              <TokenDisplay
                label="To"
                tokens={tokens}
                token={toToken}
                setToken={setToToken}
                amount={toAmount}
              />

              <Text type="secondary">
                {rate
                  ? `1 ${fromToken} ≈ ${rate.toFixed(2)} ${toToken}`
                  : "Rate unavailable"}
              </Text>

              <Button
                type="primary"
                size="large"
                style={{ backgroundColor: primaryColor }}
                block
                onClick={handleSwap}
              >
                Swap Now
              </Button>
            </>
          )}
        </Space>
      </Spin>
    </>
  );
};

export default CurrencySwapPage;
