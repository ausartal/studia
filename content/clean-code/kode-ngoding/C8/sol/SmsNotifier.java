public class SmsNotifier implements Notifier {
    private final String number;

    SmsNotifier(String number) {
        this.number = number;
    }

    @Override
    public String notify(String message) {
        return "SMS ke " + number + ": " + message;
    }
}
