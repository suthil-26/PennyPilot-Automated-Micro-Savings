import React, {
  useState
} from "react";

import axios from "axios";

import {
  triggerNotification
} from "./NotificationStack";

function SimulationTool() {
  const [purchaseAmount, setPurchaseAmount] =
    useState("");

  const [ruleType, setRuleType] =
    useState("ROUND_UP");

  const [percentage, setPercentage] =
    useState("");

  const [result, setResult] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSimulation = async () => {
    const amount =
      parseFloat(purchaseAmount);

    if (
      Number.isNaN(amount) ||
      amount <= 0
    ) {
      triggerNotification(
        "Enter a valid purchase amount",
        "warning"
      );

      return;
    }

    setLoading(true);

    try {
      const response =
        await axios.post(
          "/api/simulation/purchase",
          {
            purchaseAmount: amount,
            ruleType,
            percentage:
              ruleType === "PERCENTAGE"
                ? parseFloat(
                    percentage
                  ) || 0
                : null
          }
        );

      const data = response.data;

      let savedAmount = 0;
      let ruleApplied = ruleType;

      if (
        typeof data === "object" &&
        data !== null
      ) {
        savedAmount =
          data.savedAmount ??
          data.amount ??
          0;

        ruleApplied =
          data.ruleApplied ??
          data.ruleType ??
          ruleType;
      } else if (
        typeof data === "string"
      ) {
        const match =
          data.match(
            /Saved Amount\s*:\s*([0-9.]+)/
          );

        if (match) {
          savedAmount =
            parseFloat(match[1]);
        }
      }

      const text =
        `Simulation Result: Saved $${savedAmount} via rule ${ruleApplied}.`;

      setResult(text);

      triggerNotification(
        "Simulation completed successfully",
        "success"
      );
    } catch (error) {
      triggerNotification(
        error.response?.data?.message ||
          "Simulation failed",
        "warning"
      );

      setResult("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main data-testid="simulation-tool">
      <h1>
        Smart Simulator
      </h1>

      <label htmlFor="purchase-amount">
        Purchase Amount
      </label>

      <input
        id="purchase-amount"
        type="number"
        placeholder="Enter purchase amount"
        value={purchaseAmount}
        onChange={(event) =>
          setPurchaseAmount(
            event.target.value
          )
        }
      />

      <label htmlFor="simulation-rule">
        Rule Type
      </label>

      <select
        id="simulation-rule"
        value={ruleType}
        onChange={(event) =>
          setRuleType(
            event.target.value
          )
        }
      >
        <option value="ROUND_UP">
          ROUND_UP
        </option>

        <option value="PERCENTAGE">
          PERCENTAGE
        </option>
      </select>

      {ruleType ===
        "PERCENTAGE" && (
        <input
          type="number"
          placeholder="Enter percentage"
          value={percentage}
          onChange={(event) =>
            setPercentage(
              event.target.value
            )
          }
        />
      )}

      <button
        type="button"
        onClick={
          handleSimulation
        }
        disabled={loading}
      >
        Simulate Purchase
      </button>

      {result && (
        <div
          data-testid="simulation-result"
        >
          {result}
        </div>
      )}
    </main>
  );
}

export default SimulationTool;