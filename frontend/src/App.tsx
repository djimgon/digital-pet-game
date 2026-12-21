import './App.css'

function App() {
  return (
    <>
      <h1>Digital Pet Game</h1>


      <form>
        <label htmlFor="pet-name">Name your pet</label>

        <input
            id="pet-name"
            type="text"
            placeholder="Enter your pet's name"
            required
        />

        <button type="submit">Start Game</button>
      </form>
    </>
  )
}

export default App
