package com.example.demo.service;

import com.example.demo.model.BankAccount;
import java.util.List;

public interface BankAccountService {

    List<BankAccount> getAllBankAccounts();

    BankAccount getBankAccountById(Long id);

    BankAccount createBankAccount(BankAccount bankAccount);

    BankAccount updateBankAccount(Long id, BankAccount bankAccount);

    void deleteBankAccount(Long id);
}