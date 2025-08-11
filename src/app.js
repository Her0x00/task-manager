import TaskManager from "./task-manager.js"
import Task from "./task.js"

const container = document.querySelector("#task-container")
const form = document.querySelector('form')
const input = document.querySelector('input[name="task"]')

const taskManager = new TaskManager()
container.append(taskManager.element)

form.addEventListener('submit', e => {
    e.preventDefault()

    const task = new Task(input.value)
    taskManager.add(task)
})

