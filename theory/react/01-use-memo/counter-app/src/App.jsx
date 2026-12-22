import './App.css'
import {useEffect, useMemo, useState} from "react";

const computeCats = () => {
  for (let i = 0; i <= 1000000000; i++) {
  }
  return Math.floor(Math.random() * 10);
}

export default function App() {

  const [noOfCats, setNoOfCats] = useState(0);
  const [theme, setTheme] = useState(false);

  /**
   * #1 use case -> To avoid a big re-computation when it isn't needed
   */

  // const cats = computeCats();
  const cats = useMemo(() => {
    return computeCats();
  }, [noOfCats])


  /**
   * #1 use case -> To make sure the ref of smth is the same
   *                as last time it was rendered
   */
  // note: isn't this kinda the same as a useEffect?

  // const themeStyles = {
  //   backgroundColor: theme ? 'blue' : 'green'
  // }

  // todo: Does it do this by default now? ^that bug doesnt reproduce

  const themeStyles = useMemo(() => {
    return {
      backgroundColor: theme ? 'blue' : 'green'
    }
  }, [theme]);


  useEffect(() => {
    console.log('Theme changed')
  }, [theme]);

  console.log(<h1 className="title">Mow</h1>);

  return (
    <>
      <div style={{fontFamily: "Monaco, monospace"}}>Hello</div>
      <button onClick={() => setTheme(prevState => !prevState)}>
        Toggle theme
      </button>
      <span style={themeStyles}> Cats: {cats} </span>
      <input type="number" value={noOfCats} onChange={e => setNoOfCats(parseInt(e.target.value))}/>
    </>
  )
}
