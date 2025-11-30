package pl.aszczepaniak.financetracker.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.aszczepaniak.financetracker.model.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
}
