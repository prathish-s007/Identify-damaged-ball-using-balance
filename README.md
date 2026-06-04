# Identify Damaged Ball Using Balance

## 📌 Project Overview

This project is a web-based simulation of the classical **Damaged Ball Detection Problem**. The system identifies a defective ball among a set of identical-looking balls, where one ball is either **heavier** or **lighter** than the others. A virtual **two-pan balance** is used to perform comparisons, and the defective ball is detected using a **Brute Force Algorithm**.

The project provides an interactive interface that visualizes the comparison process step by step, helping users understand how brute force techniques can be applied to solve comparison-based problems.

---

## 🎯 Objectives

- Identify the defective ball among *n* balls.
- Determine whether the defective ball is **heavier** or **lighter**.
- Simulate comparisons using a virtual two-pan balance.
- Demonstrate the working of a brute force algorithm.
- Visualize the comparison process through a web interface.

---

## ✨ Features

- Interactive and user-friendly interface
- Dynamic generation of balls
- Support for both heavier and lighter defective balls
- Virtual two-pan balance simulation
- Step-by-step comparison visualization
- Comparison log display
- Final result display with defective ball details
- Time Complexity Analysis

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript

---

## 🔍 Algorithm

1. Generate a set of balls.
2. Assign one ball as defective.
3. Take one ball as a reference.
4. Compare the reference ball with each remaining ball sequentially.
5. Detect any imbalance.
6. Perform additional comparisons if required.
7. Identify the defective ball.
8. Determine whether it is heavier or lighter.
9. Display the final result.

---

## ⏱️ Complexity Analysis

| Metric | Complexity |
|----------|----------|
| Time Complexity | O(n) |
| Space Complexity | O(1) |

---

## 📊 Example

### Input

- Number of Balls: 5
- Defective Ball: Ball 4
- Type: Heavier

### Comparisons

- Ball 1 = Ball 2 ✔
- Ball 1 = Ball 3 ✔
- Ball 1 ≠ Ball 4 ✖
- Ball 1 = Ball 5 ✔

### Output

- Defective Ball: Ball 4
- Type: Heavier
- Total Comparisons: 4

---

## 📷 Project Output

The application displays:

- Ball set visualization
- Virtual two-pan balance
- Comparison logs
- Defective ball identification
- Complexity details

---

## 📚 Applications

- Algorithm learning and visualization
- Educational demonstrations
- Comparison-based problem solving
- Computer Science mini projects

---

## 👨‍💻 Author

**Prathish S**

---

## 📄 License

This project is developed for educational and learning purposes.
