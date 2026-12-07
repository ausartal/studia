public class Main {
    public static void main(String[] args) {
        Inventory inventory = new Inventory();
        Item beras = new Item("Beras", 14000, 20);
        Item minyak = new Item("Minyak", 18000, 3);
        Item gula = new Item("Gula", 16000, 4);
        Item kopi = new Item("Kopi", 25000, 12);
        inventory.add(beras);
        inventory.add(minyak);
        inventory.add(gula);
        inventory.add(kopi);

        System.out.println("Nilai stok: Rp" + inventory.totalValue());
        for (Item item : inventory.lowStockItems()) {
            System.out.println("Menipis: " + item.name());
        }

        minyak.restock(10);
        System.out.println(new ReportGenerator().report(inventory));
        System.out.println(new StockExporter().export(inventory.items()));
    }
}
