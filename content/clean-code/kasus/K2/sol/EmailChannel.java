public class EmailChannel implements ReceiptChannel {
    private final String address;

    EmailChannel(String address) {
        this.address = address;
    }

    @Override
    public String send(String receiptText) {
        return "Email ke " + address + " | " + receiptText;
    }
}
