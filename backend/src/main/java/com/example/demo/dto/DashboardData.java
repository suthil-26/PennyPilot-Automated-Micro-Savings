package com.example.demo.dto;

public class DashboardData {

    private Double totalBalance;
    private Double totalSavings;
    private Integer totalGoals;
    private Integer totalTransfers;

    public DashboardData() {
    }

    public Double getTotalBalance() {
        return totalBalance;
    }

    public void setTotalBalance(Double totalBalance) {
        this.totalBalance = totalBalance;
    }

    public Double getTotalSavings() {
        return totalSavings;
    }

    public void setTotalSavings(Double totalSavings) {
        this.totalSavings = totalSavings;
    }

    public Integer getTotalGoals() {
        return totalGoals;
    }

    public void setTotalGoals(Integer totalGoals) {
        this.totalGoals = totalGoals;
    }

    public Integer getTotalTransfers() {
        return totalTransfers;
    }

    public void setTotalTransfers(Integer totalTransfers) {
        this.totalTransfers = totalTransfers;
    }
}