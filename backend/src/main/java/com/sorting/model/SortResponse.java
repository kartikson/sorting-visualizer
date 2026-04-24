package com.sorting.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SortResponse {
    private String algorithmUsed;
    private String explanation;
    private String timeComplexity;
    private String spaceComplexity;
    private List<SortStep> steps;
}
