/**
 * Online Quiz Application - Question Bank
 * Curated across multiple subjects with difficulty levels, options, and in-depth explanations.
 */

const QUIZ_CATEGORIES = [
    {
        id: "web-tech",
        name: "Web Technology",
        icon: "🌐",
        description: "HTML5, CSS3, Modern JavaScript, DOM APIs, and Web Architecture",
        color: "#3b82f6",
        badge: "Core Subject"
    },
    {
        id: "dsa",
        name: "Data Structures & Algorithms",
        icon: "⚡",
        description: "Arrays, Linked Lists, Trees, Sorting, Searching, and Big-O Complexity",
        color: "#8b5cf6",
        badge: "Computer Science"
    },
    {
        id: "database",
        name: "DBMS & SQL",
        icon: "🗄️",
        description: "Relational Models, SQL Queries, Normalization, ACID, and Indexing",
        color: "#10b981",
        badge: "Data Systems"
    },
    {
        id: "general-science",
        name: "Science & Technology",
        icon: "🔬",
        description: "Physics, Astronomy, Modern Computing, AI, and Inventions",
        color: "#f59e0b",
        badge: "General Knowledge"
    },
    {
        id: "aptitude",
        name: "Aptitude & Logical Reasoning",
        icon: "🧩",
        description: "Number series, logic deduction, time & work, and analytical skills",
        color: "#ec4899",
        badge: "Reasoning"
    }
];

