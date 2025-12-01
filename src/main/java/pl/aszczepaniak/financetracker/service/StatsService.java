package pl.aszczepaniak.financetracker.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pl.aszczepaniak.financetracker.model.Category;
import pl.aszczepaniak.financetracker.model.Transaction;
import pl.aszczepaniak.financetracker.repository.TransactionRepository;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class StatsService {

    private final TransactionRepository transactionRepository;

    public double getMonthlyTotal(int year, int month) {
        return transactionRepository.findAll().stream()
                .filter(t -> t.getDate().getYear() == year)
                .filter(t -> t.getDate().getMonthValue() == month)
                .mapToDouble(Transaction::getAmount)
                .sum();
    }

    public Map<Category, Double> getMonthlyCategoryTotals(int year, int month) {
        Map<Category, Double> result = new HashMap<>();

        Arrays.stream(Category.values()).forEach(cat -> result.put(cat, 0.0));

        transactionRepository.findAll().stream()
                .filter(t -> t.getDate().getYear() == year)
                .filter(t -> t.getDate().getMonthValue() == month)
                .forEach(t -> {
                    double current = result.get(t.getCategory());
                    result.put(t.getCategory(), current + t.getAmount());
                });

        return result;
    }
}
