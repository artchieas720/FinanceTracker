package pl.aszczepaniak.financetracker.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Data
@Entity
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private double amount;

    @Enumerated(EnumType.STRING)
    private Category category;

    private LocalDate date;
}
