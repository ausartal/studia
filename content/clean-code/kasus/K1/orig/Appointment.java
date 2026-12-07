import java.time.LocalDate;
import java.time.LocalTime;

public class Appointment {
    String id;
    Patient patient;
    String doctorId;
    LocalDate date;
    LocalTime time;
    String treatment;
    String status;
    boolean insured;
    int price;

    Appointment(String id, Patient patient, String doctorId, LocalDate date, LocalTime time,
                String treatment, String status, boolean insured, int price) {
        this.id = id;
        this.patient = patient;
        this.doctorId = doctorId;
        this.date = date;
        this.time = time;
        this.treatment = treatment;
        this.status = status;
        this.insured = insured;
        this.price = price;
    }
}
