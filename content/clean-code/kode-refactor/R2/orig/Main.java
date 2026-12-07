public class Main {
    public static void main(String[] args) {
        Shipping shipping = new Shipping();
        for (String type : new String[] {"REGULAR", "EXPRESS", "SAMEDAY", "DRONE"}) {
            try {
                System.out.println(shipping.label(type) + " | Rp" + shipping.cost(type, 3)
                        + " | " + shipping.eta(type));
            } catch (IllegalArgumentException e) {
                System.out.println("GAGAL: " + e.getMessage());
            }
        }
    }
}
