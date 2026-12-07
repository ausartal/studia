public enum ShippingService {
    REGULAR("Reguler", 8000, 2000, "3-5 hari"),
    EXPRESS("Ekspres", 15000, 4000, "1-2 hari"),
    SAMEDAY("Same Day", 30000, 6000, "hari ini");

    private final String label;
    private final int base;
    private final int perKg;
    private final String eta;

    ShippingService(String label, int base, int perKg, String eta) {
        this.label = label;
        this.base = base;
        this.perKg = perKg;
        this.eta = eta;
    }

    static ShippingService fromCode(String code) {
        for (ShippingService service : values()) {
            if (service.name().equals(code)) {
                return service;
            }
        }
        throw new IllegalArgumentException("Layanan tidak dikenal.");
    }

    String label() {
        return label;
    }

    int cost(int weightKg) {
        return base + weightKg * perKg;
    }

    String eta() {
        return eta;
    }
}
