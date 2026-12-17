// Interview & Placement Preparation Centre Datasets
// 10 Domains x 5 Interview Categories + Aptitude/Company Mock Tests + Placement Tracker + Daily Challenges

const CATS = [
  "Technical Fundamentals",
  "Coding Questions",
  "Practical Questions",
  "Project-Based Questions",
  "HR and Behavioral Questions"
];

function q(id, category, topic, question, answer, explanation, code, follow_up, companies, tag) {
  return { id, category, topic, question, answer, explanation, code: code || "", follow_up, companies: companies || ["Commonly Reported"], tag: tag || "Commonly Reported" };
}

const INTERVIEW_BANKS = [
  {
    id: "java",
    domain: "Java Developer",
    topics: ["Core Java", "OOP", "Collections", "Multithreading", "SQL & Spring"],
    questions: [
      q("iv-java-1", CATS[0], "Core Java", "What is the difference between JDK, JRE, and JVM?",
        "JVM executes bytecode, JRE = JVM + core libraries to run apps, JDK = JRE + compiler (javac) & dev tools.",
        "Think of JVM as the engine, JRE as the car ready to drive, and JDK as the full workshop to build cars.",
        "", "Why is Java called platform-independent even though the JVM itself is platform-specific?", ["TCS", "Infosys", "Wipro"], "Commonly Reported"),
      q("iv-java-2", CATS[0], "Core Java", "What is the difference between == and equals() in Java?",
        "== compares object references (memory addresses) for objects and values for primitives; equals() compares logical content when overridden (like String).",
        "Two different String objects created via new String(\"hi\") have different addresses (== is false) but same text (.equals() is true).",
        "String a = new String(\"hi\");\nString b = new String(\"hi\");\nSystem.out.println(a == b);      // false\nSystem.out.println(a.equals(b)); // true",
        "Why must you override hashCode() whenever you override equals()?", ["TCS", "Accenture", "Cognizant"], "Commonly Reported"),
      q("iv-java-3", CATS[0], "OOP", "Abstract Class vs Interface in Java?",
        "Abstract classes can hold state (non-final fields) and constructors; interfaces define contracts (multiple inheritance of type) and allow default/static methods.",
        "Use abstract class for an 'is-a' shared base template, and interface for 'can-do' capabilities like Comparable or Serializable.",
        "", "How did Java 8 change interfaces?", ["Infosys", "Wipro"], "Commonly Reported"),
      q("iv-java-4", CATS[1], "Coding", "Reverse words in a sentence without splitting into extra arrays (or cleanly in O(n)).",
        "Split on whitespace or use two-pointer character reversal: reverse full string, then reverse each word.",
        "Reversing whole string puts words in reversed order; reversing each word restores letters.",
        "String[] w = \"Java Spring Boot\".trim().split(\"\\\\s+\");\nfor(int i=w.length-1;i>=0;i--) System.out.print(w[i]+(i>0?\" \":\"\"));",
        "How would you handle multiple consecutive spaces?", ["TCS", "Cognizant"], "Commonly Reported"),
      q("iv-java-5", CATS[1], "Collections", "Find first non-repeating character in a String.",
        "Use a LinkedHashMap<Character, Integer> to preserve insertion order while counting frequencies in O(n).",
        "LinkedHashMap iterates characters in original appearance order, unlike HashMap.",
        "Map<Character,Integer> freq = new LinkedHashMap<>();\nfor(char c: s.toCharArray()) freq.merge(c, 1, Integer::sum);",
        "Can you solve it with an int[256] array in O(1) space?", ["Amazon", "Accenture"], "Commonly Reported"),
      q("iv-java-6", CATS[2], "Practical", "How does HashMap handle collisions internally in Java 8+?",
        "Keys map to bucket index via hashCode() & (n-1); collisions form a linked list that converts to a balanced Red-Black Tree once bucket size >= 8.",
        "Treeification turns worst-case collision lookup from O(n) into O(log n).",
        "", "What happens during HashMap resizing (load factor 0.75)?", ["Infosys", "Zoho"], "Commonly Reported"),
      q("iv-java-7", CATS[2], "Spring & DB", "Why use PreparedStatement instead of Statement in JDBC?",
        "PreparedStatement precompiles SQL and binds parameters safely, preventing SQL Injection and improving batch performance.",
        "User input is treated strictly as data, never executable SQL syntax.",
        "", "How does Spring Data JPA protect against SQL injection?", ["TCS", "Wipro"], "Commonly Reported"),
      q("iv-java-8", CATS[3], "Projects", "In your Library or E-Commerce project, how did you prevent overselling or double-issuing?",
        "Wrapped stock verification and decrement inside a database @Transactional block (or synchronized/optimistic @Version check).",
        "Without atomicity, two concurrent requests both read stock=1 and both succeed.",
        "", "How would you scale that lock across multiple Spring Boot instances?", ["Cognizant", "Accenture"], "Project Deep-Dive"),
      q("iv-java-9", CATS[4], "HR & Behavioral", "Tell me about a challenging bug you fixed in your Java project and what you learned.",
        "Use STAR (Situation, Task, Action, Result): e.g., traced a NullPointerException in checkout DTO, added @Valid + unit test, cut failures to zero.",
        "Interviewers look for systematic debugging and ownership rather than blaming tools.",
        "", "How do you prioritize tasks when multiple deadlines overlap?", ["TCS", "Infosys", "Wipro"], "HR Essential")
    ]
  },
  {
    id: "python",
    domain: "Python Developer",
    topics: ["Data Types", "Functions & Decorators", "OOP", "Concurrency & GIL", "APIs"],
    questions: [
      q("iv-py-1", CATS[0], "Data Types", "List vs Tuple vs Set vs Dict in Python?",
        "List is ordered & mutable; Tuple is ordered & immutable (hashable if elements are); Set is unordered unique hashable items; Dict maps unique keys to values.",
        "Tuples can act as dictionary keys and use slightly less memory than lists.",
        "", "Why can't a list be a dictionary key?", ["TCS", "Infosys"], "Commonly Reported"),
      q("iv-py-2", CATS[0], "Functions", "Explain *args, **kwargs, and decorators.",
        "*args collects positional arguments as a tuple; **kwargs collects keyword arguments as a dict. A decorator wraps a function to extend behavior without modifying its source.",
        "Decorators rely on functions being first-class objects in Python.",
        "def log(fn):\n    def wrapper(*a, **kw):\n        print('Calling', fn.__name__)\n        return fn(*a, **kw)\n    return wrapper",
        "Why use @functools.wraps(fn) inside decorators?", ["Accenture", "Wipro"], "Commonly Reported"),
      q("iv-py-3", CATS[1], "Coding", "Flatten a nested list or group anagrams in Python.",
        "Use collections.defaultdict(list) keyed by tuple(sorted(word)) for O(N * K log K) anagram grouping.",
        "All anagrams share the exact same sorted character signature.",
        "from collections import defaultdict\ngroups = defaultdict(list)\nfor w in words: groups[''.join(sorted(w))].append(w)",
        "Can you key by 26-letter frequency tuple to achieve O(N * K)?", ["Cognizant", "Zoho"], "Commonly Reported"),
      q("iv-py-4", CATS[2], "Practical", "What is the Python GIL and when should you use multiprocessing vs asyncio?",
        "The Global Interpreter Lock (GIL) allows one thread to execute Python bytecode at a time; use multiprocessing for CPU-bound work and asyncio/threading for I/O-bound work.",
        "Network calls release the GIL while waiting, so asyncio scales thousands of concurrent I/O requests.",
        "", "How does FastAPI serve concurrent requests quickly?", ["Infosys", "Accenture"], "Commonly Reported"),
      q("iv-py-5", CATS[3], "Projects", "How did you validate API inputs and cache external calls in your Python project?",
        "Used Pydantic schemas for strict type/range validation (422 on bad input) and a TTL cache dictionary to avoid hitting third-party API rate limits.",
        "Demonstrates production thinking: validation at boundary + latency/quota protection.",
        "", "How would you move from an in-memory dict cache to Redis?", ["Wipro", "Cognizant"], "Project Deep-Dive"),
      q("iv-py-6", CATS[4], "HR & Behavioral", "How do you learn a new framework quickly before a project deadline?",
        "Read official quickstart docs, build a minimal working slice end-to-end, write tests for edge cases, and iterate.",
        "Shows structured self-learning without getting stuck in passive tutorials.",
        "", "Describe a time you received constructive feedback on your code.", ["TCS", "Infosys"], "HR Essential")
    ]
  },
  {
    id: "c",
    domain: "C Developer",
    topics: ["Pointers", "Memory Layout", "Arrays & Strings", "Structures", "Bitwise & Files"],
    questions: [
      q("iv-c-1", CATS[0], "Pointers", "Dangling pointer vs NULL pointer vs Wild pointer vs Memory leak?",
        "NULL points to 0 (safe sentinel); Wild pointer is uninitialized; Dangling points to freed memory; Memory leak happens when heap memory loses all pointers without free().",
        "Always initialize pointers to NULL and set ptr = NULL right after free(ptr).",
        "int *p = malloc(sizeof(int));\nfree(p);\np = NULL; // prevents dangling pointer",
        "What does sizeof(ptr) depend on?", ["TCS", "Wipro", "Embedded"], "Commonly Reported"),
      q("iv-c-2", CATS[0], "Memory", "Explain Stack vs Heap vs Data vs BSS segments in C.",
        "Stack stores local variables/call frames (LIFO, fast); Heap holds malloc/calloc allocations; Data holds initialized globals/statics; BSS holds zero-initialized globals/statics.",
        "Stack overflows on deep recursion; Heap fragments if allocations/frees aren't managed.",
        "", "Difference between malloc() and calloc()?", ["Cognizant", "Infosys"], "Commonly Reported"),
      q("iv-c-3", CATS[1], "Coding", "Swap two integers without a temp variable or reverse a string in-place using pointers.",
        "Two pointers left and right swap characters inward until left >= right in O(n) time, O(1) space.",
        "Avoid arithmetic overflow by using temp or XOR only on distinct addresses.",
        "void rev(char *s){ char *e=s+strlen(s)-1; while(s<e){ char t=*s; *s++=*e; *e--=t; } }",
        "Why does x ^= x fail if both pointers point to the same address?", ["TCS", "Wipro"], "Commonly Reported"),
      q("iv-c-4", CATS[2], "Practical", "Why use volatile in embedded C and what is struct padding?",
        "volatile tells the compiler not to cache a variable in a CPU register (critical for hardware registers & ISRs). Struct padding aligns fields to word boundaries for CPU efficiency.",
        "Without volatile, an optimization flag (-O2) could optimize away a hardware status polling loop.",
        "", "How does reordering struct members reduce sizeof(struct)?", ["Embedded", "Accenture"], "Commonly Reported"),
      q("iv-c-5", CATS[3], "Projects", "Why did you choose a static ring buffer over malloc in your Sensor Data Logger project?",
        "Microcontrollers lack virtual memory; deterministic static arrays guarantee zero heap fragmentation and predictable O(1) memory footprint.",
        "Great talking point showing systems-level awareness.",
        "", "How did you detect corrupted sensor frames?", ["Core C", "TCS"], "Project Deep-Dive"),
      q("iv-c-6", CATS[4], "HR & Behavioral", "How do you stay patient when debugging hard segmentation faults?",
        "Reproduce minimally, compile with -Wall -Wextra -g, inspect backtrace with GDB or AddressSanitizer (-fsanitize=address), and verify pointer bounds.",
        "Shows methodical engineering discipline.",
        "", "Are you open to relocating or working across embedded/backend teams?", ["TCS", "Wipro"], "HR Essential")
    ]
  },
  {
    id: "cpp",
    domain: "C++ Developer",
    topics: ["OOP & Virtual", "Pointers & RAII", "STL Containers", "Templates", "Move Semantics"],
    questions: [
      q("iv-cpp-1", CATS[0], "OOP", "How does runtime polymorphism (vtable & vptr) work in C++?",
        "Classes with virtual functions get a hidden vptr pointing to a vtable of function pointers; derived overrides replace slots so base pointers dispatch dynamically.",
        "Compile-time polymorphism uses overloading/templates; runtime uses virtual functions.",
        "", "Why must a polymorphic base class have a virtual destructor?", ["Accenture", "Infosys", "Amazon"], "Commonly Reported"),
      q("iv-cpp-2", CATS[0], "Memory", "Explain unique_ptr, shared_ptr, and weak_ptr.",
        "unique_ptr enforces single ownership (zero overhead); shared_ptr uses reference counting; weak_ptr observes a shared_ptr without incrementing count (breaks reference cycles).",
        "Smart pointers implement RAII so resources release automatically when leaving scope.",
        "", "How can two shared_ptrs cause a memory leak?", ["Zoho", "TCS"], "Commonly Reported"),
      q("iv-cpp-3", CATS[1], "Coding", "Remove duplicates or find Kth largest element using STL cleanly.",
        "Use std::priority_queue<int, vector<int>, greater<int>> min-heap of size K for O(N log K) time.",
        "Keeping only K largest elements avoids full O(N log N) sort.",
        "priority_queue<int, vector<int>, greater<int>> pq;\nfor(int x: nums){ pq.push(x); if(pq.size()>k) pq.pop(); }",
        "When would std::nth_element beat a min-heap?", ["Amazon", "Cognizant"], "Commonly Reported"),
      q("iv-cpp-4", CATS[2], "Practical", "std::vector vs std::list, and emplace_back vs push_back?",
        "vector stores contiguous memory (fast cache locality, O(1) random access); list is doubly-linked (pointer chasing, poor cache). emplace_back constructs in-place without temporary copy/move.",
        "In modern CPUs, cache locality makes vector beat list for most workloads.",
        "", "What happens to vector iterators when capacity reallocates?", ["Wipro", "Infosys"], "Commonly Reported"),
      q("iv-cpp-5", CATS[3], "Projects", "How did spatial grid hashing improve your Real-Time Simulation or Chess Engine?",
        "Partitioning coordinates into grid cells reduced pairwise checks from O(N^2) to near O(N), keeping frame times under 16ms.",
        "Quantifying complexity improvement makes project answers stand out.",
        "", "How did you profile bottlenecks in C++?", ["Game/Systems", "Core"], "Project Deep-Dive"),
      q("iv-cpp-6", CATS[4], "HR & Behavioral", "Tell me about a time you collaborated in a team project with differing opinions.",
        "Listened to both tradeoffs, benchmarked a quick prototype objectively, and aligned on the cleaner measurable approach.",
        "Demonstrates data-driven teamwork.",
        "", "Where do you see yourself growing over the next 2 years?", ["TCS", "Accenture"], "HR Essential")
    ]
  },
  {
    id: "ai-ml",
    domain: "AI/ML Engineer",
    topics: ["ML Basics", "Supervised/Unsupervised", "Maths & Stats", "Algorithms", "Model Evaluation & DL"],
    questions: [
      q("iv-aiml-1", CATS[0], "ML Basics", "What is the difference between Supervised, Unsupervised, and Reinforcement Learning?",
        "Supervised learns input->labeled output mappings (regression/classification); Unsupervised finds hidden patterns/clusters without labels; RL learns actions via environment rewards.",
        "Spam detection = supervised; customer clustering = unsupervised; game-playing agent = RL.",
        "", "Can you combine supervised and unsupervised learning?", ["TCS", "Infosys", "Accenture"], "Commonly Reported"),
      q("iv-aiml-2", CATS[0], "Evaluation", "Explain Bias-Variance tradeoff, Overfitting, and how to prevent overfitting.",
        "High bias = underfitting (too simple); High variance = overfitting (memorizes training noise). Fix overfitting via more data, cross-validation, L1/L2 regularization, dropout, or pruning.",
        "Regularization penalizes overly large weights so the decision boundary stays smooth.",
        "", "Difference between L1 (Lasso) and L2 (Ridge) regularization?", ["Cognizant", "AI Startups"], "Commonly Reported"),
      q("iv-aiml-3", CATS[0], "Maths & Stats", "Explain Bayes' Theorem, Standard Deviation, and Gradient Descent.",
        "Bayes updates prior P(A) with likelihood P(B|A) to get posterior P(A|B). Standard deviation measures spread around mean. Gradient Descent steps weights opposite the loss gradient: w -= lr * grad.",
        "AI/ML interviews test math intuition behind formulas, not just library calls.",
        "", "What happens if learning rate is too high vs too low?", ["Accenture", "Infosys"], "Commonly Reported"),
      q("iv-aiml-4", CATS[1], "Coding", "Implement Cosine Similarity or Accuracy/Precision/Recall from scratch in Python/NumPy.",
        "Precision = TP/(TP+FP), Recall = TP/(TP+FN), F1 = 2*P*R/(P+R). Cosine similarity = dot(a,b)/(||a||*||b||).",
        "Avoid division by zero by guarding denominators.",
        "import numpy as np\ncos = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))",
        "When should you optimize Recall over Precision (e.g., cancer screening)?", ["TCS", "Amazon"], "Commonly Reported"),
      q("iv-aiml-5", CATS[2], "Practical", "How do you handle imbalanced datasets (e.g. 99% normal, 1% fraud)?",
        "Use stratified splits, class_weight='balanced', SMOTE/undersampling on training fold only, and evaluate PR-AUC / F1 instead of raw accuracy.",
        "Applying SMOTE before train/test split leaks synthetic validation points—always apply inside CV fold!",
        "", "Why is accuracy 99% useless on a 1% fraud dataset?", ["Wipro", "Cognizant"], "Commonly Reported"),
      q("iv-aiml-6", CATS[3], "Projects", "Walk through data leakage prevention and evaluation in your Spam or Price Prediction project.",
        "Built a Scikit-learn Pipeline so TF-IDF / StandardScaler fits exclusively on training data, evaluated with 5-fold CV and confusion matrix.",
        "Interviewers immediately check whether candidates prevent leakage.",
        "", "What error cases did your model still struggle with?", ["AI/ML Core"], "Project Deep-Dive"),
      q("iv-aiml-7", CATS[4], "HR & Behavioral", "How do you explain a complex ML model metric to a non-technical stakeholder?",
        "Translate F1/Recall into business cost: 'Out of 100 real failures, our model catches 92 early with only 4 false alarms.'",
        "Bridging technical metrics and business impact is highly prized.",
        "", "Why are you excited about AI/ML engineering specifically?", ["Infosys", "Accenture"], "HR Essential")
    ]
  },
  {
    id: "data-science",
    domain: "Data Scientist",
    topics: ["Statistics", "Probability", "EDA & Cleaning", "SQL Analytics", "Modeling"],
    questions: [
      q("iv-ds-1", CATS[0], "Statistics", "Mean vs Median, and what does p-value < 0.05 mean in hypothesis testing?",
        "Median resists outliers better than Mean. A p-value is the probability of observing data at least as extreme assuming the null hypothesis is true; < 0.05 rejects H0 at 5% significance.",
        "p-value is NOT the probability that the null hypothesis is true!",
        "", "Difference between Type I (False Positive) and Type II (False Negative) errors?", ["Deloitte", "Accenture"], "Commonly Reported"),
      q("iv-ds-2", CATS[1], "SQL", "Write a SQL query to find the 2nd highest salary per department.",
        "Use DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) in a CTE and filter rank = 2.",
        "DENSE_RANK handles tied salaries cleanly without skipping rank 2.",
        "WITH ranked AS (\n  SELECT name, dept, salary, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) r\n  FROM employees\n) SELECT * FROM ranked WHERE r = 2;",
        "Difference between ROW_NUMBER, RANK, and DENSE_RANK?", ["TCS", "Infosys", "Cognizant"], "Commonly Reported"),
      q("iv-ds-3", CATS[2], "Practical", "How do you design and analyze an A/B test on a website checkout button?",
        "Define primary metric & guardrails, compute sample size (power 80%, alpha 0.05), randomize users consistently, run full business cycle, and check statistical + practical significance.",
        "Avoid peeking early and stopping as soon as p < 0.05.",
        "", "What is Simpson's Paradox in aggregated analytics?", ["Amazon", "Flipkart"], "Commonly Reported"),
      q("iv-ds-4", CATS[3], "Projects", "In Customer Churn Prediction, which engineered features mattered most and why?",
        "Usage-drop ratio (recent 14d vs prior 30d) and support-ticket spikes proved far stronger predictors than static demographics.",
        "Shows domain feature engineering intuition.",
        "", "How would marketing act on top churn-risk predictions?", ["Data Science"], "Project Deep-Dive"),
      q("iv-ds-5", CATS[4], "HR & Behavioral", "Describe a time your data analysis contradicted a stakeholder's assumption.",
        "Presented clean visual charts + confidence intervals objectively, walked through data caveats, and recommended a low-risk pilot.",
        "Shows intellectual honesty and diplomacy.",
        "", "How do you prioritize exploratory rabbit holes vs shipping insights?", ["Deloitte", "TCS"], "HR Essential")
    ]
  },
  {
    id: "ml-engineering",
    domain: "ML Engineer",
    topics: ["Model Deployment", "Pipelines", "Optimization", "Monitoring & Drift", "System Design"],
    questions: [
      q("iv-mle-1", CATS[0], "Deployment", "How do you deploy an ML model into production cleanly?",
        "Package preprocessing + model inside a reproducible Pipeline/ONNX artifact, load once at FastAPI/TorchServe startup, containerize via Docker, and expose /health + /predict.",
        "Separates stateless serving from offline training pipelines.",
        "", "REST vs gRPC vs Batch inference—when to pick each?", ["Amazon", "Flipkart"], "Commonly Reported"),
      q("iv-mle-2", CATS[1], "Coding", "Optimize inference batching or write a sliding-window rate/velocity aggregator.",
        "Vectorize batches with NumPy/PyTorch tensors instead of Python for-loops over single items.",
        "Vectorized matrix multiplication utilizes SIMD/GPU cores efficiently.",
        "", "How does dynamic batching improve GPU utilization?", ["MLOps", "Swiggy"], "Commonly Reported"),
      q("iv-mle-3", CATS[2], "Practical", "Data Drift vs Concept Drift, and how do you detect them?",
        "Data drift = input distribution P(X) shifts (e.g., new user age mix). Concept drift = relationship P(Y|X) changes (e.g., inflation shifts credit default). Monitor with PSI, KS test, and delayed ground-truth metrics.",
        "Models degrade silently without drift monitoring.",
        "", "How do you roll out a new model version safely (Canary / Shadow)?", ["Uber", "Accenture"], "Commonly Reported"),
      q("iv-mle-4", CATS[3], "Projects", "How did your Fraud Pipeline meet strict <30ms latency SLAs?",
        "Precomputed sliding velocity features in Redis, served lightweight tree model in memory, and added deterministic rule fallback on timeout.",
        "Balances ML accuracy with hard production uptime guarantees.",
        "", "How do you prevent training-serving feature skew?", ["MLE Core"], "Project Deep-Dive"),
      q("iv-mle-5", CATS[4], "HR & Behavioral", "How do you collaborate with data scientists whose notebook code isn't production-ready?",
        "Pair to extract reusable pipeline modules, add schema validation and unit tests, and set up automated CI checks.",
        "Demonstrates teamwork across research and engineering.",
        "", "Tell me about a production failure or near-miss you learned from.", ["Amazon", "TCS"], "HR Essential")
    ]
  },
  {
    id: "data-analytics",
    domain: "Data Analyst",
    topics: ["SQL", "Excel", "Power BI", "Statistics", "Business KPIs"],
    questions: [
      q("iv-da-1", CATS[0], "SQL", "INNER JOIN vs LEFT JOIN, and WHERE vs HAVING?",
        "INNER JOIN returns matching rows in both tables; LEFT JOIN keeps all left-table rows with NULLs for unmatched right rows. WHERE filters raw rows before GROUP BY; HAVING filters grouped aggregates.",
        "Classic SQL fundamentals tested in almost every analyst screen.",
        "", "What does COUNT(*) vs COUNT(col) return when NULLs exist?", ["TCS", "Infosys", "Wipro", "Accenture"], "Commonly Reported"),
      q("iv-da-2", CATS[1], "Coding/SQL", "Write a query finding customers who placed orders in Jan 2026 but NOT in Feb 2026.",
        "Use LEFT JOIN + WHERE b.cust_id IS NULL, or EXCEPT / NOT EXISTS.",
        "NOT EXISTS safely handles NULLs unlike NOT IN.",
        "SELECT DISTINCT a.cust_id FROM orders a\nWHERE a.month='2026-01' AND NOT EXISTS (\n  SELECT 1 FROM orders b WHERE b.cust_id=a.cust_id AND b.month='2026-02'\n);",
        "Why can NOT IN return empty results if a subquery contains NULL?", ["Cognizant", "Deloitte"], "Commonly Reported"),
      q("iv-da-3", CATS[2], "Practical", "Power BI: Star Schema vs Flat Table, and VLOOKUP vs XLOOKUP/INDEX-MATCH in Excel?",
        "Star Schema separates fact transactions from dimension lookups (smaller, faster DAX, no ambiguity). XLOOKUP handles left-lookups, exact match default, and column insertions safely.",
        "Shows practical BI modeling maturity.",
        "", "Calculated Column vs Measure in Power BI?", ["Accenture", "Wipro"], "Commonly Reported"),
      q("iv-da-4", CATS[3], "Projects", "Walk through your Sales Performance or Business KPI Dashboard decisions.",
        "Focused top cards on Net Margin and LTV:CAC instead of gross vanity revenue, and used Star Schema slices by region and channel.",
        "Connects dashboard layout to executive action.",
        "", "How did you validate dashboard numbers against raw source tables?", ["Data Analytics"], "Project Deep-Dive"),
      q("iv-da-5", CATS[4], "HR & Behavioral", "What do you do when two data sources show conflicting revenue totals?",
        "Check timezone cutoffs, cancelled/refunded order filters, currency conversions, and duplicate joins before reconciling with owners.",
        "Shows data integrity mindset.",
        "", "Why do you enjoy Data Analytics?", ["TCS", "Infosys"], "HR Essential")
    ]
  },
  {
    id: "full-stack",
    domain: "Full Stack Developer",
    topics: ["HTML/CSS", "JavaScript", "REST APIs & Auth", "Databases", "Web Security"],
    questions: [
      q("iv-fs-1", CATS[0], "JavaScript", "Explain the JS Event Loop, Promises, and async/await.",
        "JS runs on a single call stack; async callbacks wait in Web APIs, then queue in Microtasks (Promises) before Macrotasks (setTimeout), executed when stack is empty.",
        "Microtasks always drain before the next macrotask.",
        "", "What does Promise.all vs Promise.allSettled do?", ["TCS", "Accenture", "Zoho"], "Commonly Reported"),
      q("iv-fs-2", CATS[0], "APIs & Security", "Session cookies vs JWT, and how do XSS and CSRF differ?",
        "Sessions store state server-side with HttpOnly cookie ID; JWTs are stateless signed tokens. XSS injects malicious JS into pages (mitigate via escaping/CSP); CSRF tricks a logged-in browser into sending forged requests (mitigate via SameSite cookies + CSRF tokens).",
        "Never store sensitive JWTs in localStorage if XSS risk exists; prefer HttpOnly cookies.",
        "", "What HTTP status codes correspond to Bad Request, Unauthorized, Forbidden, Conflict?", ["Infosys", "Wipro"], "Commonly Reported"),
      q("iv-fs-3", CATS[1], "Coding", "Implement a JS debounce function for a live search input.",
        "Clear previous setTimeout on every call and schedule fn after delay ms.",
        "Prevents firing an API call on every single keystroke.",
        "function debounce(fn, ms){\n  let t; return (...args)=>{ clearTimeout(t); t=setTimeout(()=>fn(...args), ms); };\n}",
        "Debounce vs Throttle—when use throttle?", ["Cognizant", "Flipkart"], "Commonly Reported"),
      q("iv-fs-4", CATS[2], "Practical", "How do you fix N+1 query bottlenecks and CORS errors?",
        "Fix N+1 using SQL JOINs or batched IN (...) queries instead of querying inside a loop. Configure backend Access-Control-Allow-Origin headers properly for CORS.",
        "Full stack devs must debug both frontend network tabs and backend SQL logs.",
        "", "Explain database indexing trade-offs (reads vs writes).", ["Zoho", "Amazon"], "Commonly Reported"),
      q("iv-fs-5", CATS[3], "Projects", "In your Event Portal or E-Commerce app, how did you prevent client price tampering or double-booking?",
        "Recalculated totals strictly on backend from DB prices and enforced SQL UNIQUE constraints + atomic conditional updates.",
        "Proves security-first full stack architecture.",
        "", "How would you deploy and monitor this app in production?", ["Full Stack"], "Project Deep-Dive"),
      q("iv-fs-6", CATS[4], "HR & Behavioral", "How do you balance clean architecture with shipping an MVP quickly?",
        "Keep API contracts and database schema clean from day one, automate critical tests, and defer premature microservices until scale demands it.",
        "Shows pragmatic engineering judgment.",
        "", "Which side do you enjoy more—frontend UX or backend APIs—and why?", ["TCS", "Infosys"], "HR Essential")
    ]
  },
  {
    id: "vlsi",
    domain: "VLSI Engineer",
    topics: ["Digital Logic", "Verilog & FSM", "Timing (STA)", "CDC & Verification", "CMOS"],
    questions: [
      q("iv-vlsi-1", CATS[0], "Timing", "Explain Setup Time, Hold Time, and how to fix violations.",
        "Setup time is how long data must be stable BEFORE clock edge; Hold time is how long it must remain stable AFTER clock edge. Fix setup violations by reducing combinational delay (pipelining/lower clock freq); fix hold violations by adding delay buffers.",
        "Notice: lowering clock frequency fixes setup violations, NOT hold violations!",
        "", "Write the setup and hold slack equations.", ["Semiconductor", "Intel/Qualcomm"], "Commonly Reported"),
      q("iv-vlsi-2", CATS[0], "Verilog", "Blocking (=) vs Non-blocking (<=) assignments, and Latch inference?",
        "Use blocking (=) in combinational always @(*) blocks; use non-blocking (<=) in sequential always @(posedge clk) blocks to avoid simulation race conditions. Latches are inferred when an if/case omits a branch without default assignment.",
        "Golden Verilog synthesis rule.",
        "", "Mealy vs Moore state machine—which responds faster?", ["VLSI Core", "TCS"], "Commonly Reported"),
      q("iv-vlsi-3", CATS[1], "Coding/RTL", "Design a glitch-free 2:1 MUX or D-Flip-Flop with async active-low reset in Verilog.",
        "Use always @(posedge clk or negedge rst_n) with non-blocking <= assignment.",
        "Check sensitivity list carefully for async vs sync reset.",
        "always @(posedge clk or negedge rst_n) begin\n  if (!rst_n) q <= 1'b0;\n  else q <= d;\nend",
        "Async reset vs Sync reset trade-offs?", ["VLSI Core"], "Commonly Reported"),
      q("iv-vlsi-4", CATS[2], "Practical", "What is Metastability and how do Async FIFOs safely cross clock domains?",
        "Metastability occurs when setup/hold is violated, leaving output oscillating briefly. Mitigate single-bit control signals with a 2-flop synchronizer, and multi-bit FIFO pointers with Gray code so only 1 bit transitions per tick.",
        "Core verification & RTL design interview staple.",
        "", "Why can't you just pass a 4-bit binary counter through a 2-flop synchronizer?", ["Semiconductor"], "Commonly Reported"),
      q("iv-vlsi-5", CATS[3], "Projects", "How did you resolve data hazards in your 5-stage RISC Processor project?",
        "Implemented EX/MEM and MEM/WB forwarding muxes for ALU->ALU hazards and inserted a 1-cycle stall bubble for load-use hazards.",
        "Connects textbook pipelining directly to working RTL.",
        "", "How did your self-checking testbench verify instruction execution?", ["VLSI Core"], "Project Deep-Dive"),
      q("iv-vlsi-6", CATS[4], "HR & Behavioral", "Why are you passionate about VLSI / semiconductor engineering?",
        "Enjoy seeing software logic become cycle-accurate hardware architectures where timing, power, and area tradeoffs directly shape silicon performance.",
        "Shows genuine hardware enthusiasm.",
        "", "Are you interested more in RTL Design, Verification, or Physical Design?", ["VLSI Core"], "HR Essential")
    ]
  }
];

