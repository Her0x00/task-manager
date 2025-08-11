import Task from "./task.js"

class TaskManager {
    constructor() {
        this.tasks = []
        this.element = document.createElement('ul')
        this.load()
    }

    add(task) {
        task.onRemove = this.onRemoveTask.bind(this)
        task.onToggle = this.save.bind(this)
        this.tasks.push(task)
        this.element.append(task.element)
        this.save()
    }
    onRemoveTask(task){
        const index =this.tasks.findIndex(v => v == task)
        this.tasks.splice(index, 1)
        this.element.removeChild(task.element)
        this.save()
    }

    save() {
        const data = this.tasks.map(v => {
            return {description: v.description, isDone: v.isDone}
        })
        localStorage.setItem('task-manager', JSON.stringify(data))
    }

    load() {
       const data = JSON.parse(localStorage.getItem('task-manager'))
       if(!Array.isArray(data))
        return

       data.forEach(v => {
        this.add(new Task(v.description, v.isDone))
       })
    }
}

export default TaskManager