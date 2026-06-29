package com.example.demo.service;

import com.example.demo.dto.SimulationDTO;
import org.springframework.stereotype.Service;

@Service
public class SimulationService {

    public String simulatePurchase(SimulationDTO dto) {

        double savedAmount = 0;

        if ("ROUND_UP".equalsIgnoreCase(dto.getRuleType())) {
            savedAmount = Math.ceil(dto.getPurchaseAmount()) - dto.getPurchaseAmount();
        } else if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {
            savedAmount = dto.getPurchaseAmount() * dto.getPercentage() / 100;
        }

        return "Simulation Successful. Saved Amount : " + savedAmount;
    }
}