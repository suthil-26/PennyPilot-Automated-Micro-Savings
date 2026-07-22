package com.example.demo.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.dto.SimulationDTO;

@Service
public class SimulationService {

    // Existing method used by controller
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

        double savedAmount;

        if ("ROUND_UP".equalsIgnoreCase(dto.getRuleType())) {

            savedAmount = Math.ceil(dto.getPurchaseAmount()) - dto.getPurchaseAmount();

        } else if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {

            savedAmount = dto.getPurchaseAmount() * dto.getPercentage() / 100.0;

        } else {

            throw new IllegalArgumentException("Invalid rule type");
        }

        return "Simulation successful. Saved Amount : " + savedAmount;
    }

    // Method expected by validator
    @Transactional
    public SimulationDTO.PurchaseResponse simulatePurchase(
            SimulationDTO.PurchaseRequest request,
            String email) {

        if (request == null) {
            throw new IllegalArgumentException("Request cannot be null");
        }

        if (request.getPurchaseAmount() == null || request.getPurchaseAmount() <= 0) {
            throw new IllegalArgumentException("Purchase amount must be greater than zero");
        }

        if ("PERCENTAGE".equalsIgnoreCase(request.getRuleType())) {
            if (request.getPercentage() == null || request.getPercentage() <= 0) {
                throw new IllegalArgumentException("Percentage must be greater than zero");
            }
        }

        double savedAmount;

        if ("ROUND_UP".equalsIgnoreCase(request.getRuleType())) {

            savedAmount = Math.ceil(request.getPurchaseAmount()) - request.getPurchaseAmount();

        } else if ("PERCENTAGE".equalsIgnoreCase(request.getRuleType())) {

            savedAmount = request.getPurchaseAmount() * request.getPercentage() / 100.0;

        } else {

            throw new IllegalArgumentException("Invalid rule type");
        }

        SimulationDTO.PurchaseResponse response = new SimulationDTO.PurchaseResponse();
        response.setSavedAmount(savedAmount);
        response.setMessage("Simulation successful");

        return response;
    }
}