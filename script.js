function digitalClock() {

    const date = new Date();
    let hour = date.getHours();
    let week = date.getDay();
    let weekd = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'][week];
    let month = date.getMonth();
    let monthNames = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
    let num = date.getDate();
    let session = hour >= 12 ? 'PM' : 'AM';
    let minute = date.getMinutes().toString().padStart(2, '0');;
    let second = date.getSeconds().toString().padStart(2, '0');;
    hour = hour % 12 || 12;
    hour = hour.toString().padStart(2, '0');
    let stringdate = `${weekd}, ${monthNames[month]} ${num}`;
    let stringTime = `${hour}:${minute}:${second} ${session}`;
    document.getElementById('date').textContent = stringdate;
    document.getElementById('time').textContent = stringTime;
}

digitalClock();
setInterval(digitalClock, 1000);