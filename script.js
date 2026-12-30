let color=["red","green","rgb(8, 8, 99)","orange","blue","rgb(78, 59, 6)","rgb(78, 17, 94)"];
let index=0;
function changecolor(){
    document.getElementById("demo").style.color=color[index];
    index++;
if(index>=color.length)
{
    index=0;
}
} 