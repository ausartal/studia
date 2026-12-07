public enum Treatment {
    CLEANING(150000),
    FILLING(300000),
    EXTRACTION(400000);

    private static final int INSURANCE_DISCOUNT_PERCENT = 30;
    private final int basePrice;

    Treatment(int basePrice) {
        this.basePrice = basePrice;
    }

    int priceFor(boolean insured) {
        return insured ? basePrice - basePrice * INSURANCE_DISCOUNT_PERCENT / 100 : basePrice;
    }
}
