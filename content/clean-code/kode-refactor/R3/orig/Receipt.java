public class Receipt {
    String line(String item, int price) {
        return item + ": Rp" + (price + price * 10 / 100 + price * 5 / 100);
    }
}
