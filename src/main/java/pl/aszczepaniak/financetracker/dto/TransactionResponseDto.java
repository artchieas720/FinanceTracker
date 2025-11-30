package pl.aszczepaniak.financetracker.dto;

import lombok.Data;
import pl.aszczepaniak.financetracker.model.Category;

import java.time.LocalDate;

@Data
public class TransactionResponseDto {

    private Long id;
    private String name;
    private Double amount;
    private Category category;
    private LocalDate date;


}
