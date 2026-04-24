package com.sorting.service;

import com.sorting.model.AlgorithmType;
import com.sorting.model.ArrayCharacteristics;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Set;

@Service
public class DecisionEngine {

    public ArrayCharacteristics analyze(int[] array) {
        int n = array.length;
        if (n == 0) {
            return ArrayCharacteristics.builder().size(0).build();
        }

        int min = array[0];
        int max = array[0];
        Set<Integer> uniqueElements = new HashSet<>();
        int inversions = 0;

        for (int i = 0; i < n; i++) {
            min = Math.min(min, array[i]);
            max = Math.max(max, array[i]);
            uniqueElements.add(array[i]);

            // Approximate inversion count (check against next element)
            if (i < n - 1 && array[i] > array[i + 1]) {
                inversions++;
            }
        }

        boolean isSmall = n <= 50;
        boolean isLarge = n >= 1000;
        boolean isNearlySorted = inversions <= n / 4;
        boolean hasManyDuplicates = uniqueElements.size() <= n / 4;

        return ArrayCharacteristics.builder()
                .size(n)
                .min(min)
                .max(max)
                .uniqueCount(uniqueElements.size())
                .inversionCount(inversions)
                .isSmall(isSmall)
                .isLarge(isLarge)
                .isNearlySorted(isNearlySorted)
                .hasManyDuplicates(hasManyDuplicates)
                .build();
    }

    public AlgorithmType chooseAlgorithm(ArrayCharacteristics stats, boolean stableRequired) {
        int n = stats.getSize();

        // 1. Small Array
        if (stats.isSmall()) {
            return AlgorithmType.INSERTION_SORT;
        }

        // 2. Nearly Sorted
        if (stats.isNearlySorted()) {
            return AlgorithmType.INSERTION_SORT;
        }

        // 3. Small Range of Integers (Counting/Radix)
        int range = stats.getMax() - stats.getMin() + 1;
        if (range > 0 && range <= n * 2 && !stableRequired) {
            return AlgorithmType.COUNTING_SORT;
        }

        // 4. Many Duplicates
        if (stats.isHasManyDuplicates() && !stableRequired) {
            return AlgorithmType.QUICK_SORT_3WAY;
        }

        // 5. Stable Required
        if (stableRequired) {
            return AlgorithmType.MERGE_SORT;
        }

        // 6. Default efficient sort
        return AlgorithmType.QUICK_SORT;
    }

    public String generateExplanation(AlgorithmType type, ArrayCharacteristics stats, boolean stableRequired) {
        switch (type) {
            case INSERTION_SORT:
                if (stats.isSmall()) return "Array size is small (" + stats.getSize() + "). Insertion Sort is highly efficient for small datasets due to low overhead.";
                if (stats.isNearlySorted()) return "Array is nearly sorted. Insertion Sort runs in O(N) best-case time for nearly sorted data.";
                return "Chosen based on small size or sortedness.";
            case COUNTING_SORT:
                return "The range of elements (" + (stats.getMax() - stats.getMin()) + ") is comparable to the array size (" + stats.getSize() + "). Counting Sort operates in O(N + K) time, making it extremely fast here.";
            case QUICK_SORT_3WAY:
                return "The array contains many duplicates (only " + stats.getUniqueCount() + " unique elements). 3-Way Quick Sort partitions elements into <, =, and >, significantly reducing comparisons.";
            case MERGE_SORT:
                if (stableRequired) return "Stability was requested, and Merge Sort is a reliable O(N log N) stable sort.";
                return "Merge Sort provides guaranteed O(N log N) time complexity, making it a safe choice for large datasets.";
            case QUICK_SORT:
                return "Quick Sort is generally the fastest in-place sorting algorithm on average for random data, providing O(N log N) performance with minimal memory overhead.";
            default:
                return "Algorithm was chosen as a fallback or manually selected.";
        }
    }
}
