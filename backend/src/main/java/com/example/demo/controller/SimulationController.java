package com.example.demo.controller;

import com.example.demo.dto.SimulationController;
import com.example.demo.service.SimulationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/simulation")
public class SimulationController {

    @Autowired
    private SimulationService service;

    @PostMapping("/purchase")
    public String simulatePurchase(@RequestBody SimulationController dto) {
        return service.simulatePurchase(dto);
    }
}
