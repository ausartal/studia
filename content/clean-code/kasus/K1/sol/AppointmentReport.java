import java.util.List;

public final class AppointmentReport {
    private AppointmentReport() {
    }

    static String summary(List<Appointment> appointments) {
        return "Terjadwal: " + count(appointments, AppointmentStatus.BOOKED)
                + ", Selesai: " + count(appointments, AppointmentStatus.DONE)
                + ", Batal: " + count(appointments, AppointmentStatus.CANCELLED)
                + ", Pendapatan: Rp" + revenue(appointments);
    }

    private static long count(List<Appointment> appointments, AppointmentStatus status) {
        return appointments.stream().filter(a -> a.status() == status).count();
    }

    private static int revenue(List<Appointment> appointments) {
        return appointments.stream()
                .filter(a -> a.status() == AppointmentStatus.DONE)
                .mapToInt(Appointment::price)
                .sum();
    }
}
