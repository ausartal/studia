import java.time.LocalDate;

public class LoanService {
    private final LoanRepository repository;

    LoanService(LoanRepository repository) {
        this.repository = repository;
    }

    Loan borrow(String loanId, Book book, Member member, LocalDate today) {
        Loan loan = new Loan(loanId, book, member, today);
        repository.save(loan);
        return loan;
    }

    String giveBack(String loanId, LocalDate today) {
        Loan loan = repository.find(loanId);
        loan.giveBack(today);
        return loan.id() + " dikembalikan, denda Rp" + loan.fine();
    }
}
