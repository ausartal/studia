public class SimplePrinter implements Printer {
    private final String model;

    SimplePrinter(String model) {
        this.model = model;
    }

    @Override
    public String print(String document) {
        return model + " mencetak " + document;
    }
}
