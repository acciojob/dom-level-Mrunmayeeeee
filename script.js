//your JS code here. If required.
let ele=document.getElementById("level");
let count=1;
while(ele.parentElement){
	ele=ele.parentElement;
	count++;
}
alert(count);