package com.example.demo.controller;

import com.example.demo.dto.SavingRuleDTO;
import com.example.demo.model.SavingRule;
import com.example.demo.service.SavingRuleService;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/saving-rules")
public class SavingRuleController {

    private final SavingRuleService service;

    public SavingRuleController(SavingRuleService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<SavingRule> create(
            @RequestBody SavingRuleDTO dto,
            Authentication authentication) {

        SavingRule savingRule = new SavingRule();

        savingRule.setRuleName(dto.getRuleName());
        savingRule.setRuleType(dto.getRuleType());
        savingRule.setMatchPercentage(dto.getPercentage());
        savingRule.setActive(dto.getActive());

        if (savingRule.getRuleName() == null || savingRule.getRuleName().isBlank()) {
            throw new IllegalArgumentException("Rule name cannot be empty");
        }

        if (savingRule.getRuleType() == null || savingRule.getRuleType().isBlank()) {
            throw new IllegalArgumentException("Rule type cannot be empty");
        }

        SavingRule saved = service.save(savingRule);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public ResponseEntity<List<SavingRule>> getAll(Authentication authentication) {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavingRule> getById(@PathVariable Long id) {
        return service.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingRule> update(
            @PathVariable Long id,
            @RequestBody SavingRule savingRule) {

        return ResponseEntity.ok(service.update(id, savingRule));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}