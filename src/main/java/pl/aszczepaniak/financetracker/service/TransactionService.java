package pl.aszczepaniak.financetracker.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pl.aszczepaniak.financetracker.dto.TransactionDto;
import pl.aszczepaniak.financetracker.model.Transaction;
import pl.aszczepaniak.financetracker.repository.TransactionRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public Transaction create(TransactionDto dto) {
        Transaction t = new Transaction();
        t.setName(dto.getName());
        t.setAmount(dto.getAmount());
        t.setCategory(dto.getCategory());
        t.setDate(dto.getDate());

        return transactionRepository.save(t);
    }

    public Transaction update(Long id, TransactionDto dto) {
        Transaction t = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        t.setName(dto.getName());
        t.setAmount(dto.getAmount());
        t.setCategory(dto.getCategory());
        t.setDate(dto.getDate());

        return transactionRepository.save(t);
    }

    public void delete(Long id) {
        if (!transactionRepository.existsById(id)) {
            throw new RuntimeException("Transaction not found");
        }
        transactionRepository.deleteById(id);
    }


    public List<Transaction> getAll() {
        return transactionRepository.findAll();
    }
}
