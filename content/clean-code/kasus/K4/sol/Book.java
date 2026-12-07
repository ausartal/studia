public record Book(String id, String title, Category category) {
    int loanDays() {
        return category.loanDays();
    }

    int finePerDay() {
        return category.finePerDay();
    }
}
