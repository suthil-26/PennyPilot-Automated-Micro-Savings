package com.example.demo.controller;

import com.example.demo.entity.Transfer;
import com.example.demo.service.TransferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/transfers")
public class TransferController {

    @Autowired
    private TransferService service;

    @GetMapping
    public List<Transfer> getAllTransfers() {
        return service.getAllTransfers();
    }

    @GetMapping("/{id}")
    public Optional<Transfer> getTransferById(@PathVariable Long id) {
        return service.getTransferById(id);
    }

    @PostMapping
    public Transfer addTransfer(@RequestBody Transfer transfer) {
        return service.saveTransfer(transfer);
    }

    @PutMapping("/{id}")
    public Transfer updateTransfer(@PathVariable Long id,
                                   @RequestBody Transfer transfer) {
        return service.updateTransfer(id, transfer);
    }

    @DeleteMapping("/{id}")
    public void deleteTransfer(@PathVariable Long id) {
        service.deleteTransfer(id);
    }
}