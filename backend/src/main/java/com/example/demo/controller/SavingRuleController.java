package com.example.demo.controller;
import com.example.demo.model.SavingRule;
import com.example.demo.service.SavingRuleService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/saving-rules")
public class SavingRuleController {
    private final SavingRuleService service;
    public SavingRuleController(SavingRuleService savingRulesRuleService service){
        this.service=service;
    
}
@PostMapping
}
