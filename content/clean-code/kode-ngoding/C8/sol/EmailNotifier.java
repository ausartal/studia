public class EmailNotifier implements Notifier {
    private final String address;

    EmailNotifier(String address) {
        this.address = address;
    }

    @Override
    public String notify(String message) {
        return "Email ke " + address + ": " + message;
    }
}
