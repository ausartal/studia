import java.util.List;
import java.util.Optional;

public class AppointmentService {
    private final AppointmentRepository repo;
    private final BookingValidator validator = new BookingValidator();
    private final NotificationOutbox outbox = new NotificationOutbox();
    private int counter = 0;

    AppointmentService(AppointmentRepository repo) {
        this.repo = repo;
    }

    String book(BookingRequest request) {
        Optional<String> error = validator.check(request, repo.all());
        if (error.isPresent()) {
            return "GAGAL: " + error.get();
        }
        Appointment appointment = Appointment.create(nextId(), request);
        repo.save(appointment);
        outbox.emailTo(request.patient().emailAddress(),
                "janji temu " + appointment.id() + " pada " + request.slot().label());
        return "OK: " + appointment.id() + " Rp" + appointment.price();
    }

    void complete(String id) {
        repo.find(id).complete();
    }

    void cancel(String id) {
        Appointment appointment = repo.find(id);
        if (appointment.cancel()) {
            outbox.emailTo(appointment.patient().emailAddress(), "janji temu " + id + " dibatalkan");
        }
    }

    String report() {
        return AppointmentReport.summary(repo.all());
    }

    List<Appointment> appointments() {
        return repo.all();
    }

    List<String> outbox() {
        return outbox.messages();
    }

    private String nextId() {
        counter++;
        return "AP-" + counter;
    }
}
