package com.example.demo.controller;

import com.example.demo.dto.TransferDTO;
import com.example.demo.model.Transfer;
import com.example.demo.service.TransferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transfers")
public class TransferController {

    @Autowired
    private TransferService transferService;

    @PostMapping
    public ResponseEntity<Transfer> create(@RequestBody TransferDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(transferService.create(dto));
    }

    @GetMapping
public ResponseEntity<List<Transfer>> getAll() {
    List<Transfer> transfers = transferService.getAll();

    System.out.println("Transfer Count = " + transfers.size());

    for (Transfer t : transfers) {
        System.out.println(
            t.getId() + " " +
            t.getAmount() + " " +
            t.getStatus()
        );
    }

    return ResponseEntity.ok(transfers);
}

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        transferService.delete(id);
        return ResponseEntity.ok("Transfer deleted successfully.");
    }
}