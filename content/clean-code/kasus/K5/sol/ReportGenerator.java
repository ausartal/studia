public class ReportGenerator {
    String report(Inventory inventory) {
        StringBuilder report = new StringBuilder();
        report.append("Total nilai stok: Rp").append(inventory.totalValue());
        for (Item item : inventory.lowStockItems()) {
            report.append("\nMenipis: ").append(item.name());
        }
        return report.toString();
    }
}
