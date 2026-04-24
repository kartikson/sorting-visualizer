package com.sorting.service;

import com.sorting.model.AlgorithmType;
import com.sorting.model.SortStep;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class SortingService {

    public List<SortStep> sort(int[] array, AlgorithmType type) {
        List<SortStep> steps = new ArrayList<>();
        int[] arr = Arrays.copyOf(array, array.length);
        
        recordInitialStep(arr, steps);

        switch (type) {
            case BUBBLE_SORT:
                bubbleSort(arr, steps);
                break;
            case SELECTION_SORT:
                selectionSort(arr, steps);
                break;
            case INSERTION_SORT:
                insertionSort(arr, steps);
                break;
            case MERGE_SORT:
                mergeSort(arr, 0, arr.length - 1, steps);
                break;
            case QUICK_SORT:
                quickSort(arr, 0, arr.length - 1, steps);
                break;
            case QUICK_SORT_3WAY:
                quickSort3Way(arr, 0, arr.length - 1, steps);
                break;
            case HEAP_SORT:
                heapSort(arr, steps);
                break;
            // Simplified implementations for Counting and Radix that capture steps
            case COUNTING_SORT:
                countingSort(arr, steps);
                break;
            case RADIX_SORT:
                // Fallback to insertion if radix is too complex to visualize easily
                // or we can just implement a simple bucket-based step logger
                radixSort(arr, steps);
                break;
        }

        recordFinalStep(arr, steps);
        return steps;
    }

    private void recordStep(int[] arr, List<Integer> comparing, List<Integer> swapping, List<Integer> sorted, List<SortStep> steps) {
        steps.add(new SortStep(Arrays.copyOf(arr, arr.length), comparing, swapping, sorted));
    }

    private void recordInitialStep(int[] arr, List<SortStep> steps) {
        steps.add(new SortStep(Arrays.copyOf(arr, arr.length), new ArrayList<>(), new ArrayList<>(), new ArrayList<>()));
    }

    private void recordFinalStep(int[] arr, List<SortStep> steps) {
        List<Integer> sorted = new ArrayList<>();
        for (int i = 0; i < arr.length; i++) sorted.add(i);
        steps.add(new SortStep(Arrays.copyOf(arr, arr.length), new ArrayList<>(), new ArrayList<>(), sorted));
    }

    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    private void bubbleSort(int[] arr, List<SortStep> steps) {
        int n = arr.length;
        List<Integer> sorted = new ArrayList<>();
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                recordStep(arr, Arrays.asList(j, j + 1), new ArrayList<>(), new ArrayList<>(sorted), steps);
                if (arr[j] > arr[j + 1]) {
                    swap(arr, j, j + 1);
                    recordStep(arr, new ArrayList<>(), Arrays.asList(j, j + 1), new ArrayList<>(sorted), steps);
                }
            }
            sorted.add(n - i - 1);
        }
        sorted.add(0);
    }

    private void selectionSort(int[] arr, List<SortStep> steps) {
        int n = arr.length;
        List<Integer> sorted = new ArrayList<>();
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                recordStep(arr, Arrays.asList(minIdx, j), new ArrayList<>(), new ArrayList<>(sorted), steps);
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            swap(arr, minIdx, i);
            recordStep(arr, new ArrayList<>(), Arrays.asList(minIdx, i), new ArrayList<>(sorted), steps);
            sorted.add(i);
        }
        sorted.add(n - 1);
    }

    private void insertionSort(int[] arr, List<SortStep> steps) {
        int n = arr.length;
        List<Integer> sorted = new ArrayList<>();
        sorted.add(0);
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                recordStep(arr, Arrays.asList(j, j + 1), new ArrayList<>(), new ArrayList<>(sorted), steps);
                arr[j + 1] = arr[j];
                recordStep(arr, new ArrayList<>(), Arrays.asList(j, j + 1), new ArrayList<>(sorted), steps);
                j = j - 1;
            }
            arr[j + 1] = key;
            sorted.add(i);
        }
    }

    private void mergeSort(int[] arr, int left, int right, List<SortStep> steps) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid, steps);
            mergeSort(arr, mid + 1, right, steps);
            merge(arr, left, mid, right, steps);
        }
    }

    private void merge(int[] arr, int left, int mid, int right, List<SortStep> steps) {
        int n1 = mid - left + 1;
        int n2 = right - mid;

        int[] L = new int[n1];
        int[] R = new int[n2];

        for (int i = 0; i < n1; ++i) L[i] = arr[left + i];
        for (int j = 0; j < n2; ++j) R[j] = arr[mid + 1 + j];

        int i = 0, j = 0;
        int k = left;
        while (i < n1 && j < n2) {
            recordStep(arr, Arrays.asList(left + i, mid + 1 + j), new ArrayList<>(), new ArrayList<>(), steps);
            if (L[i] <= R[j]) {
                arr[k] = L[i];
                i++;
            } else {
                arr[k] = R[j];
                j++;
            }
            recordStep(arr, new ArrayList<>(), Arrays.asList(k), new ArrayList<>(), steps);
            k++;
        }

        while (i < n1) {
            arr[k] = L[i];
            recordStep(arr, new ArrayList<>(), Arrays.asList(k), new ArrayList<>(), steps);
            i++;
            k++;
        }

        while (j < n2) {
            arr[k] = R[j];
            recordStep(arr, new ArrayList<>(), Arrays.asList(k), new ArrayList<>(), steps);
            j++;
            k++;
        }
    }

    private void quickSort(int[] arr, int low, int high, List<SortStep> steps) {
        if (low < high) {
            int pi = partition(arr, low, high, steps);
            quickSort(arr, low, pi - 1, steps);
            quickSort(arr, pi + 1, high, steps);
        }
    }

    private int partition(int[] arr, int low, int high, List<SortStep> steps) {
        int pivot = arr[high];
        int i = (low - 1);
        for (int j = low; j < high; j++) {
            recordStep(arr, Arrays.asList(j, high), new ArrayList<>(), new ArrayList<>(), steps);
            if (arr[j] < pivot) {
                i++;
                swap(arr, i, j);
                recordStep(arr, new ArrayList<>(), Arrays.asList(i, j), new ArrayList<>(), steps);
            }
        }
        swap(arr, i + 1, high);
        recordStep(arr, new ArrayList<>(), Arrays.asList(i + 1, high), new ArrayList<>(), steps);
        return i + 1;
    }

    private void quickSort3Way(int[] arr, int low, int high, List<SortStep> steps) {
        if (low >= high) return;

        int lt = low, gt = high;
        int pivot = arr[low];
        int i = low + 1;

        while (i <= gt) {
            recordStep(arr, Arrays.asList(i, low), new ArrayList<>(), new ArrayList<>(), steps);
            if (arr[i] < pivot) {
                swap(arr, lt, i);
                recordStep(arr, new ArrayList<>(), Arrays.asList(lt, i), new ArrayList<>(), steps);
                lt++;
                i++;
            } else if (arr[i] > pivot) {
                swap(arr, i, gt);
                recordStep(arr, new ArrayList<>(), Arrays.asList(i, gt), new ArrayList<>(), steps);
                gt--;
            } else {
                i++;
            }
        }

        quickSort3Way(arr, low, lt - 1, steps);
        quickSort3Way(arr, gt + 1, high, steps);
    }

    private void heapSort(int[] arr, List<SortStep> steps) {
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--)
            heapify(arr, n, i, steps);

        for (int i = n - 1; i > 0; i--) {
            swap(arr, 0, i);
            recordStep(arr, new ArrayList<>(), Arrays.asList(0, i), new ArrayList<>(), steps);
            heapify(arr, i, 0, steps);
        }
    }

    private void heapify(int[] arr, int n, int i, List<SortStep> steps) {
        int largest = i;
        int l = 2 * i + 1;
        int r = 2 * i + 2;

        if (l < n && arr[l] > arr[largest]) {
            recordStep(arr, Arrays.asList(l, largest), new ArrayList<>(), new ArrayList<>(), steps);
            largest = l;
        }

        if (r < n && arr[r] > arr[largest]) {
            recordStep(arr, Arrays.asList(r, largest), new ArrayList<>(), new ArrayList<>(), steps);
            largest = r;
        }

        if (largest != i) {
            swap(arr, i, largest);
            recordStep(arr, new ArrayList<>(), Arrays.asList(i, largest), new ArrayList<>(), steps);
            heapify(arr, n, largest, steps);
        }
    }

    private void countingSort(int[] arr, List<SortStep> steps) {
        int max = Arrays.stream(arr).max().orElse(0);
        int min = Arrays.stream(arr).min().orElse(0);
        int range = max - min + 1;
        int[] count = new int[range];
        int[] output = new int[arr.length];

        for (int i = 0; i < arr.length; i++) {
            count[arr[i] - min]++;
        }

        for (int i = 1; i < count.length; i++) {
            count[i] += count[i - 1];
        }

        for (int i = arr.length - 1; i >= 0; i--) {
            output[count[arr[i] - min] - 1] = arr[i];
            count[arr[i] - min]--;
        }

        for (int i = 0; i < arr.length; i++) {
            arr[i] = output[i];
            recordStep(arr, new ArrayList<>(), Arrays.asList(i), new ArrayList<>(), steps);
        }
    }

    private void radixSort(int[] arr, List<SortStep> steps) {
        int max = Arrays.stream(arr).max().orElse(0);
        for (int exp = 1; max / exp > 0; exp *= 10) {
            countSortRadix(arr, exp, steps);
        }
    }

    private void countSortRadix(int[] arr, int exp, List<SortStep> steps) {
        int[] output = new int[arr.length];
        int[] count = new int[10];

        for (int i = 0; i < arr.length; i++) count[(arr[i] / exp) % 10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i - 1];
        for (int i = arr.length - 1; i >= 0; i--) {
            output[count[(arr[i] / exp) % 10] - 1] = arr[i];
            count[(arr[i] / exp) % 10]--;
        }

        for (int i = 0; i < arr.length; i++) {
            arr[i] = output[i];
            recordStep(arr, new ArrayList<>(), Arrays.asList(i), new ArrayList<>(), steps);
        }
    }
}
