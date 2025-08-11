class Task {
    constructor(description, isDone = false){
        this.onRemove = () => {}
        this.onToggle = () => {}
        this.description = description
        this.isDone = false
        this.element = document.createElement('li')
        this.element.append(this.description)

        const removeButton = document.createElement("button")
        removeButton.textContent = "remove"
        removeButton.id = "removebtn"
        this.element.append(removeButton)

        removeButton.addEventListener("click", e => {
            e.stopPropagation()
            this.onRemove(this)
        })
        this.element.addEventListener("click", this.toggle.bind(this))

        if(isDone)
            this.toggle()
    }

    toggle() {
        console.log(this.isDone, this.element)
        this.isDone = !this.isDone
        if(this.isDone) {
            this.element.style.textDecoration = "line-through"
        }
        else {
            this.element.style.textDecoration = null
        }
        this.onToggle(this)
    }
}

export default Task