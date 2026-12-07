public class ParkingFee {
    static int calculate(VehicleType type, int hours) {
        if (hours < 1) {
            throw new IllegalArgumentException("durasi minimal 1 jam");
        }
        return type.feeFor(hours);
    }
}