const APTITUDE_QUIZZES = [
  {
    id: "quant-aptitude",
    title: "Quantitative Aptitude",
    category: "Aptitude",
    duration_sec: 600,
    description: "Percentages, Profit & Loss, Time & Work, Speed/Distance, Ratios, Permutations & Probability.",
    questions: [
      { q: "A train 150m long crosses a pole in 10 seconds. What is its speed in km/h?", options: ["45 km/h", "54 km/h", "60 km/h", "72 km/h"], ans: 1, exp: "Speed = 150/10 = 15 m/s = 15 * 18/5 = 54 km/h." },
      { q: "A can finish work in 12 days and B in 15 days. Working together, in how many days can they finish?", options: ["6.67 days", "7.5 days", "8 days", "5.5 days"], ans: 0, exp: "1/12 + 1/15 = 9/60 = 3/20 -> 20/3 = 6.67 days." },
      { q: "If a shopkeeper sells an item for Rs 720 at a 20% profit, what was the cost price?", options: ["Rs 576", "Rs 600", "Rs 640", "Rs 580"], ans: 1, exp: "CP = 720 / 1.20 = Rs 600." },
      { q: "The ratio of two numbers is 3:5 and their sum is 96. Find the larger number.", options: ["36", "48", "60", "72"], ans: 2, exp: "8 parts = 96 -> 1 part = 12 -> 5 parts = 60." },
      { q: "Simple Interest on Rs 5000 at 8% p.a. for 3 years is:", options: ["Rs 1000", "Rs 1200", "Rs 1500", "Rs 800"], ans: 1, exp: "SI = (5000 * 8 * 3) / 100 = Rs 1200." },
      { q: "In how many ways can the letters of 'CODE' be arranged?", options: ["12", "16", "24", "48"], ans: 2, exp: "4 distinct letters -> 4! = 24." }
    ]
  },
  {
    id: "logical-reasoning",
    title: "Logical Reasoning",
    category: "Aptitude",
    duration_sec: 480,
    description: "Number series, coding-decoding, blood relations, syllogisms, and seating puzzles.",
    questions: [
      { q: "Find the next number in the series: 3, 7, 15, 31, 63, ?", options: ["95", "126", "127", "129"], ans: 2, exp: "Pattern: x*2 + 1 -> 63*2 + 1 = 127." },
      { q: "If JAVA is coded as KBWB, how is CODE coded?", options: ["DPEF", "BNCD", "DPFF", "DQEG"], ans: 0, exp: "Each letter shifts +1 forward: C->D, O->P, D->E, E->F." },
      { q: "Pointing to a photo, Rahul says 'He is the only son of my mother's father.' How is he related to Rahul?", options: ["Brother", "Maternal Uncle", "Cousin", "Father"], ans: 1, exp: "Mother's father's only son is Rahul's maternal uncle." },
      { q: "Statements: All developers are thinkers. Some thinkers are readers. Conclusion: Some developers are readers.", options: ["Definitely True", "Definitely False", "Cannot be determined", "Only if all readers are devs"], ans: 2, exp: "Venn diagrams allow zero overlap between developers and readers." },
      { q: "A walks 5 km North, turns right and walks 3 km, turns right and walks 5 km. How far from start?", options: ["3 km East", "5 km North", "8 km", "0 km"], ans: 0, exp: "North 5 and South 5 cancel, leaving 3 km East." }
    ]
  },
  {
    id: "verbal-ability",
    title: "Verbal Ability",
    category: "Aptitude",
    duration_sec: 480,
    description: "Grammar correction, synonyms/antonyms, sentence completion, and reading comprehension.",
    questions: [
      { q: "Choose the grammatically correct sentence:", options: ["Neither of the candidates were selected.", "Neither of the candidates was selected.", "Neither candidates was selected.", "Neither of candidate were selected."], ans: 1, exp: "'Neither' takes a singular verb ('was')." },
      { q: "Synonym of 'MITIGATE':", options: ["Worsen", "Alleviate", "Ignore", "Multiply"], ans: 1, exp: "Mitigate means to make less severe (alleviate)." },
      { q: "Fill in the blank: She has been working on this project ___ Monday.", options: ["for", "from", "since", "by"], ans: 2, exp: "Use 'since' for a specific starting point in time." },
      { q: "Antonym of 'TRANSIENT':", options: ["Temporary", "Brief", "Permanent", "Fragile"], ans: 2, exp: "Transient = short-lived; opposite = permanent." },
      { q: "Identify the error: 'Each of the students have submitted their assignment.'", options: ["Each of", "the students", "have submitted", "No error"], ans: 2, exp: "'Each' is singular -> 'has submitted'." }
    ]
  },
  {
    id: "company-tcs",
    title: "TCS NQT Practice Test",
    category: "Company Mock",
    duration_sec: 600,
    description: "Curated practice inspired by commonly reported TCS NQT numerical, reasoning, and programming fundamentals.",
    questions: [
      { q: "What is the unit digit of 7^2025?", options: ["1", "3", "7", "9"], ans: 2, exp: "Cyclicity of 7 is 4 (7,9,3,1). 2025 mod 4 = 1 -> 7^1 = 7." },
      { q: "In C, what is the output of printf(\"%d\", 5 + 3 * 2); ?", options: ["16", "11", "10", "13"], ans: 1, exp: "* has higher precedence than + -> 5 + 6 = 11." },
      { q: "A pipe fills a tank in 6 hours, a leak empties it in 12 hours. Time to fill together?", options: ["8 hrs", "10 hrs", "12 hrs", "18 hrs"], ans: 2, exp: "1/6 - 1/12 = 1/12 -> 12 hours." },
      { q: "Which SQL clause filters groups after aggregation?", options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], ans: 1, exp: "HAVING filters grouped aggregate rows." },
      { q: "Time complexity of binary search on a sorted array of N elements:", options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"], ans: 1, exp: "Search interval halves every comparison -> O(log N)." }
    ]
  },
  {
    id: "company-infosys",
    title: "Infosys & Wipro Combined Mock",
    category: "Company Mock",
    duration_sec: 600,
    description: "Pseudocode tracing, OOP fundamentals, puzzles, and verbal accuracy commonly seen in Infosys/Wipro drives.",
    questions: [
      { q: "What is the output of Python: x = [1, 2]; y = x; y.append(3); print(len(x))?", options: ["2", "3", "Error", "1"], ans: 1, exp: "y aliases the same list object as x, so mutating y changes x." },
      { q: "Which OOP principle allows one interface with multiple implementations?", options: ["Encapsulation", "Polymorphism", "Abstraction", "Association"], ans: 1, exp: "Polymorphism lets one method call behave differently per subtype." },
      { q: "Find the odd one out: 16, 25, 36, 48, 64", options: ["16", "25", "48", "64"], ans: 2, exp: "All except 48 are perfect squares." },
      { q: "Which HTTP method is idempotent and replaces a resource?", options: ["POST", "PUT", "PATCH", "CONNECT"], ans: 1, exp: "PUT replaces a resource idempotently." },
      { q: "Average of 5 consecutive odd numbers is 27. What is the largest?", options: ["29", "31", "33", "35"], ans: 1, exp: "Middle number is 27 -> sequence 23,25,27,29,31 -> largest is 31." }
    ]
  },
  {
    id: "company-accenture-cognizant",
    title: "Accenture & Cognizant Mock",
    category: "Company Mock",
    duration_sec: 600,
    description: "SQL joins, pseudocode output, logical reasoning, and analytical ability.",
    questions: [
      { q: "Table A has 4 rows, Table B has 3 rows, with 2 matching keys. Max rows in LEFT JOIN A->B (unique keys)?", options: ["2", "3", "4", "7"], ans: 2, exp: "LEFT JOIN preserves all 4 rows from A." },
      { q: "Which data structure uses LIFO order?", options: ["Queue", "Stack", "Heap", "Graph"], ans: 1, exp: "Stack = Last-In, First-Out." },
      { q: "If 15 workers build a wall in 8 days, how many days for 10 workers?", options: ["10", "12", "14", "16"], ans: 1, exp: "15 * 8 / 10 = 12 days." },
      { q: "In Java, which keyword prevents a method from being overridden?", options: ["static", "final", "private", "const"], ans: 1, exp: "final prevents overriding in subclasses." },
      { q: "Choose the missing term: AZ, BY, CX, DW, ?", options: ["EV", "EU", "FV", "EW"], ans: 0, exp: "First letter +1 (E), second letter -1 (V)." }
    ]
  },
  {
    id: "full-mock-placement",
    title: "Full Mock Placement Test",
    category: "Full Mock",
    duration_sec: 900,
    description: "End-to-end timed placement simulation combining Quant, Logical, Verbal, Coding, SQL, and ML basics.",
    questions: [
      { q: "Probability of drawing a King from a standard 52-card deck:", options: ["1/13", "1/26", "1/52", "4/13"], ans: 0, exp: "4 Kings / 52 cards = 1/13." },
      { q: "Worst-case time complexity of QuickSort vs MergeSort:", options: ["Both O(n log n)", "QuickSort O(n^2), MergeSort O(n log n)", "Both O(n^2)", "QuickSort O(n log n), MergeSort O(n^2)"], ans: 1, exp: "QuickSort degrades to O(n^2) on poor pivots; MergeSort stays O(n log n)." },
      { q: "Which metric is best when False Negatives are dangerous (e.g., medical diagnosis)?", options: ["Precision", "Recall", "Specificity", "R^2"], ans: 1, exp: "Recall = TP / (TP + FN) minimizes missed positive cases." },
      { q: "What does SQL INNER JOIN return?", options: ["All left rows", "Only rows matching join condition in both tables", "Cartesian product", "All right rows"], ans: 1, exp: "INNER JOIN returns intersection matching condition." },
      { q: "A price increases 20% and then decreases 20%. Net change is:", options: ["0%", "4% increase", "4% decrease", "2% decrease"], ans: 2, exp: "100 -> 120 -> 96 = 4% net decrease." },
      { q: "Which Python structure gives O(1) average membership testing (`x in s`)?", options: ["list", "tuple", "set", "str"], ans: 2, exp: "set uses a hash table for O(1) average lookup." }
    ]
  }
];

