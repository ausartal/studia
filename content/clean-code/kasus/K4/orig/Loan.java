import java.time.LocalDate;

public class Loan {
    String id;
    Book book;
    Member member;
    LocalDate borrowedOn;
    LocalDate dueOn;
    LocalDate returnedOn;
    String status = "ACTIVE";

    Loan(String id, Book book, Member member, LocalDate borrowedOn) {
        this.id = id;
        this.book = book;
        this.member = member;
        this.borrowedOn = borrowedOn;
    }
}
