import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class LoanService {
    private final LoanDesk desk;

    LoanService(LoanDesk desk) {
        this.desk = desk;
    }

    Loan borrow(String loanId, Book book, Member member, LocalDate today) {
        Loan loan = new Loan(loanId, book, member, today);
        loan.dueOn = today.plusDays(book.category().loanDays());
        desk.save(loan);
        return loan;
    }

    String giveBack(String loanId, LocalDate today) {
        Loan loan = desk.find(loanId);
        loan.returnedOn = today;
        loan.status = "RETURNED";
        int fine = calculateFine(loan);
        return loan.id + " dikembalikan, denda Rp" + fine;
    }

    int calculateFine(Loan loan) {
        if (loan.returnedOn == null || !loan.returnedOn.isAfter(loan.dueOn)) {
            return 0;
        }
        long lateDays = ChronoUnit.DAYS.between(loan.dueOn, loan.returnedOn);
        return (int) lateDays * loan.book.category().finePerDay();
    }
}
