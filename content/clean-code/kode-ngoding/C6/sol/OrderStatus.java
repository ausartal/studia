import java.util.EnumSet;
import java.util.Set;

public enum OrderStatus {
    NEW, PAID, SHIPPED, DONE, CANCELLED;

    Set<OrderStatus> allowedNext() {
        switch (this) {
            case NEW:
                return EnumSet.of(PAID, CANCELLED);
            case PAID:
                return EnumSet.of(SHIPPED, CANCELLED);
            case SHIPPED:
                return EnumSet.of(DONE);
            default:
                return EnumSet.noneOf(OrderStatus.class);
        }
    }

    boolean canMoveTo(OrderStatus next) {
        return allowedNext().contains(next);
    }
}
