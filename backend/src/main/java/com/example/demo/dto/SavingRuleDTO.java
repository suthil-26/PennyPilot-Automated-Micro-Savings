package com.example.demo.dto;

import com.example.demo.model.User;

public class SavingRuleDTO {

    private String ruleName;
    private String ruleType;
    private Double matchPercentage;
    private Boolean active;
    private User user;

   private String email;

public String getEmail() {
    return email;
}

public void setEmail(String email) {
    this.email = email;
}

    public SavingRuleDTO() {}

    public String getRuleName() {
        return ruleName;
    }

    public void setRuleName(String ruleName) {
        this.ruleName = ruleName;
    }

    public String getRuleType() {
        return ruleType;
    }

    public void setRuleType(String ruleType) {
        this.ruleType = ruleType;
    }

    public Double getMatchPercentage() {
        return matchPercentage;
    }

    public void setMatchPercentage(Double matchPercentage) {
        this.matchPercentage = matchPercentage;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    // NEW

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}