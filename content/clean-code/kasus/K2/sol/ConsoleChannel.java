public class ConsoleChannel implements ReceiptChannel {
    @Override
    public String send(String receiptText) {
        return receiptText;
    }
}
