public class Office {
    void printReport(Printer printer, String title) {
        System.out.println(printer.print(title));
    }

    void digitize(Scanner scanner, String title) {
        System.out.println(scanner.scan(title));
    }
}
