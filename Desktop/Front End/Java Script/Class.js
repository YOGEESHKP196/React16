document.write("Hello World");

hello = function(){
    return "Yogeesh Kp"
}
document.getElementById("hello").innerHTML= hello();

hello = () => {
    return "Demo1";
}
document.getElementById("demo").innerHTML = hello();

hello = ()=> "Demo2"
document.getElementById("demo1").innerHTML = hello();

hello = (val) => "Hello" + val
document.getElementById("demo2").innerHTML = hello("Yogeesh");

hello = val => "Hello 1 " + val
document.getElementById("demo3").innerHTML = hello("Yogeesh");