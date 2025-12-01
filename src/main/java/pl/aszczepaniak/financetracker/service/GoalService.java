package pl.aszczepaniak.financetracker.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pl.aszczepaniak.financetracker.dto.GoalDto;
import pl.aszczepaniak.financetracker.model.Goal;
import pl.aszczepaniak.financetracker.repository.GoalRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GoalService {

    private final GoalRepository goalRepository;

    public Goal create(GoalDto dto) {
        Goal goal = new Goal();
        goal.setGoalName(dto.getGoalName());
        goal.setTargetAmount(dto.getTargetAmount());
        goal.setCurrentAmount(0.0);
        goal.setDeadline(dto.getDeadline());

        return goalRepository.save(goal);
    }

    public Goal addToCurrentAmount(Long id, Double value) {
        Goal goal = goalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Goal not found"));

        goal.setCurrentAmount(goal.getCurrentAmount() + value);

        return goalRepository.save(goal);
    }


    public List<Goal> getAll() {
        return goalRepository.findAll();
    }
}
