import java.util.List;

public class BillingService {
    int roomCharge(Booking booking) {
        return booking.nights * booking.room.type().ratePerNight();
    }

    String invoiceLine(Booking booking) {
        return booking.guest.name() + " kamar " + booking.room.number()
                + " (" + booking.room.type().name() + ") Rp" + roomCharge(booking);
    }

    int total(List<Booking> bookings) {
        int sum = 0;
        for (Booking booking : bookings) {
            sum += roomCharge(booking);
        }
        return sum;
    }
}
