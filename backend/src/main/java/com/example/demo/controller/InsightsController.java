package com.example.demo.controller;

import com.example.demo.dto.DashboardData;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/insights")
public class InsightsController {

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardData> getDashboard() {

        DashboardData dashboard = new DashboardData();

        dashboard.setTotalBalance(50000.0);
        dashboard.setTotalSavings(12000.0);
        dashboard.setTotalGoals(3);
        dashboard.setTotalTransfers(15);

        return ResponseEntity.ok(dashboard);
    }
}