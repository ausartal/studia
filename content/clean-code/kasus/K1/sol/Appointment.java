public class Appointment {
    private final String id;
    private final Patient patient;
    private final String doctorId;
    private final TimeSlot slot;
    private final int price;
    private AppointmentStatus status = AppointmentStatus.BOOKED;

    private Appointment(String id, BookingRequest request) {
        this.id = id;
        this.patient = request.patient();
        this.doctorId = request.doctorId();
        this.slot = request.slot();
        this.price = request.treatment().priceFor(request.insured());
    }

    static Appointment create(String id, BookingRequest request) {
        return new Appointment(id, request);
    }

    String id() { return id; }
    Patient patient() { return patient; }
    int price() { return price; }
    AppointmentStatus status() { return status; }

    boolean occupies(String doctor, TimeSlot other) {
        return doctorId.equals(doctor) && slot.equals(other) && status != AppointmentStatus.CANCELLED;
    }

    void complete() {
        if (status == AppointmentStatus.BOOKED) {
            status = AppointmentStatus.DONE;
        }
    }

    boolean cancel() {
        if (status != AppointmentStatus.BOOKED) {
            return false;
        }
        status = AppointmentStatus.CANCELLED;
        return true;
    }
}
