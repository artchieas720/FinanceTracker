package pl.aszczepaniak.financetracker.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class GoalResponseDto {

    private Long id;
    private String goalName;
    private Double targetAmount;
    private Double currentAmount;
    private LocalDate deadline;


}
