// 1. grab glass from the page
const glass = document.querySelector(".magnifying-glass");
const objects = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

// 2. remember where the glass is (x and y)
var x = 0;
var y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event)
{
    // a. ignore keys that arent arrows
    if (!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    // e. check: is the glass on the website object?
    stage.className = "stage";

    for (const object of objects)
    {
        if (x == object.offsetLeft && y == object.offsetTop)
        {
            object.classList.add("big")
            stage.classList.add("open-" + object.id)
        }
        else
        {
            object.classList.remove("big")
        }
    }
};