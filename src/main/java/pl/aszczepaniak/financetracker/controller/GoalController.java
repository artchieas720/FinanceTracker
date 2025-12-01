package pl.aszczepaniak.financetracker.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pl.aszczepaniak.financetracker.dto.GoalDto;
import pl.aszczepaniak.financetracker.model.Goal;
import pl.aszczepaniak.financetracker.service.GoalService;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
@RequiredArgsConstructor
public class GoalController {

    private final GoalService goalService;

    @PostMapping
    public Goal create(@Valid @RequestBody GoalDto dto) {
        return goalService.create(dto);
    }


    @GetMapping
    public List<Goal> getAll() {
        return goalService.getAll();
    }

    @PatchMapping("/{id}/add/{value}")
    public Goal addToCurrent(@PathVariable Long id, @PathVariable Double value) {
        return goalService.addToCurrentAmount(id, value);
    }

}
