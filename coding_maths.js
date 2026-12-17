module.exports = {
  "CODING_TRACKS": [
    {
      "id": "c",
      "name": "C Programming",
      "tagline": "System fundamentals, memory control, pointers, and structured data.",
      "topics": [
        {
          "id": "c-basics",
          "title": "Basics & Control Flow",
          "difficulty": "Beginner",
          "explanation": "C is a procedural, compiled language where every program starts executing from main(). Variables hold typed values in memory, while if-else, switch, for, and while control execution.",
          "example_code": "#include <stdio.h>\n\nint main() {\n    int marks = 84;\n    if (marks >= 75) {\n        printf(\"Distinction: %d\\n\", marks);\n    } else {\n        printf(\"Pass: %d\\n\", marks);\n    }\n    return 0;\n}",
          "expected_output": "Distinction: 84",
          "practice_questions": [
            "Write a C program to check whether a number is prime using a for loop.",
            "Reverse an integer without converting it to a string.",
            "Print the Fibonacci series up to N terms."
          ],
          "coding_challenge": {
            "title": "Sum of Digits",
            "prompt": "Given n = 459, compute the sum of its digits (4 + 5 + 9 = 18).",
            "starter_code": "#include <stdio.h>\nint sumDigits(int n) {\n    // Write loop here\n    return 0;\n}",
            "hint": "Use n % 10 to extract the last digit and n /= 10 to drop it.",
            "solution": "int sumDigits(int n) {\n    int sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    return sum;\n}",
            "expected_output": "18"
          },
          "mcqs": [
            {
              "q": "Which header file defines printf() and scanf()?",
              "options": [
                "stdlib.h",
                "stdio.h",
                "string.h",
                "math.h"
              ],
              "ans": 1,
              "exp": "stdio.h provides standard input/output declarations."
            },
            {
              "q": "What is the format specifier for an int in printf?",
              "options": [
                "%c",
                "%f",
                "%d",
                "%s"
              ],
              "ans": 2,
              "exp": "%d prints signed decimal integers."
            }
          ]
        },
        {
          "id": "c-pointers",
          "title": "Pointers & Memory Addresses",
          "difficulty": "Intermediate",
          "explanation": "A pointer stores the memory address of another variable. Using & gets an address and * dereferences it. Pointers enable call-by-reference and dynamic memory allocation with malloc/free.",
          "example_code": "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 10, y = 25;\n    swap(&x, &y);\n    printf(\"x=%d, y=%d\\n\", x, y);\n    return 0;\n}",
          "expected_output": "x=25, y=10",
          "practice_questions": [
            "Find the length of a string using pointer arithmetic without strlen().",
            "Allocate an array of N integers dynamically using malloc() and free it.",
            "Explain the difference between a NULL pointer and a dangling pointer."
          ],
          "coding_challenge": {
            "title": "Pointer Array Sum",
            "prompt": "Traverse int arr[] = {3, 7, 2, 8} using a pointer int *p and return the sum.",
            "starter_code": "int sumPtr(int *p, int n) {\n    // Increment p instead of using arr[i]\n}",
            "hint": "Add *p to sum, then execute p++ inside a loop of n iterations.",
            "solution": "int sumPtr(int *p, int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++) s += *(p + i);\n    return s;\n}",
            "expected_output": "20"
          },
          "mcqs": [
            {
              "q": "What does &x evaluate to?",
              "options": [
                "Value of x",
                "Address of x",
                "Size of x",
                "Pointer to pointer"
              ],
              "ans": 1,
              "exp": "The address-of operator & returns the memory address of x."
            },
            {
              "q": "Which function allocates uninitialized heap memory in C?",
              "options": [
                "alloc()",
                "malloc()",
                "new()",
                "mem()"
              ],
              "ans": 1,
              "exp": "malloc(size) allocates size bytes on the heap."
            }
          ]
        },
        {
          "id": "c-arrays",
          "title": "Arrays & Strings",
          "difficulty": "Beginner",
          "explanation": "Arrays store contiguous elements of the same type indexed from 0. In C, strings are null-terminated char arrays ending with '\\0'.",
          "example_code": "#include <stdio.h>\n\nint main() {\n    int arr[5] = {12, 45, 7, 89, 23};\n    int max = arr[0];\n    for (int i = 1; i < 5; i++) {\n        if (arr[i] > max) max = arr[i];\n    }\n    printf(\"Max = %d\\n\", max);\n    return 0;\n}",
          "expected_output": "Max = 89",
          "practice_questions": [
            "Rotate an array left by K positions in-place.",
            "Check whether a string is a palindrome.",
            "Merge two sorted arrays into a third sorted array."
          ],
          "coding_challenge": {
            "title": "Second Largest Element",
            "prompt": "Find the second largest distinct integer in {10, 20, 4, 45, 99}.",
            "starter_code": "int secondMax(int arr[], int n) {\n    // Track first and second max\n}",
            "hint": "Maintain max1 and max2 initialized to INT_MIN.",
            "solution": "int secondMax(int arr[], int n) {\n    int m1 = -1e9, m2 = -1e9;\n    for(int i=0;i<n;i++){\n        if(arr[i]>m1){m2=m1;m1=arr[i];}\n        else if(arr[i]>m2 && arr[i]!=m1){m2=arr[i];}\n    }\n    return m2;\n}",
            "expected_output": "45"
          },
          "mcqs": [
            {
              "q": "What marks the end of a C string?",
              "options": [
                "EOF",
                "\\n",
                "\\0",
                "NULL pointer"
              ],
              "ans": 2,
              "exp": "Every C string ends with the null character '\\0'."
            },
            {
              "q": "Array indexing in C starts at:",
              "options": [
                "1",
                "0",
                "-1",
                "Depends on compiler"
              ],
              "ans": 1,
              "exp": "C uses zero-based indexing."
            }
          ]
        },
        {
          "id": "c-structures",
          "title": "Structures & Unions",
          "difficulty": "Intermediate",
          "explanation": "struct groups variables of different types under one name, while union shares the same memory location among all its members (size equals the largest member).",
          "example_code": "#include <stdio.h>\n\nstruct Student {\n    int id;\n    float cgpa;\n};\n\nint main() {\n    struct Student s = {101, 8.95};\n    printf(\"ID: %d, CGPA: %.2f\\n\", s.id, s.cgpa);\n    return 0;\n}",
          "expected_output": "ID: 101, CGPA: 8.95",
          "practice_questions": [
            "Create an array of 5 Student structs and print the topper.",
            "Use typedef with struct to represent a Linked List node.",
            "Compare sizeof(struct) vs sizeof(union) for int, float, char[20]."
          ],
          "coding_challenge": {
            "title": "Pointer to Struct",
            "prompt": "Access struct Student *ptr fields using the arrow operator -> and print cgpa.",
            "starter_code": "void printStudent(struct Student *ptr) {\n    // Use ptr->id and ptr->cgpa\n}",
            "hint": "ptr->field is shorthand for (*ptr).field.",
            "solution": "void printStudent(struct Student *ptr) {\n    printf(\"%d %.2f\\n\", ptr->id, ptr->cgpa);\n}",
            "expected_output": "101 8.95"
          },
          "mcqs": [
            {
              "q": "Which operator accesses a struct member through a pointer?",
              "options": [
                ".",
                "->",
                "::",
                "*"
              ],
              "ans": 1,
              "exp": "The arrow operator -> dereferences a struct pointer and accesses its field."
            },
            {
              "q": "In a union, all members share:",
              "options": [
                "Separate stack frames",
                "The same memory space",
                "Heap pointers",
                "Only static memory"
              ],
              "ans": 1,
              "exp": "Union members overlay the same memory address."
            }
          ]
        },
        {
          "id": "c-file-handling",
          "title": "File Handling",
          "difficulty": "Intermediate",
          "explanation": "C uses FILE* pointers with fopen(), fprintf(), fscanf(), fread(), fwrite(), and fclose() to persist records to disk in text or binary modes.",
          "example_code": "#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen(\"notes.txt\", \"w\");\n    if (fp != NULL) {\n        fprintf(fp, \"CareerLaunch C File I/O\\n\");\n        fclose(fp);\n        printf(\"Saved successfully\\n\");\n    }\n    return 0;\n}",
          "expected_output": "Saved successfully",
          "practice_questions": [
            "Count lines, words, and characters in a text file.",
            "Append student records to a binary file using fwrite().",
            "Copy contents of source.txt to backup.txt safely."
          ],
          "coding_challenge": {
            "title": "Safe File Open Check",
            "prompt": "Open 'data.txt' in read mode and return -1 if fopen returns NULL.",
            "starter_code": "int checkFile(const char *path) {\n    // Open and validate\n}",
            "hint": "Always verify fp != NULL before reading and call fclose(fp).",
            "solution": "int checkFile(const char *path) {\n    FILE *fp = fopen(path, \"r\");\n    if (!fp) return -1;\n    fclose(fp);\n    return 0;\n}",
            "expected_output": "0 if file exists, -1 otherwise"
          },
          "mcqs": [
            {
              "q": "Which mode opens a file for appending without erasing existing content?",
              "options": [
                "w",
                "r+",
                "a",
                "wb"
              ],
              "ans": 2,
              "exp": "'a' opens for append at end-of-file."
            },
            {
              "q": "What does fopen() return if opening fails?",
              "options": [
                "0",
                "-1",
                "NULL",
                "EOF"
              ],
              "ans": 2,
              "exp": "fopen() returns a NULL pointer on failure."
            }
          ]
        }
      ]
    },
    {
      "id": "cpp",
      "name": "C++ Programming",
      "tagline": "Object-Oriented Design, STL containers, templates, and competitive DSA.",
      "topics": [
        {
          "id": "cpp-oop",
          "title": "OOP: Classes, Inheritance & Polymorphism",
          "difficulty": "Beginner",
          "explanation": "C++ supports encapsulation, inheritance, abstraction, and polymorphism. Virtual functions enable runtime polymorphism via dynamic dispatch (vtable).",
          "example_code": "#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() { return 0; }\n};\nclass Square : public Shape {\n    double s;\npublic:\n    Square(double side) : s(side) {}\n    double area() override { return s * s; }\n};\nint main() {\n    Shape* ptr = new Square(5);\n    cout << \"Area: \" << ptr->area() << endl;\n    delete ptr;\n}",
          "expected_output": "Area: 25",
          "practice_questions": [
            "Implement a BankAccount class with private balance and deposit/withdraw methods.",
            "Demonstrate function overloading vs operator overloading.",
            "Why should base class destructors be virtual?"
          ],
          "coding_challenge": {
            "title": "Rectangle Class",
            "prompt": "Create a Rectangle class with width & height and return perimeter().",
            "starter_code": "class Rectangle {\n    int w, h;\npublic:\n    // Constructor & perimeter()\n};",
            "hint": "Perimeter is 2 * (w + h).",
            "solution": "class Rectangle {\n    int w, h;\npublic:\n    Rectangle(int w, int h) : w(w), h(h) {}\n    int perimeter() const { return 2 * (w + h); }\n};",
            "expected_output": "Perimeter for (4, 6) = 20"
          },
          "mcqs": [
            {
              "q": "Which keyword enables runtime polymorphism in C++?",
              "options": [
                "static",
                "virtual",
                "friend",
                "inline"
              ],
              "ans": 1,
              "exp": "virtual tells the compiler to resolve calls dynamically using the vtable."
            },
            {
              "q": "Default access specifier for a C++ class is:",
              "options": [
                "public",
                "protected",
                "private",
                "internal"
              ],
              "ans": 2,
              "exp": "Class members are private by default (unlike struct, which is public)."
            }
          ]
        },
        {
          "id": "cpp-stl",
          "title": "STL Containers & Iterators",
          "difficulty": "Intermediate",
          "explanation": "The Standard Template Library provides vector, map, unordered_map, set, stack, queue, and priority_queue—essential for fast interview coding.",
          "example_code": "#include <iostream>\n#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {2, 7, 11, 15};\n    unordered_map<int, int> seen;\n    for (int i = 0; i < (int)nums.size(); i++) {\n        int need = 9 - nums[i];\n        if (seen.count(need)) {\n            cout << seen[need] << \" \" << i << endl;\n        }\n        seen[nums[i]] = i;\n    }\n}",
          "expected_output": "0 1",
          "practice_questions": [
            "Count word frequencies using unordered_map<string, int>.",
            "Find top K largest elements using priority_queue.",
            "Compare std::map (O(log n)) vs std::unordered_map (O(1) avg)."
          ],
          "coding_challenge": {
            "title": "Unique Elements Count",
            "prompt": "Use std::set<int> to count distinct values in {4, 2, 4, 9, 2, 1}.",
            "starter_code": "int countDistinct(const vector<int>& v) {\n    // Insert into set\n}",
            "hint": "Construct set<int> s(v.begin(), v.end()); return s.size();",
            "solution": "int countDistinct(const vector<int>& v) {\n    set<int> s(v.begin(), v.end());\n    return s.size();\n}",
            "expected_output": "4"
          },
          "mcqs": [
            {
              "q": "Average lookup time complexity of unordered_map is:",
              "options": [
                "O(n)",
                "O(log n)",
                "O(1)",
                "O(n log n)"
              ],
              "ans": 2,
              "exp": "unordered_map uses hash tables with O(1) average lookup."
            },
            {
              "q": "Which STL container defaults to a max-heap?",
              "options": [
                "queue",
                "deque",
                "priority_queue",
                "set"
              ],
              "ans": 2,
              "exp": "priority_queue puts the largest element on top by default."
            }
          ]
        },
        {
          "id": "cpp-templates",
          "title": "Templates & Generic Programming",
          "difficulty": "Intermediate",
          "explanation": "Templates allow functions and classes to operate with generic types resolved at compile time without code duplication.",
          "example_code": "#include <iostream>\nusing namespace std;\n\ntemplate <typename T>\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    cout << getMax(10, 20) << \" \" << getMax(3.5, 2.1) << endl;\n}",
          "expected_output": "20 3.5",
          "practice_questions": [
            "Write a template Pair<T1, T2> class.",
            "Implement a generic swapValues(T& a, T& b) function.",
            "Explain compile-time polymorphism vs runtime polymorphism."
          ],
          "coding_challenge": {
            "title": "Generic Array Max",
            "prompt": "Write a function template arrayMax(T arr[], int n) returning the maximum element.",
            "starter_code": "template <typename T>\nT arrayMax(T arr[], int n) {\n    // Loop and compare\n}",
            "hint": "Start with T best = arr[0]; and update if arr[i] > best.",
            "solution": "template <typename T>\nT arrayMax(T arr[], int n) {\n    T best = arr[0];\n    for(int i=1; i<n; i++) if(arr[i] > best) best = arr[i];\n    return best;\n}",
            "expected_output": "Max element of any comparable type"
          },
          "mcqs": [
            {
              "q": "When are C++ templates instantiated?",
              "options": [
                "At runtime",
                "At compile time",
                "During linking only",
                "By the OS loader"
              ],
              "ans": 1,
              "exp": "The compiler generates concrete code for each used type at compile time."
            },
            {
              "q": "Which keyword pair introduces a template type parameter?",
              "options": [
                "generic<T>",
                "template<typename T>",
                "type<T>",
                "macro<T>"
              ],
              "ans": 1,
              "exp": "template <typename T> or template <class T> is standard C++."
            }
          ]
        },
        {
          "id": "cpp-algorithms",
          "title": "STL Algorithms & Lambdas",
          "difficulty": "Intermediate",
          "explanation": "<algorithm> offers sort(), binary_search(), lower_bound(), accumulate(), and reverse(), often paired with concise C++ lambda expressions.",
          "example_code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 1, 9, 3};\n    sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\n    for (int x : v) cout << x << \" \";\n}",
          "expected_output": "9 5 3 1",
          "practice_questions": [
            "Sort a vector of pairs by second value ascending.",
            "Use lower_bound() to find the first element >= target.",
            "Explain comparator strict weak ordering."
          ],
          "coding_challenge": {
            "title": "Custom Pair Sort",
            "prompt": "Sort vector<pair<string,int>> students descending by score.",
            "starter_code": "sort(students.begin(), students.end(), [](auto& a, auto& b) {\n    // return condition\n});",
            "hint": "Compare a.second > b.second.",
            "solution": "sort(students.begin(), students.end(), [](const auto& a, const auto& b) {\n    return a.second > b.second;\n});",
            "expected_output": "Sorted descending by score"
          },
          "mcqs": [
            {
              "q": "What is the worst-case time complexity of std::sort in C++?",
              "options": [
                "O(n^2)",
                "O(n log n)",
                "O(n)",
                "O(log n)"
              ],
              "ans": 1,
              "exp": "std::sort uses Introsort, guaranteeing O(n log n) worst-case."
            },
            {
              "q": "lower_bound returns an iterator to the first element that is:",
              "options": [
                "< target",
                "<= target",
                ">= target",
                "== target"
              ],
              "ans": 2,
              "exp": "lower_bound finds the first position not less than (>=) target."
            }
          ]
        },
        {
          "id": "cpp-dsa",
          "title": "DSA in C++ (Two Pointers & Sliding Window)",
          "difficulty": "Advanced",
          "explanation": "C++ shines in DSA interviews due to zero-overhead abstractions, fast I/O, and STL containers for two-pointer, sliding window, and graph traversals.",
          "example_code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint maxWindowSum(vector<int>& a, int k) {\n    int win = 0, best = 0;\n    for (int i = 0; i < (int)a.size(); i++) {\n        win += a[i];\n        if (i >= k) win -= a[i - k];\n        if (i >= k - 1) best = max(best, win);\n    }\n    return best;\n}\nint main() {\n    vector<int> a = {2, 1, 5, 1, 3, 2};\n    cout << maxWindowSum(a, 3) << endl;\n}",
          "expected_output": "9",
          "practice_questions": [
            "Find the longest substring without repeating characters.",
            "Detect cycle in a linked list using Floyd's slow/fast pointers.",
            "Implement BFS shortest path on an unweighted graph."
          ],
          "coding_challenge": {
            "title": "Two Sum Sorted Array",
            "prompt": "Given sorted array {1, 2, 4, 6, 10} and target=8, return 1-based indices using two pointers.",
            "starter_code": "pair<int,int> twoSumSorted(vector<int>& a, int target) {\n    int l = 0, r = a.size() - 1;\n    // Move pointers\n}",
            "hint": "If sum < target increment l; if sum > target decrement r.",
            "solution": "pair<int,int> twoSumSorted(vector<int>& a, int target) {\n    int l = 0, r = (int)a.size() - 1;\n    while (l < r) {\n        int s = a[l] + a[r];\n        if (s == target) return {l+1, r+1};\n        if (s < target) l++; else r--;\n    }\n    return {-1, -1};\n}",
            "expected_output": "(2, 4)"
          },
          "mcqs": [
            {
              "q": "What is the time complexity of the sliding window algorithm above?",
              "options": [
                "O(n*k)",
                "O(n)",
                "O(n log n)",
                "O(k^2)"
              ],
              "ans": 1,
              "exp": "Each element enters and leaves the window at most once: O(n)."
            },
            {
              "q": "Which traversal uses a Queue data structure?",
              "options": [
                "DFS",
                "BFS",
                "Inorder",
                "Postorder"
              ],
              "ans": 1,
              "exp": "Breadth-First Search explores level by level using a queue."
            }
          ]
        }
      ]
    },
    {
      "id": "java",
      "name": "Java Programming",
      "tagline": "Core Java, JVM internals, OOP, Collections Framework, and backend readiness.",
      "topics": [
        {
          "id": "java-core",
          "title": "Core Java & JVM Fundamentals",
          "difficulty": "Beginner",
          "explanation": "Java compiles source code (.java) into platform-independent bytecode (.class) executed by the JVM. Strings are immutable and stored efficiently via the String Pool.",
          "example_code": "public class HelloJava {\n    public static void main(String[] args) {\n        String s1 = \"CareerLaunch\";\n        String s2 = new String(\"CareerLaunch\");\n        System.out.println(s1 == s2);\n        System.out.println(s1.equals(s2));\n    }\n}",
          "expected_output": "false\ntrue",
          "practice_questions": [
            "Explain the difference between JDK, JRE, and JVM.",
            "Why are Strings immutable in Java?",
            "Compare String, StringBuilder, and StringBuffer."
          ],
          "coding_challenge": {
            "title": "Reverse Words with StringBuilder",
            "prompt": "Reverse the characters of 'Java' using StringBuilder.",
            "starter_code": "String reverseStr(String s) {\n    // Use StringBuilder\n}",
            "hint": "return new StringBuilder(s).reverse().toString();",
            "solution": "String reverseStr(String s) {\n    return new StringBuilder(s).reverse().toString();\n}",
            "expected_output": "avaJ"
          },
          "mcqs": [
            {
              "q": "What does == compare when used on two Java objects?",
              "options": [
                "Object contents",
                "Memory references",
                "Hash codes",
                "Class names"
              ],
              "ans": 1,
              "exp": "== compares object references, whereas .equals() compares values (when overridden)."
            },
            {
              "q": "Which component executes Java bytecode?",
              "options": [
                "javac",
                "JVM",
                "Maven",
                "JAR"
              ],
              "ans": 1,
              "exp": "The Java Virtual Machine interprets/JIT-compiles bytecode."
            }
          ]
        },
        {
          "id": "java-oop",
          "title": "OOP, Interfaces & Abstract Classes",
          "difficulty": "Beginner",
          "explanation": "Java achieves abstraction using abstract classes (partial implementation, state allowed) and interfaces (contracts, multiple inheritance of type).",
          "example_code": "interface Payable {\n    double calculatePay();\n}\nclass Intern implements Payable {\n    double stipend;\n    Intern(double s) { this.stipend = s; }\n    public double calculatePay() { return stipend; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Payable p = new Intern(25000);\n        System.out.println(p.calculatePay());\n    }\n}",
          "expected_output": "25000.0",
          "practice_questions": [
            "Compare abstract class vs interface in Java 8+.",
            "Explain method overloading vs method overriding.",
            "What does the final keyword do on classes, methods, and variables?"
          ],
          "coding_challenge": {
            "title": "Override toString()",
            "prompt": "Override toString() in a Student class to print 'Name (Roll)'.",
            "starter_code": "class Student {\n    String name; int roll;\n    // Add constructor and toString()\n}",
            "hint": "@Override public String toString() { return name + \" (\" + roll + \")\"; }",
            "solution": "class Student {\n    String name; int roll;\n    Student(String n, int r) { name = n; roll = r; }\n    @Override public String toString() { return name + \" (\" + roll + \")\"; }\n}",
            "expected_output": "Asha (12)"
          },
          "mcqs": [
            {
              "q": "Can a Java class implement multiple interfaces?",
              "options": [
                "No",
                "Yes",
                "Only 2",
                "Only abstract classes can"
              ],
              "ans": 1,
              "exp": "Java supports implementing multiple interfaces separated by commas."
            },
            {
              "q": "Which keyword prevents a class from being subclassed?",
              "options": [
                "static",
                "abstract",
                "final",
                "sealed"
              ],
              "ans": 2,
              "exp": "A final class cannot be extended."
            }
          ]
        },
        {
          "id": "java-collections",
          "title": "Collections Framework",
          "difficulty": "Intermediate",
          "explanation": "java.util provides List (ArrayList, LinkedList), Set (HashSet, TreeSet), and Map (HashMap, LinkedHashMap, TreeMap) for clean data manipulation.",
          "example_code": "import java.util.*;\n\npublic class FreqCount {\n    public static void main(String[] args) {\n        String[] skills = {\"Java\", \"SQL\", \"Java\", \"Spring\"};\n        Map<String, Integer> map = new HashMap<>();\n        for (String s : skills) map.put(s, map.getOrDefault(s, 0) + 1);\n        System.out.println(map);\n    }\n}",
          "expected_output": "{Java=2, SQL=1, Spring=1}",
          "practice_questions": [
            "Explain how HashMap works internally (buckets, hashCode, equals, treeify).",
            "Compare ArrayList vs LinkedList performance.",
            "Sort a List<Employee> by salary using Comparator."
          ],
          "coding_challenge": {
            "title": "Deduplicate List Preserving Order",
            "prompt": "Remove duplicates from [3, 1, 3, 2] while preserving insertion order.",
            "starter_code": "List<Integer> unique(List<Integer> nums) {\n    // Use LinkedHashSet\n}",
            "hint": "return new ArrayList<>(new LinkedHashSet<>(nums));",
            "solution": "List<Integer> unique(List<Integer> nums) {\n    return new ArrayList<>(new LinkedHashSet<>(nums));\n}",
            "expected_output": "[3, 1, 2]"
          },
          "mcqs": [
            {
              "q": "Which Map implementation maintains sorted key order?",
              "options": [
                "HashMap",
                "LinkedHashMap",
                "TreeMap",
                "WeakHashMap"
              ],
              "ans": 2,
              "exp": "TreeMap uses a Red-Black tree to keep keys sorted."
            },
            {
              "q": "If two objects are equal via equals(), their hashCode() must be:",
              "options": [
                "Different",
                "Identical",
                "Zero",
                "Negative"
              ],
              "ans": 1,
              "exp": "The equals-hashCode contract requires equal objects to return the same hashCode."
            }
          ]
        },
        {
          "id": "java-exceptions",
          "title": "Exception Handling",
          "difficulty": "Intermediate",
          "explanation": "Java separates Checked Exceptions (compile-time, e.g., IOException) from Unchecked RuntimeExceptions (e.g., NullPointerException). Try-with-resources automatically closes AutoCloseable resources.",
          "example_code": "public class SafeDivide {\n    static int divide(int a, int b) {\n        if (b == 0) throw new IllegalArgumentException(\"Divisor cannot be 0\");\n        return a / b;\n    }\n    public static void main(String[] args) {\n        try {\n            System.out.println(divide(10, 0));\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Caught: \" + e.getMessage());\n        }\n    }\n}",
          "expected_output": "Caught: Divisor cannot be 0",
          "practice_questions": [
            "Create a custom InsufficientBalanceException class.",
            "Explain throw vs throws vs finally.",
            "When does a finally block NOT execute?"
          ],
          "coding_challenge": {
            "title": "Custom Validation Exception",
            "prompt": "Throw IllegalArgumentException if age < 18 in validateAge(int age).",
            "starter_code": "void validateAge(int age) {\n    // Check and throw\n}",
            "hint": "if (age < 18) throw new IllegalArgumentException(\"Underage\");",
            "solution": "void validateAge(int age) {\n    if (age < 18) throw new IllegalArgumentException(\"Must be 18+\");\n}",
            "expected_output": "Throws exception when age < 18"
          },
          "mcqs": [
            {
              "q": "Which exception type is checked at compile time?",
              "options": [
                "NullPointerException",
                "IOException",
                "ArithmeticException",
                "ArrayIndexOutOfBoundsException"
              ],
              "ans": 1,
              "exp": "IOException is a checked exception."
            },
            {
              "q": "Which block runs regardless of whether an exception occurred?",
              "options": [
                "catch",
                "throw",
                "finally",
                "else"
              ],
              "ans": 2,
              "exp": "finally executes after try/catch (unless the JVM exits)."
            }
          ]
        },
        {
          "id": "java-dsa",
          "title": "DSA in Java (Stacks, Queues & Trees)",
          "difficulty": "Advanced",
          "explanation": "Use ArrayDeque (faster than Stack) for LIFO/FIFO problems and TreeNode recursion for binary tree interviews.",
          "example_code": "import java.util.*;\npublic class ValidParens {\n    public static boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n    public static void main(String[] args) {\n        System.out.println(isValid(\"(())\"));\n    }\n}",
          "expected_output": "true",
          "practice_questions": [
            "Implement Level Order Traversal of a Binary Tree using LinkedList Queue.",
            "Find Next Greater Element using a monotonic stack.",
            "Implement LRU Cache using LinkedHashMap or Doubly Linked List."
          ],
          "coding_challenge": {
            "title": "Balanced Brackets Check",
            "prompt": "Extend valid parentheses to handle (), {}, and [].",
            "starter_code": "boolean isValidAll(String s) {\n    // Push expected closing bracket\n}",
            "hint": "Map '('->')', '['->']', '{'->'}' and push expected closer.",
            "solution": "boolean isValidAll(String s) {\n    Deque<Character> st = new ArrayDeque<>();\n    for(char c : s.toCharArray()) {\n        if(c=='(') st.push(')');\n        else if(c=='{') st.push('}');\n        else if(c=='[') st.push(']');\n        else if(st.isEmpty() || st.pop()!=c) return false;\n    }\n    return st.isEmpty();\n}",
            "expected_output": "true for '{[()]}', false for '{[(])}'"
          },
          "mcqs": [
            {
              "q": "Which Java class is recommended over java.util.Stack for stack operations?",
              "options": [
                "Vector",
                "ArrayDeque",
                "HashSet",
                "PriorityQueue"
              ],
              "ans": 1,
              "exp": "ArrayDeque is unsynchronized and faster than legacy Vector-based Stack."
            },
            {
              "q": "Time complexity of searching a balanced BST of N nodes is:",
              "options": [
                "O(1)",
                "O(log N)",
                "O(N)",
                "O(N^2)"
              ],
              "ans": 1,
              "exp": "Height of a balanced BST is O(log N)."
            }
          ]
        }
      ]
    },
    {
      "id": "python",
      "name": "Python Programming",
      "tagline": "Clean syntax, data structures, OOP, NumPy/Pandas, and rapid problem solving.",
      "topics": [
        {
          "id": "py-basics",
          "title": "Basics, Lists, Dicts & Comprehensions",
          "difficulty": "Beginner",
          "explanation": "Python is dynamically typed and expressive. Lists (mutable), Tuples (immutable), Sets (unique), and Dicts (hash maps) form the core toolkit, along with list comprehensions.",
          "example_code": "scores = [72, 88, 91, 65, 95]\nhigh_scores = [s for s in scores if s >= 85]\nprint(\"Top scores:\", high_scores)\nprint(\"Average:\", sum(scores) / len(scores))",
          "expected_output": "Top scores: [88, 91, 95]\nAverage: 82.2",
          "practice_questions": [
            "Count character frequencies in a string using a dictionary.",
            "Flatten a 2D list [[1,2],[3,4]] using a list comprehension.",
            "Explain the difference between a list and a tuple."
          ],
          "coding_challenge": {
            "title": "Even Squares",
            "prompt": "Return squares of all even numbers from 1 to 10 using a list comprehension.",
            "starter_code": "def even_squares():\n    # Use [x**2 for x in ...]\n    pass",
            "hint": "[x**2 for x in range(1, 11) if x % 2 == 0]",
            "solution": "def even_squares():\n    return [x**2 for x in range(1, 11) if x % 2 == 0]",
            "expected_output": "[4, 16, 36, 64, 100]"
          },
          "mcqs": [
            {
              "q": "Which Python built-in collection is immutable?",
              "options": [
                "list",
                "dict",
                "set",
                "tuple"
              ],
              "ans": 3,
              "exp": "Tuples cannot be modified after creation."
            },
            {
              "q": "What does len({'a': 1, 'b': 2}) return?",
              "options": [
                "4",
                "2",
                "1",
                "Error"
              ],
              "ans": 1,
              "exp": "len() on a dict returns the number of key-value pairs."
            }
          ]
        },
        {
          "id": "py-functions",
          "title": "Functions, Decorators & Generators",
          "difficulty": "Intermediate",
          "explanation": "Python functions are first-class objects. *args/**kwargs accept variable arguments, decorators wrap functions cleanly, and yield creates memory-efficient generators.",
          "example_code": "def log_call(fn):\n    def wrapper(*args, **kwargs):\n        print(f\"Calling {fn.__name__}\")\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef add(a, b):\n    return a + b\n\nprint(add(3, 4))",
          "expected_output": "Calling add\n7",
          "practice_questions": [
            "Write a generator yielding the first N Fibonacci numbers.",
            "Explain *args vs **kwargs with an example.",
            "Create a timing decorator using time.perf_counter()."
          ],
          "coding_challenge": {
            "title": "Countdown Generator",
            "prompt": "Write a generator function countdown(n) yielding n down to 1.",
            "starter_code": "def countdown(n):\n    while n > 0:\n        # yield here",
            "hint": "yield n, then n -= 1.",
            "solution": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1",
            "expected_output": "3, 2, 1 for countdown(3)"
          },
          "mcqs": [
            {
              "q": "Which keyword turns a Python function into a generator?",
              "options": [
                "return",
                "yield",
                "async",
                "lambda"
              ],
              "ans": 1,
              "exp": "yield pauses execution and returns values lazily."
            },
            {
              "q": "What type is **kwargs inside a function?",
              "options": [
                "list",
                "tuple",
                "dict",
                "set"
              ],
              "ans": 2,
              "exp": "**kwargs collects keyword arguments into a dictionary."
            }
          ]
        },
        {
          "id": "py-oop",
          "title": "Python OOP & Dunder Methods",
          "difficulty": "Intermediate",
          "explanation": "Classes define __init__ for initialization and special dunder methods like __str__, __repr__, and __len__ to integrate cleanly with Python syntax.",
          "example_code": "class Course:\n    def __init__(self, name, modules):\n        self.name = name\n        self.modules = modules\n    def __len__(self):\n        return len(self.modules)\n\nc = Course(\"ML Track\", [\"NumPy\", \"Pandas\", \"Sklearn\"])\nprint(c.name, len(c))",
          "expected_output": "ML Track 3",
          "practice_questions": [
            "Difference between @staticmethod and @classmethod.",
            "Implement a Vector2D class supporting + via __add__.",
            "How does Python handle private attributes (_name vs __name)?"
          ],
          "coding_challenge": {
            "title": "BankWallet Class",
            "prompt": "Create BankWallet with balance=0 and deposit(amt) / withdraw(amt) methods.",
            "starter_code": "class BankWallet:\n    def __init__(self, balance=0):\n        self.balance = balance",
            "hint": "Guard withdraw so balance never goes negative.",
            "solution": "class BankWallet:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amt):\n        self.balance += amt\n    def withdraw(self, amt):\n        if amt <= self.balance: self.balance -= amt",
            "expected_output": "Updated balance after transactions"
          },
          "mcqs": [
            {
              "q": "What is the first parameter of an instance method in Python?",
              "options": [
                "this",
                "self",
                "cls",
                "obj"
              ],
              "ans": 1,
              "exp": "By convention, self refers to the instance."
            },
            {
              "q": "Which dunder method controls len(obj)?",
              "options": [
                "__size__",
                "__count__",
                "__len__",
                "__str__"
              ],
              "ans": 2,
              "exp": "__len__ is invoked by len(obj)."
            }
          ]
        },
        {
          "id": "py-libraries",
          "title": "Essential Libraries (NumPy & Pandas)",
          "difficulty": "Intermediate",
          "explanation": "NumPy delivers vectorized C-speed n-dimensional arrays, while Pandas provides DataFrames for tabular cleaning, grouping, and aggregation.",
          "example_code": "import numpy as np\narr = np.array([10, 20, 30, 40])\nprint(\"Mean:\", arr.mean(), \"Scaled:\", arr * 2)",
          "expected_output": "Mean: 25.0 Scaled: [20 40 60 80]",
          "practice_questions": [
            "Group a Pandas DataFrame by department and compute average salary.",
            "Handle missing NaN values with fillna() vs dropna().",
            "Why is NumPy vectorization much faster than Python for-loops?"
          ],
          "coding_challenge": {
            "title": "Normalize Array",
            "prompt": "Normalize arr = [2, 4, 6, 8] using min-max scaling: (x - min) / (max - min).",
            "starter_code": "def minmax_scale(arr):\n    # Use min(arr) and max(arr)\n    pass",
            "hint": "lo, hi = min(arr), max(arr); return [(x - lo)/(hi - lo) for x in arr]",
            "solution": "def minmax_scale(arr):\n    lo, hi = min(arr), max(arr)\n    return [(x - lo) / (hi - lo) for x in arr]",
            "expected_output": "[0.0, 0.333, 0.667, 1.0]"
          },
          "mcqs": [
            {
              "q": "Which Pandas method selects rows by label?",
              "options": [
                "iloc[]",
                "loc[]",
                "pick[]",
                "row[]"
              ],
              "ans": 1,
              "exp": "loc[] uses labels while iloc[] uses integer positions."
            },
            {
              "q": "NumPy arrays require all elements to have:",
              "options": [
                "Different types",
                "A uniform data type",
                "String keys",
                "Sorted order"
              ],
              "ans": 1,
              "exp": "Homogeneous dtype allows contiguous memory & vectorization."
            }
          ]
        },
        {
          "id": "py-problem-solving",
          "title": "Problem Solving & Pythonic Idioms",
          "difficulty": "Advanced",
          "explanation": "Use collections.Counter, defaultdict, heapq, and bisect to write concise, optimal interview solutions.",
          "example_code": "from collections import Counter\nwords = [\"ml\", \"sql\", \"ml\", \"python\", \"sql\", \"ml\"]\nprint(Counter(words).most_common(2))",
          "expected_output": "[('ml', 3), ('sql', 2)]",
          "practice_questions": [
            "Group anagrams together from a list of strings using defaultdict(list).",
            "Find K most frequent elements using Counter + heapq.",
            "Check if two strings are anagrams in O(n)."
          ],
          "coding_challenge": {
            "title": "Group Anagrams",
            "prompt": "Group ['eat','tea','tan','ate','nat','bat'] into anagram buckets.",
            "starter_code": "from collections import defaultdict\ndef group_anagrams(strs):\n    pass",
            "hint": "Use tuple(sorted(word)) as the dictionary key.",
            "solution": "from collections import defaultdict\ndef group_anagrams(strs):\n    groups = defaultdict(list)\n    for s in strs:\n        groups[''.join(sorted(s))].append(s)\n    return list(groups.values())",
            "expected_output": "[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]"
          },
          "mcqs": [
            {
              "q": "Which module provides Counter and deque?",
              "options": [
                "itertools",
                "functools",
                "collections",
                "heapq"
              ],
              "ans": 2,
              "exp": "collections houses Counter, deque, defaultdict, and namedtuple."
            },
            {
              "q": "Time complexity of 'x in my_set' on average is:",
              "options": [
                "O(n)",
                "O(log n)",
                "O(1)",
                "O(n^2)"
              ],
              "ans": 2,
              "exp": "Python sets are hash tables with O(1) average membership checks."
            }
          ]
        }
      ]
    },
    {
      "id": "sql",
      "name": "SQL & Databases",
      "tagline": "Relational queries, JOINs, subqueries, aggregations, and schema design.",
      "topics": [
        {
          "id": "sql-queries",
          "title": "SELECT, WHERE, ORDER BY & LIMIT",
          "difficulty": "Beginner",
          "explanation": "SQL retrieves and filters relational rows declaratively. Logical execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.",
          "example_code": "SELECT name, cgpa\nFROM students\nWHERE branch = 'CSE' AND cgpa >= 8.0\nORDER BY cgpa DESC\nLIMIT 5;",
          "expected_output": "Top 5 CSE students with CGPA >= 8.0 sorted highest first",
          "practice_questions": [
            "Fetch distinct departments from the employees table.",
            "Find students whose name starts with 'A' using LIKE.",
            "Difference between WHERE and HAVING."
          ],
          "coding_challenge": {
            "title": "Filter Active Offers",
            "prompt": "Write a query to select company, role from placements where ctc >= 10 ordered by ctc DESC.",
            "starter_code": "SELECT company, role\nFROM placements\n-- Add WHERE and ORDER BY",
            "hint": "WHERE ctc >= 10 ORDER BY ctc DESC;",
            "solution": "SELECT company, role FROM placements WHERE ctc >= 10 ORDER BY ctc DESC;",
            "expected_output": "Filtered rows sorted by highest CTC"
          },
          "mcqs": [
            {
              "q": "Which clause runs BEFORE SELECT in SQL execution order?",
              "options": [
                "ORDER BY",
                "LIMIT",
                "WHERE",
                "OFFSET"
              ],
              "ans": 2,
              "exp": "WHERE filters rows before columns are projected in SELECT."
            },
            {
              "q": "Which keyword removes duplicate rows from output?",
              "options": [
                "UNIQUE",
                "DISTINCT",
                "ONLY",
                "SINGLE"
              ],
              "ans": 1,
              "exp": "SELECT DISTINCT returns unique rows."
            }
          ]
        },
        {
          "id": "sql-joins",
          "title": "INNER, LEFT, RIGHT & SELF JOINs",
          "difficulty": "Intermediate",
          "explanation": "JOINs combine rows across related tables using foreign keys. INNER JOIN keeps matches; LEFT JOIN keeps all left rows even without a right match (filling NULL).",
          "example_code": "SELECT s.name, a.company, a.status\nFROM students s\nLEFT JOIN applications a ON s.id = a.student_id;",
          "expected_output": "All students listed along with their applications (NULL if none)",
          "practice_questions": [
            "Find employees who earn more than their manager using a SELF JOIN.",
            "List customers who have never placed an order using LEFT JOIN + IS NULL.",
            "Difference between INNER JOIN and CROSS JOIN."
          ],
          "coding_challenge": {
            "title": "Students Without Applications",
            "prompt": "Find students(id, name) who have 0 rows in applications(student_id).",
            "starter_code": "SELECT s.id, s.name\nFROM students s\nLEFT JOIN applications a ON s.id = a.student_id\n-- Filter unmatched",
            "hint": "WHERE a.student_id IS NULL;",
            "solution": "SELECT s.id, s.name FROM students s LEFT JOIN applications a ON s.id = a.student_id WHERE a.student_id IS NULL;",
            "expected_output": "Students with zero applications"
          },
          "mcqs": [
            {
              "q": "Which JOIN returns all rows from the left table and matching rows from the right?",
              "options": [
                "INNER JOIN",
                "LEFT JOIN",
                "RIGHT JOIN",
                "CROSS JOIN"
              ],
              "ans": 1,
              "exp": "LEFT JOIN preserves every row from the left table."
            },
            {
              "q": "Joining a table to itself is called:",
              "options": [
                "Auto Join",
                "Self Join",
                "Loop Join",
                "Natural Join"
              ],
              "ans": 1,
              "exp": "A Self Join aliases the same table twice."
            }
          ]
        },
        {
          "id": "sql-subqueries",
          "title": "Subqueries & CTEs",
          "difficulty": "Intermediate",
          "explanation": "Subqueries nest a SELECT inside another query. Common Table Expressions (WITH cte AS (...)) make multi-step logic readable and modular.",
          "example_code": "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);",
          "expected_output": "Employees earning strictly above the company average",
          "practice_questions": [
            "Find the 2nd highest salary using a subquery or DENSE_RANK().",
            "Rewrite a nested subquery using a WITH CTE.",
            "Explain IN vs EXISTS performance differences."
          ],
          "coding_challenge": {
            "title": "Second Highest Salary",
            "prompt": "Write SQL to find the second highest distinct salary in employees.",
            "starter_code": "SELECT MAX(salary)\nFROM employees\nWHERE salary < (-- subquery);",
            "hint": "WHERE salary < (SELECT MAX(salary) FROM employees);",
            "solution": "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
            "expected_output": "Second highest salary value"
          },
          "mcqs": [
            {
              "q": "Which clause defines a Common Table Expression (CTE)?",
              "options": [
                "DEFINE",
                "WITH",
                "TEMP",
                "VIEW"
              ],
              "ans": 1,
              "exp": "WITH cte_name AS (...) defines a CTE."
            },
            {
              "q": "Which window function assigns consecutive ranks without gaps on ties?",
              "options": [
                "RANK()",
                "ROW_NUMBER()",
                "DENSE_RANK()",
                "NTILE()"
              ],
              "ans": 2,
              "exp": "DENSE_RANK() does not skip numbers after ties."
            }
          ]
        },
        {
          "id": "sql-group",
          "title": "Group Functions & HAVING",
          "difficulty": "Beginner",
          "explanation": "Aggregate functions (COUNT, SUM, AVG, MIN, MAX) summarize rows per GROUP BY bucket, and HAVING filters aggregated groups.",
          "example_code": "SELECT dept, COUNT(*) AS emp_count, AVG(salary) AS avg_sal\nFROM employees\nGROUP BY dept\nHAVING COUNT(*) >= 3;",
          "expected_output": "Departments with at least 3 employees and their average salary",
          "practice_questions": [
            "Difference between COUNT(*) and COUNT(column_name).",
            "Find duplicate emails in a users table using GROUP BY + HAVING.",
            "Compute monthly revenue totals from an orders table."
          ],
          "coding_challenge": {
            "title": "Detect Duplicate Emails",
            "prompt": "Return all emails appearing more than once in users(email).",
            "starter_code": "SELECT email\nFROM users\nGROUP BY email\n-- Add HAVING",
            "hint": "HAVING COUNT(*) > 1;",
            "solution": "SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1;",
            "expected_output": "Duplicate email addresses"
          },
          "mcqs": [
            {
              "q": "COUNT(col) ignores which values?",
              "options": [
                "0",
                "Negative numbers",
                "NULL",
                "Empty strings"
              ],
              "ans": 2,
              "exp": "COUNT(col) counts non-NULL values only."
            },
            {
              "q": "Which clause filters aggregated groups?",
              "options": [
                "WHERE",
                "HAVING",
                "FILTER",
                "ORDER BY"
              ],
              "ans": 1,
              "exp": "HAVING operates after GROUP BY."
            }
          ]
        },
        {
          "id": "sql-design",
          "title": "Database Design, Normalization & Indexes",
          "difficulty": "Advanced",
          "explanation": "Normalization (1NF, 2NF, 3NF) eliminates redundancy and update anomalies. Primary/Foreign keys enforce integrity, while B-Tree indexes speed up lookups.",
          "example_code": "CREATE TABLE enrollments (\n    id INT PRIMARY KEY AUTO_INCREMENT,\n    student_id INT NOT NULL,\n    course_id INT NOT NULL,\n    FOREIGN KEY (student_id) REFERENCES students(id),\n    INDEX idx_student (student_id)\n);",
          "expected_output": "Normalized junction table with FK constraint and index",
          "practice_questions": [
            "Explain 1NF, 2NF, and 3NF with an example table.",
            "Explain ACID properties in database transactions.",
            "When can adding too many indexes hurt performance?"
          ],
          "coding_challenge": {
            "title": "Many-to-Many Schema",
            "prompt": "Design a junction table linking students and skills with composite uniqueness.",
            "starter_code": "CREATE TABLE student_skills (\n    student_id INT,\n    skill_id INT,\n    -- Add PRIMARY KEY\n);",
            "hint": "PRIMARY KEY (student_id, skill_id)",
            "solution": "CREATE TABLE student_skills (\n    student_id INT NOT NULL,\n    skill_id INT NOT NULL,\n    PRIMARY KEY (student_id, skill_id)\n);",
            "expected_output": "Valid M:N bridge table"
          },
          "mcqs": [
            {
              "q": "Which normal form removes transitive dependencies?",
              "options": [
                "1NF",
                "2NF",
                "3NF",
                "UNF"
              ],
              "ans": 2,
              "exp": "3NF requires no non-key attribute depend transitively on the primary key."
            },
            {
              "q": "In ACID, what does 'I' stand for?",
              "options": [
                "Integrity",
                "Isolation",
                "Indexing",
                "Idempotency"
              ],
              "ans": 1,
              "exp": "ACID = Atomicity, Consistency, Isolation, Durability."
            }
          ]
        }
      ]
    },
    {
      "id": "ml",
      "name": "Machine Learning",
      "tagline": "Supervised & unsupervised learning, evaluation metrics, and end-to-end ML pipelines.",
      "topics": [
        {
          "id": "ml-regression",
          "title": "Regression (Linear & Ridge/Lasso)",
          "difficulty": "Beginner",
          "explanation": "Regression predicts continuous numerical values by fitting y = w*x + b to minimize Mean Squared Error. Regularization (L1 Lasso, L2 Ridge) prevents overfitting.",
          "example_code": "from sklearn.linear_model import LinearRegression\nX = [[1], [2], [3], [4]]\ny = [3, 5, 7, 9]\nmodel = LinearRegression().fit(X, y)\nprint('Prediction for 5:', model.predict([[5]])[0])",
          "expected_output": "Prediction for 5: 11.0",
          "practice_questions": [
            "Explain Gradient Descent and learning rate.",
            "Compare L1 (Lasso) vs L2 (Ridge) regularization.",
            "Interpret R-squared and RMSE metrics."
          ],
          "coding_challenge": {
            "title": "Mean Squared Error",
            "prompt": "Compute MSE between y_true=[3, 5, 7] and y_pred=[2.5, 5.5, 7].",
            "starter_code": "def mse(y_true, y_pred):\n    # Average squared difference\n    pass",
            "hint": "sum((a-b)**2 for a,b in zip(y_true, y_pred)) / len(y_true)",
            "solution": "def mse(y_true, y_pred):\n    return sum((a - b) ** 2 for a, b in zip(y_true, y_pred)) / len(y_true)",
            "expected_output": "0.1667"
          },
          "mcqs": [
            {
              "q": "Which regularization can shrink coefficients exactly to zero (feature selection)?",
              "options": [
                "Ridge (L2)",
                "Lasso (L1)",
                "Dropout",
                "BatchNorm"
              ],
              "ans": 1,
              "exp": "L1 penalty creates sparse weights."
            },
            {
              "q": "What happens if the learning rate is too high in gradient descent?",
              "options": [
                "Converges faster always",
                "May overshoot and diverge",
                "Weights stay zero",
                "Overfitting stops"
              ],
              "ans": 1,
              "exp": "Excessive step size causes divergence."
            }
          ]
        },
        {
          "id": "ml-classification",
          "title": "Classification (Logistic, Trees, Random Forest)",
          "difficulty": "Intermediate",
          "explanation": "Classification assigns discrete labels using decision boundaries or probabilities. Logistic Regression uses sigmoid; Decision Trees split by Gini/Entropy; Random Forest averages many trees.",
          "example_code": "from sklearn.linear_model import LogisticRegression\nX = [[1], [2], [6], [7]]\ny = [0, 0, 1, 1]\nclf = LogisticRegression().fit(X, y)\nprint('Class for 5:', clf.predict([[5]])[0])",
          "expected_output": "Class for 5: 1",
          "practice_questions": [
            "Why does Logistic Regression use log-loss instead of MSE?",
            "How does Random Forest reduce variance compared to a single tree?",
            "Explain class imbalance handling (SMOTE, class weights)."
          ],
          "coding_challenge": {
            "title": "Sigmoid Function",
            "prompt": "Implement sigmoid(z) = 1 / (1 + exp(-z)) using math.exp.",
            "starter_code": "import math\ndef sigmoid(z):\n    pass",
            "hint": "return 1 / (1 + math.exp(-z))",
            "solution": "import math\ndef sigmoid(z):\n    return 1.0 / (1.0 + math.exp(-z))",
            "expected_output": "0.5 for z=0"
          },
          "mcqs": [
            {
              "q": "What range does the sigmoid function output?",
              "options": [
                "[-1, 1]",
                "(0, 1)",
                "[0, inf)",
                "(-inf, inf)"
              ],
              "ans": 1,
              "exp": "Sigmoid maps any real number into (0, 1) probability."
            },
            {
              "q": "Random Forest is an example of:",
              "options": [
                "Boosting",
                "Bagging",
                "Clustering",
                "Dimensionality Reduction"
              ],
              "ans": 1,
              "exp": "Random Forest uses Bootstrap Aggregating (Bagging) with feature subsampling."
            }
          ]
        },
        {
          "id": "ml-clustering",
          "title": "Unsupervised Learning & Clustering",
          "difficulty": "Intermediate",
          "explanation": "Clustering discovers hidden structure without labels. K-Means partitions points into K centroids minimizing inertia; Elbow method and Silhouette Score help choose K.",
          "example_code": "from sklearn.cluster import KMeans\nX = [[1,1], [1.5,2], [8,8], [9,8.5]]\nkm = KMeans(n_clusters=2, n_init='auto', random_state=42).fit(X)\nprint('Labels:', km.labels_)",
          "expected_output": "Labels: [0 0 1 1] (or [1 1 0 0])",
          "practice_questions": [
            "Explain K-Means steps and sensitivity to initialization.",
            "When is DBSCAN better than K-Means?",
            "How does PCA reduce high-dimensional features?"
          ],
          "coding_challenge": {
            "title": "Euclidean Distance",
            "prompt": "Compute Euclidean distance between two 2D points p=(1,2) and q=(4,6).",
            "starter_code": "import math\ndef dist(p, q):\n    pass",
            "hint": "math.sqrt((p[0]-q[0])**2 + (p[1]-q[1])**2)",
            "solution": "import math\ndef dist(p, q):\n    return math.sqrt(sum((a - b) ** 2 for a, b in zip(p, q)))",
            "expected_output": "5.0"
          },
          "mcqs": [
            {
              "q": "Which method helps pick the optimal number of clusters K in K-Means?",
              "options": [
                "ROC Curve",
                "Elbow Method",
                "Confusion Matrix",
                "Log-Loss"
              ],
              "ans": 1,
              "exp": "The Elbow Method plots inertia vs K."
            },
            {
              "q": "PCA projects data along directions of:",
              "options": [
                "Minimum variance",
                "Maximum variance",
                "Zero mean",
                "Cluster centroids"
              ],
              "ans": 1,
              "exp": "Principal components maximize retained variance."
            }
          ]
        },
        {
          "id": "ml-evaluation",
          "title": "Model Evaluation, Bias-Variance & CV",
          "difficulty": "Intermediate",
          "explanation": "Accuracy alone misleads on imbalanced datasets. Precision, Recall, F1-score, ROC-AUC, and K-Fold Cross-Validation give reliable generalization estimates.",
          "example_code": "tp, fp, fn = 40, 10, 5\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nf1 = 2 * precision * recall / (precision + recall)\nprint(f'P={precision:.2f}, R={recall:.2f}, F1={f1:.2f}')",
          "expected_output": "P=0.80, R=0.89, F1=0.84",
          "practice_questions": [
            "Define overfitting vs underfitting in terms of bias and variance.",
            "When should you prioritize Recall over Precision (e.g., cancer screening)?",
            "Explain data leakage and how Pipeline prevents it."
          ],
          "coding_challenge": {
            "title": "F1 Score Calculator",
            "prompt": "Compute F1 given TP=30, FP=10, FN=10.",
            "starter_code": "def f1_score(tp, fp, fn):\n    pass",
            "hint": "2 * tp / (2 * tp + fp + fn)",
            "solution": "def f1_score(tp, fp, fn):\n    return (2 * tp) / (2 * tp + fp + fn)",
            "expected_output": "0.75"
          },
          "mcqs": [
            {
              "q": "High training accuracy and low test accuracy indicates:",
              "options": [
                "Underfitting",
                "Overfitting",
                "High bias",
                "Perfect fit"
              ],
              "ans": 1,
              "exp": "The model memorized noise in training data (overfitting)."
            },
            {
              "q": "F1 score is the ______ mean of Precision and Recall.",
              "options": [
                "Arithmetic",
                "Geometric",
                "Harmonic",
                "Weighted"
              ],
              "ans": 2,
              "exp": "Harmonic mean penalizes extreme imbalance between P and R."
            }
          ]
        },
        {
          "id": "ml-projects-pipeline",
          "title": "End-to-End ML Pipelines & Deployment",
          "difficulty": "Advanced",
          "explanation": "Production ML wraps preprocessing (StandardScaler, OneHotEncoder) and estimators into Scikit-learn Pipelines, exports via joblib, and serves predictions over REST APIs.",
          "example_code": "from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\npipe = Pipeline([('scaler', StandardScaler()), ('clf', LogisticRegression())])\nprint(pipe.steps)",
          "expected_output": "[('scaler', StandardScaler()), ('clf', LogisticRegression())]",
          "practice_questions": [
            "Why must StandardScaler be fit ONLY on training folds?",
            "How do you detect data drift after deploying a model?",
            "Compare batch inference vs real-time API inference."
          ],
          "coding_challenge": {
            "title": "Train/Test Split Helper",
            "prompt": "Split a list of 10 items into 80% train and 20% test without external imports.",
            "starter_code": "def split_80_20(data):\n    pass",
            "hint": "idx = int(len(data) * 0.8); return data[:idx], data[idx:]",
            "solution": "def split_80_20(data):\n    idx = int(len(data) * 0.8)\n    return data[:idx], data[idx:]",
            "expected_output": "8 train items, 2 test items"
          },
          "mcqs": [
            {
              "q": "What does Scikit-learn's Pipeline prevent during cross-validation?",
              "options": [
                "Data leakage",
                "GPU crashes",
                "Gradient vanishing",
                "Missing labels"
              ],
              "ans": 0,
              "exp": "Fitting scalers inside CV folds prevents test-fold statistics from leaking."
            },
            {
              "q": "Which format commonly serializes Scikit-learn models in Python?",
              "options": [
                "CSV",
                "joblib / pickle",
                "XML",
                "YAML"
              ],
              "ans": 1,
              "exp": "joblib efficiently serializes NumPy-backed models."
            }
          ]
        }
      ]
    }
  ],
  "DSA_SHEET": [
    {
      "id": "dsa-1",
      "title": "Two Sum",
      "topic": "Arrays & Hashing",
      "difficulty": "Easy",
      "companies": [
        "Amazon",
        "Google",
        "TCS"
      ],
      "time": "O(n)",
      "space": "O(n)",
      "hint": "Store seen value -> index in a hash map and check target - num."
    },
    {
      "id": "dsa-2",
      "title": "Best Time to Buy and Sell Stock",
      "topic": "Arrays & Greedy",
      "difficulty": "Easy",
      "companies": [
        "Amazon",
        "Microsoft",
        "Infosys"
      ],
      "time": "O(n)",
      "space": "O(1)",
      "hint": "Track minimum price so far and update max profit at each day."
    },
    {
      "id": "dsa-3",
      "title": "Maximum Subarray (Kadane's Algorithm)",
      "topic": "Arrays & DP",
      "difficulty": "Medium",
      "companies": [
        "Google",
        "Accenture",
        "Adobe"
      ],
      "time": "O(n)",
      "space": "O(1)",
      "hint": "Reset current sum to num when current sum becomes negative."
    },
    {
      "id": "dsa-4",
      "title": "Valid Anagram",
      "topic": "Strings & Hashing",
      "difficulty": "Easy",
      "companies": [
        "Wipro",
        "Cognizant",
        "Amazon"
      ],
      "time": "O(n)",
      "space": "O(1)",
      "hint": "Count 26 letter frequencies and verify net zero."
    },
    {
      "id": "dsa-5",
      "title": "Longest Substring Without Repeating Characters",
      "topic": "Sliding Window",
      "difficulty": "Medium",
      "companies": [
        "Amazon",
        "Flipkart",
        "Microsoft"
      ],
      "time": "O(n)",
      "space": "O(min(n,m))",
      "hint": "Maintain left pointer and last-seen index map."
    },
    {
      "id": "dsa-6",
      "title": "Valid Parentheses",
      "topic": "Stack",
      "difficulty": "Easy",
      "companies": [
        "TCS",
        "Zoho",
        "Oracle"
      ],
      "time": "O(n)",
      "space": "O(n)",
      "hint": "Push opening brackets; pop and match on closing brackets."
    },
    {
      "id": "dsa-7",
      "title": "Merge Two Sorted Lists",
      "topic": "Linked List",
      "difficulty": "Easy",
      "companies": [
        "Infosys",
        "Amazon",
        "Paytm"
      ],
      "time": "O(n+m)",
      "space": "O(1)",
      "hint": "Use a dummy head node and advance the smaller pointer."
    },
    {
      "id": "dsa-8",
      "title": "Detect Cycle in Linked List",
      "topic": "Linked List",
      "difficulty": "Easy",
      "companies": [
        "Microsoft",
        "TCS",
        "SAP"
      ],
      "time": "O(n)",
      "space": "O(1)",
      "hint": "Floyd's Tortoise and Hare (slow=1 step, fast=2 steps)."
    },
    {
      "id": "dsa-9",
      "title": "Binary Search in Rotated Sorted Array",
      "topic": "Binary Search",
      "difficulty": "Medium",
      "companies": [
        "Google",
        "Amazon",
        "Uber"
      ],
      "time": "O(log n)",
      "space": "O(1)",
      "hint": "At least one half [left..mid] or [mid..right] is always sorted."
    },
    {
      "id": "dsa-10",
      "title": "Level Order Traversal of Binary Tree",
      "topic": "Trees",
      "difficulty": "Medium",
      "companies": [
        "Amazon",
        "Adobe",
        "Cognizant"
      ],
      "time": "O(n)",
      "space": "O(n)",
      "hint": "Use a FIFO queue and loop over current queue size per level."
    },
    {
      "id": "dsa-11",
      "title": "Lowest Common Ancestor of BST",
      "topic": "Trees",
      "difficulty": "Medium",
      "companies": [
        "Microsoft",
        "Google",
        "Zoho"
      ],
      "time": "O(h)",
      "space": "O(1)",
      "hint": "Split point where one target is <= node and the other >= node."
    },
    {
      "id": "dsa-12",
      "title": "Number of Islands",
      "topic": "Graphs",
      "difficulty": "Medium",
      "companies": [
        "Amazon",
        "Google",
        "Atlassian"
      ],
      "time": "O(R*C)",
      "space": "O(R*C)",
      "hint": "Run DFS/BFS whenever you hit an unvisited '1' cell and mark visited."
    },
    {
      "id": "dsa-13",
      "title": "Climbing Stairs",
      "topic": "Dynamic Programming",
      "difficulty": "Easy",
      "companies": [
        "TCS",
        "Wipro",
        "Adobe"
      ],
      "time": "O(n)",
      "space": "O(1)",
      "hint": "dp[i] = dp[i-1] + dp[i-2], identical to Fibonacci."
    },
    {
      "id": "dsa-14",
      "title": "Coin Change (Min Coins)",
      "topic": "Dynamic Programming",
      "difficulty": "Medium",
      "companies": [
        "Amazon",
        "Flipkart",
        "Goldman Sachs"
      ],
      "time": "O(n*amount)",
      "space": "O(amount)",
      "hint": "Initialize dp[0]=0, others INF; dp[a] = min(dp[a], 1 + dp[a-coin])."
    },
    {
      "id": "dsa-15",
      "title": "Merge Intervals",
      "topic": "Intervals & Sorting",
      "difficulty": "Medium",
      "companies": [
        "Google",
        "Meta",
        "Uber"
      ],
      "time": "O(n log n)",
      "space": "O(n)",
      "hint": "Sort intervals by start time and merge overlapping ends."
    },
    {
      "id": "dsa-16",
      "title": "Kth Largest Element in Array",
      "topic": "Heap / Priority Queue",
      "difficulty": "Medium",
      "companies": [
        "Amazon",
        "Microsoft",
        "Swiggy"
      ],
      "time": "O(n log k)",
      "space": "O(k)",
      "hint": "Maintain a min-heap of size K; top is the Kth largest."
    },
    {
      "id": "dsa-17",
      "title": "Subsets (Power Set)",
      "topic": "Backtracking",
      "difficulty": "Medium",
      "companies": [
        "Google",
        "Adobe",
        "Zoho"
      ],
      "time": "O(n * 2^n)",
      "space": "O(n)",
      "hint": "At each index, branch on include vs exclude."
    },
    {
      "id": "dsa-18",
      "title": "LRU Cache",
      "topic": "Design & Hashing",
      "difficulty": "Medium",
      "companies": [
        "Amazon",
        "Google",
        "Microsoft"
      ],
      "time": "O(1)",
      "space": "O(capacity)",
      "hint": "Combine HashMap + Doubly Linked List (or OrderedDict)."
    },
    {
      "id": "dsa-19",
      "title": "Course Schedule (Cycle Detection)",
      "topic": "Graphs / Topo Sort",
      "difficulty": "Medium",
      "companies": [
        "Google",
        "Amazon",
        "Salesforce"
      ],
      "time": "O(V+E)",
      "space": "O(V+E)",
      "hint": "Use Kahn's BFS topological sort with in-degree counts."
    },
    {
      "id": "dsa-20",
      "title": "Trapping Rain Water",
      "topic": "Two Pointers",
      "difficulty": "Hard",
      "companies": [
        "Google",
        "Amazon",
        "Goldman Sachs"
      ],
      "time": "O(n)",
      "space": "O(1)",
      "hint": "Move the pointer with smaller left_max/right_max inward."
    },
    {
      "id": "dsa-21",
      "title": "Median of Two Sorted Arrays",
      "topic": "Binary Search",
      "difficulty": "Hard",
      "companies": [
        "Google",
        "Microsoft",
        "Uber"
      ],
      "time": "O(log(min(m,n)))",
      "space": "O(1)",
      "hint": "Binary search partition index in the smaller array."
    },
    {
      "id": "dsa-22",
      "title": "Word Ladder",
      "topic": "Graphs / BFS",
      "difficulty": "Hard",
      "companies": [
        "Amazon",
        "LinkedIn",
        "Meta"
      ],
      "time": "O(N * L^2)",
      "space": "O(N * L)",
      "hint": "Shortest transformation length -> BFS over single-letter mutations."
    },
    {
      "id": "dsa-23",
      "title": "Edit Distance",
      "topic": "Dynamic Programming",
      "difficulty": "Hard",
      "companies": [
        "Google",
        "Microsoft",
        "DE Shaw"
      ],
      "time": "O(m*n)",
      "space": "O(m*n)",
      "hint": "2D DP comparing insert, delete, replace transitions."
    },
    {
      "id": "dsa-24",
      "title": "Serialize and Deserialize Binary Tree",
      "topic": "Trees",
      "difficulty": "Hard",
      "companies": [
        "Meta",
        "Amazon",
        "Google"
      ],
      "time": "O(n)",
      "space": "O(n)",
      "hint": "Preorder traversal with '#' markers for null children."
    }
  ],
  "MATHS_CENTRE": [
    {
      "id": "statistics",
      "name": "Statistics",
      "subtitle": "Descriptive metrics, spread, distributions, and correlation for ML & Data Science.",
      "topics": [
        {
          "id": "stat-central-tendency",
          "title": "Mean, Median & Mode",
          "explanation": "Mean is the arithmetic average (sensitive to outliers). Median is the middle sorted value (robust to skew/outliers). Mode is the most frequent value (useful for categorical data).",
          "formula": "Mean = (x1 + x2 + ... + xn) / n",
          "solved_example": "For salaries [30k, 32k, 35k, 35k, 200k]: Mean = 66.4k (skewed by 200k), Median = 35k, Mode = 35k.",
          "exercise": "Compute Mean and Median of [12, 15, 18, 22, 100]. (Mean=33.4, Median=18)",
          "mcqs": [
            {
              "q": "Which measure of central tendency is least affected by extreme outliers?",
              "options": [
                "Mean",
                "Median",
                "Range",
                "Variance"
              ],
              "ans": 1,
              "exp": "Median depends only on middle position, not outlier magnitude."
            },
            {
              "q": "What is the mode of [4, 7, 4, 9, 2, 4, 7]?",
              "options": [
                "7",
                "4",
                "9",
                "5.3"
              ],
              "ans": 1,
              "exp": "4 appears three times, more than any other value."
            }
          ]
        },
        {
          "id": "stat-variance-sd",
          "title": "Variance & Standard Deviation",
          "explanation": "Variance measures average squared deviation from the mean. Standard Deviation (sqrt of variance) is in the original units and quantifies spread around the mean.",
          "formula": "Var(X) = sum((xi - mu)^2) / n ; SD = sqrt(Var(X))",
          "solved_example": "Data [2, 4, 4, 4, 5, 5, 7, 9]: Mean = 5. Squared devs = [9,1,1,1,0,0,4,16] -> sum=32 -> Var = 32/8 = 4 -> SD = 2.",
          "exercise": "If every value in a dataset increases by +10, what happens to the Standard Deviation? (Remains unchanged!)",
          "mcqs": [
            {
              "q": "Why do sample variance formulas divide by (n - 1) instead of n?",
              "options": [
                "Faster compute",
                "Bessel's correction for unbiased estimate",
                "To avoid zero",
                "Only for integers"
              ],
              "ans": 1,
              "exp": "Dividing by n-1 corrects downward bias in sample variance."
            },
            {
              "q": "If Variance = 25, what is the Standard Deviation?",
              "options": [
                "625",
                "5",
                "12.5",
                "2.5"
              ],
              "ans": 1,
              "exp": "SD = sqrt(25) = 5."
            }
          ]
        },
        {
          "id": "stat-distributions-corr",
          "title": "Distributions & Correlation",
          "explanation": "Normal (Gaussian) distribution is symmetric bell-shaped (68-95-99.7 rule). Pearson correlation r in [-1, 1] measures linear relationship strength between two variables.",
          "formula": "r = Cov(X, Y) / (SD(X) * SD(Y))",
          "solved_example": "In a Normal distribution with mu=70, sd=10, ~68% of scores lie in [60, 80] and ~95% in [50, 90].",
          "exercise": "Does correlation r = 0.92 prove X causes Y? (No—correlation does not imply causation.)",
          "mcqs": [
            {
              "q": "In a standard normal distribution (mu=0, sd=1), ~95% of data falls within:",
              "options": [
                "+-1 SD",
                "+-2 SD",
                "+-3 SD",
                "+-0.5 SD"
              ],
              "ans": 1,
              "exp": "Empirical rule: 68% within 1 SD, 95% within 2 SD, 99.7% within 3 SD."
            },
            {
              "q": "A Pearson correlation of -0.95 indicates:",
              "options": [
                "No relation",
                "Strong negative linear relation",
                "Weak positive relation",
                "Causation"
              ],
              "ans": 1,
              "exp": "Values near -1 show a strong inverse linear trend."
            }
          ]
        }
      ]
    },
    {
      "id": "linear-algebra",
      "name": "Linear Algebra",
      "subtitle": "Vectors, matrices, transformations, and eigenvalues powering AI & ML.",
      "topics": [
        {
          "id": "la-vectors-matrices",
          "title": "Vectors, Matrices & Dot Product",
          "explanation": "Vectors represent feature points in space; dot product a.b = |a||b|cos(theta) measures similarity (cosine similarity in NLP/embeddings).",
          "formula": "a . b = sum(a_i * b_i)",
          "solved_example": "For a = [1, 3, -2] and b = [4, -1, 5]: a . b = 1*4 + 3*(-1) + (-2)*5 = 4 - 3 - 10 = -9.",
          "exercise": "Check if u=[2, -3] and v=[6, 4] are orthogonal. (u.v = 12 - 12 = 0 -> Yes!)",
          "mcqs": [
            {
              "q": "Two non-zero vectors are orthogonal if their dot product is:",
              "options": [
                "1",
                "-1",
                "0",
                "Infinity"
              ],
              "ans": 2,
              "exp": "cos(90 deg) = 0, so orthogonal vectors have dot product 0."
            },
            {
              "q": "A 3x4 matrix multiplied by a 4x2 matrix produces shape:",
              "options": [
                "4x4",
                "3x2",
                "2x3",
                "Undefined"
              ],
              "ans": 1,
              "exp": "(m x n) * (n x p) -> (m x p)."
            }
          ]
        },
        {
          "id": "la-determinants-mult",
          "title": "Determinants & Matrix Multiplication",
          "explanation": "The determinant det(A) measures area/volume scaling of a linear transformation. A square matrix is invertible iff det(A) != 0.",
          "formula": "For 2x2 [[a,b],[c,d]]: det = ad - bc",
          "solved_example": "A = [[4, 2], [1, 3]] -> det(A) = 4*3 - 2*1 = 10 != 0, so A is invertible.",
          "exercise": "Compute det([[6, 3], [4, 2]]). (12 - 12 = 0 -> singular matrix.)",
          "mcqs": [
            {
              "q": "A matrix with determinant 0 is called:",
              "options": [
                "Identity",
                "Singular",
                "Orthogonal",
                "Symmetric"
              ],
              "ans": 1,
              "exp": "Singular matrices have no inverse."
            },
            {
              "q": "Is matrix multiplication commutative (AB = BA) in general?",
              "options": [
                "Yes always",
                "No",
                "Only for 2x2",
                "Only for integers"
              ],
              "ans": 1,
              "exp": "In general AB != BA."
            }
          ]
        },
        {
          "id": "la-eigen",
          "title": "Eigenvalues & Eigenvectors",
          "explanation": "An eigenvector v of matrix A only scales by scalar lambda when transformed: Av = lambda * v. Used directly in PCA dimensionality reduction.",
          "formula": "det(A - lambda * I) = 0",
          "solved_example": "For A = [[3, 0], [0, 5]], eigenvalues are 3 and 5 along standard basis vectors [1,0] and [0,1].",
          "exercise": "Sum of eigenvalues of [[2, 1], [1, 4]] equals its trace: 2 + 4 = 6.",
          "mcqs": [
            {
              "q": "In PCA, principal components correspond to eigenvectors of the:",
              "options": [
                "Identity matrix",
                "Covariance matrix",
                "Zero matrix",
                "Triangular matrix"
              ],
              "ans": 1,
              "exp": "PCA diagonalizes the feature covariance matrix."
            },
            {
              "q": "The sum of a matrix's eigenvalues equals its:",
              "options": [
                "Determinant",
                "Rank",
                "Trace",
                "Norm"
              ],
              "ans": 2,
              "exp": "Sum of eigenvalues = Trace (sum of diagonal entries)."
            }
          ]
        }
      ]
    },
    {
      "id": "probability",
      "name": "Probability",
      "subtitle": "Uncertainty modeling, Bayes' theorem, and distributions for data roles.",
      "topics": [
        {
          "id": "prob-conditional",
          "title": "Basic & Conditional Probability",
          "explanation": "P(A|B) = P(A and B) / P(B) updates the likelihood of event A given event B has occurred. Independent events satisfy P(A and B) = P(A)P(B).",
          "formula": "P(A|B) = P(A ∩ B) / P(B)",
          "solved_example": "Two fair dice are rolled. Given sum is 8 {(2,6),(3,5),(4,4),(5,3),(6,2)} (5 outcomes), P(both even) = 2/5.",
          "exercise": "If P(A)=0.4, P(B)=0.5, and A, B are independent, find P(A or B). (0.4+0.5-0.2 = 0.7)",
          "mcqs": [
            {
              "q": "If A and B are mutually exclusive with P(A)=0.3, P(B)=0.4, P(A or B) =",
              "options": [
                "0.12",
                "0.70",
                "0.58",
                "0.10"
              ],
              "ans": 1,
              "exp": "Mutually exclusive means P(A and B)=0, so P(A)+P(B)=0.70."
            },
            {
              "q": "A fair coin is tossed 3 times. Probability of getting at least one Head:",
              "options": [
                "1/8",
                "3/8",
                "7/8",
                "1/2"
              ],
              "ans": 2,
              "exp": "1 - P(all tails) = 1 - 1/8 = 7/8."
            }
          ]
        },
        {
          "id": "prob-bayes",
          "title": "Bayes' Theorem",
          "explanation": "Bayes' theorem flips conditional probabilities, letting Naive Bayes classifiers and medical tests update prior beliefs with new evidence.",
          "formula": "P(A|B) = [P(B|A) * P(A)] / P(B)",
          "solved_example": "Disease prevalence P(D)=0.01. Test sensitivity P(+|D)=0.99, false positive P(+|~D)=0.05. P(D|+) = (0.99*0.01) / (0.99*0.01 + 0.05*0.99) ≈ 16.7%.",
          "exercise": "Why is P(D|+) only 16.7% above? (Low base rate / prior P(D)=1% creates many false positives.)",
          "mcqs": [
            {
              "q": "In Bayes' theorem, P(A) before observing data B is called the:",
              "options": [
                "Posterior",
                "Likelihood",
                "Prior",
                "Evidence"
              ],
              "ans": 2,
              "exp": "P(A) is the prior probability; P(A|B) is the posterior."
            },
            {
              "q": "Naive Bayes assumes features given the class are:",
              "options": [
                "Linearly dependent",
                "Conditionally independent",
                "Normally distributed always",
                "Identical"
              ],
              "ans": 1,
              "exp": "The 'naive' assumption is conditional independence of features."
            }
          ]
        },
        {
          "id": "prob-distributions",
          "title": "Random Variables & Distributions",
          "explanation": "Bernoulli models 1 coin flip; Binomial counts k successes in n trials; Poisson models rare event counts; Gaussian models continuous measurements.",
          "formula": "E[X] = sum(x * P(X=x)); Binomial P(k) = C(n,k) p^k (1-p)^(n-k)",
          "solved_example": "Binomial with n=4, p=0.5: P(exactly 2 heads) = C(4,2)*(0.5)^4 = 6/16 = 0.375.",
          "exercise": "Expected value of rolling one fair 6-sided die: (1+2+3+4+5+6)/6 = 3.5.",
          "mcqs": [
            {
              "q": "Which distribution models number of arrivals at a server per minute?",
              "options": [
                "Uniform",
                "Poisson",
                "Beta",
                "Chi-Square"
              ],
              "ans": 1,
              "exp": "Poisson models counts of independent events in a fixed interval."
            },
            {
              "q": "For a Bernoulli(p) variable, Variance equals:",
              "options": [
                "p",
                "p^2",
                "p(1-p)",
                "1-p"
              ],
              "ans": 2,
              "exp": "Var(X) = p(1-p)."
            }
          ]
        }
      ]
    },
    {
      "id": "calculus",
      "name": "Calculus",
      "subtitle": "Limits, derivatives, chain rule, and gradients behind optimization.",
      "topics": [
        {
          "id": "calc-limits-diff",
          "title": "Limits & Differentiation",
          "explanation": "The derivative f'(x) is the instantaneous rate of change (slope of tangent). The Chain Rule enables backpropagation in neural networks.",
          "formula": "d/dx (x^n) = n * x^(n-1) ; Chain Rule: d/dx f(g(x)) = f'(g(x)) * g'(x)",
          "solved_example": "Differentiate f(x) = (3x + 2)^2 -> f'(x) = 2(3x + 2) * 3 = 6(3x + 2).",
          "exercise": "Find local minimum of L(w) = (w - 4)^2 + 5. (L'(w) = 2(w-4)=0 -> w = 4.)",
          "mcqs": [
            {
              "q": "What is d/dx (e^(2x))?",
              "options": [
                "e^(2x)",
                "2e^(2x)",
                "2xe^(2x)",
                "e^x"
              ],
              "ans": 1,
              "exp": "By chain rule, derivative is e^(2x) * 2."
            },
            {
              "q": "At a local minimum of a smooth function, f'(x) equals:",
              "options": [
                "1",
                "-1",
                "0",
                "Infinity"
              ],
              "ans": 2,
              "exp": "Critical points occur where derivative equals 0."
            }
          ]
        },
        {
          "id": "calc-integration",
          "title": "Integration & Area Under Curve",
          "explanation": "Integration sums continuous infinitesimal slices—used to compute total probability over continuous PDFs and ROC-AUC.",
          "formula": "integral(x^n dx) = x^(n+1)/(n+1) + C (n != -1)",
          "solved_example": "Integral of 2x from x=0 to x=3 is [x^2] from 0 to 3 = 9 - 0 = 9.",
          "exercise": "Total area under any valid Probability Density Function (PDF) from -inf to +inf equals: 1.",
          "mcqs": [
            {
              "q": "The definite integral of a probability density function over all space equals:",
              "options": [
                "0",
                "0.5",
                "1",
                "Mean"
              ],
              "ans": 2,
              "exp": "Total probability must sum/integrate to 1."
            },
            {
              "q": "What is the integral of 3x^2 dx?",
              "options": [
                "6x",
                "x^3 + C",
                "3x^3 + C",
                "x^2 + C"
              ],
              "ans": 1,
              "exp": "3 * (x^3 / 3) + C = x^3 + C."
            }
          ]
        },
        {
          "id": "calc-gradients",
          "title": "Partial Derivatives & Gradients",
          "explanation": "For multivariable loss L(w1, w2), the gradient vector ∇L points in the steepest ascent direction; Gradient Descent steps opposite (-∇L) to minimize loss.",
          "formula": "w_new = w_old - lr * grad(L(w_old))",
          "solved_example": "L(x, y) = x^2 + 3y^2 -> ∇L = [2x, 6y]. At (1, 1), ∇L = [2, 6]; moving opposite reduces L.",
          "exercise": "If L(w) = w^2, w=3, lr=0.1: grad=6, so w_new = 3 - 0.1*6 = 2.4.",
          "mcqs": [
            {
              "q": "Gradient Descent updates weights in the direction of:",
              "options": [
                "+Gradient",
                "-Gradient",
                "Zero",
                "Random orthogonal"
              ],
              "ans": 1,
              "exp": "Gradient points uphill; subtracting it moves downhill toward minimum loss."
            },
            {
              "q": "Partial derivative ∂/∂x (x^2 * y + 5y) treating y as constant is:",
              "options": [
                "2xy + 5",
                "2xy",
                "x^2 + 5",
                "2x"
              ],
              "ans": 1,
              "exp": "5y has no x, so its partial wrt x is 0."
            }
          ]
        }
      ]
    }
  ]
};
