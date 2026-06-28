package com.example.demo.controller;

import com.example.demo.model.SavingRule;
import com.example.demo.service.SavingRuleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saving-rules")
public class SavingRuleController {

    private final SavingRuleService service;

    public SavingRuleController(SavingRuleService service) {
        this.service = service;
    }

    @PostMapping
    public SavingRule create(@RequestBody SavingRule savingRule) {
        return service.save(savingRule);
    }

    @GetMapping
    public List<SavingRule> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public SavingRule getById(@PathVariable Long id) {
        return service.getById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public SavingRule update(@PathVariable Long id, @RequestBody SavingRule savingRule) {
        return service.update(id, savingRule);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}