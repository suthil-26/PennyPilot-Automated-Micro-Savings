package com.example.demo.service.impl;

import com.example.demo.dto.TransferDTO;
import com.example.demo.model.Transfer;
import com.example.demo.repository.TransferRepository;
import com.example.demo.service.TransferService;

import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TransferServiceImpl implements TransferService {

    @Autowired
    private TransferRepository repository;

    @Override
    @Transactional
    public Transfer create(TransferDTO dto) {

        Transfer transfer = new Transfer();

        // Map your DTO fields here
        // Example:
        // transfer.setAmount(dto.getAmount());
        // transfer.setTransferDate(dto.getTransferDate());
        // transfer.setStatus(dto.getStatus());
        // transfer.setReferenceNo(dto.getReferenceNo());
        // transfer.setBankAccount(dto.getBankAccount());
        // transfer.setSavingGoal(dto.getSavingGoal());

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