import 'dotenv/config'
import { PrismaClient } from '../app/generated/prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!)
const prisma = new PrismaClient({ adapter })

async function main() {
  const course = await prisma.course.create({
    data: {
      title: 'JavaScript Fundamentals',
      modules: {
        create: [
          {
            title: 'Core Concepts',
            orderIndex: 1,
            lessons: {
              create: [
                {
                  title: 'Variables and Scope',
                  description: `JavaScript has three ways to declare variables: var, let, and const.

var is function-scoped and hoisted to the top of its function. This means you can reference a var variable before its declaration without a ReferenceError, though its value will be undefined until the declaration is reached.

let and const are block-scoped and are not hoisted in the same way. Accessing them before declaration throws a ReferenceError — this is known as the temporal dead zone.

const requires an initial value and prevents reassignment, but does not make objects immutable. Object properties and array elements can still be mutated.

Understanding scope helps you write predictable code and avoid common bugs related to variable access across different blocks and functions.`,
                  videoUrl: null,
                  orderIndex: 1,
                  resources: {
                    create: [
                      { title: 'MDN: var', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var', orderIndex: 1 },
                      { title: 'MDN: let', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let', orderIndex: 2 },
                      { title: 'javascript.info: Variables', url: 'https://javascript.info/variables', orderIndex: 3 },
                    ],
                  },
                },
                {
                  title: 'Closures',
                  description: `A closure is a function that retains access to its lexical scope even when executed outside that scope.

When a function is defined inside another function, it forms a closure over the outer function's variables. Those variables remain accessible even after the outer function has returned.

Closures are fundamental to many JavaScript patterns:
- Data privacy: encapsulating state that cannot be accessed directly from outside
- Partial application and currying
- Event handlers that remember context
- The module pattern

The key insight is that closures capture variables by reference, not by value. Mutations to a captured variable are visible through the closure.`,
                  videoUrl: null,
                  orderIndex: 2,
                  resources: {
                    create: [
                      { title: 'MDN: Closures', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures', orderIndex: 1 },
                      { title: 'javascript.info: Closure', url: 'https://javascript.info/closure', orderIndex: 2 },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: 'Asynchronous JavaScript',
            orderIndex: 2,
            lessons: {
              create: [
                {
                  title: 'Promises',
                  description: `A Promise represents a value that may not be available yet but will be resolved at some point in the future, or rejected if an error occurs.

Promises have three states:
- Pending: initial state, neither fulfilled nor rejected
- Fulfilled: the operation completed successfully, producing a value
- Rejected: the operation failed, producing a reason

Use .then() for success and .catch() for errors. Each .then() returns a new Promise, enabling sequential async operations without deep nesting.

Promise.all() runs multiple promises in parallel and resolves when all settle. Promise.race() resolves or rejects as soon as the first promise settles.`,
                  videoUrl: null,
                  orderIndex: 1,
                  resources: {
                    create: [
                      { title: 'MDN: Promise', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise', orderIndex: 1 },
                      { title: 'javascript.info: Promises', url: 'https://javascript.info/promise-basics', orderIndex: 2 },
                    ],
                  },
                },
                {
                  title: 'async / await',
                  description: `async/await is syntactic sugar over Promises that makes asynchronous code read like synchronous code.

An async function always returns a Promise. Inside it, the await keyword pauses execution until the awaited Promise settles, then resumes with the resolved value.

Error handling uses standard try/catch blocks instead of .catch() chains, which most developers find more readable.

Key points:
- await can only be used inside async functions (or at the top level of ES modules)
- Multiple independent async operations should use Promise.all() rather than sequential awaits to avoid unnecessary delays
- async/await and .then() chains are interchangeable — use whichever is clearer for the situation`,
                  videoUrl: null,
                  orderIndex: 2,
                  resources: {
                    create: [
                      { title: 'MDN: async function', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function', orderIndex: 1 },
                      { title: 'javascript.info: async/await', url: 'https://javascript.info/async-await', orderIndex: 2 },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: 'Performance Patterns',
            orderIndex: 3,
            lessons: {
              create: [
                {
                  title: 'Debounce and Throttle',
                  description: `Debounce and throttle are techniques to control how frequently a function executes in response to rapid events like scrolling, resizing, or typing.

Debounce delays execution until a specified time has passed since the last call. If new calls keep arriving, the timer resets. Ideal for search inputs — fire only when the user stops typing.

Throttle limits execution to at most once per time interval, regardless of how many times the function is invoked. Ideal for scroll handlers — process events at a steady rate without being overwhelmed.

Both patterns use closures to maintain state (a timer ID or last-execution timestamp) between calls without exposing that state globally.`,
                  videoUrl: null,
                  orderIndex: 1,
                  resources: {
                    create: [
                      { title: 'MDN: setTimeout', url: 'https://developer.mozilla.org/en-US/docs/Web/API/setTimeout', orderIndex: 1 },
                      { title: 'javascript.info: Scheduling', url: 'https://javascript.info/settimeout-setinterval', orderIndex: 2 },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  })

  await prisma.userState.upsert({
    where: { userId: 1 },
    update: {},
    create: { userId: 1, lastLessonId: null },
  })

  console.log(`Seeded course: ${course.title}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
