package com.example.demo.dto;

public class TransferDTO {

    private Double amount;
    private String status;
    private String referenceNo;

    public TransferDTO() {
    }

    public TransferDTO(Double amount, String status, String referenceNo) {
        this.amount = amount;
        this.status = status;
        this.referenceNo = referenceNo;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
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
}