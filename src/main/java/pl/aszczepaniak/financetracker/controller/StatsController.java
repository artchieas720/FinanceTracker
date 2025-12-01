package pl.aszczepaniak.financetracker.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pl.aszczepaniak.financetracker.model.Category;
import pl.aszczepaniak.financetracker.service.StatsService;

import java.util.Map;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {

    private final StatsService statsService;

    @GetMapping("/monthly/{year}/{month}")
    public double getMonthlyTotal(@PathVariable int year, @PathVariable int month) {
        return statsService.getMonthlyTotal(year, month);
    }

    @GetMapping("/by-category/{year}/{month}")
    public Map<Category, Double> getMonthlyCategoryTotals(
            @PathVariable int year,
            @PathVariable int month) {

        return statsService.getMonthlyCategoryTotals(year, month);
    }
}
