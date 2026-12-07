public class Main {
    public static void main(String[] args) {
        Cart cart = new Cart();
        cart.add("Buku", 80000);
        cart.add("Pulpen", 20000);
        System.out.println(cart.total(new NoDiscount()));
        System.out.println(cart.total(new PercentDiscount(10)));
        System.out.println(cart.total(new FlatDiscount(15000, 100000)));
        System.out.println(cart.total(new FlatDiscount(15000, 150000)));
    }
}
