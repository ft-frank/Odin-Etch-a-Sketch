const container = document.querySelector("#container")
let squares = 16

const btn = document.querySelector("#btn")
btn.addEventListener('click', (e) => { e.preventDefault(); check_squares()}  )

function check_squares (){
    while (true) {
        let requested_squares = Number.parseInt(prompt("How many squares you wish cuh (an integer between 1 and 100"))
        if (Number.isInteger((requested_squares))) {
            if (requested_squares < 100 && requested_squares > 0) {
                create(requested_squares)
                break
            } 
            else {
                alert("please enter an integer between 1 and 100")
            } }
        else{
            alert("please enter an integer cuh")
        }
    }
}    





function create(squares) {
    container.innerHTML = ''
    for (i = 0; i < squares; i++) {
    const row = document.createElement("div")
    row.classList.add("row")
    container.appendChild(row)
    }

    const rows = document.querySelectorAll(".row")


    rows.forEach((row) => {
        for (i = 0; i < squares; i++) {
            const box = create_box()
            row.appendChild(box)
        }
    })



    function create_box() {
        const box = document.createElement("div")
        box.classList.add("box")
        box.textContent = ""
        box.addEventListener('mouseenter', () => {
            box.style.backgroundColor = "black"
            
        })
        return box
    }


}

function random_color()