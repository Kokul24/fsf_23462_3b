# 🔢 Sum of Digits Calculator (React.js)



## 📖 About The Project

This is a simple web application built using **React.js** that calculates the sum of individual digits of any non-negative integer provided by the user. 

It serves as a practical implementation of basic mathematical logic combined with React state management and event handling.

### 🌟 Features
* **Dynamic Input:** Accepts numeric input from the user.
* **Instant Calculation:** Computes the sum upon button click (or real-time).
* **Input Validation:** Prevents entering non-numeric characters or negative numbers.
* **Responsive Design:** Works clearly on mobile and desktop.

## ⚙️ How It Works

The application takes a number, loops through its digits, and adds them together.
**Example:**
* **Input:** `12345`
* **Logic:** `1 + 2 + 3 + 4 + 5`
* **Output:** `15`

## 📸 Screenshots



## 🛠️ Tech Stack

* **Frontend Library:** [React.js]
* **Styling:** CSS / CSS Modules
* **Version Control:** Git & GitHub

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
Make sure you have **Node.js** installed.
* npm
    ```sh
    npm install npm@latest -g
    ```

### Installation

1.  **Clone the repo**
    ```sh
    git clone [https://github.com/](https://github.com/)[Your-Username]/[Repo-Name].git
    ```
2.  **Navigate to the project directory**
    ```sh
    cd [Repo-Name]
    ```
3.  **Install dependencies**
    ```sh
    npm install
    ```
4.  **Start the application**
    ```sh
    npm start
    ```

The app will launch in your browser at `http://localhost:3000`.

## 🧩 Code Logic Snippet

Here is the core logic used to calculate the sum:

```javascript
  const calculateSum = (num) => {
    let sum = 0;
    let n = parseInt(num);
    
    while (n > 0) {
      sum += n % 10;
      n = Math.floor(n / 10);
    }
    return sum;
  };
