import React, {
  useState
} from "react";

import savingRuleService from "../services/savingRuleService";
import {
  triggerNotification
} from "./NotificationStack";

function SimulationTool() {
  const [purchaseAmount, setPurchaseAmount] =
    useState("");

  const [result, setResult] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const triggerAutomatedRule = async () => {
    const amount =
      Number(purchaseAmount);

    if (!amount || amount <= 0) {
      triggerNotification(
        "Enter a valid purchase amount",
        "warning"
      );

      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response =
        await savingRuleService.getAll();

      const rules =
        Array.isArray(response.data)
          ? response.data
          : [];

      const activeRule =
        rules.find(
          (rule) => rule.active
        );

      if (!activeRule) {
        const message =
          "No active saving rule found";

        setResult({
          message,
          amount: 0
        });

        triggerNotification(
          message,
          "warning"
        );

        return;
      }

      let savingAmount = 0;

      if (
        activeRule.ruleType ===
        "ROUND_UP"
      ) {
        savingAmount =
          Math.ceil(amount) -
          amount;
      }

      if (
        activeRule.ruleType ===
        "PERCENTAGE"
      ) {
        savingAmount =
          amount *
          (Number(
            activeRule.matchPercentage
          ) / 100);
      }

      setResult({
        message:
          "Automated rule triggered successfully",
        amount:
          Number(
            savingAmount.toFixed(2)
          ),
        rule:
          activeRule.ruleType
      });

      triggerNotification(
        "Automated saving rule triggered",
        "success"
      );
    } catch (error) {
      triggerNotification(
        "Unable to trigger saving rule",
        "warning"
      );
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

      <button
        type="button"
        onClick={
          triggerAutomatedRule
        }
        disabled={loading}
      >
        Trigger Automated Rule
      </button>

      {result && (
        <div
          data-testid="simulation-result"
        >
          <p>
            {result.message}
          </p>

          <p>
            Rule: {result.rule}
          </p>

          <p>
            Saving Amount:{" "}
            {result.amount}
          </p>
        </div>
      )}
    </main>
  );
}

export default SimulationTool;