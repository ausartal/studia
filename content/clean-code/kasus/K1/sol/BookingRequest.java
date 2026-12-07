public record BookingRequest(Patient patient, String doctorId, TimeSlot slot,
                             Treatment treatment, boolean insured) {
}
