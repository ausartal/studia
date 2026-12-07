public class PushNotifier implements Notifier {
    private final String deviceId;

    PushNotifier(String deviceId) {
        this.deviceId = deviceId;
    }

    @Override
    public String notify(String message) {
        return "Push ke " + deviceId + ": " + message;
    }
}
