package com.sorting.model;

import lombok.Data;
import java.util.List;

@Data
public class SortRequest {
    private int[] array;
    private String selectedAlgorithm; // "AUTO" or specific like "QUICK_SORT"
    private boolean stableRequired;
}
