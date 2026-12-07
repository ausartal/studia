public class Main {
    public static void main(String[] args) {
        Printer simple = new SimplePrinter("Epson");
        MultiFunctionDevice mfp = new MultiFunctionDevice("Canon");
        Office office = new Office();
        office.printReport(simple, "Laporan A");
        office.printReport(mfp, "Laporan B");
        office.digitize(mfp, "Kontrak");
    }
}
