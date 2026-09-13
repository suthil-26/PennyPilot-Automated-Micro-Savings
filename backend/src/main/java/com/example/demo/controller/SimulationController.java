package com.example.demo.controller;

import com.example.demo.dto.SimulationDTO;
import com.example.demo.service.SimulationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/simulation")
@CrossOrigin(origins = "http://localhost:3000")
public class SimulationController {

    @Autowired
    private SimulationService service;

    @PostMapping("/purchase")
    public ResponseEntity<Map<String, Object>> simulatePurchase(@RequestBody SimulationDTO dto) {
        String resultMessage = service.simulatePurchase(dto);

        Map<String, Object> response = new HashMap<>();
        response.put("message", resultMessage);
        response.put("status", "SUCCESS");

        return ResponseEntity.ok(response);
    }
}