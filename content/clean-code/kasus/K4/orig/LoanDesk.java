public class LoanDesk {
    private final LoanRepository repository;

    LoanDesk(LoanRepository repository) {
        this.repository = repository;
    }

    void save(Loan loan) {
        repository.save(loan);
    }

    Loan find(String id) {
        return repository.find(id);
    }
}
