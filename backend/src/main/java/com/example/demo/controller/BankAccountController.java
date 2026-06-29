package com.example.demo.controller;

import com.example.demo.model.BankAccount;
import com.example.demo.repository.BankAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/bankaccounts")
public class BankAccountController {

    @Autowired
    private BankAccountRepository bankAccountRepository;

    // Get all bank accounts
    @GetMapping
    public List<BankAccount> getAllBankAccounts() {
        return bankAccountRepository.findAll();
    }

    // Get bank account by ID
    @GetMapping("/{id}")
    public BankAccount getBankAccountById(@PathVariable Long id) {
        Optional<BankAccount> account = bankAccountRepository.findById(id);
        return account.orElse(null);
    }

    // Create a new bank account
    @PostMapping
    public BankAccount createBankAccount(@RequestBody BankAccount bankAccount) {
        return bankAccountRepository.save(bankAccount);
    }

    // Update bank account
    @PutMapping("/{id}")
    public BankAccount updateBankAccount(@PathVariable Long id,
                                         @RequestBody BankAccount updatedAccount) {

        Optional<BankAccount> optionalAccount = bankAccountRepository.findById(id);

        if (optionalAccount.isPresent()) {
            BankAccount account = optionalAccount.get();

            account.setBankName(updatedAccount.getBankName());
            account.setAccountHolder(updatedAccount.getAccountHolder());
            account.setAccountNumber(updatedAccount.getAccountNumber());
            account.setAccountType(updatedAccount.getAccountType());
            account.setBalance(updatedAccount.getBalance());
            account.setUser(updatedAccount.getUser());

            return bankAccountRepository.save(account);
        }

        return null;
    }

    // Delete bank account
    @DeleteMapping("/{id}")
    public String deleteBankAccount(@PathVariable Long id) {

        if (bankAccountRepository.existsById(id)) {
            bankAccountRepository.deleteById(id);
            return "Bank account deleted successfully.";
        }

        return "Bank account not found.";
    }
}