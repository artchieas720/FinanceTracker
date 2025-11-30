package pl.aszczepaniak.financetracker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDate;

@Data
public class GoalDto {

    @NotBlank(message = "Goal name cannot be empty")
    private String goalName;

    @Positive(message = "Target must be positive")
    private Double targetAmount;

    @NotNull(message = "Deadline cannot be null")
    private LocalDate deadline;


}
