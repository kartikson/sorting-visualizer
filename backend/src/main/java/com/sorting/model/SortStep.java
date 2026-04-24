package com.sorting.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SortStep {
    private int[] array;
    private List<Integer> comparing;
    private List<Integer> swapping;
    private List<Integer> sorted;
}
