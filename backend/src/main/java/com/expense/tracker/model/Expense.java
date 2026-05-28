package com.expense.tracker.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "expenses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Expense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Title is required")
    private String title;

    @NotNull(message = "Amount is required")
    @Positive(message = "Amount must be positive")
    private Double amount;

    @Enumerated(EnumType.STRING)
    @NotNull(message = "Category is required")
    private Category category;

    private String note;

    private LocalDate date;

    @PrePersist
    public void setDefaultDate() {
        if (date == null) date = LocalDate.now();
    }

    public enum Category {
        FOOD, TRAVEL, BILLS, SHOPPING, HEALTH, EDUCATION, ENTERTAINMENT, OTHER
    }
}
