package com.sorting.controller;

import com.sorting.model.AlgorithmType;
import com.sorting.model.ArrayCharacteristics;
import com.sorting.model.SortRequest;
import com.sorting.model.SortResponse;
import com.sorting.model.SortStep;
import com.sorting.service.DecisionEngine;
import com.sorting.service.SortingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sort")
@CrossOrigin(origins = "*") // Allow frontend to call API
public class SortingController {

    @Autowired
    private DecisionEngine decisionEngine;

    @Autowired
    private SortingService sortingService;

    @PostMapping("/analyze")
    public SortResponse analyzeAndSort(@RequestBody SortRequest request) {
        int[] array = request.getArray();
        AlgorithmType chosenType;
        String explanation = "";

        if (request.getSelectedAlgorithm() == null || request.getSelectedAlgorithm().equals("AUTO")) {
            ArrayCharacteristics stats = decisionEngine.analyze(array);
            chosenType = decisionEngine.chooseAlgorithm(stats, request.isStableRequired());
            explanation = decisionEngine.generateExplanation(chosenType, stats, request.isStableRequired());
        } else {
            chosenType = AlgorithmType.valueOf(request.getSelectedAlgorithm());
            explanation = "Manually selected " + chosenType.getDisplayName() + ".";
        }

        List<SortStep> steps = sortingService.sort(array, chosenType);

        return new SortResponse(
                chosenType.name(),
                explanation,
                chosenType.getTimeComplexity(),
                chosenType.getSpaceComplexity(),
                steps
        );
    }
}
