## Unit testing React components

### Contents
- [1. Unit testing](#1-unit-testing)
- [2. The AAA pattern](#2-the-aaa-pattern)
- [3. Best practices](#3-best-practices)
- [4. Mocks / Stubs ?](#4-mocks--stubs-)
- [5. Jest](#5-jest)
- [6. React Testing Library](#6-react-testing-library)
- [7. Jest & RTL](#7-jest--rtl)

### 1. Unit testing

Technique in software testing where individual functions or components of an 
application are evaluated independently to confirm their expected behaviour.

Importance:
- catches errors early ⇒ ensures code reliability
- reduces chances of regression ⇒ speeds up development
- improves code quality ⇒ ensures maintainability
- simplifies debugging

### 2. The AAA pattern

- Arrange = Set up the test environment and define input values.
- Act = Execute the function or component under test.
- Assert = Compare the actual result with the expected outcome.

### 3. Best practices

- one behaviour per test
- make sure tests don't rely on each other
- automate them (like in a pipeline)
- meaningful test names
- write them during development (TDD style tho this might not work everywhere)

### 4. Mocks / Stubs ?

A stub replaces a dependency with canned data so your component can run. A mock is a fake you also assert
against, to verify how your code interacted with it. A stub answers "what should the component receive?"
and a mock answers "what did the component do?"

---

**Stubbing** replaces certain function calls with predefined responses, allowing you to control the behaviour
of dependencies without executing their actual logic. Stubs are often simpler than mocks and focus on 
providing fixed outputs for test scenarios.

```jsx
function UserMenu() {
  const { user, logout } = useContext(AuthContext);
  return <button onClick={logout}>Log out {user.name}</button>;
}

const renderWith = (value) =>
  render(
    <AuthContext.Provider value={value}>
      <UserMenu />
    </AuthContext.Provider>
  );
```

```jsx
test('shows the user name', () => {
  renderWith({ user: { name: 'Ana' }, logout: () => {} });

  expect(screen.getByRole('button')).toHaveTextContent('Ana');
});
```

Both user and the empty logout are stubs. They exist so the render works, and you never check whether they were used.

---

**Mocking** involves creating a replica of a dependency that mimics its behaviour. Mocks allow you to verify
how a function interacts with other components, such as whether a method was called and with what parameters.

```jsx
test('calls logout on click', async () => {
  const logout = jest.fn();
  renderWith({ user: { name: 'Ana' }, logout });

  const user = userEvent.setup();
  await user.click(screen.getByRole('button'));

  expect(logout).toHaveBeenCalledTimes(1);
});
```

Here logout is a mock because the test fails if it isn't called correctly. user is still a stub.

### 5. Jest

JS testing framework created by Facebook (moved to OpenJS foundation in 2022). Has a test runner,
assertion library, mocking capabilities and code coverage. 

> note: For projects using Create React App, Jest is already included by default. 
> CRA was deprecated in 2025
> 
> **q: What about vite**? It doesn't include it by default. Usual choice for it would be Vitest.

### 6. React Testing Library

Lightweight testing library designed to test React components the way users interact with them

```jsx
test('shows greeting', () => {                              // Jest
  render(<Greeting name="Ana" />);                          // RTL
  expect(screen.getByText('Hello Ana')).toBeInTheDocument(); // Jest + RTL query
  // toBeInTheDocument() is from @testing-library/jest-dom
});
```

> In our app we were using deprecated ```react-test-renderer```, which is not recommended any more. 
> React Testing Library is now the preferred approach for testing React components.

### 7. Jest & RTL

They do different jobs and are usually used together. Jest runs the tests, while RTL (React Testing Library)
renders and interacts with React components inside them.