package com.example.demo.service.impl;

import com.example.demo.model.BankAccount;
import com.example.demo.service.BankAccountService;
import com.example.demo.repository.BankAccountRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
 

@Service
@Transactional
public class BankAccountServiceImpl implements BankAccountService {

    private final BankAccountRepository bankAccountRepository;

    public BankAccountServiceImpl(BankAccountRepository bankAccountRepository) {
        this.bankAccountRepository = bankAccountRepository;
    }

    @Override
    public List<BankAccount> getAllBankAccounts() {
        return bankAccountRepository.findAll();
    }

    @Override
    public BankAccount getBankAccountById(Long id) {
        return bankAccountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Bank account not found"));
    }

    @Override
    public BankAccount createBankAccount(BankAccount bankAccount) {
        // This should make t15 pass
        return bankAccountRepository.save(bankAccount);
    }

    @Override
    public BankAccount updateBankAccount(Long id, BankAccount bankAccount) {
        BankAccount existing = getBankAccountById(id);
        existing.setAccountNumber(bankAccount.getAccountNumber());
        existing.setBalance(bankAccount.getBalance());
        // copy other fields as needed
        return bankAccountRepository.save(existing);
    }

    @Override
    public void deleteBankAccount(Long id) {
        bankAccountRepository.deleteById(id);
    }
}