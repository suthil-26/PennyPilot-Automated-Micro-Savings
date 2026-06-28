package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "tbl_bank_accounts")
public class BankAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String bankName;

    @Column(nullable = false)
    private String accountHolder;

    @Column(nullable = false, unique = true)
    private String accountNumber;

    private String accountType;

    private Double balance;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    public BankAccount() {
    }

    public BankAccount(Long id, String bankName, String accountHolder,
                       String accountNumber, String accountType,
                       Double balance, User user) {
        this.id = id;
        this.bankName = bankName;
        this.accountHolder = accountHolder;
        this.accountNumber = accountNumber;
        this.accountType = accountType;
        this.balance = balance;
        this.user = user;
    }

    public Long getId() { return id; }

    public void setId(Long id) { this.id = id; }

    public String getBankName() { return bankName; }

    public void setBankName(String bankName) { this.bankName = bankName; }

    public String getAccountHolder() { return accountHolder; }

    public void setAccountHolder(String accountHolder) {
        this.accountHolder = accountHolder;
    }

    public String getAccountNumber() { return accountNumber; }

    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }

    public String getAccountType() { return accountType; }

    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }

    public Double getBalance() { return balance; }

    public void setBalance(Double balance) {
        this.balance = balance;
    }

    public User getUser() { return user; }

    public void setUser(User user) {
        this.user = user;
    }
}