import java.util.HashMap;
import java.util.Map;

public class LoanRepository {
    private final Map<String, Loan> loans = new HashMap<>();

    void save(Loan loan) {
        loans.put(loan.id(), loan);
    }

    Loan find(String id) {
        Loan loan = loans.get(id);
        if (loan == null) {
            throw new IllegalArgumentException("Pinjaman tidak ditemukan.");
        }
        return loan;
    }
}
