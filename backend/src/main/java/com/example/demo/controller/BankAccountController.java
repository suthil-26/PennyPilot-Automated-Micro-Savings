package com.example.demo.controller;

import com.example.demo.dto.BankAccountDTO;
import com.example.demo.model.BankAccount;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface BankAccountController {

    // Methods expected by controller
    BankAccount create(BankAccountDTO dto, Authentication authentication);

    List<BankAccount> getAll(Authentication authentication);

    void delete(Long id);

    // Existing methods
    List<BankAccount> getAllBankAccounts();

    BankAccount getBankAccountById(Long id);

    BankAccount createBankAccount(BankAccount bankAccount);

    BankAccount updateBankAccount(Long id, BankAccount bankAccount);

    void deleteBankAccount(Long id);
}