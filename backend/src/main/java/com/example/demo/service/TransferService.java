package com.example.demo.service;

import com.example.demo.dto.TransferDTO;
import com.example.demo.model.Transfer;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

public interface TransferService {

    @Transactional
    Transfer create(TransferDTO dto);

    List<Transfer> getAll();

    void delete(Long id);

    List<Transfer> getAllTransfers();

    Optional<Transfer> getTransferById(Long id);

    Transfer saveTransfer(Transfer transfer);

    Transfer updateTransfer(Long id, Transfer transfer);

    void deleteTransfer(Long id);
}