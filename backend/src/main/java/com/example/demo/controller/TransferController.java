package com.example.demo.controller;

import com.example.demo.dto.TransferDTO;
import com.example.demo.model.Transfer;
import com.example.demo.service.TransferService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transfers")
public class TransferController {

    @Autowired
    private TransferService transferService;

    @PostMapping
    public ResponseEntity<Transfer> create(@RequestBody TransferDTO dto) {
        return ResponseEntity.ok(transferService.create(dto));
    }

    @GetMapping
    public ResponseEntity<List<Transfer>> getAll() {
        return ResponseEntity.ok(transferService.getAll());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        transferService.delete(id);
        return ResponseEntity.ok().build();
    }
}