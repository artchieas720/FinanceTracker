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
        goal.setCurrentAmount(0.0); // startuje od zera!
        goal.setDeadline(dto.getDeadline());

        return goalRepository.save(goal);
    }

    public List<Goal> getAll() {
        return goalRepository.findAll();
    }
}
