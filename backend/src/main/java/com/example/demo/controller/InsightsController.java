package com.example.demo.controller;

import com.example.demo.dto.DashboardData;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/insights")
public class InsightsController {

    @GetMapping("/dashboard")
    public DashboardData getDashboard() {

        DashboardData data = new DashboardData();

        data.setTotalBalance(50000.0);
        data.setTotalSavings(12000.0);
        data.setTotalGoals(3);
        data.setTotalTransfers(15);

        return data;
    }
}