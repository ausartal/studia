import java.util.List;

public class FrontDesk {
    private final BillingService billing;

    FrontDesk(BillingService billing) {
        this.billing = billing;
    }

    String line(Booking booking) {
        return billing.invoiceLine(booking);
    }

    int total(List<Booking> bookings) {
        return billing.total(bookings);
    }
}
