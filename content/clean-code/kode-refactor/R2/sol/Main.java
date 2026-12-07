public class Main {
    public static void main(String[] args) {
        for (String code : new String[] {"REGULAR", "EXPRESS", "SAMEDAY", "DRONE"}) {
            try {
                ShippingService service = ShippingService.fromCode(code);
                System.out.println(service.label() + " | Rp" + service.cost(3)
                        + " | " + service.eta());
            } catch (IllegalArgumentException e) {
                System.out.println("GAGAL: " + e.getMessage());
            }
        }
    }
}
