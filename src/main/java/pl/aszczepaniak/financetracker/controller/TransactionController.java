package pl.aszczepaniak.financetracker.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pl.aszczepaniak.financetracker.dto.TransactionDto;
import pl.aszczepaniak.financetracker.model.Transaction;
import pl.aszczepaniak.financetracker.service.TransactionService;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @PostMapping
    public Transaction create(@Valid @RequestBody TransactionDto dto) {
        return transactionService.create(dto);
    }


    @GetMapping
    public List<Transaction> getAll() {
        return transactionService.getAll();
    }

    @PutMapping("/{id}")
    public Transaction update(@PathVariable Long id, @RequestBody TransactionDto dto) {
        return transactionService.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        transactionService.delete(id);
    }

}
