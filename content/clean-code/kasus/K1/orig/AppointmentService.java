import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

public class AppointmentService {
    private final AppointmentRepository repo;
    private final List<String> outbox = new ArrayList<>();
    private int counter = 0;

    AppointmentService(AppointmentRepository repo) {
        this.repo = repo;
    }

    String book(String name, String email, String phone, String street, String city,
                String postalCode, String doctorId, LocalDate date, LocalTime time,
                String treatment, boolean insured) {
        if (name == null || name.isBlank()) {
            return "GAGAL: nama kosong";
        }
        if (!email.contains("@") || !email.contains(".")) {
            return "GAGAL: email tidak valid";
        }
        if (!phone.matches("[0-9]{10,13}")) {
            return "GAGAL: telepon tidak valid";
        }
        for (Appointment existing : repo.all()) {
            if (existing.doctorId.equals(doctorId) && existing.date.equals(date)
                    && existing.time.equals(time) && !existing.status.equals("CANCELLED")) {
                return "GAGAL: jadwal dokter bentrok";
            }
        }
        int price;
        if (treatment.equals("CLEANING")) {
            price = 150000;
        } else if (treatment.equals("FILLING")) {
            price = 300000;
        } else if (treatment.equals("EXTRACTION")) {
            price = 400000;
        } else {
            return "GAGAL: tindakan tidak dikenal";
        }
        if (insured) {
            price = price - price * 30 / 100;
        }
        counter++;
        String id = "AP-" + counter;
        Patient patient = new Patient(name, email, phone, street, city, postalCode);
        repo.save(new Appointment(id, patient, doctorId, date, time, treatment, "BOOKED", insured, price));
        outbox.add("Email ke " + email + ": janji temu " + id + " pada " + date + " " + time);
        return "OK: " + id + " Rp" + price;
    }

    void complete(String id) {
        Appointment a = repo.find(id);
        if (a.status.equals("BOOKED")) {
            a.status = "DONE";
        }
    }

    void cancel(String id) {
        Appointment a = repo.find(id);
        if (a.status.equals("BOOKED")) {
            a.status = "CANCELLED";
            outbox.add("Email ke " + a.patient.email + ": janji temu " + id + " dibatalkan");
        }
    }

    String label(Appointment a) {
        return a.patient.name + ", " + a.patient.street + ", " + a.patient.city + " " + a.patient.postalCode;
    }

    String report() {
        int booked = 0;
        int done = 0;
        int cancelled = 0;
        int revenue = 0;
        for (Appointment a : repo.all()) {
            if (a.status.equals("BOOKED")) {
                booked++;
            } else if (a.status.equals("DONE")) {
                done++;
                revenue += a.price;
            } else if (a.status.equals("CANCELLED")) {
                cancelled++;
            }
        }
        return "Terjadwal: " + booked + ", Selesai: " + done + ", Batal: " + cancelled
                + ", Pendapatan: Rp" + revenue;
    }

    List<Appointment> appointments() {
        return repo.all();
    }

    List<String> outbox() {
        return outbox;
    }
}
