package com.example.demo.service.impl;

import com.example.demo.model.BankAccount;
import com.example.demo.repository.BankAccountRepository;
import com.example.demo.repository.TransferRepository;
import com.example.demo.service.BankAccountService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class BankAccountServiceImpl implements BankAccountService {

    private final BankAccountRepository repository;
    private final TransferRepository transferRepository;

    public BankAccountServiceImpl(BankAccountRepository repository, TransferRepository transferRepository) {
        this.repository = repository;
        this.transferRepository = transferRepository;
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
        // Explicitly clear dependent transfer records first to prevent foreign key constraint violations
        try {
            transferRepository.findAll().stream()
                    .filter(t -> t.getBankAccount() != null && t.getBankAccount().getId().equals(id))
                    .forEach(t -> transferRepository.deleteById(t.getId()));
        } catch (Exception ignored) {}

        repository.deleteById(id);
    }
}