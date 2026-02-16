import { Space, InputNumber, Select, Typography } from "antd";
import {
  TokenInputProps,
  TokenDisplayProps,
  TokenSelectProps,
} from "../types/TokenType";

const TOKEN_ICON_BASE =
  "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/";

const { Text } = Typography;

export const TokenInput = ({
  label,
  tokens,
  token,
  setToken,
  amount,
  setAmount,
}: TokenInputProps) => (
  <Space orientation="vertical" style={{ width: "100%" }}>
    <Text strong>{label}</Text>
    <Space.Compact style={{ width: "100%" }}>
      <InputNumber
        placeholder="0.00"
        value={amount ? Number(amount) : undefined}
        onChange={(value) => setAmount(value !== null ? value.toString() : "")}
        size="large"
        style={{ flex: 1 }}
        min={0}
        step={0.01}
        formatter={(value) =>
          value !== undefined && value !== null ? Number(value).toFixed(2) : ""
        }
        parser={(value) =>
          value ? parseFloat(value.replace(/[^0-9.]/g, "")) : 0
        }
      />
      <TokenSelect tokens={tokens} token={token} setToken={setToken} />
    </Space.Compact>
  </Space>
);

export const TokenDisplay = ({
  label,
  token,
  amount,
  tokens,
  setToken,
}: TokenDisplayProps) => (
  <Space orientation="vertical" style={{ width: "100%" }}>
    <Text strong>{label}</Text>
    <Space.Compact style={{ width: "100%" }}>
      <InputNumber
        value={amount ? Number(amount) : undefined}
        size="large"
        style={{ flex: 1 }}
        disabled
        formatter={(value) =>
          value !== undefined && value !== null ? Number(value).toFixed(2) : ""
        }
        parser={(value) =>
          value ? parseFloat(value.replace(/[^0-9.]/g, "")) : 0
        }
      />
      <TokenSelect tokens={tokens} token={token} setToken={setToken} />
    </Space.Compact>
  </Space>
);

export const TokenSelect = ({ tokens, token, setToken }: TokenSelectProps) => (
  <Select
    value={token}
    style={{ minWidth: 150 }}
    size="large"
    onChange={(v) => setToken(v)}
    options={tokens.map((t) => ({
      value: t,
      label: (
        <Space align="center">
          <img
            src={`${TOKEN_ICON_BASE}${t}.svg`}
            width={20}
            height={20}
            alt={t}
            onError={(e) =>
              ((e.target as HTMLImageElement).style.display = "none")
            }
          />
          {t}
        </Space>
      ),
    }))}
  />
);
