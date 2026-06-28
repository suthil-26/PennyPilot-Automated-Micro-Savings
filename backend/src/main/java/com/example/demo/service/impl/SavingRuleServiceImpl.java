package com.example.demo.service.impl;

import com.example.demo.model.SavingRule;
import com.example.demo.repository.SavingRuleRepository;
import com.example.demo.service.SavingRuleService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SavingRuleServiceImpl implements SavingRuleService {

    private final SavingRuleRepository repository;

    public SavingRuleServiceImpl(SavingRuleRepository repository) {
        this.repository = repository;
    }

    @Override
    public SavingRule save(SavingRule savingRule) {
        return repository.save(savingRule);
    }

    @Override
    public List<SavingRule> getAll() {
        return repository.findAll();
    }

    @Override
    public Optional<SavingRule> getById(Long id) {
        return repository.findById(id);
    }

    @Override
    public SavingRule update(Long id, SavingRule savingRule) {
        savingRule.setId(id);
        return repository.save(savingRule);
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }
}