import java.util.List;

public class BillingService {
    int total(List<Booking> bookings) {
        int sum = 0;
        for (Booking booking : bookings) {
            sum += booking.charge();
        }
        return sum;
    }
}
