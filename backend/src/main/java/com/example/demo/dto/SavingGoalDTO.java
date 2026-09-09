package com.example.demo.dto;

import com.example.demo.model.User;

public class SavingGoalDTO {

    private String title;
    private Double targetAmount;
    private Double currentAmount;
    private String status;
    private String deadline;
    private User user;

    public SavingGoalDTO() {}
    private String email;
    public String getEmail() {
    return email;
}

public void setEmail(String email) {
    this.email = email;
}

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Double getTargetAmount() {
        return targetAmount;
    }

    public void setTargetAmount(Double targetAmount) {
        this.targetAmount = targetAmount;
    }

    public Double getCurrentAmount() {
        return currentAmount;
    }

    public void setCurrentAmount(Double currentAmount) {
        this.currentAmount = currentAmount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDeadline() {
        return deadline;
    }

    public void setDeadline(String deadline) {
        this.deadline = deadline;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}