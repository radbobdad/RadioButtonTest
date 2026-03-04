
import './App.css';

function App() {
  return (
    <>
      <h1>A very long string that expands the width</h1>
      <h3>Select Coloring Mode</h3>
      <div className="radiobuttons">
        <label htmlFor="radio1">
          <input type="radio" id="radio1" name="mode" value="INTERP2COLORS" checked={true} />
          Interp 2 colors
        </label>
        <label htmlFor="radio2">
          <input type="radio" id="radio2" name="mode" value="SINGLE_COLOR" checked={false} />
          Single Color
        </label>
        <label htmlFor="radio3">
          <input type="radio" id="radio3" name="mode" value="ALTERNATE_COLORS" checked={false} />
          Alternate 2 colors
        </label>
      </div>
    </>
  )
}

export default App
