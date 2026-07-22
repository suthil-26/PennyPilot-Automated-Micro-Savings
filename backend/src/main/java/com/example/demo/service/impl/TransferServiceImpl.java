package com.example.demo.service.impl;

import com.example.demo.dto.TransferDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.model.Transfer;
import com.example.demo.repository.BankAccountRepository;
import com.example.demo.repository.TransferRepository;
import com.example.demo.service.TransferService;

import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TransferServiceImpl implements TransferService {

    @Autowired
    private TransferRepository repository;

    @Autowired
    private BankAccountRepository bankAccountRepository;

    @Override
    @Transactional
    public Transfer create(TransferDTO dto) {

        // Fetch the account inside the transaction so the balance we check
        // is the current, authoritative value.
        BankAccount bankAccount = bankAccountRepository.findById(dto.getBankAccountId())
                .orElseThrow(() -> new RuntimeException("Bank account not found"));

        Double currentBalance = bankAccount.getBalance() != null ? bankAccount.getBalance() : 0.0;

        // Validate BEFORE mutating anything.
        if (dto.getAmount() == null || dto.getAmount() <= 0) {
            throw new RuntimeException("Transfer amount must be greater than zero");
        }
        if (currentBalance < dto.getAmount()) {
            throw new RuntimeException("Insufficient balance for this transfer");
        }

        // Deduct and persist the account balance in the same transaction.
        bankAccount.setBalance(currentBalance - dto.getAmount());
        bankAccountRepository.save(bankAccount);

        // Now build and persist the transfer itself.
        Transfer transfer = new Transfer();
        transfer.setAmount(dto.getAmount());
        transfer.setStatus(dto.getStatus());
        transfer.setReferenceNo(dto.getReferenceNo());
        transfer.setTransferDate(LocalDate.now());
        transfer.setBankAccount(bankAccount);

        return repository.save(transfer);
    }

    @Override
    public List<Transfer> getAll() {
        return repository.findAll();
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<Transfer> getAllTransfers() {
        return repository.findAll();
    }

    @Override
    public Optional<Transfer> getTransferById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Transfer saveTransfer(Transfer transfer) {
        return repository.save(transfer);
    }

    @Override
    public Transfer updateTransfer(Long id, Transfer transfer) {
        transfer.setId(id);
        return repository.save(transfer);
    }

    @Override
    public void deleteTransfer(Long id) {
        repository.deleteById(id);
    }
}