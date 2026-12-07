import java.time.LocalDate;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        AppointmentService service = new AppointmentService(new AppointmentRepository());
        LocalDate day = LocalDate.of(2026, 12, 10);

        System.out.println(service.book("Rina", "rina@mail.com", "081234567890",
                "Jl. Melati 5", "Surabaya", "60111", "DR-1", day, LocalTime.of(9, 0), "CLEANING", true));
        System.out.println(service.book("Budi", "budi.mail.com", "081200000000",
                "Jl. Kenanga 2", "Sidoarjo", "61200", "DR-1", day, LocalTime.of(10, 0), "FILLING", false));
        System.out.println(service.book("Sari", "sari@mail.com", "081355556666",
                "Jl. Mawar 9", "Surabaya", "60112", "DR-1", day, LocalTime.of(9, 0), "FILLING", false));
        System.out.println(service.book("Tono", "tono@mail.com", "081377778888",
                "Jl. Anggrek 1", "Gresik", "61100", "DR-2", day, LocalTime.of(10, 30), "EXTRACTION", false));
        System.out.println(service.book("Dewi", "dewi@mail.com", "0899", 
                "Jl. Dahlia 7", "Surabaya", "60113", "DR-2", day, LocalTime.of(13, 0), "CLEANING", false));

        service.complete("AP-1");
        service.cancel("AP-2");

        for (Appointment a : service.appointments()) {
            System.out.println(a.id + " | " + service.label(a));
        }
        System.out.println(service.report());
        service.outbox().forEach(System.out::println);
    }
}
