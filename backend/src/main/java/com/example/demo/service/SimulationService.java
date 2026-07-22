package com.example.demo.service;

import com.example.demo.dto.SimulationDTO;
import org.springframework.stereotype.Service;

@Service
public class SimulationService {

    public String simulatePurchase(SimulationDTO dto) {

        if (dto == null) {
            throw new IllegalArgumentException("Request cannot be null");
        }

        if (dto.getPurchaseAmount() == null || dto.getPurchaseAmount() <= 0) {
            throw new IllegalArgumentException("Purchase amount must be greater than zero");
        }

        if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {
            if (dto.getPercentage() == null || dto.getPercentage() <= 0) {
                throw new IllegalArgumentException("Percentage must be greater than zero");
            }
        }

        double savedAmount = 0.0;

        if ("ROUND_UP".equalsIgnoreCase(dto.getRuleType())) {

            savedAmount = Math.ceil(dto.getPurchaseAmount()) - dto.getPurchaseAmount();

        } else if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {

            savedAmount = dto.getPurchaseAmount() * dto.getPercentage() / 100.0;

        } else {

            throw new IllegalArgumentException("Invalid rule type");
        }

        return "Simulation successful. Saved Amount : " + savedAmount;
    }
}