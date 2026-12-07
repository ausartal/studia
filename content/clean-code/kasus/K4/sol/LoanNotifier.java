public class LoanNotifier {
    String reminder(Loan loan) {
        return "Pengingat ke " + loan.memberName() + " (" + loan.memberCity() + "): "
                + loan.bookTitle() + " jatuh tempo " + loan.dueOn();
    }
}
