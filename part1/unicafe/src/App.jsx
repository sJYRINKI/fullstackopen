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

const Statistic = (props) => {
  console.log(props)
  return (
    <div>
      <p>
        {props.name} {props.value}
      </p>
    </div>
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
    <div>
      <Statistic name={"good"} value={props.good} />
      <Statistic name={"neutral"} value={props.neutral} />
      <Statistic name={"bad"} value={props.bad} />
      <Statistic name={"all"} value={props.good + props.bad + props.neutral} />
      <Statistic name={"average"} value={(props.good - props.bad)/(props.good + props.bad + props.neutral)} />
      <Statistic name={"positive"} value={props.good/(props.good + props.bad + props.neutral) * 100 + " %"} />
    </div>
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