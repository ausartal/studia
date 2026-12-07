public class Main {
    public static void main(String[] args) {
        System.out.println(ParkingFee.calculate(VehicleType.MOTOR, 1));
        System.out.println(ParkingFee.calculate(VehicleType.MOTOR, 4));
        System.out.println(ParkingFee.calculate(VehicleType.CAR, 1));
        System.out.println(ParkingFee.calculate(VehicleType.CAR, 5));
        System.out.println(ParkingFee.calculate(VehicleType.CAR, 12));
    }
}
