public record PhoneNumber(String value) {
    boolean isValid() {
        return value.matches("[0-9]{10,13}");
    }
}
