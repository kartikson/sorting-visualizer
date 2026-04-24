package com.sorting.model;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ArrayCharacteristics {
    private int size;
    private int max;
    private int min;
    private int uniqueCount;
    private int inversionCount; // Approximate or exact for small arrays
    private boolean isNearlySorted;
    private boolean hasManyDuplicates;
    private boolean isSmall;
    private boolean isLarge;
}
