public class Main {
    public static void main(String[] args) {
        StockService stock = new StockService();
        Item beras = new Item("Beras", 14000, 20);
        Item minyak = new Item("Minyak", 18000, 3);
        Item gula = new Item("Gula", 16000, 4);
        Item kopi = new Item("Kopi", 25000, 12);
        stock.add(beras);
        stock.add(minyak);
        stock.add(gula);
        stock.add(kopi);

        System.out.println("Nilai stok: " + new RupiahFormatter().format(stock.tv()));
        for (Item i : stock.items()) {
            if (stock.f(i)) {
                System.out.println("Menipis: " + i.getName());
            }
        }

        stock.restock(minyak, 10, "belanja mingguan");
        System.out.println(new ReportGenerator().report(stock.items()));
        System.out.println(new TextExporter().export(stock.items(), "IDR"));
    }
}
