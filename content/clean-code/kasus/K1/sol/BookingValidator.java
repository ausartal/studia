import java.util.List;
import java.util.Optional;

public class BookingValidator {
    Optional<String> check(BookingRequest request, List<Appointment> existing) {
        Patient patient = request.patient();
        if (patient.name() == null || patient.name().isBlank()) {
            return Optional.of("nama kosong");
        }
        if (!patient.email().isValid()) {
            return Optional.of("email tidak valid");
        }
        if (!patient.phone().isValid()) {
            return Optional.of("telepon tidak valid");
        }
        if (isDoctorBusy(request, existing)) {
            return Optional.of("jadwal dokter bentrok");
        }
        return Optional.empty();
    }

    private boolean isDoctorBusy(BookingRequest request, List<Appointment> existing) {
        return existing.stream().anyMatch(a -> a.occupies(request.doctorId(), request.slot()));
    }
}
