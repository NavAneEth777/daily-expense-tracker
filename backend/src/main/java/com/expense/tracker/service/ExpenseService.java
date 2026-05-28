package com.expense.tracker.service;

import com.expense.tracker.exception.ResourceNotFoundException;
import com.expense.tracker.model.Expense;
import com.expense.tracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ExpenseService {

    @Autowired
    private ExpenseRepository expenseRepository;

    public List<Expense> getAllExpenses() {
        return expenseRepository.findAllByOrderByDateDesc();
    }

    public Expense getExpenseById(Long id) {
        return expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
    }

    public Expense addExpense(Expense expense) {
        return expenseRepository.save(expense);
    }

    public Expense updateExpense(Long id, Expense updated) {
        Expense existing = getExpenseById(id);
        existing.setTitle(updated.getTitle());
        existing.setAmount(updated.getAmount());
        existing.setCategory(updated.getCategory());
        existing.setNote(updated.getNote());
        existing.setDate(updated.getDate() != null ? updated.getDate() : LocalDate.now());
        return expenseRepository.save(existing);
    }

    public void deleteExpense(Long id) {
        expenseRepository.delete(getExpenseById(id));
    }

    public List<Expense> getByCategory(Expense.Category category) {
        return expenseRepository.findByCategory(category);
    }

    public Map<String, Object> getMonthlySummary(int month, int year) {
        Double total = expenseRepository.getTotalByMonth(month, year);
        List<Object[]> rows = expenseRepository.getSummaryByCategory(month, year);

        Map<String, Double> byCategory = new HashMap<>();
        for (Object[] row : rows) {
            byCategory.put(row[0].toString(), (Double) row[1]);
        }

        Map<String, Object> summary = new HashMap<>();
        summary.put("month", month);
        summary.put("year", year);
        summary.put("total", total != null ? total : 0.0);
        summary.put("byCategory", byCategory);
        return summary;
    }
}
