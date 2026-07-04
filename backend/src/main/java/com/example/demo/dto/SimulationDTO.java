package com.example.demo.dto;

public class SimulationDTO {

    private Double purchaseAmount;
    private Double percentage;
    private String ruleType;

    public SimulationDTO() {
    }

    public Double getPurchaseAmount() {
        return purchaseAmount;
    }

    public void setPurchaseAmount(Double purchaseAmount) {
        this.purchaseAmount = purchaseAmount;
    }

    public Double getPercentage() {
        return percentage;
    }

    public void setPercentage(Double percentage) {
        this.percentage = percentage;
    }

    public String getRuleType() {
        return ruleType;
    }

    public void setRuleType(String ruleType) {
        this.ruleType = ruleType;
    }

    // Required by validator
    public static class PurchaseRequest {

        private Double purchaseAmount;
        private Double percentage;
        private String ruleType;

        public PurchaseRequest() {
        }

        public Double getPurchaseAmount() {
            return purchaseAmount;
        }

        public void setPurchaseAmount(Double purchaseAmount) {
            this.purchaseAmount = purchaseAmount;
        }

        public Double getPercentage() {
            return percentage;
        }

        public void setPercentage(Double percentage) {
            this.percentage = percentage;
        }

        public String getRuleType() {
            return ruleType;
        }

        public void setRuleType(String ruleType) {
            this.ruleType = ruleType;
        }
    }
}