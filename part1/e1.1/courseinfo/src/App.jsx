import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const Header = ({course}) => {
  console.log(course)
  return (
    <div>
      <h1>{course}</h1>
    </div>
  )
}

const Content = ({courseList}) => {
  return (
    <div>
      <p>{courseList[0].name} {courseList[0].exercises}</p>
      <p>{courseList[1].name} {courseList[1].exercises}</p>
      <p>{courseList[2].name} {courseList[2].exercises}</p>
    </div>
  )
}


const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of component'
  const exercises3 = 14
  const courseList = [
    {name: part1, exercises: exercises1},
    {name: part2, exercises: exercises2},
    {name: part3, exercises: exercises3},
  ]

  return (
    <div>
      <Header course={course} />
      <Content courseList={courseList} />

    </div>
  )
}

export default App