const PLACEMENT_COMPANIES = [
  { id: "comp-tcs", company: "TCS (Ninja / Digital / Prime)", role: "System / Software Engineer", eligibility: "60%+ in 10th, 12th, UG; max 1 active backlog", ctc: "3.36 - 9.0 LPA", rounds: "NQT (Quant, Verbal, Reasoning, Coding) -> Technical -> MR/HR", status: "Researching" },
  { id: "comp-infosys", company: "Infosys (SE / DSE / SP)", role: "Systems / Specialist Programmer", eligibility: "60%+ or 6.0 CGPA; no active backlogs", ctc: "3.6 - 9.5 LPA", rounds: "Online Test (Reasoning, Math, Verbal, Pseudocode) -> Technical + HR", status: "Applied" },
  { id: "comp-wipro", company: "Wipro (Elite NTH)", role: "Project Engineer", eligibility: "60%+ in 10th/12th; 6.0 CGPA in B.E/B.Tech", ctc: "3.5 - 6.5 LPA", rounds: "Aptitude + Essay + Coding (2 Qs) -> Business Discussion", status: "Not Started" },
  { id: "comp-accenture", company: "Accenture", role: "Associate Software Engineer (ASE)", eligibility: "6.5+ CGPA, no active backlogs", ctc: "4.5 - 6.5 LPA", rounds: "Cognitive & Tech -> Coding -> Communication -> Interview", status: "Preparing" },
  { id: "comp-cognizant", company: "Cognizant (GenC / GenC Next)", role: "Programmer Analyst Trainee", eligibility: "60%+ across academics", ctc: "4.0 - 6.75 LPA", rounds: "Aptitude + Communication -> Coding/SQL -> Tech & HR", status: "Not Started" },
  { id: "comp-zoho", company: "Zoho", role: "Member Technical Staff", eligibility: "Strong C/C++/Java & problem solving (flexible CGPA)", ctc: "6.5 - 10.0 LPA", rounds: "Aptitude & C Output -> Advanced Coding -> System Design -> HR", status: "Shortlisted" }
];

