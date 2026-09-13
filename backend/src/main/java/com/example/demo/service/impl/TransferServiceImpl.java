package com.example.demo.service.impl;

import com.example.demo.dto.TransferDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.model.SavingGoal;
import com.example.demo.model.Transfer;
import com.example.demo.model.User;
import com.example.demo.repository.BankAccountRepository;
import com.example.demo.repository.SavingGoalRepository;
import com.example.demo.repository.TransferRepository;
import com.example.demo.repository.UserRepository;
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

    @Autowired(required = false)
    private SavingGoalRepository savingGoalRepository;

    // ADD THIS
    @Autowired
    private UserRepository userRepository;

    @Override
    @Transactional
    public Transfer create(TransferDTO dto) {

        if (dto.getBankAccountId() == null) {
            throw new RuntimeException("Bank Account ID is required for transfer");
        }

        BankAccount bankAccount = bankAccountRepository.findById(dto.getBankAccountId())
                .orElseThrow(() -> new RuntimeException("Bank account not found"));

        Double currentBalance = bankAccount.getBalance() != null
                ? bankAccount.getBalance()
                : 0.0;

        if (dto.getAmount() == null || dto.getAmount() <= 0) {
            throw new RuntimeException("Transfer amount must be greater than zero");
        }

        String status = "COMPLETED";

        if (currentBalance < dto.getAmount()) {
            status = "FAILED";
            throw new RuntimeException("Insufficient balance for this transfer");
        }

        // Deduct bank balance
        bankAccount.setBalance(currentBalance - dto.getAmount());
        bankAccountRepository.save(bankAccount);

        // Update Saving Goal
        SavingGoal savingGoal = null;

        if (dto.getSavingGoalId() != null && savingGoalRepository != null) {

            savingGoal = savingGoalRepository.findById(dto.getSavingGoalId())
                    .orElseThrow(() -> new RuntimeException("Saving goal not found"));

            Double currentGoalAmount = savingGoal.getCurrentAmount() != null
                    ? savingGoal.getCurrentAmount()
                    : 0.0;

            savingGoal.setCurrentAmount(currentGoalAmount + dto.getAmount());

            savingGoalRepository.save(savingGoal);
        }

        // Create Transfer
        Transfer transfer = new Transfer();

        transfer.setAmount(dto.getAmount());

        transfer.setStatus(
                dto.getStatus() != null && !dto.getStatus().isBlank()
                        ? dto.getStatus()
                        : status);

        transfer.setReferenceNo(
                dto.getReferenceNo() != null
                        ? dto.getReferenceNo()
                        : String.valueOf(System.currentTimeMillis()));

        transfer.setTransferDate(LocalDate.now());

        transfer.setBankAccount(bankAccount);

        if (savingGoal != null) {
            transfer.setSavingGoal(savingGoal);
        }

        // ---------- ADD THIS BLOCK ----------
        if (dto.getUserId() != null) {

            User user = userRepository.findById(dto.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            transfer.setUser(user);
        }
        // ------------------------------------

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