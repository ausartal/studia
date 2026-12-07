import java.time.LocalDate;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        AppointmentService service = new AppointmentService(new AppointmentRepository());
        LocalDate day = LocalDate.of(2026, 12, 10);

        Patient rina = patient("Rina", "rina@mail.com", "081234567890",
                new Address("Jl. Melati 5", "Surabaya", "60111"));
        Patient budi = patient("Budi", "budi.mail.com", "081200000000",
                new Address("Jl. Kenanga 2", "Sidoarjo", "61200"));
        Patient sari = patient("Sari", "sari@mail.com", "081355556666",
                new Address("Jl. Mawar 9", "Surabaya", "60112"));
        Patient tono = patient("Tono", "tono@mail.com", "081377778888",
                new Address("Jl. Anggrek 1", "Gresik", "61100"));
        Patient dewi = patient("Dewi", "dewi@mail.com", "0899",
                new Address("Jl. Dahlia 7", "Surabaya", "60113"));

        System.out.println(service.book(new BookingRequest(rina, "DR-1",
                new TimeSlot(day, LocalTime.of(9, 0)), Treatment.CLEANING, true)));
        System.out.println(service.book(new BookingRequest(budi, "DR-1",
                new TimeSlot(day, LocalTime.of(10, 0)), Treatment.FILLING, false)));
        System.out.println(service.book(new BookingRequest(sari, "DR-1",
                new TimeSlot(day, LocalTime.of(9, 0)), Treatment.FILLING, false)));
        System.out.println(service.book(new BookingRequest(tono, "DR-2",
                new TimeSlot(day, LocalTime.of(10, 30)), Treatment.EXTRACTION, false)));
        System.out.println(service.book(new BookingRequest(dewi, "DR-2",
                new TimeSlot(day, LocalTime.of(13, 0)), Treatment.CLEANING, false)));

        service.complete("AP-1");
        service.cancel("AP-2");

        for (Appointment a : service.appointments()) {
            System.out.println(a.id() + " | " + a.patient().label());
        }
        System.out.println(service.report());
        service.outbox().forEach(System.out::println);
    }

    private static Patient patient(String name, String email, String phone, Address address) {
        return new Patient(name, new Email(email), new PhoneNumber(phone), address);
    }
}
