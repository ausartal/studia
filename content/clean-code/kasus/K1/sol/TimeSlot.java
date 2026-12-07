import java.time.LocalDate;
import java.time.LocalTime;

public record TimeSlot(LocalDate date, LocalTime time) {
    String label() {
        return date + " " + time;
    }
}
