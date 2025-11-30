package pl.aszczepaniak.financetracker.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.aszczepaniak.financetracker.model.Goal;

public interface GoalRepository extends JpaRepository<Goal, Long> {
}
