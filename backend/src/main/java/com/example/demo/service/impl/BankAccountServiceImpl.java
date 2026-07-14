package com.example.demo.service.impl;

import com.example.demo.model.BankAccount;
import com.example.demo.repository.BankAccountRepository;
import com.example.demo.service.BankAccountService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class BankAccountServiceImpl implements BankAccountService {

    private final BankAccountRepository repository;

    public BankAccountServiceImpl(BankAccountRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<BankAccount> getAllBankAccounts() {
        return repository.findAll();
    }

    @Override
    public BankAccount getBankAccountById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("BankAccount not found"));
    }

    @Override
    public BankAccount createBankAccount(BankAccount bankAccount) {
        return repository.save(bankAccount);
    }

    @Override
    public BankAccount updateBankAccount(Long id, BankAccount bankAccount) {

        BankAccount existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("BankAccount not found"));

        existing.setBankName(bankAccount.getBankName());
        existing.setAccountHolder(bankAccount.getAccountHolder());
        existing.setAccountNumber(bankAccount.getAccountNumber());
        existing.setAccountType(bankAccount.getAccountType());
        existing.setBalance(bankAccount.getBalance());
        existing.setUser(bankAccount.getUser());

        return repository.save(existing);
    }

    @Override
    public void deleteBankAccount(Long id) {
        repository.deleteById(id);
    }
}