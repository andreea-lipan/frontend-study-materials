# React basics – notes

Rough notes from a React tutorial video explaining the basic concepts.

## Table of contents

- [Component](#components)
- [JSX](#jsx)
- [Fragments](#fragments)
- [Props](#props)
- [Keys](#keys)
- [Rendering & VDOM](#rendering--vdom)
- [Events](#events)
- [State](#state)
- [Hooks](#hooks)
- [Purity](#purity)
- [Effects](#effects)
- [Refs](#refs)
- [Context](#context)
- [Portals](#portals)
- [Suspense](#suspense)
- [Boundaries](#error-boundaries)

---

## Content

React = JS library

### Components

Components = UI building blocks (like legos)

- = JS function that returns JSX markup

### JSX

- JSX != HTML
- JSX = JS in disguise (JavaScript XML)
- JSX is optional, so we don't have to use `.createElement`
- in JSX, HTML attributes like `class` become `className` — WHY?

HTML = static
React = can use dynamic JS values in JSX

- why can't we do this in HTML?

JSX can display dynamic data using curly braces `{value}`

1. data from variables

```jsx
const cat = 'meow';
<div> Cat say {cat} </div>
```

2. dynamic attributes

```jsx
const src = "img.svg";
<img src={src} />
```

3. dynamic styles

```jsx
const background = 'pink';
<div style={{ background }} />
//             ^ JS object within the curly braces
```


### Fragments

A JS function returns one element, so wrap components in a Fragment `<> </>`

### Props

How to pass data? Props (properties on an object).

Make a new name in a component and give it a value:

```jsx
<Bed size={'20 meters'} />
```

Use that prop in the component you passed it to:

```jsx
function Bed(props) {
  //         ^— this is an object
  return <h1>My bed is {props.size} long. I am a giant</h1>;
}
```

Anything can be passed as a prop. Components go in the `children` prop.

```jsx
function Parent(props) {
  return <div>{props.children}</div>;
}
```

### Keys

`key` prop is built in = so React can tell the difference between components

ex: when you render a list with `map`

key = unique number or string

### Rendering & VDOM

Rendering! Take code -> make pretty UI

How does React know when to render? = VDOM

DOM = Document Object Model (tree)

Rendering process in React:

1. State changed? -> Update VDOM
2. Get diffs
3. Reconciliation to update the actual DOM

### Events

Event handling = take user events and do something

ex: `onClick`, `onChange`, `onSubmit`

### State

How do we manage data? State! *(insert eagle noises)*

State = like a picture of the current data in the app

JS variables are not good -> they don't make the app rerender

Use special functions, aka `useState()`:

```jsx
const [value, setValue] = useState(initValue);
```

**Controlled component** is what?

"If we want to change the component's behaviour we just need to change the state that controls it" — What? huh?

```jsx
function ControlledInput() {
  const [value, setValue] = useState('');
  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
```

Steps:

1. user types, `setValue` called
2. state updated
3. input reads from state

### Hooks

`useState` is a Hook.

Hooks let us "hook" into features like state.

5 types of hooks:

- state hooks: `useState` / `useReducer`
- context hooks: `useContext`
- ref hooks: `useRef`
- effect hooks: `useEffect`
- performance hooks: `useMemo`, `useCallback`

### Purity

React components should be pure. Same input = same output

1. Only return their JSX
2. Don't change things that existed before rendering

ex impure:

```jsx
let count = 0;
function Cup() {
  count = count + 1;
  return <h2>Cup {count}</h2>;
}
```

Strict mode helps us with this issue. How?

It helps us detect problems in our React app.

```jsx
<StrictMode>
  <App />
</StrictMode>
```

### Effects

How to make requests outside of our app?

Effects? Code that reaches outside of our React app.

- done in event handlers, like making an HTTP request
- side effects can also be run in the `useEffect` hook

ex:

```jsx
useEffect(() => {
  fetchData().then(data => {
    // use data here
  });
}, []);
```

^ This I don't understand: why is it called side effects?

### Refs

Refs let us work directly with the DOM. Why do I want to do this?

```jsx
const ref = useRef();
<input ref={ref} />
ref.current.focus();
```

why is this easier than the React way?

### Context

Context = way to pass data through components

I'd say it's a way to give components access to data without having to pass props at every level

1. create context in a parent component

```jsx
const MyCatsContext = createContext();
```

2. wrap your parent component in a special provider

```jsx
<MyCatsContext.Provider>
  <App />
</MyCatsContext.Provider>
```

3. put the data in the provider

```jsx
<MyCatsContext.Provider value="meow">
```

4. access it in a child component with the `useContext` hook

```jsx
function BritishShorthair() {
  const speak = useContext(MyCatsContext);
  return <h1>{speak}</h1>;
}
```

### Portals

Portals, what the heck are those?

- move React components into any HTML element you select?
- for components that can't be displayed properly because of their parent component's styles, like what?

ex: modals, dropdown menus, and tooltips (add example)

simple example:

```jsx
<div>
  <p>I'm in the parent div.</p>
  {createPortal(
    <p>I'm in the document body</p>,
    document.body
  )}
</div>
```

### Suspense

Suspense = to make a pretty loading state for slow components

```jsx
<Suspense fallback={<Loading />}>
  <Component />
</Suspense>
```

Also used for lazy loading components:

```jsx
const Component = lazy(
  () => import('./Component')
);
 
<Suspense fallback={<Loading />}>
  <Component />
</Suspense>
```

TODO: try that code ^

### Error boundaries

Error boundary = component that lets you catch app-breaking errors and show a fallback component to tell the user what happened

ex of breaking code:

```jsx
function App({ user }) {
  if (!user) {
    throw new Error("No user data");
  }
  return <h1>{user.name}</h1>;
}
 
<App /> // ❌ Error! No user data passed
```

ex of non-breaking code:

```jsx
import { ErrorBoundary } from 'react-error-boundary';
 
function Fallback({ error }) {
  return (
    <div role="alert">
      <p>No user provided:</p>
      <pre>{error.message}</pre>
    </div>
  );
}
 
<ErrorBoundary FallbackComponent={Fallback}>
  <App />
</ErrorBoundary>
```
 