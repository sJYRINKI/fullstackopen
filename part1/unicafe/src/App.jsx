import { useState } from 'react'

const Header = (props) => {
  console.log(props)
  return (
    <div>
      <h1>{props.header}</h1>
    </div>
  )
}

const Display = (props) => {
  console.log(props)
  return (
    <div>
      <p>
        {props.name} {props.value}
      </p>
    </div>
  )
}

const Button = (props) => (
  <button onClick={props.onClick}>
    {props.text}
  </button>
)

const App = () => {
  const headers = ["give feedback", "statistic"]
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <Header header={headers[0]}/>
      <Button onClick={() => setGood(good + 1)} text="Good" />
      <Button onClick={() => setNeutral(neutral + 1)} text="Neutral" />
      <Button onClick={() => setBad(bad + 1)} text="Bad" />
      <Header header={headers[1]}/>
      <Display name={"good"} value={good} />
      <Display name={"neutral"} value={neutral} />
      <Display name={"bad"} value={bad} />
      <Display name={"all"} value={good + bad + neutral} />
      <Display name={"average"} value={(good - bad)/(good + bad + neutral)} />
      <Display name={"positive"} value={good/(good + bad + neutral) * 100 + " %"} />
    </div>
  )
}

export default App