const DAILY_CHALLENGES = [
  { id: "dc-1", title: "Two Sum with O(n) Hash Map", language: "Python / Java / C++", difficulty: "Easy", prompt: "Given nums = [2, 7, 11, 15] and target = 9, return indices of two numbers adding up to target.", starter: "def two_sum(nums, target):\n    seen = {}\n    # return [i, j]", hint: "Check if (target - num) is already in seen before inserting num.", solution: "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen: return [seen[target - x], i]\n        seen[x] = i" },
  { id: "dc-2", title: "Find Second Highest Salary in SQL", language: "SQL", difficulty: "Medium", prompt: "Write a SQL query to return the second highest distinct salary from Employees(id, salary).", starter: "SELECT MAX(salary) FROM Employees WHERE ...", hint: "Filter salaries strictly less than MAX(salary) or use DENSE_RANK().", solution: "SELECT MAX(salary) AS SecondHighest FROM Employees WHERE salary < (SELECT MAX(salary) FROM Employees);" }
];

const RESUME_CHECKLIST = [
  { id: "res-1", item: "1-page clean single-column layout (PDF, machine-readable text, no heavy graphics)", weight: 15 },
  { id: "res-2", item: "Quantified project bullet points (Action verb + Tech stack + Measurable impact)", weight: 25 },
  { id: "res-3", item: "2-3 real domain projects with GitHub / live demo links matching target role", weight: 20 },
  { id: "res-4", item: "Categorized Skills section (Languages, Frameworks, Databases, Tools — no vague percentages)", weight: 15 },
  { id: "res-5", item: "Relevant coursework & DSA/Coding profile stats (LeetCode/HackerRank/certifications)", weight: 15 },
  { id: "res-6", item: "Zero typos, consistent date formatting, and role-tailored keywords", weight: 10 }
];

module.exports = {
  INTERVIEW_CATEGORIES: CATS,
  INTERVIEW_BANKS,
  APTITUDE_QUIZZES,
  PLACEMENT_COMPANIES,
  DAILY_CHALLENGES,
  RESUME_CHECKLIST
};
