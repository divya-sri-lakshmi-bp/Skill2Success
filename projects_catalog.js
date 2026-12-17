// Projects Centre: 10 Career Domains x 7 Guided Projects = 70 Projects
// Each project includes the full 13-part structured learning page.

function makeProject(domainId, domainName, p) {
  return {
    id: `${domainId}-${p.slug}`,
    domain: domainId,
    domainName,
    title: p.title,
    level: p.level,
    introduction: p.intro,
    problem: p.problem,
    objectives: p.objectives,
    concepts: p.concepts,
    technologies: p.tech,
    architecture: p.arch,
    database_design: p.db || "In-memory / File-based persistence (no external RDBMS required for this module).",
    steps: p.steps,
    source_code: p.code,
    expected_output: p.output,
    testing_debugging: p.testing,
    advanced_features: p.advanced,
    interview_questions: p.ivq
  };
}

const DOMAIN_DEFS = [
  {
    id: "java",
    name: "Java Developer",
    projects: [
      {
        slug: "student-management-system",
        title: "Student Management System",
        level: "Beginner",
        intro: "A console and OOP-driven Java application to register students, update marks, compute GPA, and search records cleanly.",
        problem: "Manual spreadsheet tracking of student grades causes duplicate roll numbers and slow lookup during result compilation.",
        objectives: ["Apply Java classes, encapsulation, and ArrayList", "Implement CRUD operations with validation", "Generate ranked merit lists"],
        concepts: ["Classes & Objects", "Encapsulation", "ArrayList", "Comparators", "Exception Handling"],
        tech: ["Java 17+", "Collections Framework", "Scanner I/O"],
        arch: "Main CLI Menu -> StudentService (CRUD + Validation) -> ArrayList<Student> Repository -> Console Formatter",
        db: "Optional MySQL table: students(roll_no PK, name, department, cgpa, email UNIQUE)",
        steps: ["Define Student POJO with private fields and getters/setters.", "Create StudentService managing ArrayList<Student>.", "Add duplicate roll-number check and try-catch input validation.", "Sort records by CGPA descending for merit display."],
        code: `import java.util.*;

class Student {
    private final int rollNo;
    private String name;
    private double cgpa;

    public Student(int rollNo, String name, double cgpa) {
        this.rollNo = rollNo;
        this.name = name;
        this.cgpa = cgpa;
    }
    public int getRollNo() { return rollNo; }
    public double getCgpa() { return cgpa; }
    @Override public String toString() {
        return String.format("[%d] %-12s | CGPA: %.2f", rollNo, name, cgpa);
    }
}

public class StudentApp {
    public static void main(String[] args) {
        List<Student> list = new ArrayList<>();
        list.add(new Student(101, "Aarav", 8.9));
        list.add(new Student(102, "Diya", 9.4));
        list.add(new Student(103, "Rohan", 8.2));
        list.sort(Comparator.comparingDouble(Student::getCgpa).reversed());
        System.out.println("=== Merit List ===");
        list.forEach(System.out::println);
    }
}`,
        output: `=== Merit List ===\n[102] Diya         | CGPA: 9.40\n[101] Aarav        | CGPA: 8.90\n[103] Rohan        | CGPA: 8.20`,
        testing: ["Test duplicate roll number rejection.", "Verify CGPA bounds (0.0 to 10.0) and InputMismatchException handling."],
        advanced: ["Persist records to MySQL via JDBC PreparedStatement.", "Export merit list to CSV."],
        ivq: ["Why make rollNo final and fields private?", "How does Comparator.comparingDouble work under the hood?"]
      },
      {
        slug: "atm-simulation",
        title: "ATM Simulation",
        level: "Beginner",
        intro: "Simulates PIN verification, balance inquiry, deposits, and atomic withdrawals with custom insufficient-funds exceptions.",
        problem: "Demonstrates safe financial state transitions and preventing negative account balances or invalid PIN brute-force attempts.",
        objectives: ["Enforce 3-attempt PIN lockout", "Model custom InsufficientBalanceException", "Maintain transaction mini-statement"],
        concepts: ["Custom Exceptions", "Encapsulation", "Switch Expressions", "Queue/List History"],
        tech: ["Java 17+", "OOP", "java.time"],
        arch: "ATMController (PIN Auth) -> BankAccount (Balance & Guardrails) -> AuditLog (Recent 5 Transactions)",
        steps: ["Create InsufficientBalanceException extending Exception.", "Implement BankAccount with synchronized withdraw/deposit.", "Track last 5 transactions with timestamps.", "Lock card after 3 wrong PIN entries."],
        code: `import java.util.*;

class InsufficientBalanceException extends Exception {
    public InsufficientBalanceException(String msg) { super(msg); }
}

class BankAccount {
    private double balance = 5000.0;
    private final int pin = 4321;
    private final List<String> log = new ArrayList<>();

    public boolean verifyPin(int entered) { return entered == pin; }
    public void deposit(double amt) {
        if (amt <= 0) throw new IllegalArgumentException("Invalid amount");
        balance += amt;
        log.add("Deposited: +" + amt);
    }
    public void withdraw(double amt) throws InsufficientBalanceException {
        if (amt > balance) throw new InsufficientBalanceException("Shortfall: " + (amt - balance));
        balance -= amt;
        log.add("Withdrew: -" + amt);
    }
    public double getBalance() { return balance; }
}

public class ATMSim {
    public static void main(String[] args) throws Exception {
        BankAccount acc = new BankAccount();
        if (acc.verifyPin(4321)) {
            acc.deposit(1500);
            acc.withdraw(2000);
            System.out.println("Balance: Rs " + acc.getBalance());
        }
    }
}`,
        output: `Balance: Rs 4500.0`,
        testing: ["Withdraw exact balance -> 0.0 allowed.", "Withdraw balance + 1 -> verify custom exception thrown."],
        advanced: ["Add daily withdrawal cap.", "Persist accounts in SQLite/MySQL."],
        ivq: ["Checked vs unchecked exceptions—why make InsufficientBalanceException checked?", "Why use BigDecimal instead of double in real banking?"]
      },
      {
        slug: "library-management-system",
        title: "Library Management System",
        level: "Intermediate",
        intro: "Complete book catalog, member borrowing, due-date tracking, and late-fee computation backed by collections and JDBC/SQL.",
        problem: "Campus libraries lose track of overdue books and available copy counts when managing hundreds of titles manually.",
        objectives: ["Manage Book inventory & Member loans", "Calculate overdue fines via java.time.ChronoUnit", "Prevent issuing out-of-stock books"],
        concepts: ["HashMap Indexing", "LocalDate", "DAO Pattern", "JDBC PreparedStatement"],
        tech: ["Java", "Collections", "JDBC", "MySQL / SQLite"],
        arch: "UI/CLI -> LibraryService -> BookDAO & LoanDAO -> Relational DB (books, members, loans)",
        db: "books(book_id PK, title, author, copies_avail); members(member_id PK, name); loans(loan_id PK, book_id FK, member_id FK, due_date, returned_at)",
        steps: ["Design normalized 3-table schema.", "Implement Book and Loan models + HashMap fast lookup.", "Implement issueBook() decrementing copies inside a DB transaction.", "Implement returnBook() computing Rs 5/day fine after due date."],
        code: `import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

record Book(String isbn, String title, int available) {}

public class LibraryService {
    private final Map<String, Integer> stock = new HashMap<>();
    public LibraryService() { stock.put("ISBN-101", 3); }

    public String issueBook(String isbn, LocalDate issueDate) {
        int count = stock.getOrDefault(isbn, 0);
        if (count <= 0) return "Out of stock";
        stock.put(isbn, count - 1);
        return "Issued! Due on " + issueDate.plusDays(14);
    }
    public long computeFine(LocalDate dueDate, LocalDate returnDate) {
        long overdue = ChronoUnit.DAYS.between(dueDate, returnDate);
        return overdue > 0 ? overdue * 5 : 0;
    }
    public static void main(String[] args) {
        LibraryService lib = new LibraryService();
        LocalDate today = LocalDate.of(2026, 12, 1);
        System.out.println(lib.issueBook("ISBN-101", today));
        System.out.println("Late fine (4 days): Rs " + lib.computeFine(today.plusDays(14), today.plusDays(18)));
    }
}`,
        output: `Issued! Due on 2026-12-15\nLate fine (4 days): Rs 20`,
        testing: ["Issue until stock reaches 0 and confirm rejection.", "Verify 0 fine when returned on or before dueDate."],
        advanced: ["Add ISBN search index and book reservation queue.", "Expose Spring Boot REST endpoints."],
        ivq: ["Why wrap book issue + stock decrement inside a database transaction?", "How does HashMap achieve O(1) average lookup?"]
      },
      {
        slug: "online-examination-system",
        title: "Online Examination System",
        level: "Intermediate",
        intro: "Timed MCQ examination engine with randomized question shuffling, auto-submit timer, instant scorecards, and negative marking.",
        problem: "Paper tests delay grading and invite copying when every student receives questions in identical order.",
        objectives: ["Shuffle question banks per attempt", "Enforce countdown timer with ScheduledExecutorService", "Persist attempt history & analytics"],
        concepts: ["Multithreading", "ScheduledExecutorService", "Collections.shuffle", "JDBC"],
        tech: ["Java", "Concurrency API", "MySQL", "Spring Boot / Servlet"],
        arch: "ExamSession -> TimerThread + QuestionShuffler -> GradingEngine -> AttemptResultDAO",
        db: "questions(id PK, topic, prompt, opt_a, opt_b, opt_c, opt_d, correct_idx); attempts(id PK, user_id FK, score, duration_sec)",
        steps: ["Load questions per topic and shuffle with Collections.shuffle.", "Start daemon countdown timer.", "Evaluate answers with configurable +1 / -0.25 scheme.", "Generate topic-wise accuracy report."],
        code: `import java.util.*;

record MCQ(String q, List<String> opts, int ans) {}

public class ExamEngine {
    public static void main(String[] args) {
        List<MCQ> bank = new ArrayList<>(List.of(
            new MCQ("JVM stands for?", List.of("Java Virtual Machine", "Java Visual Mode"), 0),
            new MCQ("Collection with unique keys?", List.of("List", "HashMap"), 1)
        ));
        Collections.shuffle(bank);
        int[] userAns = {0, 1};
        double score = 0;
        for (int i = 0; i < bank.size(); i++) {
            score += (userAns[i] == bank.get(i).ans()) ? 1.0 : -0.25;
        }
        System.out.printf("Submitted! Final Score: %.2f / %d%n", score, bank.size());
    }
}`,
        output: `Submitted! Final Score: 2.00 / 2`,
        testing: ["Verify timer expiration forces auto-submit cleanly.", "Test negative marking edge cases when answers are skipped."],
        advanced: ["Add proctoring tab-switch logs.", "Support coding sandbox test cases."],
        ivq: ["Difference between ExecutorService and raw Thread?", "How do you prevent race conditions on timer auto-submit?"]
      },
      {
        slug: "ecommerce-application",
        title: "E-Commerce Application",
        level: "Advanced",
        intro: "Full Spring Boot + REST + MySQL backend supporting product catalog, cart management, optimistic inventory locking, and order checkout.",
        problem: "Concurrent buyers ordering the last item in stock cause overselling unless inventory updates are transactional.",
        objectives: ["Design RESTful APIs with Spring Boot", "Implement JWT auth & role-based admin routes", "Ensure transactional order + stock deduction"],
        concepts: ["Spring Boot", "Spring Data JPA", "@Transactional", "REST APIs", "DTO Mapping"],
        tech: ["Java 17", "Spring Boot", "Spring Security", "MySQL", "Docker"],
        arch: "Client -> Spring Security Filter -> Product/Cart/Order Controllers -> @Transactional Service -> JPA -> MySQL",
        db: "users(id, email, role); products(id, name, price, stock, version); orders(id, user_id, total, status); order_items(id, order_id, product_id, qty)",
        steps: ["Model entities with @Version for optimistic locking.", "Build ProductController & CartService.", "Wrap checkout in @Transactional to deduct stock and create Order atomically.", "Add global @RestControllerAdvice exception handler."],
        code: `// Spring Boot Transactional Checkout Service excerpt
import java.math.BigDecimal;
import java.util.*;

public class OrderService {
    public record CartItem(String sku, int qty, BigDecimal price) {}

    public BigDecimal checkout(List<CartItem> cart, Map<String, Integer> stock) {
        BigDecimal total = BigDecimal.ZERO;
        for (CartItem item : cart) {
            int avail = stock.getOrDefault(item.sku(), 0);
            if (avail < item.qty()) throw new IllegalStateException("Out of stock: " + item.sku());
            stock.put(item.sku(), avail - item.qty());
            total = total.add(item.price().multiply(BigDecimal.valueOf(item.qty())));
        }
        return total;
    }
    public static void main(String[] args) {
        Map<String, Integer> inv = new HashMap<>(Map.of("SKU-1", 5));
        BigDecimal bill = new OrderService().checkout(List.of(new CartItem("SKU-1", 2, new BigDecimal("499.00"))), inv);
        System.out.println("Order confirmed! Total: Rs " + bill + " | Remaining stock: " + inv.get("SKU-1"));
    }
}`,
        output: `Order confirmed! Total: Rs 998.00 | Remaining stock: 3`,
        testing: ["Simulate two concurrent checkouts for last 1 item.", "Verify transaction rolls back if payment fails."],
        advanced: ["Integrate Redis product caching.", "Add Kafka order confirmation emails."],
        ivq: ["Optimistic vs pessimistic locking in JPA?", "How does Spring @Transactional rollback work for checked vs unchecked exceptions?"]
      },
      {
        slug: "realtime-chat-application",
        title: "Real-Time Chat Application",
        level: "Advanced",
        intro: "Multi-client chat server using Java NIO / WebSockets supporting chat rooms, broadcast messaging, and online presence.",
        problem: "HTTP polling wastes bandwidth and adds delay; persistent bidirectional sockets deliver sub-50ms messaging.",
        objectives: ["Handle concurrent client connections safely", "Broadcast messages to room subscribers", "Persist message history asynchronously"],
        concepts: ["Sockets / WebSockets", "ConcurrentHashMap", "ExecutorService", "Thread Safety"],
        tech: ["Java", "java.net.ServerSocket / Spring WebSocket", "STOMP", "MySQL"],
        arch: "WebSocket Client <-> ServerSocket / STOMP Broker <-> ConcurrentHashMap<Room, Set<Client>> <-> Async DB Logger",
        db: "rooms(id, name); messages(id, room_id, sender, body, sent_at)",
        steps: ["Create ChatServer accepting socket connections via thread pool.", "Register clients in ConcurrentHashMap by room.", "Broadcast incoming frames to all room peers except sender.", "Handle disconnect cleanup gracefully in finally block."],
        code: `import java.util.*;
import java.util.concurrent.*;

public class ChatBroker {
    private final Map<String, Set<String>> rooms = new ConcurrentHashMap<>();
    public void join(String room, String user) {
        rooms.computeIfAbsent(room, k -> ConcurrentHashMap.newKeySet()).add(user);
    }
    public List<String> broadcast(String room, String from, String msg) {
        List<String> delivered = new ArrayList<>();
        for (String member : rooms.getOrDefault(room, Set.of())) {
            if (!member.equals(from)) delivered.add("To " + member + ": [" + from + "] " + msg);
        }
        return delivered;
    }
    public static void main(String[] args) {
        ChatBroker b = new ChatBroker();
        b.join("placement", "Aarav"); b.join("placement", "Diya");
        b.broadcast("placement", "Aarav", "Ready for mock interview!").forEach(System.out::println);
    }
}`,
        output: `To Diya: [Aarav] Ready for mock interview!`,
        testing: ["Disconnect client abruptly and verify room set cleans up.", "Stress test 100 concurrent messages without ConcurrentModificationException."],
        advanced: ["Add typing indicators and read receipts.", "Scale across nodes with Redis Pub/Sub."],
        ivq: ["Why use ConcurrentHashMap instead of HashMap + synchronized?", "How do WebSockets upgrade from HTTP?"]
      },
      {
        slug: "banking-management-system",
        title: "Banking Management System",
        level: "Advanced",
        intro: "ACID-compliant core banking engine with account creation, NEFT-style fund transfers, deadlock-safe locking, and audit ledger.",
        problem: "Fund transfers between two accounts risk partial updates or deadlocks if two transfers run in opposite directions simultaneously.",
        objectives: ["Prevent deadlocks via ordered account locking", "Use BigDecimal for exact currency arithmetic", "Record immutable double-entry ledger rows"],
        concepts: ["Deadlock Prevention", "ACID Transactions", "BigDecimal", "Immutable Ledger"],
        tech: ["Java", "Spring Boot", "MySQL (InnoDB)", "JUnit 5"],
        arch: "BankingAPI -> TransferService (Ordered Locks + ACID) -> AccountDAO + LedgerDAO -> MySQL InnoDB",
        db: "accounts(acc_no PK, holder, balance DECIMAL(15,2)); ledger(tx_id PK, from_acc, to_acc, amount, created_at)",
        steps: ["Lock accounts in ascending account-ID order to eliminate circular wait.", "Validate sufficient funds and positive transfer amount.", "Debit source, credit destination, insert ledger entry in one transaction.", "Write JUnit concurrency tests."],
        code: `import java.math.BigDecimal;

class Account {
    final int id; BigDecimal balance;
    Account(int id, String bal) { this.id = id; this.balance = new BigDecimal(bal); }
}

public class SafeTransfer {
    public static void transfer(Account from, Account to, BigDecimal amt) {
        Account first = from.id < to.id ? from : to;
        Account second = from.id < to.id ? to : from;
        synchronized (first) {
            synchronized (second) {
                if (from.balance.compareTo(amt) < 0) throw new IllegalStateException("Insufficient funds");
                from.balance = from.balance.subtract(amt);
                to.balance = to.balance.add(amt);
            }
        }
    }
    public static void main(String[] args) {
        Account a1 = new Account(1, "10000.00"), a2 = new Account(2, "2500.00");
        transfer(a1, a2, new BigDecimal("1500.50"));
        System.out.println("A1: " + a1.balance + " | A2: " + a2.balance);
    }
}`,
        output: `A1: 8499.50 | A2: 4000.50`,
        testing: ["Run 20 threads transferring A->B and B->A simultaneously; verify total sum invariant.", "Test transfer > balance rejection."],
        advanced: ["Add idempotency keys to prevent duplicate retries.", "Implement interest batch scheduler."],
        ivq: ["How does ordered lock acquisition prevent deadlocks?", "Explain ACID isolation levels for banking transfers."]
      }
    ]
  },
  {
    id: "python",
    name: "Python Developer",
    projects: [
      {
        slug: "calculator-unit-converter",
        title: "Calculator and Unit Converter",
        level: "Beginner",
        intro: "Modular CLI utility performing arithmetic operations and converting temperature, length, weight, and data units using dictionary dispatch.",
        problem: "Long if-elif chains make calculators rigid; mapping functions via dictionaries creates clean, extensible Python code.",
        objectives: ["Use Python functions and dictionary dispatch", "Handle ZeroDivisionError and ValueError cleanly", "Build unit conversion formulas"],
        concepts: ["Functions", "Dictionaries", "Exception Handling", "f-strings"],
        tech: ["Python 3.11+", "Standard Library"],
        arch: "CLI Loop -> Command Router (dict) -> Math/Unit Pure Functions -> Formatted Output",
        steps: ["Write pure conversion functions (C->F, km->miles, kg->lbs).", "Map operation keys to lambda/functions in a dictionary.", "Wrap input parsing in try/except ValueError.", "Add calculation history list."],
        code: `OPS = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
    "/": lambda a, b: a / b if b != 0 else "Error: Divide by 0"
}

def c_to_f(c): return (c * 9 / 5) + 32
def km_to_miles(km): return km * 0.621371

print("12 * 8 =", OPS["*"](12, 8))
print("37 C =", round(c_to_f(37), 2), "F")
print("10 km =", round(km_to_miles(10), 2), "miles")`,
        output: `12 * 8 = 96\n37 C = 98.6 F\n10 km = 6.21 miles`,
        testing: ["Divide by zero returns graceful error message.", "Negative Celsius values like -40 convert to -40 F."],
        advanced: ["Build a Tkinter GUI.", "Support currency rates via live API."],
        ivq: ["Why prefer dictionary dispatch over huge if-elif chains?", "Explain lambda functions and their limitations in Python."]
      },
      {
        slug: "personal-expense-tracker",
        title: "Personal Expense Tracker",
        level: "Beginner",
        intro: "Track daily spending by category, persist entries to JSON/CSV, and summarize monthly budgets with overspend alerts.",
        problem: "Students often lose track of small UPI/card expenses until month-end.",
        objectives: ["Persist structured data using json/csv modules", "Aggregate totals with collections.defaultdict", "Trigger budget threshold warnings"],
        concepts: ["JSON File I/O", "defaultdict", "List Comprehensions", "datetime"],
        tech: ["Python", "json", "csv", "collections"],
        arch: "ExpenseCLI -> ExpenseStore (JSON) -> CategoryAggregator -> BudgetAlertReport",
        db: "JSON / SQLite table: expenses(id, date, category, amount, note)",
        steps: ["Define expense schema {date, category, amount, note}.", "Load/save JSON safely with pathlib.", "Group amounts by category using defaultdict(float).", "Compare total against monthly limit."],
        code: `from collections import defaultdict

expenses = [
    {"category": "Food", "amount": 180.0},
    {"category": "Books", "amount": 450.0},
    {"category": "Food", "amount": 220.0},
]
summary = defaultdict(float)
for e in expenses:
    summary[e["category"]] += e["amount"]

for cat, total in summary.items():
    print(f"{cat}: Rs {total:.2f}")
print("Total Spent: Rs", sum(summary.values()))`,
        output: `Food: Rs 400.00\nBooks: Rs 450.00\nTotal Spent: Rs 850.0`,
        testing: ["Empty JSON file initializes cleanly to [].", "Negative expense amount rejected."],
        advanced: ["Plot pie chart with Matplotlib.", "Migrate storage to SQLite."],
        ivq: ["Why use defaultdict(float) instead of regular dict?", "Difference between json.dump() and json.dumps()?"]
      },
      {
        slug: "student-attendance-system",
        title: "Student Attendance System",
        level: "Intermediate",
        intro: "Manage class rosters, daily attendance sessions, percentage calculations, and automatic shortage notifications (<75%).",
        problem: "Calculating semester attendance percentages across 60+ students and multiple subjects is error-prone on paper.",
        objectives: ["Model Student & Session classes", "Persist attendance records in SQLite", "Flag students below 75% threshold"],
        concepts: ["OOP", "SQLite3", "Parameterized Queries", "Reporting"],
        tech: ["Python", "sqlite3", "FastAPI / Flask"],
        arch: "Web/CLI Controller -> AttendanceService -> SQLite (students, sessions, attendance_marks)",
        db: "students(id PK, name); attendance(id PK, student_id FK, session_date, present BOOLEAN)",
        steps: ["Create SQLite tables with foreign keys.", "Insert daily attendance batch inside one commit.", "Query COUNT(CASE WHEN present=1) / COUNT(*).", "Output shortage defaulters list."],
        code: `records = {"Aarav": [1,1,1,0,1], "Meera": [1,0,0,1,0], "Kiran": [1,1,1,1,1]}
for name, marks in records.items():
    pct = (sum(marks) / len(marks)) * 100
    status = "OK" if pct >= 75 else "SHORTAGE"
    print(f"{name:<8} | {pct:5.1f}% | {status}")`,
        output: `Aarav    |  80.0% | OK\nMeera    |  40.0% | SHORTAGE\nKiran    | 100.0% | OK`,
        testing: ["Prevent duplicate attendance mark for same student + date.", "Handle zero sessions without ZeroDivisionError."],
        advanced: ["QR-code check-in endpoint.", "Automated parent/student email alerts."],
        ivq: ["Why always use parameterized SQL queries in sqlite3?", "How do you enforce one attendance entry per student per day in SQL?"]
      },
      {
        slug: "weather-information-application",
        title: "Weather Information Application",
        level: "Intermediate",
        intro: "Fetches real-time forecasts from REST weather APIs with TTL caching, retry logic, and graceful offline fallback.",
        problem: "Calling external APIs on every user click hits rate limits and fails when network latency spikes.",
        objectives: ["Consume JSON REST APIs", "Implement in-memory TTL cache", "Handle HTTP timeouts & 404 city errors"],
        concepts: ["HTTP Clients", "JSON Parsing", "Caching Decorator", "Error Handling"],
        tech: ["Python", "requests / httpx", "functools", "FastAPI"],
        arch: "Client -> WeatherService -> TTLCache (10 min) -> External Weather API",
        steps: ["Create WeatherClient with 5s timeout.", "Cache normalized city responses with timestamp.", "Parse temp, humidity, wind, and AQI.", "Return friendly message if city not found."],
        code: `import time

CACHE = {}
def get_weather(city, fetcher):
    key = city.lower()
    now = time.time()
    if key in CACHE and now - CACHE[key]["ts"] < 600:
        return {**CACHE[key]["data"], "cached": True}
    data = fetcher(city)
    CACHE[key] = {"ts": now, "data": data}
    return {**data, "cached": False}

mock_api = lambda c: {"city": c, "temp_c": 29, "condition": "Clear"}
print(get_weather("Bengaluru", mock_api))
print(get_weather("Bengaluru", mock_api))`,
        output: `{'city': 'Bengaluru', 'temp_c': 29, 'condition': 'Clear', 'cached': False}\n{'city': 'Bengaluru', 'temp_c': 29, 'condition': 'Clear', 'cached': True}`,
        testing: ["Verify second call within TTL hits cache.", "Simulate timeout exception and assert fallback response."],
        advanced: ["Add 5-day forecast sparkline.", "Deploy with FastAPI + Redis cache."],
        ivq: ["Why set explicit timeouts on requests.get()?", "How does a decorator-based cache work in Python?"]
      },
      {
        slug: "ecommerce-backend",
        title: "E-Commerce Backend",
        level: "Advanced",
        intro: "FastAPI REST backend with Pydantic validation, hashed passwords, JWT tokens, product filtering, and transactional order placement.",
        problem: "Modern mobile and React storefronts require fast, schema-validated, stateless JSON APIs.",
        objectives: ["Build FastAPI routers & Pydantic models", "Implement password hashing & JWT bearer auth", "Paginate and filter product queries"],
        concepts: ["FastAPI", "Pydantic", "Dependency Injection", "JWT Auth", "SQLAlchemy"],
        tech: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL/MySQL", "Pytest"],
        arch: "REST Clients -> FastAPI Routers -> Auth Dependency -> Services -> SQLAlchemy ORM -> DB",
        db: "users(id, email, password_hash); products(id, title, price, stock); orders(id, user_id, total_cents, status)",
        steps: ["Define Pydantic Request/Response schemas.", "Create /auth/register and /auth/login endpoints.", "Build /products with ?category=&min_price=&page=.", "Implement /orders checking stock atomically."],
        code: `def paginate(items, page=1, size=2):
    start = (page - 1) * size
    return {"page": page, "total": len(items), "items": items[start:start + size]}

catalog = [{"id": 1, "name": "Laptop"}, {"id": 2, "name": "Mouse"}, {"id": 3, "name": "Keyboard"}]
print(paginate(catalog, page=1, size=2))`,
        output: `{'page': 1, 'total': 3, 'items': [{'id': 1, 'name': 'Laptop'}, {'id': 2, 'name': 'Mouse'}]}`,
        testing: ["Write Pytest TestClient tests for 401 unauthorized vs 200 success.", "Verify invalid Pydantic payload returns 422."],
        advanced: ["Add Stripe webhook signature verification.", "Containerize with Dockerfile."],
        ivq: ["Why does FastAPI use async def vs def?", "Difference between authentication and authorization?"]
      },
      {
        slug: "automated-data-processing-platform",
        title: "Automated Data Processing Platform",
        level: "Advanced",
        intro: "ETL pipeline ingesting messy CSV/JSON drops, validating schemas, deduplicating rows, and loading clean summaries on schedule.",
        problem: "Raw operational exports have missing values, inconsistent dates, and duplicate keys that break downstream dashboards.",
        objectives: ["Extract multi-format files cleanly", "Transform with validation rules & dead-letter quarantine", "Load idempotently into SQL database"],
        concepts: ["ETL Architecture", "Generators", "Data Validation", "Idempotency", "Logging"],
        tech: ["Python", "Pandas / csv", "SQLite / PostgreSQL", "Schedule / Airflow"],
        arch: "Drop Folder -> Extractor (Generator) -> Validator & Cleaner -> Quarantine CSV / Clean SQL Table",
        db: "clean_sales(order_id PK, customer, amount, processed_at); etl_runs(run_id, rows_ok, rows_bad)",
        steps: ["Stream input rows using Python generators to keep memory O(1).", "Validate required fields and numeric ranges.", "Route malformed rows to quarantine log.", "Upsert clean rows using ON CONFLICT DO UPDATE."],
        code: `def clean_rows(raw):
    seen = set()
    for row in raw:
        oid = row.get("id")
        amt = float(row.get("amount", 0))
        if oid and oid not in seen and amt > 0:
            seen.add(oid)
            yield {"id": oid, "amount": round(amt, 2)}

sample = [{"id": "A1", "amount": "120.5"}, {"id": "A1", "amount": "120.5"}, {"id": "A2", "amount": "-5"}]
print(list(clean_rows(sample)))`,
        output: `[{'id': 'A1', 'amount': 120.5}]`,
        testing: ["Verify duplicate order IDs are deduplicated.", "Verify negative amounts go to quarantine."],
        advanced: ["Add Parquet output partitioning.", "Send Slack/email alert on failure rate > 5%."],
        ivq: ["Why use generators (yield) in ETL pipelines?", "What makes an ETL pipeline idempotent?"]
      },
      {
        slug: "rest-api-management-system",
        title: "REST API Management System",
        level: "Advanced",
        intro: "API Gateway proxy featuring API key authentication, sliding-window rate limiting, request latency logging, and health probes.",
        problem: "Microservices exposed directly without throttling or auth keys are vulnerable to abuse and traffic spikes.",
        objectives: ["Implement Token Bucket / Sliding Window rate limiter", "Validate API keys via hashed lookup", "Track per-endpoint p95 latency metrics"],
        concepts: ["Middleware", "Rate Limiting", "Hashing", "Deque Sliding Window", "Observability"],
        tech: ["Python", "FastAPI / Starlette", "collections.deque", "Redis"],
        arch: "Client -> APIKey Middleware -> RateLimiter (deque) -> Upstream Router -> Metrics Logger",
        db: "api_keys(key_hash PK, owner, rpm_limit); request_logs(id, path, status, latency_ms)",
        steps: ["Hash API keys with SHA-256 before storing/comparing.", "Track request timestamps per key in a deque.", "Reject excess calls with HTTP 429 + Retry-After.", "Aggregate average and max latency per route."],
        code: `from collections import deque

class RateLimiter:
    def __init__(self, limit, window_sec):
        self.limit, self.window = limit, window_sec
        self.hits = {}
    def allow(self, key, now):
        q = self.hits.setdefault(key, deque())
        while q and now - q[0] >= self.window:
            q.popleft()
        if len(q) >= self.limit:
            return False
        q.append(now)
        return True

rl = RateLimiter(2, 60)
print([rl.allow("k1", t) for t in (1, 10, 20, 62)])`,
        output: `[True, True, False, True]`,
        testing: ["Verify 3rd request in 60s returns False (429).", "Verify window expiry allows request at t=62."],
        advanced: ["Back limiter with Redis Lua scripts for multi-worker setups.", "Add circuit breaker on upstream errors."],
        ivq: ["Sliding window vs Token bucket rate limiting?", "Why store SHA-256 hashes of API keys instead of plaintext?"]
      }
    ]
  },
  {
    id: "c",
    name: "C Programming",
    projects: [
      {
        slug: "student-marks-calculator",
        title: "Student Marks Calculator",
        level: "Beginner",
        intro: "Reads subject marks, validates ranges, computes total, percentage, pass/fail status, and letter grade using C arrays and functions.",
        problem: "Teaches fundamental C arrays, loops, formatted printf output, and modular functions.",
        objectives: ["Use 1D arrays and loops", "Validate input marks (0-100)", "Assign grades via conditional logic"],
        concepts: ["Arrays", "Functions", "Loops", "Formatted I/O"],
        tech: ["C99 / C11", "GCC"],
        arch: "main() -> readMarks() -> computeAverage() -> assignGrade() -> printReport()",
        steps: ["Declare int marks[5] array.", "Loop to validate each mark between 0 and 100.", "Compute sum and float average.", "Return grade A/B/C/F."],
        code: `#include <stdio.h>

char gradeFor(float avg) {
    if (avg >= 90) return 'A';
    if (avg >= 75) return 'B';
    if (avg >= 50) return 'C';
    return 'F';
}
int main() {
    int marks[5] = {88, 92, 79, 85, 91}, sum = 0;
    for (int i = 0; i < 5; i++) sum += marks[i];
    float avg = sum / 5.0f;
    printf("Total: %d | Avg: %.2f%% | Grade: %c\\n", sum, avg, gradeFor(avg));
    return 0;
}`,
        output: `Total: 435 | Avg: 87.00% | Grade: B`,
        testing: ["Verify integer division trap avoided via 5.0f.", "Test boundary scores 90, 75, 50, 49."],
        advanced: ["Support N students via 2D arrays or structs.", "Save report card to text file."],
        ivq: ["Why does sum / 5 differ from sum / 5.0f in C?", "What happens if an array index exceeds bounds in C?"]
      },
      {
        slug: "electricity-bill-calculator",
        title: "Electricity Bill Calculator",
        level: "Beginner",
        intro: "Calculates tiered slab-based electricity tariffs with fixed meter charges and surcharge logic.",
        problem: "Utility billing uses progressive slabs rather than flat rates, requiring careful piecewise arithmetic.",
        objectives: ["Implement progressive slab calculation", "Prevent negative meter readings", "Format itemized receipt"],
        concepts: ["Conditionals", "Floating-point formatting", "Modular Functions"],
        tech: ["C", "stdio.h"],
        arch: "Input Units -> Slab Calculator Function -> Tax & Fixed Charge Adder -> Itemized Receipt",
        steps: ["Compute first 100 units at Rs 3.50.", "Next 100 units at Rs 5.00.", "Remaining units at Rs 7.50 + fixed Rs 50.", "Print itemized breakdown."],
        code: `#include <stdio.h>

double calcBill(int units) {
    double amt = 50.0; // fixed meter charge
    if (units <= 100) amt += units * 3.5;
    else if (units <= 200) amt += 100 * 3.5 + (units - 100) * 5.0;
    else amt += 100 * 3.5 + 100 * 5.0 + (units - 200) * 7.5;
    return amt;
}
int main() {
    printf("Bill for 240 units: Rs %.2f\\n", calcBill(240));
    return 0;
}`,
        output: `Bill for 240 units: Rs 1200.00`,
        testing: ["Check slab boundaries at 0, 100, 200, 201 units."],
        advanced: ["Read consumer meter logs from CSV.", "Support commercial vs domestic tariff tables."],
        ivq: ["How do you guard against negative integer inputs?", "Difference between float and double precision in C?"]
      },
      {
        slug: "bank-account-management",
        title: "Bank Account Management",
        level: "Intermediate",
        intro: "Struct-driven banking app storing accounts in binary files with deposit, withdraw, and account lookup by ID.",
        problem: "In-memory structs vanish when a C program exits; binary file persistence preserves account state across runs.",
        objectives: ["Use struct Account records", "Persist records via fopen/fwrite/fread", "Update records in-place with fseek"],
        concepts: ["Structs", "Pointers", "Binary File I/O", "fseek"],
        tech: ["C", "stdio.h", "stdlib.h"],
        arch: "Menu Loop -> Account Struct Array / Binary File (accounts.dat) -> In-Place Seek Update",
        steps: ["Define struct Account { int id; char name[40]; double bal; }.", "Write new records with fwrite(..., \"ab\").", "Search matching id via fread loop.", "Update balance using fseek(fp, -sizeof(Account), SEEK_CUR)."],
        code: `#include <stdio.h>

typedef struct { int id; char name[20]; double bal; } Account;

void deposit(Account *acc, double amt) {
    if (amt > 0) acc->bal += amt;
}
int main() {
    Account a = {1001, "Karan", 3500.0};
    deposit(&a, 1250.0);
    printf("Acc #%d (%s) Balance: %.2f\\n", a.id, a.name, a.bal);
    return 0;
}`,
        output: `Acc #1001 (Karan) Balance: 4750.00`,
        testing: ["Verify struct pointer arrow -> updates original account.", "Test file open failure when accounts.dat doesn't exist yet."],
        advanced: ["Add PIN hashing.", "Compact deleted records from binary file."],
        ivq: ["Why pass Account* instead of Account by value to deposit()?", "Difference between text mode \"r\" and binary mode \"rb\"?"]
      },
      {
        slug: "library-management-file-handling",
        title: "Library Management using File Handling",
        level: "Intermediate",
        intro: "Persistent C library catalog supporting add, search, issue, and delete operations directly on structured disk files.",
        problem: "Demonstrates managing dynamic records on disk without an external database engine.",
        objectives: ["Implement CRUD over binary/text files", "Perform safe record deletion via temp-file swap", "Search titles case-insensitively"],
        concepts: ["FILE*", "Temp-file Atomic Rename", "String Matching", "Structs"],
        tech: ["C", "stdio.h", "string.h"],
        arch: "CLI -> Book Catalog Manager -> books.dat + temp.dat rename()",
        steps: ["Append Book structs to books.dat.", "Implement linear scan search by ID or title substring.", "Delete by copying non-matching records to temp.dat and rename().", "Track issued flag per book."],
        code: `#include <stdio.h>
#include <string.h>

typedef struct { int id; char title[32]; int issued; } Book;

int main() {
    Book catalog[2] = {{1, "Clean C", 0}, {2, "OS Concepts", 1}};
    for (int i = 0; i < 2; i++) {
        printf("[%d] %-12s (%s)\\n", catalog[i].id, catalog[i].title, catalog[i].issued ? "Issued" : "Available");
    }
    return 0;
}`,
        output: `[1] Clean C      (Available)\n[2] OS Concepts  (Issued)`,
        testing: ["Test deleting first, middle, and last record.", "Verify fclose() called on every code path."],
        advanced: ["Add binary index file for faster ID lookup."],
        ivq: ["Why use a temp file + rename() when deleting a record in C?", "What causes memory or file descriptor leaks?"]
      },
      {
        slug: "mini-compiler-front-end",
        title: "Mini Compiler Front End",
        level: "Advanced",
        intro: "Lexical analyzer (tokenizer) and recursive-descent expression parser in C that builds/evaluates arithmetic ASTs.",
        problem: "Understanding how compilers tokenize source text and enforce operator precedence (* before +).",
        objectives: ["Tokenize numbers, identifiers, and operators", "Implement recursive-descent grammar (Expr -> Term -> Factor)", "Report syntax errors with position"],
        concepts: ["Lexical Analysis", "Recursive Descent Parsing", "State Machines", "Pointers"],
        tech: ["C", "ctype.h", "stdlib.h"],
        arch: "Source String -> Lexer (Token Stream) -> Recursive Descent Parser -> Evaluator",
        steps: ["Scan characters skipping whitespace to emit NUMBER/OP tokens.", "Write parseExpr() for + / -.", "Write parseTerm() for * / /.", "Write parseFactor() for integers and parentheses."],
        code: `#include <stdio.h>
#include <ctype.h>

const char *p;
int expr();
int factor() {
    while (*p == ' ') p++;
    if (*p == '(') { p++; int v = expr(); p++; return v; }
    int v = 0; while (isdigit(*p)) { v = v * 10 + (*p - '0'); p++; }
    return v;
}
int term() {
    int v = factor();
    while (*p == '*' || *p == '/') { char op = *p++; v = (op == '*') ? v * factor() : v / factor(); }
    return v;
}
int expr() {
    int v = term();
    while (*p == '+' || *p == '-') { char op = *p++; v = (op == '+') ? v + term() : v - term(); }
    return v;
}
int main() { p = "3+4*(2+5)"; printf("Result: %d\\n", expr()); return 0; }`,
        output: `Result: 31`,
        testing: ["Test precedence 2+3*4 == 14.", "Test nested parentheses ((1+2)*3)."],
        advanced: ["Emit postfix bytecode or x86-64 assembly.", "Add variable symbol table."],
        ivq: ["Why does recursive descent naturally enforce operator precedence?", "What are the phases of a compiler?"]
      },
      {
        slug: "file-compression-utility",
        title: "File Compression Utility",
        level: "Advanced",
        intro: "Lossless Run-Length Encoding (RLE) and Huffman-ready frequency analyzer in C for shrinking repetitive text/binary files.",
        problem: "Large logs and sensor dumps waste storage and bandwidth when uncompressed.",
        objectives: ["Count byte frequencies in O(N)", "Implement lossless compress & decompress round-trip", "Verify byte-for-byte integrity"],
        concepts: ["Bit/Byte Manipulation", "File Streams", "RLE / Huffman Coding", "Dynamic Memory"],
        tech: ["C", "stdio.h", "stdint.h"],
        arch: "Input File -> Encoder (RLE/Huffman) -> Compressed .clz -> Decoder -> Restored File",
        steps: ["Read consecutive identical bytes up to 255 count.", "Emit (count, byte) pairs to output file.", "Write decoder expanding (count, byte) back to original stream.", "Compare file sizes and SHA/byte equality."],
        code: `#include <stdio.h>
#include <string.h>

void rleCompress(const char *s) {
    int n = strlen(s);
    for (int i = 0; i < n; ) {
        int cnt = 1;
        while (i + cnt < n && s[i + cnt] == s[i]) cnt++;
        printf("%d%c", cnt, s[i]);
        i += cnt;
    }
    printf("\\n");
}
int main() { rleCompress("AAAAABBBCCDAA"); return 0; }`,
        output: `5A3B2C1D2A`,
        testing: ["Verify decompress(compress(x)) == x.", "Check worst-case non-repeating input expansion."],
        advanced: ["Upgrade from RLE to canonical Huffman trees with bit-packing."],
        ivq: ["When does RLE outperform vs underperform Huffman coding?", "How do you write individual bits in C when files are byte-addressed?"]
      },
      {
        slug: "embedded-sensor-data-logger",
        title: "Embedded Sensor Data Logger",
        level: "Advanced",
        intro: "Fixed-memory ring buffer logger in C that records timestamped sensor frames without dynamic heap fragmentation.",
        problem: "Microcontrollers have tiny RAM and cannot risk malloc() fragmentation during 24/7 operation.",
        objectives: ["Implement O(1) circular ring buffer", "Pack sensor readings with bitfields/checksums", "Detect corrupted frames via XOR checksum"],
        concepts: ["Ring Buffer", "Bitwise Operations", "Checksums", "Deterministic Memory"],
        tech: ["C (C99)", "stdint.h", "Embedded Firmware Patterns"],
        arch: "Simulated ADC Sensor -> Frame Packer + Checksum -> Static RingBuffer[N] -> Flash/Serial Flusher",
        steps: ["Allocate static array SensorFrame buf[CAP] with head/tail/count.", "Push new frame overwriting oldest when full.", "Compute XOR checksum across frame bytes.", "Pop and verify frames on UART/console flush."],
        code: `#include <stdio.h>
#include <stdint.h>

#define CAP 3
typedef struct { uint32_t ts; int16_t temp; uint8_t chk; } Frame;
Frame ring[CAP]; int head = 0, count = 0;

void logSample(uint32_t ts, int16_t temp) {
    uint8_t chk = (uint8_t)((ts ^ temp) & 0xFF);
    ring[head] = (Frame){ts, temp, chk};
    head = (head + 1) % CAP;
    if (count < CAP) count++;
}
int main() {
    logSample(1, 26); logSample(2, 27); logSample(3, 28); logSample(4, 29);
    for (int i = 0; i < count; i++) printf("ts=%u temp=%d chk=0x%02X\\n", ring[i].ts, ring[i].temp, ring[i].chk);
    return 0;
}`,
        output: `ts=4 temp=29 chk=0x19\nts=2 temp=27 chk=0x19\nts=3 temp=28 chk=0x1F`,
        testing: ["Confirm oldest sample overwritten cleanly after CAP samples.", "Verify zero malloc calls."],
        advanced: ["Add CRC-8/CRC-16 polynomial verification."],
        ivq: ["Why avoid malloc() in safety-critical embedded C?", "How does modulo indexing implement a circular buffer?"]
      }
    ]
  },
  {
    id: "cpp",
    name: "C++ Developer",
    projects: [
      {
        slug: "tic-tac-toe",
        title: "Tic-Tac-Toe",
        level: "Beginner",
        intro: "Clean OOP C++ Tic-Tac-Toe featuring a Board class, move validation, win/draw detection, and optional Minimax AI opponent.",
        problem: "Teaches encapsulating game state, 2D arrays/vectors, and clean separation of game rules from UI.",
        objectives: ["Encapsulate 3x3 grid inside a C++ class", "Validate occupied/out-of-bounds moves", "Detect row, column, and diagonal wins"],
        concepts: ["Classes", "std::array / std::vector", "Game Loop", "Minimax Intro"],
        tech: ["C++17", "STL"],
        arch: "GameLoop -> Board (State + WinCheck) -> Human / AI Player",
        steps: ["Represent board with std::array<char, 9>.", "Implement makeMove(pos, mark) returning bool.", "Check all 8 winning triplets.", "Switch active player each turn."],
        code: `#include <iostream>
#include <array>
using namespace std;

bool checkWin(const array<char,9>& b, char p) {
    int wins[8][3] = {{0,1,2},{3,4,5},{6,7,8},{0,3,6},{1,4,7},{2,5,8},{0,4,8},{2,4,6}};
    for (auto& w : wins) if (b[w[0]]==p && b[w[1]]==p && b[w[2]]==p) return true;
    return false;
}
int main() {
    array<char,9> b = {'X','X','X','O','O',' ',' ',' ',' '};
    cout << "X wins: " << (checkWin(b, 'X') ? "Yes" : "No") << endl;
}`,
        output: `X wins: Yes`,
        testing: ["Verify draw when 9 moves filled without winner.", "Reject move on occupied cell."],
        advanced: ["Add unbeatable Minimax AI player."],
        ivq: ["Difference between std::array and C-style arrays?", "How does Minimax guarantee never losing in Tic-Tac-Toe?"]
      },
      {
        slug: "library-management",
        title: "Library Management",
        level: "Beginner",
        intro: "STL-powered C++ book registry using std::unordered_map for O(1) ISBN lookup and smart pointers for memory safety.",
        problem: "Manual pointer management causes leaks; modern C++ uses STL containers and RAII.",
        objectives: ["Store books in unordered_map", "Use const references and RAII", "Support issue/return workflow"],
        concepts: ["OOP", "std::unordered_map", "Smart Pointers", "RAII"],
        tech: ["C++17", "STL"],
        arch: "LibraryCLI -> LibraryManager (unordered_map<string, Book>) -> File Persistence",
        steps: ["Define Book struct with copies & title.", "Index by ISBN in unordered_map.", "Implement issue/return methods with bounds check."],
        code: `#include <iostream>
#include <unordered_map>
using namespace std;

struct Book { string title; int copies; };
int main() {
    unordered_map<string, Book> db = {{"CPP-1", {"Effective C++", 2}}};
    if (db["CPP-1"].copies > 0) { db["CPP-1"].copies--; cout << "Issued Effective C++! Left: " << db["CPP-1"].copies << endl; }
}`,
        output: `Issued Effective C++! Left: 1`,
        testing: ["Look up nonexistent ISBN safely with .find() instead of operator[]."],
        advanced: ["Serialize catalog to CSV via fstream."],
        ivq: ["Why can unordered_map::operator[] insert unexpected entries?", "Explain RAII in C++."]
      },
      {
        slug: "inventory-management-system",
        title: "Inventory Management System",
        level: "Intermediate",
        intro: "Warehouse stock manager using STL priority_queue for low-stock alerts and polymorphic Product discount strategies.",
        problem: "Warehouses need instant restock alerts and flexible category pricing rules.",
        objectives: ["Apply inheritance & virtual functions", "Use std::priority_queue for lowest-stock alerts", "Persist inventory snapshots"],
        concepts: ["Polymorphism", "Virtual Destructors", "STL Priority Queue", "Templates"],
        tech: ["C++17", "STL", "fstream"],
        arch: "InventorySystem -> Product Hierarchy -> Min-Heap Restock Monitor -> CSV Store",
        steps: ["Create base Item with virtual finalPrice().", "Maintain min-heap of (stock, sku) pairs.", "Trigger restock alert whenever stock < threshold."],
        code: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    priority_queue<pair<int,string>, vector<pair<int,string>>, greater<>> minStock;
    minStock.push({14, "USB-Cable"});
    minStock.push({3, "SSD-512GB"});
    minStock.push({9, "Mouse"});
    cout << "Urgent Restock: " << minStock.top().second << " (qty=" << minStock.top().first << ")\\n";
}`,
        output: `Urgent Restock: SSD-512GB (qty=3)`,
        testing: ["Verify smallest quantity always sits at minStock.top()."],
        advanced: ["Add barcode search trie.", "Expose REST API using Crow/Pistache."],
        ivq: ["Why should base classes with virtual methods have a virtual destructor?", "Time complexity of priority_queue push/pop?"]
      },
      {
        slug: "file-compression-application",
        title: "File Compression Application",
        level: "Intermediate",
        intro: "Huffman Coding compressor in C++ using priority_queue, binary trees, and std::unordered_map bit codes.",
        problem: "Fixed 8-bit ASCII wastes space on frequent characters like spaces and 'e'.",
        objectives: ["Build optimal prefix-free Huffman tree", "Generate variable-length bit codes", "Verify lossless decode"],
        concepts: ["Greedy Algorithms", "Binary Trees", "Priority Queue", "unique_ptr"],
        tech: ["C++17", "STL"],
        arch: "Frequency Counter -> Min-Heap Tree Builder -> Bit Code Table -> Bitstream Encoder/Decoder",
        steps: ["Count character frequencies.", "Merge two lowest-frequency nodes repeatedly using min-heap.", "Traverse tree to assign '0'/'1' prefix codes.", "Encode & decode sample payload."],
        code: `#include <iostream>
#include <queue>
#include <unordered_map>
using namespace std;

int main() {
    string s = "aaabbc";
    unordered_map<char,int> freq;
    for (char c : s) freq[c]++;
    priority_queue<pair<int,char>, vector<pair<int,char>>, greater<>> pq;
    for (auto& [ch, f] : freq) pq.push({f, ch});
    while (!pq.empty()) { cout << pq.top().second << ":" << pq.top().first << " "; pq.pop(); }
    cout << endl;
}`,
        output: `c:1 b:2 a:3 `,
        testing: ["Verify single-unique-character input doesn't produce empty bit code."],
        advanced: ["Write packed binary header + bits to .huf file."],
        ivq: ["Why is Huffman coding prefix-free?", "Time complexity of building a Huffman tree for k unique symbols?"]
      },
      {
        slug: "chess-game-engine",
        title: "Chess Game Engine",
        level: "Advanced",
        intro: "Bitboard-ready C++ Chess move generator with legal move validation, Alpha-Beta pruning search, and piece-square evaluation.",
        problem: "Naive game trees explode exponentially; Alpha-Beta pruning cuts search branches drastically.",
        objectives: ["Model 8x8 board & piece move generation", "Implement Alpha-Beta pruning depth search", "Evaluate material + positional tables"],
        concepts: ["Alpha-Beta Pruning", "Recursion", "Bitwise Masks", "Move Ordering"],
        tech: ["C++20", "STL", "UCI Protocol"],
        arch: "BoardState -> LegalMoveGen -> AlphaBeta Search + Evaluator -> BestMove",
        steps: ["Represent pieces and capture rules.", "Generate pseudo-legal moves and filter checks.", "Implement negamax with alpha/beta cutoffs.", "Order captures first to maximize pruning."],
        code: `#include <iostream>
#include <algorithm>
using namespace std;

int alphabeta(int depth, int alpha, int beta, bool maxPlayer, const int vals[], int idx) {
    if (depth == 0) return vals[idx];
    if (maxPlayer) {
        int best = -10000;
        for (int c = 0; c < 2; c++) {
            best = max(best, alphabeta(depth-1, alpha, beta, false, vals, idx*2+c));
            alpha = max(alpha, best);
            if (alpha >= beta) break;
        }
        return best;
    } else {
        int best = 10000;
        for (int c = 0; c < 2; c++) {
            best = min(best, alphabeta(depth-1, alpha, beta, true, vals, idx*2+c));
            beta = min(beta, best);
            if (alpha >= beta) break;
        }
        return best;
    }
}
int main() {
    int leaves[4] = {3, 5, 2, 9};
    cout << "Optimal Eval: " << alphabeta(2, -10000, 10000, true, leaves, 0) << endl;
}`,
        output: `Optimal Eval: 3`,
        testing: ["Verify Alpha-Beta returns identical score to plain Minimax.", "Run perft(3) move count checks."],
        advanced: ["Add Zobrist hashing transposition table."],
        ivq: ["How does Alpha-Beta pruning improve over standard Minimax?", "What is a transposition table?"]
      },
      {
        slug: "image-processing-application",
        title: "Image Processing Application",
        level: "Advanced",
        intro: "High-speed C++ 2D convolution engine performing grayscale conversion, Gaussian blur, and Sobel edge detection on pixel buffers.",
        problem: "Real-time camera feeds require cache-friendly C++ loops rather than slow interpreted pixel iteration.",
        objectives: ["Load/save PPM/PGM or OpenCV Mat buffers", "Apply 3x3 Sobel edge kernels", "Clamp pixel intensities safely to [0, 255]"],
        concepts: ["2D Arrays", "Spatial Convolution", "Cache Locality", "Templates"],
        tech: ["C++17", "OpenCV (optional)", "OpenMP"],
        arch: "Image Loader -> Kernel Convolver (Sobel/Blur) -> Clamp [0..255] -> Image Writer",
        steps: ["Store pixels in contiguous std::vector<uint8_t>.", "Apply 3x3 Gx and Gy Sobel kernels.", "Compute gradient magnitude sqrt(Gx^2 + Gy^2).", "Write output PGM image."],
        code: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    int img[3][3] = {{10,10,200},{10,10,200},{10,10,200}};
    int gx = (img[0][2]+2*img[1][2]+img[2][2]) - (img[0][0]+2*img[1][0]+img[2][0]);
    cout << "Vertical Edge Strength |Gx| = " << abs(gx) << endl;
}`,
        output: `Vertical Edge Strength |Gx| = 760`,
        testing: ["Uniform image produces gradient 0 everywhere.", "Verify border padding avoids out-of-bounds reads."],
        advanced: ["Parallelize row loop with #pragma omp parallel for."],
        ivq: ["Why store 2D images in a 1D contiguous vector?", "What does a Sobel filter detect?"]
      },
      {
        slug: "realtime-simulation-system",
        title: "Real-Time Simulation System",
        level: "Advanced",
        intro: "Fixed-timestep physics particle simulator in C++ using deterministic delta-time integration and spatial grid collision checks.",
        problem: "Naive O(N^2) pairwise collision checks stall above a few thousand objects; spatial hashing scales smoothly.",
        objectives: ["Implement fixed-dt physics loop", "Avoid O(N^2) checks using spatial grid buckets", "Update velocity & elastic bounce"],
        concepts: ["Fixed Timestep", "Spatial Hashing", "std::chrono", "Cache-Friendly SOA"],
        tech: ["C++20", "STL", "chrono"],
        arch: "Tick Loop (dt=1/60s) -> Spatial Grid Hash -> Collision Solver -> State Integrator",
        steps: ["Store Particle positions & velocities in contiguous vectors.", "Integrate x += v * dt.", "Hash cells (floor(x/cellSize), floor(y/cellSize)) to check only neighbors.", "Reflect velocities at boundary walls."],
        code: `#include <iostream>
using namespace std;

struct Body { double x, vx; };
int main() {
    Body b{0.0, 12.0};
    double dt = 0.25;
    for (int step = 1; step <= 4; step++) {
        b.x += b.vx * dt;
        if (b.x >= 10.0) { b.x = 10.0; b.vx = -b.vx; }
        cout << "Step " << step << ": x=" << b.x << " vx=" << b.vx << endl;
    }
}`,
        output: `Step 1: x=3 vx=12\nStep 2: x=6 vx=12\nStep 3: x=9 vx=12\nStep 4: x=10 vx=-12`,
        testing: ["Verify wall bounce reverses velocity cleanly.", "Verify deterministic positions under fixed dt."],
        advanced: ["Render particles with SFML or SDL2."],
        ivq: ["Why use a fixed timestep instead of raw variable frame delta?", "Array-of-Structs (AoS) vs Struct-of-Arrays (SoA) cache impact?"]
      }
    ]
  },
  {
    id: "ai-ml",
    name: "AI/ML Engineer",
    projects: [
      {
        slug: "student-performance-prediction",
        title: "Student Performance Prediction",
        level: "Beginner",
        intro: "Linear Regression pipeline predicting final exam scores from study hours, attendance, and prior quiz grades.",
        problem: "Academic mentors want early risk predictions before final exams.",
        objectives: ["Split train/test datasets properly", "Train LinearRegression model", "Evaluate MAE and R^2 score"],
        concepts: ["Supervised Regression", "Train/Test Split", "R^2 & RMSE", "Feature Scaling"],
        tech: ["Python", "Pandas", "Scikit-learn"],
        arch: "CSV Dataset -> Train/Test Split -> StandardScaler + LinearRegression Pipeline -> Metrics Report",
        steps: ["Load student features (hours, attendance, quiz_avg).", "Fit sklearn Pipeline(StandardScaler, LinearRegression).", "Compute R^2 and RMSE on unseen test fold.", "Inspect learned feature coefficients."],
        code: `from sklearn.linear_model import LinearRegression
import numpy as np

X = np.array([[2, 70], [5, 85], [8, 95], [1, 60]]) # [hours, attendance]
y = np.array([52, 74, 91, 45])
model = LinearRegression().fit(X, y)
print("Predicted score (6 hrs, 90%):", round(model.predict([[6, 90]])[0], 2))`,
        output: `Predicted score (6 hrs, 90%): 81.14`,
        testing: ["Ensure scaler fits ONLY on train set to prevent data leakage."],
        advanced: ["Compare Ridge vs RandomForestRegressor."],
        ivq: ["Why fit StandardScaler on training data only?", "What does R^2 = 0.85 mean?"]
      },
      {
        slug: "house-price-prediction",
        title: "House Price Prediction",
        level: "Beginner",
        intro: "End-to-end regression workflow with one-hot encoding, missing value imputation, and Gradient Boosting for housing prices.",
        problem: "Real-estate datasets mix numeric square footage with categorical neighborhoods and missing fields.",
        objectives: ["Use ColumnTransformer for numeric + categorical features", "Handle missing values with SimpleImputer", "Compare Linear vs GradientBoostingRegressor"],
        concepts: ["ColumnTransformer", "One-Hot Encoding", "Cross-Validation", "RMSE"],
        tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
        arch: "Raw Housing CSV -> ColumnTransformer (Imputer + OneHot) -> GradientBoosting -> K-Fold CV",
        steps: ["Separate numeric and categorical columns.", "Build preprocessing ColumnTransformer.", "Run 5-fold cross_val_score.", "Save best pipeline with joblib."],
        code: `from sklearn.ensemble import RandomForestRegressor
import numpy as np

X = np.array([[1000, 2], [1500, 3], [2200, 4], [850, 1]]) # [sqft, beds]
y = np.array([45, 68, 98, 38]) # Lakhs
rf = RandomForestRegressor(n_estimators=50, random_state=42).fit(X, y)
print("Est. Price (1800 sqft, 3 bed):", round(rf.predict([[1800, 3]])[0], 1), "Lakhs")`,
        output: `Est. Price (1800 sqft, 3 bed): 79.5 Lakhs`,
        testing: ["Verify unseen categories handled via handle_unknown='ignore'."],
        advanced: ["Add SHAP feature explainability.", "Serve predictions via FastAPI."],
        ivq: ["Why use OneHotEncoder instead of LabelEncoder for nominal categories like City?", "MAE vs RMSE sensitivity to outliers?"]
      },
      {
        slug: "email-spam-classification",
        title: "Email Spam Classification",
        level: "Intermediate",
        intro: "NLP text classifier combining TF-IDF vectorization and Multinomial Naive Bayes to catch spam with high precision.",
        problem: "Keyword blocklists fail against obfuscated spam; probabilistic TF-IDF models adapt to word patterns.",
        objectives: ["Clean and tokenize email text", "Transform text with TfidfVectorizer", "Evaluate Precision, Recall, and F1"],
        concepts: ["NLP", "TF-IDF", "Naive Bayes", "Confusion Matrix"],
        tech: ["Python", "Scikit-learn", "NLTK"],
        arch: "Raw Emails -> Text Cleaner -> TfidfVectorizer -> MultinomialNB -> Precision/Recall Audit",
        steps: ["Lowercase and remove punctuation/stopwords.", "Fit TfidfVectorizer on training emails.", "Train MultinomialNB classifier.", "Tune probability threshold to minimize false positives on ham."],
        code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

texts = ["Win free cash prize now", "Project meeting at 4 PM", "Claim urgent lottery reward", "Please review PR #12"]
labels = [1, 0, 1, 0]
vec = TfidfVectorizer()
X = vec.fit_transform(texts)
clf = MultinomialNB().fit(X, labels)
print("Prediction ('Free lottery claim'):", "SPAM" if clf.predict(vec.transform(["Free lottery claim"]))[0] else "HAM")`,
        output: `Prediction ('Free lottery claim'): SPAM`,
        testing: ["Check false-positive rate on legitimate banking/OTP emails."],
        advanced: ["Fine-tune DistilBERT for multilingual spam."],
        ivq: ["Why is accuracy misleading on 99% ham / 1% spam datasets?", "Explain TF-IDF formula intuitively."]
      },
      {
        slug: "customer-segmentation",
        title: "Customer Segmentation",
        level: "Intermediate",
        intro: "Unsupervised K-Means clustering on RFM (Recency, Frequency, Monetary) customer metrics with Elbow & Silhouette validation.",
        problem: "Sending identical marketing promotions to VIP buyers and churn-risk shoppers wastes budget.",
        objectives: ["Engineer RFM features from transactions", "Select optimal K via Elbow + Silhouette score", "Profile each cluster persona"],
        concepts: ["Unsupervised Learning", "K-Means", "Feature Scaling", "Silhouette Score"],
        tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
        arch: "Orders Table -> RFM Aggregator -> StandardScaler -> KMeans -> Segment Personas",
        steps: ["Aggregate Recency, Frequency, Monetary per customer.", "Scale features (critical for Euclidean distance!).", "Evaluate K=2..8 using silhouette_score.", "Label clusters (VIP, Loyal, At-Risk)."],
        code: `from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import numpy as np

rfm = np.array([[2, 20, 15000], [5, 18, 12000], [90, 1, 400], [110, 1, 300]])
scaled = StandardScaler().fit_transform(rfm)
labels = KMeans(n_clusters=2, n_init=10, random_state=42).fit_predict(scaled)
print("Cluster assignments:", labels.tolist())`,
        output: `Cluster assignments: [0, 0, 1, 1]`,
        testing: ["Verify feature scaling prevents Monetary (15000) from dominating Recency (2)."],
        advanced: ["Compare DBSCAN for irregular outlier shapes."],
        ivq: ["Why must features be scaled before K-Means?", "How does Silhouette score evaluate cluster quality?"]
      },
      {
        slug: "recommendation-system",
        title: "Recommendation System",
        level: "Advanced",
        intro: "Hybrid movie/product recommender blending Cosine Similarity content filtering with user-item collaborative filtering.",
        problem: "Users abandon catalogs when faced with thousands of unranked items.",
        objectives: ["Build TF-IDF item similarity matrix", "Compute user-item collaborative scores", "Evaluate Top-K Precision@K"],
        concepts: ["Cosine Similarity", "Matrix Factorization", "Cold Start Problem", "Precision@K"],
        tech: ["Python", "Scikit-learn", "NumPy", "SciPy Sparse"],
        arch: "Interaction Logs + Item Metadata -> Cosine Similarity + SVD Matrix -> Top-N Ranked Feed",
        steps: ["Build item-feature TF-IDF vectors.", "Compute cosine_similarity(items).", "Blend with user rating residuals.", "Filter already-consumed items and return Top-5."],
        code: `import numpy as np

def cosine_sim(a, b):
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

item_ai = np.array([1, 1, 0])   # [Python, ML, Web]
item_ds = np.array([1, 0.9, 0])
item_ui = np.array([0, 0, 1])
print("Sim(AI, DS):", round(cosine_sim(item_ai, item_ds), 3))
print("Sim(AI, UI):", round(cosine_sim(item_ai, item_ui), 3))`,
        output: `Sim(AI, DS): 0.999\nSim(AI, UI): 0.0`,
        testing: ["Confirm cold-start new user falls back to popularity/content recs."],
        advanced: ["Index embeddings in FAISS for millisecond ANN search."],
        ivq: ["Content-based vs Collaborative filtering trade-offs?", "How do you solve the cold-start problem?"]
      },
      {
        slug: "image-recognition-system",
        title: "Image Recognition System",
        level: "Advanced",
        intro: "Convolutional Neural Network (CNN) image classifier using transfer learning (MobileNetV2/ResNet) and data augmentation.",
        problem: "Training deep CNNs from scratch on small datasets overfits rapidly; transfer learning reuses pretrained edge/texture filters.",
        objectives: ["Apply image augmentation (flip, rotation)", "Fine-tune pretrained CNN backbone", "Export inference script with confidence scores"],
        concepts: ["CNNs", "Transfer Learning", "Data Augmentation", "Softmax"],
        tech: ["Python", "PyTorch / TensorFlow", "Torchvision", "PIL"],
        arch: "Image Input -> Resize/Normalize -> Pretrained Backbone -> Custom Head -> Softmax Class Probabilities",
        steps: ["Normalize pixels to ImageNet mean/std.", "Freeze base convolutional layers and train classifier head.", "Unfreeze top blocks with small learning rate 1e-4.", "Evaluate confusion matrix on validation split."],
        code: `# Transfer learning head shape verification (NumPy simulation)
import numpy as np
logits = np.array([2.4, 0.5, -1.1])
probs = np.exp(logits) / np.sum(np.exp(logits))
classes = ["Cat", "Dog", "Bird"]
print("Predicted:", classes[int(np.argmax(probs))], f"({probs.max()*100:.1f}%)")`,
        output: `Predicted: Cat (83.9%)`,
        testing: ["Verify validation transform does NOT include random flips/crops."],
        advanced: ["Export model to ONNX for CPU edge inference."],
        ivq: ["Why freeze early CNN layers during transfer learning?", "What does Batch Normalization do?"]
      },
      {
        slug: "intelligent-predictive-maintenance",
        title: "Intelligent Predictive Maintenance",
        level: "Advanced",
        intro: "Time-series rolling feature pipeline + XGBoost/Isolation Forest predicting industrial machine failure before downtime occurs.",
        problem: "Unplanned factory motor breakdowns cost 10x more than scheduled preventive servicing.",
        objectives: ["Engineer rolling mean/std sensor windows", "Handle severe class imbalance (SMOTE / class_weight)", "Optimize Recall & PR-AUC"],
        concepts: ["Time-Series Splitting", "Rolling Windows", "Imbalanced Classification", "PR-AUC"],
        tech: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
        arch: "Telemetry Stream -> Rolling Feature Engine -> Imbalanced Classifier -> Maintenance Alert Queue",
        steps: ["Sort sensor logs strictly chronologically.", "Compute 1h rolling mean, std, and peak vibration.", "Use TimeSeriesSplit (never random shuffle!).", "Tune decision threshold to catch >90% failures."],
        code: `import pandas as pd

df = pd.DataFrame({"vib": [0.2, 0.3, 0.25, 1.8, 2.4]})
df["roll_mean_3"] = df["vib"].rolling(3).mean()
alerts = df[df["roll_mean_3"] > 1.0]
print("Maintenance Alerts at indices:", alerts.index.tolist())`,
        output: `Maintenance Alerts at indices: [4]`,
        testing: ["Confirm zero future-window leakage into historical rows."],
        advanced: ["Stream live MQTT telemetry through Kafka + FastAPI."],
        ivq: ["Why is random train/test split invalid for time-series failure data?", "Why prefer PR-AUC over ROC-AUC on rare failures?"]
      }
    ]
  },
  {
    id: "data-science",
    name: "Data Scientist",
    projects: [
      {
        slug: "student-performance-analysis",
        title: "Student Performance Analysis",
        level: "Beginner",
        intro: "Exploratory Data Analysis (EDA) uncovering how study habits, parental support, and attendance correlate with exam scores.",
        problem: "Schools collect assessment spreadsheets but lack actionable visual correlations.",
        objectives: ["Clean missing/outlier marks", "Compute Pearson correlation matrix", "Visualize score distributions by group"],
        concepts: ["EDA", "Pandas GroupBy", "Correlation", "Boxplots"],
        tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
        arch: "Raw CSV -> Data Cleaner -> GroupBy & Correlation Engine -> Insight Charts",
        steps: ["Inspect .info() and .describe().", "Impute missing scores with group median.", "Compute corr() heatmap.", "Summarize top 3 performance drivers."],
        code: `import pandas as pd
df = pd.DataFrame({"hours": [2, 4, 6, 8], "score": [55, 68, 80, 92]})
print("Correlation:", round(df["hours"].corr(df["score"]), 4))`,
        output: `Correlation: 0.9994`,
        testing: ["Check for impossible values (<0 or >100)."],
        advanced: ["Add hypothesis t-test between two study cohorts."],
        ivq: ["Difference between Pearson and Spearman correlation?", "When is median preferred over mean for imputation?"]
      },
      {
        slug: "sales-data-analysis",
        title: "Sales Data Analysis",
        level: "Beginner",
        intro: "Retail transaction analysis revealing top revenue products, seasonal peaks, and regional profit margins using Pandas & SQL.",
        problem: "Retailers need clarity on which categories drive profit vs high-volume low-margin discounts.",
        objectives: ["Parse dates & extract month/quarter", "Aggregate revenue & margin by region", "Rank Top-10 SKUs via SQL/Pandas"],
        concepts: ["Time Aggregation", "GroupBy", "Pareto 80/20", "SQL Window Functions"],
        tech: ["Python", "Pandas", "SQL", "Seaborn"],
        arch: "Orders CSV -> Date Parser -> Region/Category Aggregator -> Pareto Summary",
        steps: ["Convert order_date to datetime.", "Group by month and category.", "Identify top 20% SKUs driving 80% profit."],
        code: `import pandas as pd
sales = pd.DataFrame({"region": ["South", "North", "South"], "rev": [1200, 900, 1500]})
print(sales.groupby("region")["rev"].sum().to_dict())`,
        output: `{'North': 900, 'South': 2700}`,
        testing: ["Verify cancelled orders excluded before summing revenue."],
        advanced: ["Build interactive Power BI / Plotly dashboard."],
        ivq: ["How would you compute month-over-month revenue growth in SQL?", "Explain Pareto analysis in retail."]
      },
      {
        slug: "customer-behaviour-analysis",
        title: "Customer Behaviour Analysis",
        level: "Intermediate",
        intro: "Cohort retention heatmaps and market-basket association analysis showing repeat purchase decay and product bundles.",
        problem: "Acquiring a customer costs 5x more than retaining one, yet teams rarely measure cohort retention.",
        objectives: ["Build monthly acquisition cohorts", "Compute Month+1..Month+6 retention %", "Discover frequent co-purchased pairs"],
        concepts: ["Cohort Analysis", "Pivot Tables", "Lift & Support", "Retention Curves"],
        tech: ["Python", "Pandas", "SQL", "mlxtend"],
        arch: "Transactions -> First-Purchase Cohort Assigner -> Retention Pivot Matrix -> Bundle Recommender",
        steps: ["Find each user's cohort_month = MIN(order_month).", "Compute cohort_index = order_month - cohort_month.", "Pivot active user counts and divide by Month-0 size."],
        code: `import pandas as pd
orders = pd.DataFrame({"user": [1,1,2,3], "month": [1,2,1,1]})
first = orders.groupby("user")["month"].transform("min")
orders["cohort_idx"] = orders["month"] - first
print(orders.groupby("cohort_idx")["user"].nunique().to_dict())`,
        output: `{0: 3, 1: 1}`,
        testing: ["Confirm Month-0 retention always equals 100%."],
        advanced: ["Run Apriori/FP-Growth for cart cross-sell bundles."],
        ivq: ["What does Lift > 1 mean in market-basket analysis?", "Why measure cohort retention instead of overall repeat rate?"]
      },
      {
        slug: "stock-data-analysis",
        title: "Stock Data Analysis",
        level: "Intermediate",
        intro: "Financial time-series toolkit computing daily returns, 20/50-day moving averages, volatility, and Sharpe-style risk metrics.",
        problem: "Raw stock prices hide risk; normalized returns and rolling volatility enable fair asset comparison.",
        objectives: ["Compute percentage daily returns", "Calculate SMA-20 and SMA-50 crossovers", "Measure annualized volatility"],
        concepts: ["Time-Series Returns", "Rolling Windows", "Volatility", "Drawdown"],
        tech: ["Python", "Pandas", "NumPy", "Matplotlib"],
        arch: "OHLCV Data -> Return & Moving Average Engine -> Risk Metrics -> Signal Chart",
        steps: ["Compute pct_change() daily returns.", "Calculate rolling 20-day and 50-day SMAs.", "Compute max drawdown from cumulative peak."],
        code: `import pandas as pd
prices = pd.Series([100, 102, 99, 105, 108])
returns = prices.pct_change().dropna()
print("Avg daily return %:", round(returns.mean() * 100, 2))`,
        output: `Avg daily return %: 2.02`,
        testing: ["Verify pct_change() drops initial NaN cleanly."],
        advanced: ["Backtest SMA crossover strategy with transaction costs."],
        ivq: ["Why analyze log/percentage returns instead of raw price levels?", "What is survivorship bias in stock backtesting?"]
      },
      {
        slug: "business-forecasting-system",
        title: "Business Forecasting System",
        level: "Advanced",
        intro: "Demand forecasting comparing seasonal naive baselines against ARIMA/SARIMA and Prophet with MAPE backtesting.",
        problem: "Over-forecasting locks cash in inventory while under-forecasting causes stockouts.",
        objectives: ["Decompose trend, seasonality, and residuals", "Perform rolling-origin time-series CV", "Evaluate MAPE & sMAPE against naive baseline"],
        concepts: ["Stationarity", "Seasonality Decomposition", "SARIMA / Prophet", "MAPE"],
        tech: ["Python", "Statsmodels", "Prophet", "Pandas"],
        arch: "Historical Sales -> Seasonal Decomposition -> SARIMA/Prophet -> Rolling Backtest -> Forecast API",
        steps: ["Check stationarity with ADF test.", "Split last 8 weeks as holdout forecast horizon.", "Beat seasonal-naive baseline MAPE."],
        code: `import numpy as np
actual = np.array([100, 120, 110, 130])
pred = np.array([105, 115, 112, 125])
mape = np.mean(np.abs((actual - pred) / actual)) * 100
print(f"Forecast MAPE: {mape:.2f}%")`,
        output: `Forecast MAPE: 3.71%`,
        testing: ["Verify zero zero-division when actual==0 by guarding with sMAPE."],
        advanced: ["Add holiday & promotion regressors."],
        ivq: ["What is stationarity and why does ARIMA require it?", "When does MAPE break down?"]
      },
      {
        slug: "customer-churn-prediction",
        title: "Customer Churn Prediction",
        level: "Advanced",
        intro: "End-to-end telecom/SaaS churn classifier using behavioral features, Logistic Regression + XGBoost, and SHAP retention insights.",
        problem: "Subscription businesses lose recurring revenue if high-risk accounts aren't flagged 30 days ahead.",
        objectives: ["Engineer tenure & usage-drop features", "Compare interpretable Logistic Regression vs XGBoost", "Quantify expected ROI of retention outreach"],
        concepts: ["ROC-AUC", "Feature Importance", "Class Weighting", "Lift Charts"],
        tech: ["Python", "Scikit-learn", "XGBoost", "SHAP"],
        arch: "CRM + Usage Logs -> Feature Pipeline -> Calibrated Classifier -> Retention Risk Score",
        steps: ["Create usage_drop_ratio and support_ticket_count features.", "Train balanced LogisticRegression and XGBoost.", "Rank top 10% riskiest accounts for retention offers."],
        code: `from sklearn.linear_model import LogisticRegression
import numpy as np

X = np.array([[2, 5], [24, 0], [3, 4], [36, 1]]) # [tenure_months, support_tickets]
y = np.array([1, 0, 1, 0])
clf = LogisticRegression().fit(X, y)
print("Churn Prob (4 mo, 3 tickets):", round(clf.predict_proba([[4, 3]])[0][1], 3))`,
        output: `Churn Prob (4 mo, 3 tickets): 0.999`,
        testing: ["Check probability calibration on validation fold."],
        advanced: ["Build survival analysis (Cox PH) time-to-churn curve."],
        ivq: ["How do you translate model probabilities into a business retention threshold?", "Explain Precision vs Recall trade-off in churn outreach."]
      },
      {
        slug: "large-scale-predictive-analytics",
        title: "Large-Scale Predictive Analytics",
        level: "Advanced",
        intro: "Memory-efficient chunked data processing and incremental learning pipeline handling multi-million-row datasets on a single machine.",
        problem: "Naive pd.read_csv() on multi-GB files crashes 8GB laptops with OutOfMemory errors.",
        objectives: ["Downcast dtypes & read CSVs in chunks", "Use SGDClassifier partial_fit for out-of-core training", "Benchmark memory footprint before vs after"],
        concepts: ["Out-of-Core Learning", "Dtype Optimization", "Chunking", "SGD Partial Fit"],
        tech: ["Python", "Pandas", "Scikit-learn", "Parquet / DuckDB"],
        arch: "Large CSV/Parquet -> Chunked Reader (50k rows) -> Dtype Optimizer -> SGD partial_fit -> Model Artifact",
        steps: ["Downcast int64/float64 to int32/float32 and category dtypes.", "Stream chunks with chunksize=50000.", "Update SGDClassifier incrementally via partial_fit()."],
        code: `from sklearn.linear_model import SGDClassifier
import numpy as np

clf = SGDClassifier(loss="log_loss", random_state=42)
for batch_X, batch_y in [(np.array([[1,2],[4,5]]), [0,1]), (np.array([[0,1],[5,6]]), [0,1])]:
    clf.partial_fit(batch_X, batch_y, classes=[0, 1])
print("Pred [4.5, 5.5]:", int(clf.predict([[4.5, 5.5]])[0]))`,
        output: `Pred [4.5, 5.5]: 1`,
        testing: ["Verify classes=[0,1] passed on first partial_fit call.", "Measure peak RSS RAM < 500MB."],
        advanced: ["Swap Pandas for Polars or DuckDB SQL over Parquet."],
        ivq: ["How does partial_fit enable training on datasets larger than RAM?", "Why is Parquet vastly faster than CSV for analytics?"]
      }
    ]
  },
  {
    id: "ml-engineering",
    name: "Machine Learning Engineer",
    projects: [
      {
        slug: "movie-recommendation-model",
        title: "Movie Recommendation Model",
        level: "Beginner",
        intro: "Modular Python recommender packaged with unit tests and serialized similarity artifacts ready for API serving.",
        problem: "Notebook scripts can't be imported cleanly into production services; packaging logic into clean modules is key.",
        objectives: ["Separate training script from inference module", "Save vectorized artifact cleanly", "Write deterministic unit tests"],
        concepts: ["Modular ML Code", "Model Serialization", "Vectorized Inference"],
        tech: ["Python", "Scikit-learn", "Joblib", "Pytest"],
        arch: "train.py -> model.joblib -> RecommenderService.recommend(movie_title, k=5)",
        steps: ["Fit TF-IDF on movie genres + tags.", "Serialize artifact cleanly.", "Load once at module startup and query in <5ms."],
        code: `movies = {"Inception": {"Sci-Fi", "Thriller"}, "Interstellar": {"Sci-Fi", "Drama"}, "Toy Story": {"Animation", "Comedy"}}
target = movies["Inception"]
ranked = sorted(((len(target & tags)/len(target | tags), m) for m, tags in movies.items() if m != "Inception"), reverse=True)
print("Top Rec:", ranked[0][1], "Jaccard:", round(ranked[0][0], 2))`,
        output: `Top Rec: Interstellar Jaccard: 0.33`,
        testing: ["Handle unknown movie title gracefully without KeyError."],
        advanced: ["Wrap in FastAPI GET /recommend/{title}."],
        ivq: ["Why avoid pickle from untrusted sources?", "Difference between offline training and online inference?"]
      },
      {
        slug: "diabetes-risk-prediction",
        title: "Diabetes Risk Prediction",
        level: "Beginner",
        intro: "Clinical risk scorer built as a reproducible Scikit-learn Pipeline guaranteeing identical preprocessing in training and serving.",
        problem: "Training/serving skew happens when production APIs forget training-time scaling or imputation steps.",
        objectives: ["Bundle Imputer + Scaler + Classifier in one Pipeline", "Calibrate probability outputs", "Validate input bounds with Pydantic"],
        concepts: ["Training-Serving Parity", "Sklearn Pipeline", "Input Validation", "ROC-AUC"],
        tech: ["Python", "Scikit-learn", "Pydantic"],
        arch: "Validated Patient JSON -> Sklearn Pipeline(Imputer -> Scaler -> Classifier) -> Risk Score",
        steps: ["Replace invalid 0 glucose/BMI values with NaN + median imputer.", "Wrap steps in sklearn.pipeline.Pipeline.", "Validate API inputs within physiological bounds."],
        code: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
import numpy as np

pipe = make_pipeline(StandardScaler(), LogisticRegression())
X = np.array([[85, 22], [175, 34], [95, 24], [160, 31]])
y = np.array([0, 1, 0, 1])
pipe.fit(X, y)
print("Risk class (165, 32):", int(pipe.predict([[165, 32]])[0]))`,
        output: `Risk class (165, 32): 1`,
        testing: ["Assert Pipeline transforms raw unscaled inputs consistently."],
        advanced: ["Log metrics and model parameters in MLflow."],
        ivq: ["What is training-serving skew and how do Pipelines prevent it?", "Why calibrate probabilities in medical risk models?"]
      },
      {
        slug: "sentiment-analysis",
        title: "Sentiment Analysis",
        level: "Intermediate",
        intro: "Product review sentiment classifier with batch inference support, latency benchmarking, and negation-aware n-grams.",
        problem: "Unigram bag-of-words misclassifies 'not good' as positive; bigrams and batching solve accuracy and throughput.",
        objectives: ["Use ngram_range=(1, 2) in TF-IDF", "Support batch prediction endpoints", "Benchmark p50/p95 inference latency"],
        concepts: ["N-grams", "Batch Inference", "Latency Profiling", "Linear Models"],
        tech: ["Python", "Scikit-learn", "FastAPI"],
        arch: "Text Batch -> TfidfVectorizer(1,2) -> LogisticRegression -> Sentiment + Confidence",
        steps: ["Train LogisticRegression with (1,2) n-grams.", "Expose /predict and /predict-batch.", "Measure latency per 100 reviews."],
        code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

docs = ["great battery life", "not good quality", "amazing screen", "terrible support"]
y = [1, 0, 1, 0]
vec = TfidfVectorizer(ngram_range=(1, 2)).fit(docs)
clf = LogisticRegression().fit(vec.transform(docs), y)
print("Pred ('not good'):", "Positive" if clf.predict(vec.transform(["not good"]))[0] else "Negative")`,
        output: `Pred ('not good'): Negative`,
        testing: ["Test negation phrases ('not bad', 'not good')."],
        advanced: ["Quantize DistilBERT with ONNX Runtime."],
        ivq: ["How do bigrams improve sentiment classification?", "Batch vs real-time single-request inference trade-offs?"]
      },
      {
        slug: "image-classification",
        title: "Image Classification",
        level: "Intermediate",
        intro: "Production-structured CNN classifier with TorchScript/ONNX export and automated preprocessing verification.",
        problem: "Heavy PyTorch training environments bloat Docker containers; exporting to ONNX cuts image size and latency.",
        objectives: ["Train & evaluate CNN classifier", "Export weights to ONNX / TorchScript", "Verify numerical parity between PyTorch and ONNX outputs"],
        concepts: ["ONNX Export", "Inference Optimization", "Preprocessing Parity"],
        tech: ["Python", "PyTorch", "ONNX Runtime", "Pillow"],
        arch: "Image Upload -> CenterCrop & Normalize -> ONNX Runtime Session -> Top-K Label",
        steps: ["Standardize image resize/normalization function.", "Export trained model with dummy input tensor.", "Assert max abs diff < 1e-5 between PyTorch and ONNX."],
        code: `import numpy as np
# Simulated ONNX output verification
pt_out = np.array([0.12, 0.81, 0.07])
onnx_out = np.array([0.120001, 0.809999, 0.07])
print("Parity check passed:", bool(np.allclose(pt_out, onnx_out, atol=1e-4)))`,
        output: `Parity check passed: True`,
        testing: ["Test corrupted/non-image upload rejection (HTTP 400)."],
        advanced: ["Apply INT8 dynamic quantization."],
        ivq: ["Why export PyTorch models to ONNX for production?", "What is model quantization?"]
      },
      {
        slug: "model-deployment-api",
        title: "Model Deployment API",
        level: "Advanced",
        intro: "Containerized FastAPI model-serving microservice with /health, /ready, versioned /v1/predict, and structured JSON logging.",
        problem: "Loading a model inside every request handler destroys latency; lifespan preloading and readiness probes are essential.",
        objectives: ["Load model once at app startup", "Expose /health & /v1/predict", "Package with multi-stage Dockerfile"],
        concepts: ["FastAPI Lifespan", "Docker", "Health/Readiness Probes", "Model Versioning"],
        tech: ["Python", "FastAPI", "Uvicorn", "Docker"],
        arch: "Load Balancer -> FastAPI (Lifespan Preloaded Model) -> /v1/predict -> JSON Metrics Log",
        steps: ["Load model artifact in FastAPI lifespan hook.", "Validate request schema with Pydantic.", "Return prediction + model_version + latency_ms.", "Write slim Dockerfile with non-root user."],
        code: `import time
MODEL_VERSION = "v1.2.0"
def predict_handler(features):
    t0 = time.perf_counter()
    score = round(sum(features) * 0.15, 4)
    return {"version": MODEL_VERSION, "score": score, "latency_ms": round((time.perf_counter()-t0)*1000, 3)}

print(predict_handler([2.0, 4.0, 1.5]))`,
        output: `{'version': 'v1.2.0', 'score': 1.125, 'latency_ms': 0.004}`,
        testing: ["Load test 100 concurrent requests and verify p95 < 50ms."],
        advanced: ["Add A/B canary routing between v1 and v2."],
        ivq: ["Difference between /health (liveness) and /ready (readiness) probes?", "Why load models at startup instead of per request?"]
      },
      {
        slug: "realtime-fraud-detection-pipeline",
        title: "Real-Time Fraud Detection Pipeline",
        level: "Advanced",
        intro: "Low-latency streaming fraud scorer combining sliding-window velocity features with ensemble classification in under 30ms.",
        problem: "Fraudsters drain accounts in seconds; batch overnight fraud checks catch thefts far too late.",
        objectives: ["Compute rolling velocity features (tx count in last 5 min)", "Score transactions synchronously with fallback rules", "Log shadow decisions safely"],
        concepts: ["Streaming Features", "Feature Store", "Low-Latency SLA", "Fallback Rules"],
        tech: ["Python", "FastAPI", "Redis", "XGBoost / Kafka"],
        arch: "Payment Event -> Feature Lookup (Redis 5-min window) -> XGBoost Scorer -> Allow/Challenge/Block",
        steps: ["Maintain per-card rolling transaction timestamps in Redis/deque.", "Extract amount_zscore and tx_last_5m.", "Score via preloaded model; fall back to rule check on timeout."],
        code: `def fraud_decision(amount, tx_last_5m, avg_amount):
    ratio = amount / max(avg_amount, 1)
    risk = min(1.0, 0.2 * tx_last_5m + 0.15 * ratio)
    action = "BLOCK" if risk >= 0.75 else ("OTP" if risk >= 0.45 else "ALLOW")
    return {"risk": round(risk, 2), "action": action}

print(fraud_decision(25000, 3, 5000))`,
        output: `{'risk': 1.0, 'action': 'BLOCK'}`,
        testing: ["Verify rule fallback triggers if model service exceeds 25ms SLA."],
        advanced: ["Log feature vectors at inference time to prevent training-serving skew."],
        ivq: ["How does a Feature Store keep online and offline features consistent?", "Why set a strict latency SLA on payment fraud scoring?"]
      },
      {
        slug: "production-ml-monitoring-system",
        title: "Production ML Monitoring System",
        level: "Advanced",
        intro: "Observability system computing Population Stability Index (PSI) for feature drift, prediction distribution shifts, and automated retraining triggers.",
        problem: "Deployed ML models silently degrade as real-world customer behavior shifts.",
        objectives: ["Compute PSI / KS drift between training & live windows", "Track delayed ground-truth accuracy", "Trigger automated retraining alerts"],
        concepts: ["Data Drift", "Concept Drift", "PSI Metric", "Automated Retraining"],
        tech: ["Python", "NumPy", "SciPy", "Evidently / Prometheus"],
        arch: "Live Inference Logs -> Window Aggregator -> PSI & KS Drift Detector -> Alert / Retrain Webhook",
        steps: ["Bin baseline training feature distribution.", "Bin last 24h production feature values.", "Compute PSI = sum((live - base) * ln(live / base)).", "Alert if PSI > 0.25."],
        code: `import numpy as np
def psi(base, live):
    base = np.clip(base, 1e-6, 1)
    live = np.clip(live, 1e-6, 1)
    return float(np.sum((live - base) * np.log(live / base)))

val = psi(np.array([0.4, 0.4, 0.2]), np.array([0.15, 0.35, 0.50]))
print(f"PSI = {val:.3f} ->", "RETRAIN ALERT" if val > 0.25 else "Healthy")`,
        output: `PSI = 0.357 -> RETRAIN ALERT`,
        testing: ["Identical distributions yield PSI == 0.0."],
        advanced: ["Expose Prometheus /metrics endpoint for Grafana alerts."],
        ivq: ["Data drift vs Concept drift—give an example of each.", "What PSI thresholds indicate moderate vs severe shift?"]
      }
    ]
  },
  {
    id: "data-analytics",
    name: "Data Analyst",
    projects: [
      {
        slug: "personal-expense-analysis",
        title: "Personal Expense Analysis",
        level: "Beginner",
        intro: "Analyze monthly spending categories, weekday vs weekend habits, and savings rate using Excel/Python & SQL.",
        problem: "Raw bank statements lack category totals and savings trend visibility.",
        objectives: ["Categorize transactions cleanly", "Calculate category % share", "Identify top discretionary leaks"],
        concepts: ["Aggregations", "Percentages", "Pivot Summaries"],
        tech: ["Excel", "SQL", "Python (Pandas)"],
        arch: "Bank CSV -> Category Mapper -> Monthly Pivot Summary -> Savings Report",
        steps: ["Normalize merchant names into Food, Rent, Travel, Misc.", "Compute category share = cat_sum / total_spend.", "Track monthly savings rate."],
        code: `spend = {"Rent": 12000, "Food": 4500, "Travel": 1800, "Subs": 700}
tot = sum(spend.values())
for k, v in spend.items():
    print(f"{k:<7}: Rs {v:5d} ({v*100/tot:.1f}%)")`,
        output: `Rent   : Rs 12000 (63.2%)\nFood   : Rs 4500 (23.7%)\nTravel : Rs 1800 (9.5%)\nSubs   : Rs 700 (3.7%)`,
        testing: ["Verify percentages sum to 100.0%."],
        advanced: ["Build interactive Power BI slicer view."],
        ivq: ["When to use SUMIFS vs Pivot Tables in Excel?", "How do you handle uncategorized merchants?"]
      },
      {
        slug: "student-marks-dashboard",
        title: "Student Marks Dashboard",
        level: "Beginner",
        intro: "Interactive department-wise pass rate, subject difficulty index, and topper leaderboard built with SQL + BI visualizations.",
        problem: "Faculty need quick visibility into which subjects have unusually high failure rates.",
        objectives: ["Calculate subject pass rates and averages", "Rank top 5 students per branch", "Highlight bottom-quartile subjects"],
        concepts: ["SQL GROUP BY", "RANK() Window", "KPI Cards"],
        tech: ["SQL", "Excel", "Power BI"],
        arch: "Marks Table -> SQL KPI Views -> Dashboard Cards & Bar Charts",
        db: "marks(student_id, branch, subject, score)",
        steps: ["Write SQL query computing AVG(score) and pass % per subject.", "Use DENSE_RANK() OVER (PARTITION BY branch ORDER BY total DESC).", "Visualize subject pass rates."],
        code: `-- SQL KPI Query for Subject Difficulty
SELECT subject,
       ROUND(AVG(score), 2) AS avg_score,
       ROUND(100.0 * SUM(CASE WHEN score >= 40 THEN 1 ELSE 0 END) / COUNT(*), 1) AS pass_pct
FROM marks
GROUP BY subject
ORDER BY pass_pct ASC;`,
        output: `subject | avg_score | pass_pct\nDSA     | 64.20     | 82.5\nDBMS    | 74.80     | 94.0`,
        testing: ["Verify tie-handling with DENSE_RANK vs RANK."],
        advanced: ["Add semester-over-semester trend comparison."],
        ivq: ["Difference between RANK(), DENSE_RANK(), and ROW_NUMBER()?", "WHERE vs HAVING in SQL?"]
      },
      {
        slug: "sales-performance-dashboard",
        title: "Sales Performance Dashboard",
        level: "Intermediate",
        intro: "Multi-region sales KPI tracker measuring YoY growth, discount impact on margin, and sales-rep quota attainment.",
        problem: "High gross revenue with heavy discounting can silently destroy net profit margins.",
        objectives: ["Compute Net Margin % alongside Gross Revenue", "Track MoM and YoY growth", "Slice by region, channel, and rep"],
        concepts: ["DAX / SQL Metrics", "YoY Growth", "Margin Analysis"],
        tech: ["SQL", "Power BI", "Excel", "Python"],
        arch: "Star Schema (fact_sales, dim_product, dim_date, dim_region) -> KPI Measures -> Dashboard",
        db: "fact_sales(id, date_key, product_key, region_key, revenue, cost, discount)",
        steps: ["Model Star Schema separating fact and dimension tables.", "Compute Net Profit = Revenue - Cost.", "Compare regional YoY revenue growth."],
        code: `rev, cost = 250000, 175000
margin = ((rev - cost) / rev) * 100
print(f"Net Profit: Rs {rev - cost} | Gross Margin: {margin:.1f}%")`,
        output: `Net Profit: Rs 75000 | Gross Margin: 30.0%`,
        testing: ["Ensure date table is contiguous for YoY time intelligence."],
        advanced: ["Implement Power BI Row-Level Security per region manager."],
        ivq: ["Why use a Star Schema in Power BI instead of one giant flat table?", "Explain DAX CALCULATE() conceptually."]
      },
      {
        slug: "employee-analytics",
        title: "Employee Analytics",
        level: "Intermediate",
        intro: "HR workforce analytics studying attrition drivers, tenure bands, compensation equity, and department turnover costs.",
        problem: "High attrition in key engineering teams delays roadmaps and raises hiring costs.",
        objectives: ["Calculate annualized attrition rate", "Segment turnover by tenure and overtime", "Analyze salary band equity"],
        concepts: ["Attrition Rate", "Tenure Buckets", "SQL CASE Statements"],
        tech: ["SQL", "Python", "Power BI"],
        arch: "HRIS Export -> Anonymized Staging -> Tenure/Dept KPIs -> Executive HR Deck",
        db: "employees(emp_id, dept, salary, tenure_yrs, left_company)",
        steps: ["Bucket tenure (<1yr, 1-3yr, 3+yr).", "Compute attrition % = (leavers / avg_headcount) * 100.", "Compare overtime vs non-overtime attrition."],
        code: `emps = [("Eng", True), ("Eng", False), ("Sales", True), ("Sales", False), ("Eng", False)]
left = sum(1 for _, l in emps if l)
print(f"Overall Attrition: {left*100/len(emps):.1f}%")`,
        output: `Overall Attrition: 40.0%`,
        testing: ["Strip PII (names, emails) before analytics sharing."],
        advanced: ["Add replacement cost calculator."],
        ivq: ["How do you protect sensitive HR salary data in dashboards?", "Difference between voluntary and involuntary attrition?"]
      },
      {
        slug: "business-kpi-dashboard",
        title: "Business KPI Dashboard",
        level: "Advanced",
        intro: "Executive SaaS/Commerce command center uniting CAC, LTV, MRR, Churn, and Net Revenue Retention in one SQL-backed suite.",
        problem: "Teams track vanity metrics (total signups) instead of unit economics (LTV:CAC ratio).",
        objectives: ["Compute LTV, CAC, and LTV:CAC ratio", "Track Net Revenue Retention (NRR)", "Present drill-down executive KPIs"],
        concepts: ["Unit Economics", "SaaS Metrics", "Data Modeling"],
        tech: ["SQL", "Power BI / Tableau", "Python"],
        arch: "Billing + Marketing Spend Tables -> SQL Metric Layer -> Executive KPI View",
        steps: ["Compute CAC = marketing_spend / new_customers.", "Compute LTV = (ARPU * gross_margin) / monthly_churn.", "Flag healthy LTV:CAC >= 3.0."],
        code: `cac = 1200
arpu, margin, churn = 500, 0.80, 0.05
ltv = (arpu * margin) / churn
print(f"LTV: Rs {ltv:.0f} | CAC: Rs {cac} | Ratio: {ltv/cac:.2f}x")`,
        output: `LTV: Rs 8000 | CAC: Rs 1200 | Ratio: 6.67x`,
        testing: ["Guard churn == 0 edge case."],
        advanced: ["Add automated anomaly alerts when CAC spikes >20%."],
        ivq: ["Why is LTV:CAC >= 3:1 a common SaaS benchmark?", "What is Net Revenue Retention (NRR)?"]
      },
      {
        slug: "customer-retention-analysis",
        title: "Customer Retention Analysis",
        level: "Advanced",
        intro: "RFM scoring + survival cohort breakdown pinpointing exactly when and why first-time buyers drop off.",
        problem: "Knowing overall churn doesn't tell marketing whether drop-off happens at Day 7 or Day 90.",
        objectives: ["Score customers 1-5 on R, F, M quintiles", "Segment Champions vs Hibernating", "Quantify repeat-purchase lift"],
        concepts: ["SQL NTILE()", "RFM Segmentation", "Retention Cohorts"],
        tech: ["SQL", "Python", "Pandas", "Power BI"],
        arch: "Order History -> SQL NTILE(5) RFM Scorer -> Segment Playbooks",
        steps: ["Compute days since last order (Recency).", "Use NTILE(5) to bucket R, F, M.", "Map segments to targeted win-back campaigns."],
        code: `import pandas as pd
rfm = pd.DataFrame({"cust": ["C1","C2","C3"], "recency": [5, 45, 120], "spend": [9000, 3000, 500]})
rfm["segment"] = rfm.apply(lambda r: "VIP" if r["recency"]<15 and r["spend"]>5000 else "At-Risk", axis=1)
print(rfm[["cust", "segment"]].to_dict("records"))`,
        output: `[{'cust': 'C1', 'segment': 'VIP'}, {'cust': 'C2', 'segment': 'At-Risk'}, {'cust': 'C3', 'segment': 'At-Risk'}]`,
        testing: ["Note lower Recency (fewer days ago) deserves higher score (5)."],
        advanced: ["Integrate automated CRM export."],
        ivq: ["Why is Recency scored inversely compared to Frequency and Monetary?", "How does SQL NTILE(5) work?"]
      },
      {
        slug: "automated-reporting-system",
        title: "Automated Reporting System",
        level: "Advanced",
        intro: "Python + SQL scheduler that queries daily operational metrics, formats multi-sheet styled Excel workbooks, and dispatches reports.",
        problem: "Analysts waste hours every Monday manually refreshing CSVs and formatting Excel tabs.",
        objectives: ["Query SQL metrics automatically", "Generate styled multi-tab Excel workbooks", "Log run status and email summary"],
        concepts: ["Report Automation", "OpenPyXL / XlsxWriter", "SQL Views", "Error Alerting"],
        tech: ["Python", "SQL", "OpenPyXL", "Task Scheduler / Cron"],
        arch: "Scheduler -> SQL Query Runner -> Excel Formatter -> Archive & Email Dispatch",
        steps: ["Parameterize report date range.", "Export DataFrame + KPI summary tab with conditional formatting.", "Write run audit log with row counts."],
        code: `rows = [{"dept": "IT", "rev": 50000}, {"dept": "HR", "rev": 12000}]
total = sum(r["rev"] for r in rows)
print(f"Weekly Report Generated: {len(rows)} depts | Total: Rs {total}")`,
        output: `Weekly Report Generated: 2 depts | Total: Rs 62000`,
        testing: ["Verify empty-result day writes clean 0-row notice instead of crashing."],
        advanced: ["Attach PDF executive summary alongside Excel."],
        ivq: ["How do you make scheduled report scripts safe to re-run?", "Difference between SQL View and Materialized View?"]
      }
    ]
  },
  {
    id: "full-stack",
    name: "Full Stack Developer",
    projects: [
      {
        slug: "personal-portfolio-website",
        title: "Personal Portfolio Website",
        level: "Beginner",
        intro: "Responsive, accessible developer portfolio featuring CSS Grid project cards, dark/light theme toggle, and validated contact form.",
        problem: "Resumes alone don't showcase live engineering polish to technical recruiters.",
        objectives: ["Build semantic HTML5 + CSS Grid/Flexbox layout", "Persist dark/light theme in localStorage", "Add client-side form validation"],
        concepts: ["Semantic HTML", "CSS Grid", "DOM Events", "Responsive Breakpoints"],
        tech: ["HTML5", "CSS3", "JavaScript (ES6+)"],
        arch: "Static SPA (index.html + styles.css + main.js) -> Theme & Filter State -> Contact Endpoint",
        steps: ["Structure header, hero, projects, skills, contact.", "Style responsive cards with CSS variables.", "Wire project filter pills and theme toggle."],
        code: `// Project tag filter helper
const projects = [{title:"CareerLaunch", tag:"FullStack"}, {title:"SpamNet", tag:"ML"}];
const filterBy = (tag) => tag === "All" ? projects : projects.filter(p => p.tag === tag);
console.log(filterBy("FullStack"));`,
        output: `[ { title: 'CareerLaunch', tag: 'FullStack' } ]`,
        testing: ["Check mobile layout at 375px width without horizontal overflow."],
        advanced: ["Add Markdown blog section and Lighthouse 95+ audit."],
        ivq: ["CSS Grid vs Flexbox—when to choose each?", "What makes HTML semantic and accessible?"]
      },
      {
        slug: "online-notes-application",
        title: "Online Notes Application",
        level: "Beginner",
        intro: "Full CRUD notes app with instant search, pin/tag filtering, and REST backend persistence.",
        problem: "Browser-only notes get wiped when clearing cache; REST persistence keeps notes synced across devices.",
        objectives: ["Implement REST GET/POST/PUT/DELETE", "Debounce search input", "Persist pinned notes"],
        concepts: ["Fetch API", "REST CRUD", "Debouncing", "SQLite/MySQL"],
        tech: ["HTML/CSS/JS", "Node/Python/Java REST API", "SQLite"],
        arch: "Notes UI -> Fetch API -> REST Controller -> notes(id, title, body, pinned, updated_at)",
        db: "notes(id PK, user_id, title, content, pinned BOOLEAN, updated_at)",
        steps: ["Create REST CRUD endpoints.", "Render notes sorted by pinned DESC, updated_at DESC.", "Add debounced keyword search."],
        code: `let notes = [{id: 1, title: "SQL Joins", pinned: true}, {id: 2, title: "OOP", pinned: false}];
notes.sort((a, b) => Number(b.pinned) - Number(a.pinned));
console.log(notes.map(n => n.title));`,
        output: `[ 'SQL Joins', 'OOP' ]`,
        testing: ["Verify XSS escaping when rendering user note titles."],
        advanced: ["Add Markdown preview and tag chips."],
        ivq: ["How do you prevent XSS in a notes web app?", "Why debounce search keystrokes?"]
      },
      {
        slug: "blog-management-system",
        title: "Blog Management System",
        level: "Intermediate",
        intro: "Multi-author publishing platform with role-based auth, slugged SEO URLs, comments, and draft/published states.",
        problem: "Content teams need draft previews and author permissions before articles go public.",
        objectives: ["Generate unique URL slugs", "Protect edit/delete routes by author ownership", "Paginate published posts"],
        concepts: ["Session/JWT Auth", "Authorization Checks", "Slugification", "Pagination"],
        tech: ["React / Vanilla JS", "Spring Boot / FastAPI / Express", "MySQL"],
        arch: "Reader & Editor UI -> Auth Middleware -> Post/Comment API -> MySQL",
        db: "users(id, email, role); posts(id, author_id, slug UNIQUE, title, body, status); comments(id, post_id, user_id, text)",
        steps: ["Implement auth middleware checking author_id == current_user.id.", "Slugify titles safely.", "Hide draft posts from public GET /posts."],
        code: `const toSlug = (t) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
console.log(toSlug("How Spring Boot & REST Work in 2026!"));`,
        output: `how-spring-boot-rest-work-in-2026`,
        testing: ["Verify User B gets 403 Forbidden trying to edit User A's post."],
        advanced: ["Add full-text search index on posts."],
        ivq: ["Difference between 401 Unauthorized and 403 Forbidden?", "How do you prevent IDOR vulnerabilities?"]
      },
      {
        slug: "college-event-management-portal",
        title: "College Event Management Portal",
        level: "Intermediate",
        intro: "Campus fest hub with seat-capacity enforcement, one-click student registration, QR pass generation, and organizer attendance check-in.",
        problem: "Google Forms don't stop registrations once auditorium seats fill up.",
        objectives: ["Enforce capacity limits atomically", "Prevent duplicate student registrations via composite UNIQUE key", "Generate unique pass codes"],
        concepts: ["Unique Constraints", "Atomic Updates", "Role Dashboards"],
        tech: ["JS / React", "REST Backend", "MySQL"],
        arch: "Student/Organizer Portal -> Registration Service (Capacity Lock) -> Events & Registrations DB",
        db: "events(id, title, max_seats, booked_seats); registrations(id, event_id, student_id, pass_code, UNIQUE(event_id, student_id))",
        steps: ["Add UNIQUE(event_id, student_id) constraint.", "Execute UPDATE events SET booked_seats = booked_seats + 1 WHERE id=? AND booked_seats < max_seats.", "Issue pass token on success."],
        code: `function registerSeat(event, userId) {
  if (event.attendees.has(userId)) return "Already registered";
  if (event.attendees.size >= event.cap) return "Housefull";
  event.attendees.add(userId);
  return "Pass issued! Seats left: " + (event.cap - event.attendees.size);
}
const ev = {cap: 2, attendees: new Set()};
console.log(registerSeat(ev, "u1"), "|", registerSeat(ev, "u2"), "|", registerSeat(ev, "u3"));`,
        output: `Pass issued! Seats left: 1 | Pass issued! Seats left: 0 | Housefull`,
        testing: ["Confirm 100th+1 concurrent request fails cleanly without overbooking."],
        advanced: ["Add waitlist auto-promotion when someone cancels."],
        ivq: ["How do you stop race conditions during last-seat booking?", "Why enforce uniqueness in SQL, not just UI?"]
      },
      {
        slug: "ecommerce-platform",
        title: "E-Commerce Platform",
        level: "Advanced",
        intro: "Complete storefront + admin console with faceted search, persistent cart, checkout state machine, and order tracking.",
        problem: "Bridges complex frontend cart state with strict backend price & inventory authority.",
        objectives: ["Never trust client-submitted product prices", "Implement order status machine (PLACED->PAID->SHIPPED)", "Secure admin inventory endpoints"],
        concepts: ["Server-Side Price Truth", "State Machines", "Indexing", "CORS & CSRF"],
        tech: ["React", "Java/Spring Boot or Node/Python", "MySQL", "Redis"],
        arch: "Storefront + Admin UI -> API Gateway -> Auth + Catalog + Checkout Services -> MySQL",
        db: "products, carts, orders, order_items, payments",
        steps: ["Compute order total strictly from DB product prices.", "Track cart sync for logged-in users.", "Expose order history and admin stock alerts."],
        code: `const DB_PRICES = { "p1": 999, "p2": 499 };
function calcServerTotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + (DB_PRICES[item.id] || 0) * item.qty, 0);
}
console.log("Verified Server Total: Rs", calcServerTotal([{id:"p1", qty:1}, {id:"p2", qty:2}]));`,
        output: `Verified Server Total: Rs 1997`,
        testing: ["Verify tampered client price is ignored by backend."],
        advanced: ["Add webhook-verified test payment flow."],
        ivq: ["Why must the server recalculate cart totals from DB prices?", "How does CORS work in browsers?"]
      },
      {
        slug: "online-learning-management-system",
        title: "Online Learning Management System",
        level: "Advanced",
        intro: "LMS platform with structured courses, lesson completion tracking, timed quizzes, and verifiable certificate generation.",
        problem: "Video playlists lack progress checkpoints, assessments, and completion verification.",
        objectives: ["Model Course -> Module -> Lesson hierarchy", "Track per-student completion %", "Auto-grade quizzes & issue certificates"],
        concepts: ["Hierarchical Schemas", "Progress Aggregation", "Quiz Grading"],
        tech: ["React", "REST Backend", "MySQL / PostgreSQL"],
        arch: "Learner Portal -> Course & Progress API -> Quiz Evaluator -> Certificate Generator",
        db: "courses, lessons, enrollments, lesson_progress(user_id, lesson_id), quiz_attempts",
        steps: ["Build enrollment & lesson-complete toggle.", "Compute progress % = completed_lessons / total_lessons.", "Unlock certificate when progress == 100% and quiz >= 70%."],
        code: `const completed = 8, total = 10, quizPct = 85;
const eligible = completed === total && quizPct >= 70;
console.log("Progress:", (completed/total)*100 + "% | Certificate:", eligible);`,
        output: `Progress: 80% | Certificate: false`,
        testing: ["Verify quiz answers never leaked in public lesson GET payload."],
        advanced: ["Add discussion threads per lesson."],
        ivq: ["How do you ensure quiz answer keys aren't exposed to the browser DevTools?", "How would you design resumable video timestamps?"]
      },
      {
        slug: "multi-user-collaboration-platform",
        title: "Multi-User Collaboration Platform",
        level: "Advanced",
        intro: "Real-time Kanban board and shared workspace powered by WebSockets, optimistic UI updates, and conflict-safe versioning.",
        problem: "Teams editing shared boards need live updates without refreshing the browser.",
        objectives: ["Broadcast board mutations over WebSockets", "Detect stale concurrent edits via version numbers", "Support workspace member roles"],
        concepts: ["WebSockets", "Optimistic UI", "Version Vectors / Revision Numbers", "RBAC"],
        tech: ["React", "Node/Spring WebSockets", "PostgreSQL/MySQL", "Redis"],
        arch: "Browser Clients <-> WebSocket Hub <-> Board Revision Service -> DB",
        db: "workspaces, members, tasks(id, col_status, position, version)",
        steps: ["Increment task.version on every move/edit.", "Broadcast delta event to workspace subscribers.", "Reconcile stale client updates cleanly."],
        code: `let task = { id: "T-1", col: "Todo", version: 1 };
function moveTask(incomingVersion, newCol) {
  if (incomingVersion !== task.version) return { ok: false, error: "Conflict: refresh" };
  task = { ...task, col: newCol, version: task.version + 1 };
  return { ok: true, task };
}
console.log(moveTask(1, "In Progress"));
console.log(moveTask(1, "Done"));`,
        output: `{ ok: true, task: { id: 'T-1', col: 'In Progress', version: 2 } }\n{ ok: false, error: 'Conflict: refresh' }`,
        testing: ["Simulate two users dragging the same card simultaneously."],
        advanced: ["Add live cursor presence indicators."],
        ivq: ["Optimistic vs pessimistic concurrency in collaborative apps?", "How do WebSockets scale behind multiple backend servers?"]
      }
    ]
  },
  {
    id: "vlsi",
    name: "VLSI Engineer",
    projects: [
      {
        slug: "logic-gates-design",
        title: "Logic Gates Design",
        level: "Beginner",
        intro: "Verilog RTL implementation and self-checking testbench for fundamental AND, OR, NOT, NAND, NOR, XOR, and XNOR gates.",
        problem: "Every complex processor reduces to combinational logic gates verified against truth tables.",
        objectives: ["Write synthesizable Verilog modules", "Create automated testbench checking all input vectors", "Inspect simulation waveforms"],
        concepts: ["Combinational Logic", "Verilog assign/gates", "Testbenches", "Truth Tables"],
        tech: ["Verilog HDL", "Icarus Verilog", "GTKWave"],
        arch: "Testbench Stimulus -> DUT (Logic Gates Module) -> Self-Checking Comparator -> Waveform VCD",
        steps: ["Declare input/output wire ports.", "Implement gate expressions.", "Sweep a,b across 00, 01, 10, 11 in initial block."],
        code: `module logic_gates(input a, input b, output y_and, output y_xor, output y_nand);
  assign y_and  = a & b;
  assign y_xor  = a ^ b;
  assign y_nand = ~(a & b);
endmodule

// Expected Truth Table Check:
// a=1, b=0 -> y_and=0, y_xor=1, y_nand=1`,
        output: `a=0 b=0 | AND=0 XOR=0 NAND=1\na=0 b=1 | AND=0 XOR=1 NAND=1\na=1 b=0 | AND=0 XOR=1 NAND=1\na=1 b=1 | AND=1 XOR=0 NAND=0`,
        testing: ["Assert all 4 combinations against expected truth table."],
        advanced: ["Build universal NAND-only equivalent module."],
        ivq: ["Why are NAND and NOR called universal gates?", "Difference between wire and reg in Verilog?"]
      },
      {
        slug: "4-bit-adder-design",
        title: "4-Bit Adder Design",
        level: "Beginner",
        intro: "Structural 4-bit Ripple-Carry Adder built by chaining four 1-bit Full Adders with carry-in and overflow detection.",
        problem: "Demonstrates hierarchical RTL instantiation and understanding critical carry-propagation delay.",
        objectives: ["Design 1-bit Full Adder", "Instantiate 4 Full Adders structurally", "Verify all 16x16x2 = 512 input combinations"],
        concepts: ["Full Adder", "Ripple Carry", "Hierarchical Instantiation", "Carry Delay"],
        tech: ["Verilog HDL", "Icarus Verilog"],
        arch: "FA0 -> carry[0] -> FA1 -> carry[1] -> FA2 -> carry[2] -> FA3 -> cout",
        steps: ["Write full_adder(a, b, cin, sum, cout).", "Connect carry wires between stages.", "Exhaustively test a+b+cin == {cout, sum}."],
        code: `module full_adder(input a, b, cin, output sum, cout);
  assign sum  = a ^ b ^ cin;
  assign cout = (a & b) | (b & cin) | (a & cin);
endmodule

module ripple_adder4(input [3:0] a, b, input cin, output [3:0] sum, output cout);
  wire c1, c2, c3;
  full_adder fa0(a[0], b[0], cin, sum[0], c1);
  full_adder fa1(a[1], b[1], c1,  sum[1], c2);
  full_adder fa2(a[2], b[2], c2,  sum[2], c3);
  full_adder fa3(a[3], b[3], c3,  sum[3], cout);
endmodule`,
        output: `4'b0111 (7) + 4'b0101 (5) + 0 = 5'b01100 (12, cout=0)`,
        testing: ["Verify 15 + 15 + 1 produces sum=15, cout=1."],
        advanced: ["Upgrade to 4-bit Carry-Lookahead Adder (CLA) to cut delay."],
        ivq: ["Why does Ripple Carry Adder slow down at 64 bits?", "How does Carry Lookahead Adder fix it?"]
      },
      {
        slug: "alu-design",
        title: "ALU Design",
        level: "Intermediate",
        intro: "Parameterizable N-bit Arithmetic Logic Unit supporting ADD, SUB, AND, OR, XOR, SLT, and Zero/Carry/Overflow status flags.",
        problem: "The ALU is the computational core of every CPU datapath and requires glitch-free combinational decoding.",
        objectives: ["Avoid unintended latches in always @(*)", "Generate Zero and Overflow flags accurately", "Verify signed & unsigned operations"],
        concepts: ["always @(*)", "Latch Prevention", "Two's Complement Overflow", "Parameterized Width"],
        tech: ["Verilog / SystemVerilog", "ModelSim / Icarus"],
        arch: "Operands A, B + Opcode[2:0] -> Combinational Mux/Exec -> Result[N-1:0] + Flags(Z, C, V)",
        steps: ["Assign default values before case(opcode) to avoid latches.", "Implement ADD/SUB using 2's complement.", "Compute Zero flag as (result == 0)."],
        code: `module alu #(parameter W=8)(
  input [W-1:0] a, b, input [2:0] op,
  output reg [W-1:0] y, output zero
);
  always @(*) begin
    case (op)
      3'b000: y = a + b;
      3'b001: y = a - b;
      3'b010: y = a & b;
      3'b011: y = a | b;
      3'b100: y = a ^ b;
      default: y = {W{1'b0}};
    endcase
  end
  assign zero = (y == 0);
endmodule`,
        output: `a=10, b=10, op=SUB(001) -> y=0, zero=1`,
        testing: ["Check default case prevents inferred latches during synthesis."],
        advanced: ["Add barrel shifter and signed SLT."],
        ivq: ["How are unintended latches inferred in Verilog and how do you avoid them?", "Blocking (=) vs Non-blocking (<=) assignments?"]
      },
      {
        slug: "uart-design-verification",
        title: "UART Design and Verification",
        level: "Intermediate",
        intro: "Serial UART Transmitter & Receiver RTL with baud-rate generator, 16x oversampling, and SystemVerilog scoreboard verification.",
        problem: "Asynchronous serial buses have no shared clock wire, requiring precise baud timing and start/stop framing.",
        objectives: ["Design TX/RX Finite State Machines (IDLE->START->DATA->STOP)", "Generate baud tick divider", "Verify loopback TX->RX with SystemVerilog scoreboard"],
        concepts: ["FSM Design", "Baud Rate Tick", "Oversampling", "SystemVerilog Scoreboard"],
        tech: ["Verilog", "SystemVerilog", "EDA Simulator"],
        arch: "BaudGen -> UART TX FSM -> Serial Line -> 16x Sampler UART RX FSM -> SV Scoreboard",
        steps: ["Design 4-state TX FSM shifting LSB first.", "Sample RX line mid-bit after detecting start edge.", "Run randomized byte tests in SystemVerilog."],
        code: `// UART Frame: [Start=0] [D0..D7 LSB-first] [Stop=1]
// At 115200 baud with 50 MHz clk:
// CLKS_PER_BIT = 50_000_000 / 115200 = 434 cycles
localparam IDLE=2'd0, START=2'd1, DATA=2'd2, STOP=2'd3;`,
        output: `TX Byte 0xA5 -> Serial 0-10100101-1 -> RX Decoded 0xA5 [PASS]`,
        testing: ["Test back-to-back bytes and framing error on bad stop bit."],
        advanced: ["Add parity bit and 16-byte TX/RX FIFOs."],
        ivq: ["Why does UART RX use 16x oversampling?", "Mealy vs Moore FSM trade-offs?"]
      },
      {
        slug: "fifo-design-verification",
        title: "FIFO Design and Verification",
        level: "Advanced",
        intro: "Synchronous & Asynchronous Clock-Domain-Crossing (CDC) FIFO using Gray-code pointers and SystemVerilog Assertions (SVA).",
        problem: "Passing multi-bit binary pointers across asynchronous clock domains causes catastrophic metastability glitches.",
        objectives: ["Implement full/empty pointer wrap logic", "Convert read/write pointers to Gray code for CDC", "Write SVA assertions checking no overflow/underflow"],
        concepts: ["CDC", "Gray Code", "2-Flop Synchronizer", "SystemVerilog Assertions"],
        tech: ["Verilog", "SystemVerilog", "SVA"],
        arch: "Write Domain (wptr -> bin2gray -> 2FF sync) <-> Dual-Port RAM <-> Read Domain (rptr -> bin2gray -> 2FF sync)",
        steps: ["Use extra MSB bit in pointers to distinguish full vs empty.", "Convert binary pointers to Gray: g = b ^ (b >> 1).", "Synchronize Gray pointers across domains with 2 flip-flops.", "Verify with constrained-random push/pop bursts."],
        code: `// Binary to Gray converter (only 1 bit changes per increment -> CDC safe!)
function automatic [4:0] bin2gray(input [4:0] b);
  return b ^ (b >> 1);
endfunction
// Example: b=4'b0111 (7) -> g=4'b0100; b=4'b1000 (8) -> g=4'b1100 (1-bit flip!)`,
        output: `FIFO Depth=16 | 1000 random R/W transactions | 0 overflow, 0 data mismatch [PASS]`,
        testing: ["Verify simultaneous read+write on full/empty boundaries.", "Check Gray code property: Hamming distance == 1."],
        advanced: ["Wrap in UVM driver/monitor/scoreboard testbench."],
        ivq: ["Why use Gray code instead of binary pointers in an async FIFO?", "What is metastability and how does a 2-flop synchronizer mitigate it?"]
      },
      {
        slug: "risc-processor-design",
        title: "RISC Processor Design",
        level: "Advanced",
        intro: "5-stage pipelined 32-bit RISC-V (RV32I) core featuring IF/ID/EX/MEM/WB stages, data forwarding, and load-use hazard stalling.",
        problem: "Single-cycle CPUs suffer long clock periods; pipelining boosts throughput 5x but introduces data and control hazards.",
        objectives: ["Implement RV32I instruction decode & register file", "Add EX/MEM forwarding unit to resolve RAW hazards", "Stall 1 cycle on load-use hazards & flush on branch"],
        concepts: ["5-Stage Pipeline", "Forwarding / Bypassing", "Pipeline Hazards", "RISC-V ISA"],
        tech: ["Verilog / SystemVerilog", "RISC-V Assembler", "GTKWave"],
        arch: "IF (PC+IMEM) -> ID (RegFile) -> EX (ALU+Forwarding) -> MEM (DMEM) -> WB",
        steps: ["Build PC, IMEM, RegFile (x0 hardwired to 0).", "Insert pipeline registers between all 5 stages.", "Add forwarding muxes for EX/MEM and MEM/WB hazards.", "Verify running Fibonacci/sum assembly program."],
        code: `// Forwarding Condition (EX Hazard):
// if (EX_MEM_RegWrite && (EX_MEM_Rd != 0) && (EX_MEM_Rd == ID_EX_Rs1)) ForwardA = 2'b10;
// Register x0 always reads 0 in RISC-V!`,
        output: `Executed RV32I Sum(1..10) -> x10 = 55 in 18 cycles [PASS]`,
        testing: ["Test back-to-back ADD->ADD dependency (0 stalls via forwarding).", "Test LW->ADD dependency (1 stall cycle)."],
        advanced: ["Add 2-bit dynamic branch predictor."],
        ivq: ["Explain structural, data, and control hazards in pipelined CPUs.", "Why can't forwarding eliminate a load-use hazard without 1 stall?"]
      },
      {
        slug: "fpga-based-digital-system",
        title: "FPGA-Based Digital System",
        level: "Advanced",
        intro: "Hardware-accelerated FIR/Sobel DSP pipeline synthesized for FPGA with AXI-Stream handshaking (valid/ready) and timing closure.",
        problem: "Software CPUs struggle with deterministic microsecond DSP latency; FPGAs execute parallel MAC units every clock cycle.",
        objectives: ["Implement AXI-Stream valid/ready backpressure", "Use pipelined DSP48 multiply-accumulate stages", "Meet Static Timing Analysis (STA) setup/hold budgets"],
        concepts: ["AXI-Stream", "Static Timing Analysis", "Setup/Hold Time", "FPGA LUT/BRAM/DSP"],
        tech: ["Verilog", "Xilinx Vivado", "Constraints (.xdc)"],
        arch: "AXI-Stream In -> Pipelined MAC Tap Array -> Saturation Unit -> AXI-Stream Out",
        steps: ["Add timing constraints (create_clock 10ns / 100MHz).", "Pipeline adder tree to eliminate critical path slack violations.", "Verify backpressure when m_axis_tready drops low."],
        code: `// AXI-Stream Handshake Rule:
// Data transfer occurs ONLY on rising clock edge when (tvalid && tready) == 1
wire transfer = s_axis_tvalid && s_axis_tready;`,
        output: `Timing Summary: WNS = +1.42 ns, WHS = +0.18 ns (100 MHz Target Met)`,
        testing: ["Verify zero data loss when downstream toggles tready randomly."],
        advanced: ["Integrate DMA transfer with Zynq ARM PS."],
        ivq: ["What are Setup Time and Hold Time, and how do you fix a setup violation?", "What is WNS (Worst Negative Slack) in FPGA timing reports?"]
      }
    ]
  }
];

const PROJECTS_CATALOG = DOMAIN_DEFS.flatMap(d => d.projects.map(p => makeProject(d.id, d.name, p)));
const PROJECT_DOMAINS = DOMAIN_DEFS.map(d => ({ id: d.id, name: d.name, count: d.projects.length }));

module.exports = { PROJECTS_CATALOG, PROJECT_DOMAINS };
