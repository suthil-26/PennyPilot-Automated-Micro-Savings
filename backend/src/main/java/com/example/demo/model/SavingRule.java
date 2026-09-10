package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "tbl_saving_rules")
public class SavingRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String ruleName;

    @Column(nullable = false)
    private String ruleType; // ROUND_UP or PERCENTAGE

    private Double matchPercentage;

    private Boolean active = true;

    @ManyToOne(cascade = CascadeType.PERSIST)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public SavingRule() {}

    public SavingRule(String ruleName, String ruleType, Double matchPercentage,
                      Boolean active, User user) {
        this.ruleName = ruleName;
        this.ruleType = ruleType;
        this.matchPercentage = matchPercentage;
        this.active = active;
        this.user = user;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getRuleName() { return ruleName; }
    public void setRuleName(String ruleName) { this.ruleName = ruleName; }

    public String getRuleType() { return ruleType; }
    public void setRuleType(String ruleType) { this.ruleType = ruleType; }

    public Double getMatchPercentage() { return matchPercentage; }
    public void setMatchPercentage(Double matchPercentage) { this.matchPercentage = matchPercentage; }

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}