import './App.css'
import {useCallback, useEffect, useMemo, useState} from "react";

export default function App() {

  const [noOfCats, setNoOfCats] = useState(0);
  const [theme, setTheme] = useState(false);

  /**
   * use case -> To avoid a big re-computation when it isn't needed
   */

    // const getCats = () => {
    //     return [noOfCats, noOfCats + 1]
    //   }

  const getCats = useCallback(() => {
      return [noOfCats, noOfCats + 1]
    }, [noOfCats]);

  const themeStyles = {
    backgroundColor: theme ? 'blue' : 'green'
  }

  return (
    <>
      <div style={{fontFamily: "Monaco, monospace"}}>Hello</div>
      <button onClick={() => setTheme(prevState => !prevState)}>
        Toggle theme
      </button>
      <span style={themeStyles}> Cats: </span>
      <input type="number" value={noOfCats} onChange={e => setNoOfCats(parseInt(e.target.value))}/>
      <List getItems={getCats}/>
    </>
  )
}

function List({getItems}) {
  const [items, setItems] = useState([])

  useEffect(() => {
    setItems(getItems())
    console.log('Updating Items')
  }, [getItems])

  return items.map(item => <div key={item}>{item}</div>)
}

