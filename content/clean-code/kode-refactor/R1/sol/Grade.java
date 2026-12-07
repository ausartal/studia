public enum Grade {
    A, B, C, D;

    static Grade of(int score) {
        if (score >= 85) {
            return A;
        }
        if (score >= 70) {
            return B;
        }
        if (score >= 55) {
            return C;
        }
        return D;
    }

    boolean passed() {
        return this != D;
    }
}
