import { useState } from 'react'

const Header = (props) => {
  console.log(props)
  return (
    <div>
      <h1>{props.header}</h1>
    </div>
  )
}

const Button = (props) => (
  <button onClick={props.onClick}>
    {props.text}
  </button>
)

const StatisticLine = (props) => {
  console.log(props)
  return (
    
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>

  )
}

const Statistics = (props) => {
  if (props.good===0 && props.neutral===0 && props.bad===0){
    return (
      <div>
        No feedback given
      </div>
    )
  }
  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={props.good} />
        <StatisticLine text="neutral" value={props.neutral} />
        <StatisticLine text="bad" value={props.bad} />
        <StatisticLine text="all" value={props.good + props.bad + props.neutral} />
        <StatisticLine text="average" value={((props.good - props.bad)/(props.good + props.bad + props.neutral)).toFixed(1)} />
        <StatisticLine text="positive" value={(props.good/(props.good + props.bad + props.neutral) * 100).toFixed(1) + " %"} />
      </tbody>
    </table>
  )
}

const App = () => {
  const headers = ["give feedback", "statistics"]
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
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App