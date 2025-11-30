package pl.aszczepaniak.financetracker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import pl.aszczepaniak.financetracker.model.Category;

import java.time.LocalDate;

@Data
public class TransactionDto {

    @NotBlank(message = "Name cannot be empty")
    private String name;

    @Positive(message = "Amount must be positive")
    private Double amount;

    @NotNull(message = "Category cannot be null")
    private Category category;

    @NotNull(message = "Date cannot be null")
    private LocalDate date;


}
