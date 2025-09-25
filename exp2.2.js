import java.util.ArrayList;
import java.util.List;

public class SumAutoboxing {
    // Adds a list of Integer objects (autoboxing/unboxing used)
    public static int sumIntegers(List<Integer> nums) {
        int sum = 0;
        for (Integer n : nums) {
            // unboxing Integer -> int happens implicitly here
            sum += n;
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>();

        if (args.length == 0) {
            // default example values (autoboxing when adding)
            numbers.add(10); // int 10 autoboxed to Integer
            numbers.add(20);
            numbers.add(30);
            System.out.println("No args provided — using default numbers: 10, 20, 30");
        } else {
            for (String s : args) {
                try {
                    int v = Integer.parseInt(s);
                    numbers.add(v); // autoboxing
                } catch (NumberFormatException ex) {
                    System.err.println("Skipping invalid number: " + s);
                }
            }
        }

        int sum = sumIntegers(numbers); // unboxing occurs inside
        System.out.println("Numbers: " + numbers);
        System.out.println("Sum (using autoboxing/unboxing): " + sum);
    }
}



