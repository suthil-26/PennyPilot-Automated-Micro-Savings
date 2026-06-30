package com.example.demo.service.impl;

import com.example.demo.model.SavingRule;
import com.example.demo.repository.SavingRuleRepository;
import com.example.demo.service.SavingRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SavingRuleServiceImpl implements SavingRuleService {

    @Autowired
    private SavingRuleRepository savingRuleRepository;

    @Override
    public SavingRule save(SavingRule savingRule) {
        return savingRuleRepository.save(savingRule);
    }

    @Override
    public List<SavingRule> getAll() {
        return savingRuleRepository.findAll();
    }

    @Override
    public Optional<SavingRule> getById(Long id) {
        return savingRuleRepository.findById(id);
    }

    @Override
    public SavingRule update(Long id, SavingRule savingRule) {
        savingRule.setId(id);
        return savingRuleRepository.save(savingRule);
    }

    @Override
    public void delete(Long id) {
        savingRuleRepository.deleteById(id);
    }
}