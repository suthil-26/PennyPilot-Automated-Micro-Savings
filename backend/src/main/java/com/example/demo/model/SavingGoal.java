package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "tbl_saving_goals")
public class SavingGoal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private Double targetAmount;

    private Double currentAmount = 0.0;

    private String status = "ACTIVE"; // ACTIVE or COMPLETED

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public SavingGoal() {}

    public SavingGoal(String title, Double targetAmount, Double currentAmount,
                      String status, User user) {
        this.title = title;
        this.targetAmount = targetAmount;
        this.currentAmount = currentAmount;
        this.status = status;
        this.user = user;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Double getTargetAmount() { return targetAmount; }
    public void setTargetAmount(Double targetAmount) { this.targetAmount = targetAmount; }

    public Double getCurrentAmount() { return currentAmount; }
    public void setCurrentAmount(Double currentAmount) {
        this.currentAmount = currentAmount;
        if (this.currentAmount >= this.targetAmount) {
            this.status = "COMPLETED";
        }
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
