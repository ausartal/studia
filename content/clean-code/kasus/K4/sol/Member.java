public record Member(String id, String name, Address address) {
    String city() {
        return address.city();
    }
}
