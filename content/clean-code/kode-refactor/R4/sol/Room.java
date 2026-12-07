public record Room(int number, RoomType type) {
    int rate() {
        return type.ratePerNight();
    }

    String typeName() {
        return type.name();
    }
}
