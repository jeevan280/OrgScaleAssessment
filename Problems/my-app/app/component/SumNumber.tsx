import { Typography } from "antd";
import { primaryColor } from "../page";

const { Title, Text } = Typography;

const SumNumber = () => {
  const sumToNumberA = (n: number): number => {
    return n <= 0 ? 0 : n + sumToNumberA(n - 1);
  };

  const sumToNumberB = (n: number) => {
    if (n <= 0) return 0;
    let sum = 0;
    for (let i = 1; i <= n; i++) {
      sum += i;
    }
    return sum;
  };

  const sumToNumberC = (n: number) => {
    if (n <= 0) return 0;
    let sum = 0;
    let i = 1;
    while (i <= n) {
      sum += i;
      i++;
    }
    return sum;
  };

  const types = [
    {
      title: "First",
      label: "Sum to Number A",
      input: 5,
      fn: sumToNumberA,
    },
    {
      title: "Second",
      label: "Sum to Number B",
      input: 5,
      fn: sumToNumberB,
    },
    {
      title: "Third",
      label: "Sum to Number C",
      input: 5,
      fn: sumToNumberC,
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title
          level={3}
          style={{ color: primaryColor, fontWeight: 700, marginBottom: 0 }}
        >
          Problem 1: Sum to N
        </Title>
        <Text type="secondary">3 unique implementations</Text>
      </div>

      {types.map((t) => (
        <div key={t.title} style={{ marginBottom: 16 }}>
          <Title level={4} style={{ color: primaryColor, marginBottom: 8 }}>
            {t.title}
          </Title>
          <Text strong>{t.label}:</Text>
          <p>{`Input: ${t.input} → Result: ${t.fn(t.input)}`}</p>
        </div>
      ))}
    </div>
  );
};

export default SumNumber;
