package pl.aszczepaniak.financetracker.dto;

import lombok.Data;
import pl.aszczepaniak.financetracker.model.Category;

import java.time.YearMonth;
import java.util.Map;

@Data
public class MonthlyStatsDto {

    private YearMonth month;
    private Double total;
    private Map<Category, Double> byCategory;

}
