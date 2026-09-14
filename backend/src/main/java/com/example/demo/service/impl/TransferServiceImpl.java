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

        // Automated status logic
        String calculatedStatus = "COMPLETED";

        if (currentBalance < dto.getAmount()) {
            calculatedStatus = "FAILED";
            throw new RuntimeException("Insufficient balance for this transfer");
        }

        // Deduct money from bank account and save immediately
        bankAccount.setBalance(currentBalance - dto.getAmount());
        bankAccountRepository.saveAndFlush(bankAccount);

        // Update Saving Goal safely with explicit flush
        SavingGoal savingGoal = null;
        Long targetGoalId = dto.getSavingGoalId();

        if (targetGoalId != null && savingGoalRepository != null) {
            savingGoal = savingGoalRepository.findById(targetGoalId)
                    .orElseThrow(() -> new RuntimeException("Saving goal not found"));

            Double currentGoalAmount = savingGoal.getCurrentAmount() != null
                    ? savingGoal.getCurrentAmount()
                    : 0.0;

            Double newGoalAmount = currentGoalAmount + dto.getAmount();
            savingGoal.setCurrentAmount(newGoalAmount);

            // Trigger model status logic if target is met
            if (savingGoal.getTargetAmount() != null && newGoalAmount >= savingGoal.getTargetAmount()) {
                savingGoal.setStatus("COMPLETED");
            }

            savingGoal = savingGoalRepository.saveAndFlush(savingGoal);
        }

        // Create Transfer with fully automated properties
        Transfer transfer = new Transfer();

        transfer.setAmount(dto.getAmount());
        transfer.setStatus(calculatedStatus);
        transfer.setReferenceNo(String.valueOf(System.currentTimeMillis()));
        transfer.setTransferDate(dto.getTransferDate() != null ? dto.getTransferDate() : LocalDate.now());
        transfer.setBankAccount(bankAccount);

        if (savingGoal != null) {
            transfer.setSavingGoal(savingGoal);
        }

        if (dto.getUserId() != null) {
            User user = userRepository.findById(dto.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            transfer.setUser(user);
        }

        return repository.saveAndFlush(transfer);
    }

    @Override
    public List<Transfer> getAll() {
        return repository.findAll();
    }

    @Override
    @Transactional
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
    @Transactional
    public Transfer saveTransfer(Transfer transfer) {
        if (transfer.getSavingGoal() != null && transfer.getSavingGoal().getId() != null && savingGoalRepository != null) {
            savingGoalRepository.findById(transfer.getSavingGoal().getId()).ifPresent(goal -> {
                Double current = goal.getCurrentAmount() != null ? goal.getCurrentAmount() : 0.0;
                Double added = transfer.getAmount() != null ? transfer.getAmount() : 0.0;
                goal.setCurrentAmount(current + added);
                
                if (goal.getTargetAmount() != null && (current + added) >= goal.getTargetAmount()) {
                    goal.setStatus("COMPLETED");
                }
                
                SavingGoal savedGoal = savingGoalRepository.saveAndFlush(goal);
                transfer.setSavingGoal(savedGoal);
            });
        }
        return repository.saveAndFlush(transfer);
    }

    @Override
    @Transactional
    public Transfer updateTransfer(Long id, Transfer transfer) {
        transfer.setId(id);
        return repository.saveAndFlush(transfer);
    }

    @Override
    @Transactional
    public void deleteTransfer(Long id) {
        repository.deleteById(id);
    }
}