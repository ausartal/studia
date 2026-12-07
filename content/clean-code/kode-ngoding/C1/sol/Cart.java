import java.util.ArrayList;
import java.util.List;

public class Cart {
    private final List<Integer> prices = new ArrayList<>();

    void add(String name, int price) {
        prices.add(price);
    }

    int total(Discount discount) {
        int sum = 0;
        for (int price : prices) {
            sum += price;
        }
        return discount.apply(sum);
    }
}
