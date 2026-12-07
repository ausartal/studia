import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class Loan {
    private final String id;
    private final Book book;
    private final Member member;
    private final LocalDate dueOn;
    private LocalDate returnedOn;
    private LoanStatus status = LoanStatus.ACTIVE;

    Loan(String id, Book book, Member member, LocalDate borrowedOn) {
        this.id = id;
        this.book = book;
        this.member = member;
        this.dueOn = borrowedOn.plusDays(book.loanDays());
    }

    void giveBack(LocalDate today) {
        returnedOn = today;
        status = LoanStatus.RETURNED;
    }

    int fine() {
        if (returnedOn == null || !returnedOn.isAfter(dueOn)) {
            return 0;
        }
        long lateDays = ChronoUnit.DAYS.between(dueOn, returnedOn);
        return (int) lateDays * book.finePerDay();
    }

    String id() {
        return id;
    }

    LoanStatus status() {
        return status;
    }

    LocalDate dueOn() {
        return dueOn;
    }

    String bookTitle() {
        return book.title();
    }

    String memberName() {
        return member.name();
    }

    String memberCity() {
        return member.city();
    }
}
