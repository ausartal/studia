public record Address(String street, String city, String postalCode) {
    String format() {
        return street + ", " + city + " " + postalCode;
    }
}
