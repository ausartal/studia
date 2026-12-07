public class Patient {
    String name;
    String email;
    String phone;
    String street;
    String city;
    String postalCode;

    Patient(String name, String email, String phone,
            String street, String city, String postalCode) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.street = street;
        this.city = city;
        this.postalCode = postalCode;
    }
}
