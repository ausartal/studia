public enum VehicleType {
    MOTOR(2000, 1000, 8000),
    CAR(5000, 3000, 25000);

    private final int firstHour;
    private final int nextHour;
    private final int dailyCap;

    VehicleType(int firstHour, int nextHour, int dailyCap) {
        this.firstHour = firstHour;
        this.nextHour = nextHour;
        this.dailyCap = dailyCap;
    }

    int feeFor(int hours) {
        int fee = firstHour + (hours - 1) * nextHour;
        return Math.min(fee, dailyCap);
    }
}
