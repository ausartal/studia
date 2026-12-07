import java.util.List;

public class Main {
    public static void main(String[] args) {
        AlertService service = new AlertService(List.of(
                new EmailNotifier("rina@mail.com"),
                new SmsNotifier("0812"),
                new PushNotifier("device-7")));
        service.broadcast("Server restart pukul 22.00");
        System.out.println(service.sentCount());
    }
}
