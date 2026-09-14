// package com.example.demo.dto;

// public class TransferDTO {

//     private Double amount;
//     private String status;
//     private String referenceNo;
//     private Long bankAccountId;
//     private Long savingGoalId; // Added to map goal ID from frontend
//     private Long userId;       // Added to map user session context

//     public TransferDTO() {
//     }

//     public TransferDTO(Double amount, String status, String referenceNo, Long bankAccountId, Long savingGoalId, Long userId) {
//         this.amount = amount;
//         this.status = status;
//         this.referenceNo = referenceNo;
//         this.bankAccountId = bankAccountId;
//         this.savingGoalId = savingGoalId;
//         this.userId = userId;
//     }

//     public Double getAmount() { return amount; }
//     public void setAmount(Double amount) { this.amount = amount; }

//     public String getStatus() { return status; }
//     public void setStatus(String status) { this.status = status; }

//     public String getReferenceNo() { return referenceNo; }
//     public void setReferenceNo(String referenceNo) { this.referenceNo = referenceNo; }

//     public Long getBankAccountId() { return bankAccountId; }
//     public void setBankAccountId(Long bankAccountId) { this.bankAccountId = bankAccountId; }

//     public Long getSavingGoalId() { return savingGoalId; }
//     public void setSavingGoalId(Long savingGoalId) { this.savingGoalId = savingGoalId; }

//     public Long getUserId() { return userId; }
//     public void setUserId(Long userId) { this.userId = userId; }
// }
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

    // Flexible fallback getters/setters to support different frontend payload keys
    private Long goalId;
    private Map<String, Object> savingGoal;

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

    // Comprehensive getter that checks savingGoalId, goalId, or nested savingGoal map
    public Long getSavingGoalId() {
        if (savingGoalId != null) return savingGoalId;
        if (goalId != null) return goalId;
        if (savingGoal != null && savingGoal.containsKey("id")) {
            Object idObj = savingGoal.get("id");
            if (idObj instanceof Number) {
                return ((Number) idObj).longValue();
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

    public Map<String, Object> getSavingGoal() {
        return savingGoal;
    }

    public void setSavingGoal(Map<String, Object> savingGoal) {
        this.savingGoal = savingGoal;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}