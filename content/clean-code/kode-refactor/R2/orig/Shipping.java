public class Shipping {
    int cost(String type, int weightKg) {
        switch (type) {
            case "REGULAR":
                return 8000 + weightKg * 2000;
            case "EXPRESS":
                return 15000 + weightKg * 4000;
            case "SAMEDAY":
                return 30000 + weightKg * 6000;
            default:
                throw new IllegalArgumentException("Layanan tidak dikenal.");
        }
    }

    String eta(String type) {
        switch (type) {
            case "REGULAR":
                return "3-5 hari";
            case "EXPRESS":
                return "1-2 hari";
            case "SAMEDAY":
                return "hari ini";
            default:
                throw new IllegalArgumentException("Layanan tidak dikenal.");
        }
    }

    String label(String type) {
        switch (type) {
            case "REGULAR":
                return "Reguler";
            case "EXPRESS":
                return "Ekspres";
            case "SAMEDAY":
                return "Same Day";
            default:
                throw new IllegalArgumentException("Layanan tidak dikenal.");
        }
    }
}
