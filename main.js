
function validateForm() {
 event.preventDefault();   // Stop page reload
  let x = document.forms["myForm"]["fname"].value;
  let y = document.forms["myForm"]["email"].value;
  let z = document.forms["myForm"]["contact"].value;

  if (x === "") {
    alert("Name must be filled out");
    return;
  }

  if (y === "") {
    alert("Email must be filled out");
    return;
  }

   if (z === "") {
    alert("Contact box must be filled out");
    return;
  }

  console.log(x);
}