import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LoanService service = new LoanService(new LoanDesk(new LoanRepository()));
        LoanNotifier notifier = new LoanNotifier();

        Category novel = new Category("Novel", 7, 1000);
        Category textbook = new Category("Textbook", 14, 2500);
        Member rina = new Member("M1", "Rina", new Address("Jl. Melati 5", "Surabaya"));
        Member tono = new Member("M2", "Tono", new Address("Jl. Anggrek 1", "Gresik"));
        Book laskar = new Book("B1", "Laskar Pelangi", novel);
        Book clean = new Book("B2", "Clean Code", textbook);

        LocalDate day = LocalDate.of(2026, 12, 1);
        Loan first = service.borrow("LN-1", laskar, rina, day);
        Loan second = service.borrow("LN-2", clean, tono, day);

        System.out.println(notifier.reminder(first));
        System.out.println(service.giveBack("LN-1", day.plusDays(11)));
        System.out.println(service.giveBack("LN-2", day.plusDays(10)));
        System.out.println(first.id + " status " + first.status);
        System.out.println(second.id + " status " + second.status);
    }
}
