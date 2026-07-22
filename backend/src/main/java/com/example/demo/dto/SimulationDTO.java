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

    public static class PurchaseResponse {

        private Double savedAmount;
        private String message;

        public PurchaseResponse() {
        }

        public Double getSavedAmount() {
            return savedAmount;
        }

        public void setSavedAmount(Double savedAmount) {
            this.savedAmount = savedAmount;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }
    }
}