package com.example.demo.dto;

public class TransferDTO {

    private Double amount;
    private String status;
    private String referenceNo;
    private Long bankAccountId;   // NEW

    public TransferDTO() {
    }

    public TransferDTO(Double amount, String status, String referenceNo, Long bankAccountId) {
        this.amount = amount;
        this.status = status;
        this.referenceNo = referenceNo;
        this.bankAccountId = bankAccountId;
    }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getReferenceNo() { return referenceNo; }
    public void setReferenceNo(String referenceNo) { this.referenceNo = referenceNo; }

    public Long getBankAccountId() { return bankAccountId; }         // NEW
    public void setBankAccountId(Long bankAccountId) { this.bankAccountId = bankAccountId; }  // NEW
}