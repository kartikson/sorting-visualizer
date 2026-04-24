package com.sorting.model;

public enum AlgorithmType {
    BUBBLE_SORT("Bubble Sort", "O(N^2)", "O(1)"),
    SELECTION_SORT("Selection Sort", "O(N^2)", "O(1)"),
    INSERTION_SORT("Insertion Sort", "O(N^2)", "O(1)"),
    MERGE_SORT("Merge Sort", "O(N log N)", "O(N)"),
    QUICK_SORT("Quick Sort", "O(N log N)", "O(log N)"),
    QUICK_SORT_3WAY("3-Way Quick Sort", "O(N log N)", "O(log N)"),
    HEAP_SORT("Heap Sort", "O(N log N)", "O(1)"),
    COUNTING_SORT("Counting Sort", "O(N + K)", "O(K)"),
    RADIX_SORT("Radix Sort", "O(d * (N + K))", "O(N + K)");

    private final String displayName;
    private final String timeComplexity;
    private final String spaceComplexity;

    AlgorithmType(String displayName, String timeComplexity, String spaceComplexity) {
        this.displayName = displayName;
        this.timeComplexity = timeComplexity;
        this.spaceComplexity = spaceComplexity;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getTimeComplexity() {
        return timeComplexity;
    }

    public String getSpaceComplexity() {
        return spaceComplexity;
    }
}
