package JAVASCRIPT;

import java.util.TreeSet;

public class pra {
    public static void main(String[] args) {
        TreeSet<Integer> queue = new TreeSet<>();
        queue.add(100);
        queue.add(175);
        queue.add(125);
        queue.add(25);
        queue.add(75);
        queue.add(50);
        System.out.println(queue);
        TreeSet<Integer> queue2 = new TreeSet<>();
        queue2.add(46);
        queue2.add(48);
        queue2.add(50);
        queue2.add(52);
        queue2.add(54);
        queue2.add(56);
        System.out.println(queue2);
        queue.addAll(queue2);
        System.out.println(queue);
        System.out.println(queue.subSet(50, false, 100, true));
        

    }
}