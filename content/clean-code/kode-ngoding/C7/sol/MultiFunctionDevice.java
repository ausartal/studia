public class MultiFunctionDevice implements Printer, Scanner {
    private final String model;

    MultiFunctionDevice(String model) {
        this.model = model;
    }

    @Override
    public String print(String document) {
        return model + " mencetak " + document;
    }

    @Override
    public String scan(String document) {
        return model + " memindai " + document;
    }
}
