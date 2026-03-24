function worldclock(){
    const time= new Date();
    let hours = time.getHours().toString().padStart(2, 0);
    let hour= hours%12 || 12;
    const minutes = time.getMinutes().toString().padStart(2, 0);
    const seconds = time.getSeconds().toString().padStart(2, 0);
    const meridiem = hours < 12? "AM":"PM";
    
    worldtime = `${hours}: ${minutes}: ${seconds}  ${meridiem}`;
    document.getElementById("time").textContent = worldtime;

}
worldclock();
setInterval(worldclock, 1000);