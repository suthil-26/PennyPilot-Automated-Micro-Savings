package com.example.demo.service.impl;

import com.example.demo.model.BankAccount;
import com.example.demo.repository.BankAccountRepository;
import com.example.demo.service.BankAccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BankAccountServiceImpl implements BankAccountService {

    @Autowired
    private BankAccountRepository bankAccountRepository;

    @Override
    public List<BankAccount> getAllBankAccounts() {
        return bankAccountRepository.findAll();
    }

    @Override
    public BankAccount getBankAccountById(Long id) {
        return bankAccountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("BankAccount not found with id: " + id));
    }

    @Override
    public BankAccount createBankAccount(BankAccount bankAccount) {
        return bankAccountRepository.save(bankAccount);
    }

    @Override
    public BankAccount updateBankAccount(Long id, BankAccount bankAccount) {
        BankAccount existing = getBankAccountById(id);
        existing.setBankName(bankAccount.getBankName());
        existing.setAccountHolder(bankAccount.getAccountHolder());
        existing.setAccountNumber(bankAccount.getAccountNumber());
        existing.setAccountType(bankAccount.getAccountType());
        existing.setBalance(bankAccount.getBalance());
        return bankAccountRepository.save(existing);
    }

    @Override
    public void deleteBankAccount(Long id) {
        bankAccountRepository.deleteById(id);
    }
}