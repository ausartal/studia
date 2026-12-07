public record Student(String name, int midterm, int finalExam, int tasks) {
    private static final int MIDTERM_WEIGHT = 30;
    private static final int FINAL_WEIGHT = 40;
    private static final int TASKS_WEIGHT = 30;

    int score() {
        return (midterm * MIDTERM_WEIGHT + finalExam * FINAL_WEIGHT + tasks * TASKS_WEIGHT) / 100;
    }

    Grade grade() {
        return Grade.of(score());
    }
}
