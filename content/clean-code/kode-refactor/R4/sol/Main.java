import java.util.List;

public class Main {
    public static void main(String[] args) {
        BillingService billing = new BillingService();
        RoomType deluxe = new RoomType("Deluxe", 600000);
        RoomType standard = new RoomType("Standard", 350000);
        Booking first = new Booking(new Guest("Rina"), new Room(101, deluxe), 2);
        Booking second = new Booking(new Guest("Budi"), new Room(205, standard), 3);
        System.out.println(first.invoiceLine());
        System.out.println(second.invoiceLine());
        System.out.println("Total Rp" + billing.total(List.of(first, second)));
    }
}
