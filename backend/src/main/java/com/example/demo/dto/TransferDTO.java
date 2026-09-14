package com.example.demo.dto;

import java.time.LocalDate;
import java.util.Map;

public class TransferDTO {

    private Double amount;
    private LocalDate transferDate;
    private String status;
    private String referenceNo;

    private Long bankAccountId;
    private Long savingGoalId;
    private Long userId;

    // Additional fields to catch alternative frontend payload formats (e.g. from SimulationTool)
    private Long goalId;
    private Object savingGoal;

    public TransferDTO() {
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public LocalDate getTransferDate() {
        return transferDate;
    }

    public void setTransferDate(LocalDate transferDate) {
        this.transferDate = transferDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getReferenceNo() {
        return referenceNo;
    }

    public void setReferenceNo(String referenceNo) {
        this.referenceNo = referenceNo;
    }

    public Long getBankAccountId() {
        return bankAccountId;
    }

    public void setBankAccountId(Long bankAccountId) {
        this.bankAccountId = bankAccountId;
    }

    // Flexible getter that safely resolves savingGoalId from any payload format
    public Long getSavingGoalId() {
        if (savingGoalId != null) return savingGoalId;
        if (goalId != null) return goalId;
        
        if (savingGoal != null) {
            if (savingGoal instanceof Number) {
                return ((Number) savingGoal).longValue();
            }
            if (savingGoal instanceof Map) {
                Object idObj = ((Map<?, ?>) savingGoal).get("id");
                if (idObj instanceof Number) {
                    return ((Number) idObj).longValue();
                }
            }
        }
        return null;
    }

    public void setSavingGoalId(Long savingGoalId) {
        this.savingGoalId = savingGoalId;
    }

    public Long getGoalId() {
        return goalId;
    }

    public void setGoalId(Long goalId) {
        this.goalId = goalId;
    }

    public Object getSavingGoal() {
        return savingGoal;
    }

    public void setSavingGoal(Object savingGoal) {
        this.savingGoal = savingGoal;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}