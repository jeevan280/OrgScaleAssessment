"use client";

import { Card, Col, Row, Segmented, Space } from "antd";
import { useState } from "react";
import CurrencySwapPage from "./component/CurrencySwapPage";
import SumNumber from "./component/SumNumber";
import WalletPage from "./component/WalletPage";

export const primaryColor = "#2c5364";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("Problem 1");

  return (
    <Row
      justify="center"
      align="middle"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        padding: 24,
      }}
    >
      <Col>
        <Card
          style={{
            minWidth: 500,
            borderRadius: 20,
            height: 550,
          }}
        >
          <Space orientation="vertical" size="large" style={{ width: "100%" }}>
            <Row justify="center" align="middle">
              <Segmented
                options={["Problem 1", "Problem 2", "Problem 3"]}
                value={activeTab}
                onChange={(val) => setActiveTab(val)}
                style={{ marginBottom: 10 }}
              />
            </Row>

            {activeTab === "Problem 1" && <SumNumber />}

            {activeTab === "Problem 2" && <CurrencySwapPage />}

            {activeTab === "Problem 3" && <WalletPage />}
          </Space>
        </Card>
      </Col>
    </Row>
  );
};

export default App;
