public record Patient(String name, Email email, PhoneNumber phone, Address address) {
    String emailAddress() {
        return email.value();
    }

    String label() {
        return name + ", " + address.format();
    }
}