const QUIZ_QUESTIONS = {
    "web-tech": [
        {
            id: "wt-1",
            question: "Which of the following HTML5 elements is specifically designed to contain independent, self-contained content such as a blog post or news story?",
            options: [
                "<section>",
                "<article>",
                "<aside>",
                "<div>"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "The <article> element specifies independent, self-contained content that makes sense on its own and could be distributed independently (e.g., blog post, forum post, news article). In contrast, <section> represents a generic standalone section of a document."
        },
        {
            id: "wt-2",
            question: "What is the CSS Box Model order from outermost to innermost?",
            options: [
                "Margin -> Border -> Padding -> Content",
                "Border -> Margin -> Padding -> Content",
                "Margin -> Padding -> Border -> Content",
                "Padding -> Margin -> Border -> Content"
            ],
            correct: 0,
            difficulty: "Easy",
            explanation: "The CSS box model consists of layers from outside in: Margin (clears area outside border) -> Border (goes around padding and content) -> Padding (clears area around content) -> Content (actual text or image)."
        },
        {
            id: "wt-3",
            question: "In JavaScript, what will be logged to the console by: `console.log(typeof null);`?",
            options: [
                "\"null\"",
                "\"undefined\"",
                "\"object\"",
                "\"boolean\""
            ],
            correct: 2,
            difficulty: "Medium",
            explanation: "In JavaScript, `typeof null` returns 'object'. This is a historical bug in JavaScript from its first implementation where values had a type tag, and objects had a tag of 0 while null was represented as the NULL pointer (0x00)."
        },
        {
            id: "wt-4",
            question: "Which CSS Flexbox property controls alignment along the cross-axis?",
            options: [
                "justify-content",
                "align-items",
                "flex-direction",
                "flex-wrap"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "`align-items` defines how flex items are laid out along the cross axis (perpendicular to the main axis). `justify-content` aligns items along the main axis."
        },
        {
            id: "wt-5",
            question: "What is the key difference between `localStorage` and `sessionStorage` in the Web Storage API?",
            options: [
                "`localStorage` can only store numbers while `sessionStorage` stores strings",
                "`sessionStorage` persists after closing the browser tab, while `localStorage` is cleared immediately",
                "`localStorage` persists data with no expiration time, while `sessionStorage` clears when the page session/tab ends",
                "`localStorage` is sent to the server with every HTTP request, while `sessionStorage` is not"
            ],
            correct: 2,
            difficulty: "Medium",
            explanation: "`localStorage` data persists even when the browser window/tab is closed until explicitly removed via code or clearing cache. `sessionStorage` only lasts for the duration of the page session (until the tab or window is closed)."
        },
        {
            id: "wt-6",
            question: "What HTTP status code represents '401 Unauthorized'?",
            options: [
                "400",
                "401",
                "403",
                "404"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "HTTP 401 indicates that the request lacks valid authentication credentials. In comparison, 403 Forbidden means the server understands who you are but refuses to authorize access, and 404 means Not Found."
        },
        {
            id: "wt-7",
            question: "Which of the following will correctly create a deep clone of a plain JavaScript object without external libraries (supported in modern browsers)?",
            options: [
                "Object.assign({}, originalObj)",
                "{ ...originalObj }",
                "structuredClone(originalObj)",
                "originalObj.clone()"
            ],
            correct: 2,
            difficulty: "Hard",
            explanation: "`structuredClone()` is the modern native JavaScript API for deep cloning objects, handling nested objects, arrays, Dates, Maps, and Sets. Both `Object.assign()` and the spread operator `{ ...obj }` perform shallow copies only."
        },
        {
            id: "wt-8",
            question: "What does the `async` attribute on a `<script>` tag do?",
            options: [
                "It pauses HTML parsing while the script is downloaded and executed",
                "It downloads the script in parallel with HTML parsing and executes it as soon as it is downloaded",
                "It waits until the entire DOM is parsed before downloading and executing the script",
                "It runs the script inside a Web Worker background thread"
            ],
            correct: 1,
            difficulty: "Hard",
            explanation: "The `async` attribute downloads the script asynchronously without blocking DOM parsing, and executes it immediately once downloaded (potentially interrupting HTML parsing). `defer` downloads in parallel but executes only after HTML parsing completes in order."
        },
        {
            id: "wt-9",
            question: "Which array method in JavaScript returns a new array with all elements that pass a test condition?",
            options: [
                "find()",
                "map()",
                "filter()",
                "reduce()"
            ],
            correct: 2,
            difficulty: "Easy",
            explanation: "`filter()` creates a shallow copy of a portion of a given array, filtered down to just the elements that pass the test implemented by the provided callback function."
        },
        {
            id: "wt-10",
            question: "What is Event Bubbling in JavaScript?",
            options: [
                "The process where an event starts at the target element and propagates upwards through its parent ancestors in the DOM tree",
                "The process where an event starts at Document root and goes downwards to the target element",
                "Generating random events when the user scrolls the page",
                "Clearing all event listeners attached to an element"
            ],
            correct: 0,
            difficulty: "Medium",
            explanation: "Event bubbling is the phase of DOM event dispatch where the event first triggers on the deepest target element and then propagates up through its parent elements up to the Window object, unless stopped by `event.stopPropagation()`."
        }
    ],

    "dsa": [
        {
            id: "dsa-1",
            question: "What is the worst-case time complexity of QuickSort?",
            options: [
                "O(n log n)",
                "O(n²)",
                "O(n)",
                "O(log n)"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "QuickSort's worst-case time complexity is O(n²), which occurs when the pivot chosen is consistently the smallest or largest element (e.g., when the array is already sorted and first/last element is picked as pivot). Its average case is O(n log n)."
        },
        {
            id: "dsa-2",
            question: "Which data structure operates on a First-In, First-Out (FIFO) principle?",
            options: [
                "Stack",
                "Queue",
                "Binary Heap",
                "Graph"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "A Queue operates on the FIFO (First-In, First-Out) principle, where the first element inserted is the first one to be removed. A Stack operates on LIFO (Last-In, First-Out)."
        },
        {
            id: "dsa-3",
            question: "What is the average time complexity to search for an element in a balanced Binary Search Tree (such as an AVL tree)?",
            options: [
                "O(1)",
                "O(n)",
                "O(log n)",
                "O(n log n)"
            ],
            correct: 2,
            difficulty: "Medium",
            explanation: "Because a balanced BST halves the search space at each level, the height of the tree is O(log n), making the search, insertion, and deletion operations O(log n) in both average and worst cases."
        },
        {
            id: "dsa-4",
            question: "Which of the following data structures is typically used for implementing Breadth-First Search (BFS) on a graph?",
            options: [
                "Stack",
                "Queue",
                "Priority Queue",
                "Hash Table"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "BFS explores neighbors level-by-level using a Queue (FIFO). DFS (Depth-First Search) typically uses a Stack (or function recursion call stack)."
        },
        {
            id: "dsa-5",
            question: "In a Hash Table, what is a collision?",
            options: [
                "When a hash table exceeds its maximum allowable memory limit",
                "When two distinct keys produce the exact same hash code index",
                "When an item is deleted while another is being retrieved",
                "When the load factor becomes 0"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "A collision occurs when two different keys map to the same hash table bucket or array index. Resolving collisions is done via methods like Chaining (linked lists) or Open Addressing (linear probing, quadratic probing)."
        },
        {
            id: "dsa-6",
            question: "Which sorting algorithm is considered stable and guarantees O(n log n) time complexity in all cases (worst, average, and best)?",
            options: [
                "Quick Sort",
                "Heap Sort",
                "Merge Sort",
                "Selection Sort"
            ],
            correct: 2,
            difficulty: "Medium",
            explanation: "Merge Sort guarantees O(n log n) in best, worst, and average cases, and is stable (preserves the relative order of duplicate elements). Heap Sort is O(n log n) but not stable; QuickSort is O(n²) in worst case."
        },
        {
            id: "dsa-7",
            question: "What is the minimum number of queues required to implement a Stack?",
            options: [
                "1 queue",
                "2 queues",
                "3 queues",
                "Cannot be implemented with queues"
            ],
            correct: 1,
            difficulty: "Hard",
            explanation: "A stack can be implemented using two queues (one for holding active elements and one for reordering on push or pop). However, a single queue can also be used if elements are rotated n-1 times during push, but standard textbook answer is 2 queues."
        },
        {
            id: "dsa-8",
            question: "What is the space complexity of an in-place sorting algorithm like Heapsort?",
            options: [
                "O(1)",
                "O(log n)",
                "O(n)",
                "O(n²)"
            ],
            correct: 0,
            difficulty: "Hard",
            explanation: "Heapsort sorts directly within the input array using only a constant amount of auxiliary memory, giving it an auxiliary space complexity of O(1)."
        },
        {
            id: "dsa-9",
            question: "Which of the following data structures is most suitable for detecting cycles in an undirected graph using the Disjoint Set Union (DSU / Union-Find) algorithm?",
            options: [
                "Disjoint Set (Union-Find)",
                "Doubly Linked List",
                "Trie",
                "Segment Tree"
            ],
            correct: 0,
            difficulty: "Hard",
            explanation: "Disjoint Set Union (DSU / Union-Find) with path compression and union by rank provides near O(1) amortized time to detect cycles by checking if two vertices of an edge already belong to the same component."
        },
        {
            id: "dsa-10",
            question: "What is the time complexity of finding an element in a Singly Linked List of n elements?",
            options: [
                "O(1)",
                "O(log n)",
                "O(n)",
                "O(n²)"
            ],
            correct: 2,
            difficulty: "Easy",
            explanation: "Linked lists do not support random access via index; you must traverse nodes one by one starting from the head pointer, resulting in O(n) linear search time."
        }
    ],

    "database": [
        {
            id: "db-1",
            question: "What does ACID stand for in the context of relational database management systems?",
            options: [
                "Atomicity, Consistency, Isolation, Durability",
                "Access, Concurrency, Integrity, Data",
                "Authentication, Control, Indexing, Distribution",
                "Allocation, Constraint, Inheritance, Definition"
            ],
            correct: 0,
            difficulty: "Easy",
            explanation: "ACID represents the four essential properties of database transactions: Atomicity (all or nothing), Consistency (valid state transitions), Isolation (concurrent execution integrity), and Durability (committed data is permanent)."
        },
        {
            id: "db-2",
            question: "Which SQL clause is used to filter records resulting from an aggregate function (e.g., `COUNT()`, `SUM()`)?",
            options: [
                "WHERE",
                "HAVING",
                "GROUP BY",
                "ORDER BY"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "The `HAVING` clause was added to SQL because the `WHERE` keyword cannot be used with aggregate functions. `WHERE` filters rows before aggregation, while `HAVING` filters groups after aggregation."
        },
        {
            id: "db-3",
            question: "Which Normal Form removes Partial Functional Dependencies (where a non-prime attribute depends on only part of a composite candidate key)?",
            options: [
                "First Normal Form (1NF)",
                "Second Normal Form (2NF)",
                "Third Normal Form (3NF)",
                "Boyce-Codd Normal Form (BCNF)"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "Second Normal Form (2NF) requires the table to be in 1NF and ensure that no non-prime attribute is functionally dependent on a proper subset of any candidate key (i.e. eliminates partial dependencies)."
        },
        {
            id: "db-4",
            question: "What type of JOIN returns all records from the left table, and matching records from the right table, with NULLs for unmatched right-table columns?",
            options: [
                "INNER JOIN",
                "LEFT OUTER JOIN",
                "RIGHT OUTER JOIN",
                "CROSS JOIN"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "A LEFT OUTER JOIN returns all rows from the left table, along with matching rows from the right table. When no match is found, columns from the right table contain NULL."
        },
        {
            id: "db-5",
            question: "Which index structure is most widely used in relational databases like MySQL (InnoDB) and PostgreSQL for primary keys and range queries?",
            options: [
                "B+ Tree",
                "Hash Index",
                "Binary Search Tree",
                "Red-Black Tree"
            ],
            correct: 0,
            difficulty: "Medium",
            explanation: "B+ Trees are the standard index structure in relational databases because they store all records in sorted leaf nodes linked in a sequence, providing high fan-out, shallow tree depth, and exceptional range query performance."
        },
        {
            id: "db-6",
            question: "What is a 'Foreign Key' constraint in SQL?",
            options: [
                "A key that uniquely identifies every row within its own table",
                "A field in one table that refers to the Primary Key in another table to enforce referential integrity",
                "An encrypted key used to store sensitive remote passwords",
                "A key used exclusively for connecting distributed databases across foreign countries"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "A Foreign Key is a column or set of columns in a table that references the primary key of another table, ensuring referential integrity between related entities."
        },
        {
            id: "db-7",
            question: "What phenomenon occurs when a transaction reads data that has been modified by another concurrent transaction but not yet committed?",
            options: [
                "Dirty Read",
                "Non-repeatable Read",
                "Phantom Read",
                "Lost Update"
            ],
            correct: 0,
            difficulty: "Hard",
            explanation: "A Dirty Read occurs when Transaction A reads data modified by Transaction B before Transaction B commits. If Transaction B then rolls back, Transaction A worked with invalid, uncommitted data."
        },
        {
            id: "db-8",
            question: "Which of the following SQL statements belongs to the Data Definition Language (DDL)?",
            options: [
                "INSERT INTO",
                "UPDATE",
                "ALTER TABLE",
                "SELECT"
            ],
            correct: 2,
            difficulty: "Medium",
            explanation: "DDL commands define and modify the schema and structure of database objects. Examples include CREATE, ALTER, DROP, and TRUNCATE. INSERT and UPDATE are DML (Data Manipulation Language), and SELECT is DQL."
        },
        {
            id: "db-9",
            question: "What is the primary purpose of database normalization?",
            options: [
                "To increase data duplication for fault tolerance",
                "To minimize redundancy and eliminate data anomalies during insert, update, and delete operations",
                "To automatically generate backup files every midnight",
                "To convert SQL into NoSQL format"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "Database normalization organizes tables to reduce redundancy and eliminate update, insertion, and deletion anomalies, maintaining high data integrity."
        },
        {
            id: "db-10",
            question: "What does a VIEW in SQL represent?",
            options: [
                "A physical table stored with separate duplicate data on disk",
                "A virtual table based on the result-set of an SQL statement",
                "A temporary index created exclusively for backup utilities",
                "A trigger fired when deleting records"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "A view is a virtual table containing rows and columns defined by an underlying SQL query. It does not store physical data itself (unless materialized), but dynamically executes the query when accessed."
        }
    ],

    "general-science": [
        {
            id: "sci-1",
            question: "What is the speed of light in a vacuum, rounded to standard scientific notation?",
            options: [
                "3 × 10⁸ m/s",
                "3 × 10⁶ m/s",
                "1.5 × 10⁸ m/s",
                "9.8 × 10⁸ m/s"
            ],
            correct: 0,
            difficulty: "Easy",
            explanation: "The speed of light in vacuum is exactly 299,792,458 metres per second, commonly approximated as 3 × 10⁸ m/s (or 300,000 km/s)."
        },
        {
            id: "sci-2",
            question: "Which organelle is widely known as the 'powerhouse of the cell' due to ATP production?",
            options: [
                "Nucleus",
                "Ribosome",
                "Mitochondria",
                "Endoplasmic Reticulum"
            ],
            correct: 2,
            difficulty: "Easy",
            explanation: "Mitochondria generate most of the chemical energy needed to power cellular reactions in the form of adenosine triphosphate (ATP), hence the moniker 'powerhouse of the cell'."
        },
        {
            id: "sci-3",
            question: "Who is known as the father of Computer Science and proposed the concept of universal computation and the Imitation Game?",
            options: [
                "Charles Babbage",
                "Alan Turing",
                "John von Neumann",
                "Ada Lovelace"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "Alan Turing formulated the Turing Machine concept, made seminal contributions to codebreaking at Bletchley Park, and proposed the Turing Test for Artificial Intelligence."
        },
        {
            id: "sci-4",
            question: "What is the primary greenhouse gas emitted through human activities like fossil fuel burning?",
            options: [
                "Carbon Dioxide (CO₂)",
                "Methane (CH₄)",
                "Nitrous Oxide (N₂O)",
                "Ozone (O₃)"
            ],
            correct: 0,
            difficulty: "Easy",
            explanation: "Carbon dioxide (CO₂) accounts for the vast majority of human-induced greenhouse gas emissions, primarily through the burning of coal, oil, and gas."
        },
        {
            id: "sci-5",
            question: "In quantum computing, what is the basic unit of information called?",
            options: [
                "Bit",
                "Byte",
                "Qubit",
                "Quantum Gate"
            ],
            correct: 2,
            difficulty: "Medium",
            explanation: "A qubit (quantum bit) is the basic unit of information in quantum computing, capable of being in a state of superposition (both 0 and 1 simultaneously)."
        },
        {
            id: "sci-6",
            question: "Which element has the atomic number 1 on the Periodic Table?",
            options: [
                "Helium",
                "Hydrogen",
                "Carbon",
                "Oxygen"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "Hydrogen (H) has atomic number 1, with a single proton in its nucleus, making it the lightest and most abundant chemical element in the universe."
        },
        {
            id: "sci-7",
            question: "Which celestial body in our solar system was reclassified from a planet to a 'dwarf planet' by the IAU in 2006?",
            options: [
                "Ceres",
                "Pluto",
                "Eris",
                "Titan"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "In August 2006, the International Astronomical Union (IAU) revised the formal definition of a planet; because Pluto has not cleared the neighborhood around its orbit in the Kuiper belt, it was designated as a dwarf planet."
        },
        {
            id: "sci-8",
            question: "What law of physics states that for every action, there is an equal and opposite reaction?",
            options: [
                "Newton's First Law",
                "Newton's Second Law",
                "Newton's Third Law",
                "Law of Universal Gravitation"
            ],
            correct: 2,
            difficulty: "Easy",
            explanation: "Newton's Third Law of Motion states that when one body exerts a force on a second body, the second body simultaneously exerts a force equal in magnitude and opposite in direction on the first body."
        },
        {
            id: "sci-9",
            question: "Which semiconductor device revolutionized electronics by replacing bulky vacuum tubes in the mid-20th century?",
            options: [
                "Resistor",
                "Capacitor",
                "Transistor",
                "Inductor"
            ],
            correct: 2,
            difficulty: "Medium",
            explanation: "The invention of the point-contact transistor at Bell Labs in 1947 by Bardeen, Brattain, and Shockley revolutionized computing and electronics, enabling miniature, low-power integrated circuits."
        },
        {
            id: "sci-10",
            question: "What is the phenomenon where two particles remain connected so that actions performed on one instantaneously affect the other, regardless of distance?",
            options: [
                "Quantum Superposition",
                "Quantum Tunneling",
                "Quantum Entanglement",
                "Photoelectric Effect"
            ],
            correct: 2,
            difficulty: "Hard",
            explanation: "Quantum Entanglement describes pairs or groups of particles that interact in ways such that the quantum state of each particle cannot be described independently, famously called 'spooky action at a distance' by Einstein."
        }
    ],

    "aptitude": [
        {
            id: "apt-1",
            question: "Find the missing number in the sequence: 2, 6, 12, 20, 30, ?",
            options: [
                "40",
                "42",
                "44",
                "46"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "Notice the difference between consecutive terms: 6 - 2 = 4, 12 - 6 = 6, 20 - 12 = 8, 30 - 20 = 10. The difference increases by 2 each time. So the next difference is 12, and 30 + 12 = 42 (Alternatively: 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42)."
        },
        {
            id: "apt-2",
            question: "If a train traveling at 60 km/h crosses a pole in 9 seconds, what is the length of the train in meters?",
            options: [
                "120 m",
                "150 m",
                "180 m",
                "200 m"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "Speed in m/s = 60 × (5/18) = 50/3 m/s. Length of train = Speed × Time = (50/3) × 9 = 50 × 3 = 150 meters."
        },
        {
            id: "apt-3",
            question: "A can complete a piece of work in 10 days, and B can complete it in 15 days. If they work together, how many days will it take?",
            options: [
                "5 days",
                "6 days",
                "7.5 days",
                "8 days"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "A's 1-day work = 1/10. B's 1-day work = 1/15. Combined 1-day work = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6. Therefore, together they take 6 days."
        },
        {
            id: "apt-4",
            question: "If 'ROSE' is coded as '6821' and 'CHAIR' is coded as '73456', how is 'SEARCH' coded?",
            options: [
                "214673",
                "214763",
                "124673",
                "216473"
            ],
            correct: 0,
            difficulty: "Medium",
            explanation: "Match corresponding letters: S=2, E=1, A=4, R=6, C=7, H=3. Combining these gives SEARCH = 2 1 4 6 7 3."
        },
        {
            id: "apt-5",
            question: "What is the angle between the hour hand and the minute hand of a clock at 3:30?",
            options: [
                "70°",
                "75°",
                "80°",
                "85°"
            ],
            correct: 1,
            difficulty: "Hard",
            explanation: "Angle = |30H - (11/2)M|. For H = 3 and M = 30: Angle = |30(3) - (11/2)(30)| = |90 - 165| = 75 degrees."
        },
        {
            id: "apt-6",
            question: "The cost price of 20 articles is equal to the selling price of 16 articles. What is the profit percentage?",
            options: [
                "20%",
                "25%",
                "30%",
                "33.33%"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "Let CP of 1 article = ₹1. Then CP of 20 articles = ₹20. SP of 16 articles = ₹20. CP of 16 articles = ₹16. Profit on 16 articles = 20 - 16 = ₹4. Profit % = (4 / 16) × 100 = 25%."
        },
        {
            id: "apt-7",
            question: "Pointing to a photograph, a man said: 'She is the daughter of my grandfather's only son.' How is the woman in the photo related to the man?",
            options: [
                "Mother",
                "Sister",
                "Aunt",
                "Cousin"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "'My grandfather's only son' is the speaker's father. The daughter of the speaker's father is the speaker's sister."
        },
        {
            id: "apt-8",
            question: "What is the average of the first 50 natural numbers (1 to 50)?",
            options: [
                "25",
                "25.5",
                "26",
                "26.5"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "Average of first n natural numbers = (n + 1) / 2 = (50 + 1) / 2 = 51 / 2 = 25.5."
        },
        {
            id: "apt-9",
            question: "If 1st January 2024 was a Monday, what day of the week was 31st December 2024? (Note: 2024 is a leap year)",
            options: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Sunday"
            ],
            correct: 1,
            difficulty: "Hard",
            explanation: "A leap year has 366 days, which is 52 weeks and 2 odd days. If Jan 1 is a Monday, day 365 would be a Monday, and the 366th day (Dec 31) will be a Tuesday."
        },
        {
            id: "apt-10",
            question: "A bag contains 5 red balls, 4 blue balls, and 3 green balls. One ball is drawn at random. What is the probability that it is blue?",
            options: [
                "1/4",
                "1/3",
                "4/12 (which is 1/3)",
                "5/12"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "Total balls = 5 + 4 + 3 = 12. Favorable outcomes (blue balls) = 4. Probability = 4/12 = 1/3."
        }
    ]
};
