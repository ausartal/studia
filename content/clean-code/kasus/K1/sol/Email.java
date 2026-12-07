public record Email(String value) {
    boolean isValid() {
        return value.contains("@") && value.contains(".");
    }
}
