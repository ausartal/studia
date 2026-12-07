public class LoanNotifier {
    String reminder(Loan loan) {
        return "Pengingat ke " + loan.member.name() + " (" + loan.member.address().city() + "): "
                + loan.book.title() + " jatuh tempo " + loan.dueOn;
    }
}
