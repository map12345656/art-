// Брой задачи
function updateProgress(){
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;

    let percent = 0;
    if(total > 0){
        percent = Math.round((done / total) * 100);
    }

    document.title = `Задачи (${percent}%)`;
}

// Запазване на дата на създаване
function addCreatedDate(task){
    task.created = new Date().toLocaleString("bg-BG");
    return task;
}

// Случайно мотивационно съобщение
function motivation(){
    const msgs = [
        "Продължавай напред! 🚀",
        "Справяш се чудесно! ⭐",
        "Още малко и ще успееш! 💪",
        "Време е за действие! 🔥"
    ];

    alert(msgs[Math.floor(Math.random()*msgs.length)]);
}

setInterval(updateProgress,1000);
