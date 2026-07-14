package com.example.demo.controller;

import com.example.demo.dto.SavingRuleDTO;
import com.example.demo.model.SavingRule;
import com.example.demo.service.SavingRuleService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/saving-rules")
public class SavingRuleController {

    @Autowired
    private SavingRuleService savingRuleService;

    public SavingRuleController() {
    }

    @PostMapping
    public ResponseEntity<SavingRule> create(
            @RequestBody SavingRuleDTO dto,
            Authentication authentication) {

        SavingRule savingRule = new SavingRule();

        savingRule.setRuleName(dto.getRuleName());
        savingRule.setRuleType(dto.getRuleType());
        savingRule.setMatchPercentage(dto.getMatchPercentage());
        savingRule.setActive(dto.getActive());
        savingRule.setUser(dto.getUser());

        SavingRule saved = savingRuleService.save(savingRule);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public ResponseEntity<List<SavingRule>> getAll(Authentication authentication) {
        return ResponseEntity.ok(savingRuleService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavingRule> getById(@PathVariable Long id) {

        return savingRuleService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingRule> update(
            @PathVariable Long id,
            @RequestBody SavingRule savingRule) {

        return ResponseEntity.ok(savingRuleService.update(id, savingRule));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {

        savingRuleService.delete(id);

        return ResponseEntity.ok("SavingRule deleted successfully.");
    }
}