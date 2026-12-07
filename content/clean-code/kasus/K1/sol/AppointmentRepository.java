import java.util.ArrayList;
import java.util.List;

public class AppointmentRepository {
    private final List<Appointment> data = new ArrayList<>();

    void save(Appointment appointment) {
        data.add(appointment);
    }

    List<Appointment> all() {
        return List.copyOf(data);
    }

    Appointment find(String id) {
        for (Appointment a : data) {
            if (a.id().equals(id)) {
                return a;
            }
        }
        throw new IllegalArgumentException("Janji temu tidak ditemukan.");
    }
}
