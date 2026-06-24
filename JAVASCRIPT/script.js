function message() {
    // alert("Button clicked! This is an example of an event handler.");
    document.write("<h1>This is an example of internal JavaScript.</h1>");
    document.writeln(2+3);
    document.writeln("<br>"); // Line break for better readability
    document.writeln("3" + 5);
    console.log("This message is logged from External JavaScript.");
}

function message1() {
    document.getElementById("message1").innerHTML = "This message is displayed using DOM manipulation.";
}