// WEB STORAGE
// web storage is an interesting tool that allows us to store information in the user's browser, either temporarily, or longer-term, to (hopefully) improve their experience on your site
// web storage can be used to store user preferences for things like light or dark mode, or it can be used to store the state the page is in while it performs an operation that's waiting for something to return. There are a lot of possibilities

// there are a few things to remember with web storage:
// 1. session storage only sticks around until the tab/browser is closed, and then it's lost, whereas local storage will be stored indefinitely
// 2. web storage is tied to an origin, and is not shared between origins, so a preference you save in your browser at home won't show up in someone else's browser
// 3. data is stored as key/value pairs and has related methods for setting, getting, removing, and clearing items from storage

// let's start our practice with web storage by writing something simple to session storage, then viewing it in the dev tools (so that you'll know where that data can be accessed)

function storeFname(e){
	// prevent default form submission
	e.preventDefault();
	
	// the place where we'll display our message to the user
	let outputP = document.getElementById("basicMsg");
	
	// check local storage to see if there is already a value stored with the key we're going to use. If there is, load it to the page and we don't need to do anything else!
	if(localStorage.getItem("fName")){ // TO DO
		// if we're inside of this block, the key value pair has already been saved in local storage previously, so we just need to load it on the page
		outputP.innerHTML = `Hello and welcome back, ${localStorage.getItem("fName")}!`;
	}else{
		// if the name hasn't been saved yet, we need to go through the process of validating the form and saving it to local storage
		
		// the input for the first name
		let fNameInput = document.getElementById("fName");

		// the error message span
		let errorSpan = document.querySelector("#basic .message");

		// clear out previous error message/style before revalidating
		fNameInput.classList.remove("errorInput");
		errorSpan.classList.remove("error");

		// validate input (make sure it isn't blank)
		if(fNameInput.value === ""){
			fNameInput.classList.add("errorInput");
			errorSpan.classList.add("error");
			outputP.innerHTML = "";
		}else{
			// we have a valid name, so let's write it to local storage. The key will be fName, and the value will be the name we read in from the user
			// TO DO
			localStorage.setItem("fName", fNameInput.value);
			// we also need to display our message to the user in the paragraph on the page
			outputP.innerHTML = `Hello and welcome, ${localStorage.getItem("fName")}!`;
			
			// and clear out the form
			fNameInput.value = "";
		}
	}
}


// ---------------------------------------------------------
// for our next example, let's write to our value in storage, and continue to add to what is already there instead of saving a basic, single string value or name
// we can append to the string, separating each new value with something called a delimiter, and when we pull our value from storage, break the string into individual pieces based on the delimiter, and then display those individual pieces (to-do list items in this case) to the page
// we're also going to use a separate function to display the list to the page, because that way we can call that function on page load after checking to see whether there is already a list in storage that we should display and allow the user to add to or if we need to create a new list

// We'll use a global array to store the list once it's returned from local storage and we've split it using the delimiter, so we need to create that first
// TO DO
let listItems = [];
// this is our function that will handle validating the form, creating the list (when necessary) and adding items to the list once it exists in storage 
function addToList(e){
	// prevent default form submission
	e.preventDefault();
	
	// get the list item input
	let itemInput = document.getElementById("item");
	
	// get the error span
	let errorSpan = document.querySelector("#appendString .message");
	
	// clear out previous error message/style before revalidating
	itemInput.classList.remove("errorInput");
	errorSpan.classList.remove("error"); 
	
	// validate the input to make sure that it isn't blank
	if(itemInput.value === ""){
		itemInput.classList.add("errorInput");
		errorSpan.classList.add("error");
	}else{
		// check to see whether or not the list has been created in storage or not. If this returns true, we already have a list and just need to add to it
		if(localStorage.getItem("todoList")){ // TO DO
			// TO DO
			//add the new list item to the array
			listItems.push(itemInput.value);
			//update the list in storage by using a join on the array
			localStorage.todoList = listItems.join("|");
			// display the list
			displayList();
			
			// then clear the form
			itemInput.value = "";
		}else{
			// in this case, we need to create the list
			// TO DO
			localStorage.setItem("todoList", itemInput.value);
			// display the list
			displayList();
			
			// then clear the form
			itemInput.value = "";
		}
	}
}

// this is our function that will display the list to the page and will be called on page load if there are list items in storage already when the page loads
function displayList(){
	// get either the to-do list from storage or an empty string
	// TO DO
	let list = localStorage.getItem("todoList") || "";
	// counter variable to use for list item ids
	let counter = 0;
	
	// if the list is there in storage, let's split the string based on the delimiter we used, and store the result of the split in our global array. If it isn't there, none of this will happen and nothing will be displayed
	if(list.length > 0){ // TO DO
		// if we have an array of list items, let's add those to our local array from the string
		// TO DO
		listItems = list.split("|");
		// now we have an array of individual list items! We can display those to the page
		//our unordered list where we'll display the items
		let todoList = document.getElementById("todoList");

		// for the text above the list, we can remove the hidden class from this once we have list items to display
		todoList.previousElementSibling.classList.remove("hidden");
		
		// clear out previous list items before we re-display our list
		todoList.innerHTML = "";

		//iterate through the list items in the array, displaying them one at a time
		for(let item of listItems){
			// create list item
			let li = document.createElement("li");
			// add innerHTML content to the li
			li.innerHTML = `<input type="checkbox" name="todo" id="${counter}"><span>${item}</span>`;
			// add the li to the list on the page
			todoList.appendChild(li);
			// add an event listener to the checkbox
			document.getElementById(counter).addEventListener("click", markAsDone);
			// and this increments the counter we're using to set the ids on each checkbox so that they're unique
			counter++;
		}
	}	
}

// this function will be called on check/uncheck for the todo list items and will add/remove the item from the list in storage and re-display the list to the page with that item removed
// I have written this one for you to save us some time, but be sure to review it and let me know if you have questions that I don't answer in this video!
function markAsDone(e){
	// for the current element, store the checkbox itself in a variable because we'll be accessing it and its siblings
	let checkbox = e.target;
	
	// the text of that checkbox's list item
	let item = checkbox.nextElementSibling.textContent;
	
	// we'll confirm that the user wants to remove that item from their list before we actually remove it
	// first, we need to get the modal from the page
	let modal = document.getElementById("modal");
	
	// add the text from the list item to the modal before we display it to the user
	document.getElementById("inner-modal").children[0].innerHTML = `Do you want to remove "${item}" from your list?`;
	
	// display the modal to the user that asks them to confirm that they want to remove that item
	modal.classList.remove("hidden");
	
	// if the user clicks on the confirm button, we'll remove the item from the list and redisplay it/rewrite it to storage
	document.getElementById("confirm").addEventListener("click", function(){
		// get the to-do list from storage
		let list = localStorage.getItem("todoList");

		//our unordered list where we'll display the items
		let todoList = document.getElementById("todoList");

		// clear out previous list items before we re-display our list
		todoList.innerHTML = "";

		// convert the list stored in storage into our global array
		listItems = list.split("|");

		// search the array for the index of the list item that was checked off as complete
		let index = listItems.indexOf(item);

		// remove that item from the array
		listItems.splice(index, 1);

		// re-write the list to local storage
		localStorage.todoList = listItems.join("|");

		// display the list on the page with that item removed
		displayList();
		
		// add the hidden class to the modal to hide it again
		modal.classList.add("hidden");
	});
	
	// if the user clicks to cancel removing the item, we'll just close the modal and leave the list as-is without leaving the item checked
	document.getElementById("cancel").addEventListener("click", function(){
		// add the hidden class to the modal
		modal.classList.add("hidden");
		
		//uncheck the checkbox so it won't be removed
		checkbox.checked = false;
	});
}


// ---------------------------------------------------------
// for our last example, let's practice with writing an object to local storage. As I mention on the page, it seems like this would be very intuitive because of the key-value pair syntax used in storage, but remember that storage uses a single pair, where objects use multiples (or can use multiple pairs)
// the secret to handling this is to use JSON methods 

// we'll read in the information from the form in the last section on this page after validating, and write it to local storage after saving it as an object and stringifying it. Then we'll check for that object on page load and display that info to the user on load. this function will handle validation and a separate function will handle the display
function createUser(e){
	//prevent default form submission
	e.preventDefault();
	
	// the form inputs
	let fNameInput = document.getElementById("firstName");
	let lNameInput = document.getElementById("lastName");
	let emailRadio = document.getElementById("prefEmail");
	let phoneRadio = document.getElementById("prefPhone");
	let emailInput = document.getElementById("myEmail");
	let phoneInput = document.getElementById("myPhone");
	
	// the error message spans
	let errorSpans = document.querySelectorAll("#storeObjects .message");
	
	// the second modal to confirm if the user wants to add a different user to storage once they already have one saved
	let modal = document.getElementById("modal2");
	
	//clear out previous error messages/styles
	fNameInput.classList.remove("errorInput");
	lNameInput.classList.remove("errorInput");
	emailRadio.classList.remove("errorInput");
	phoneRadio.classList.remove("errorInput");
	emailInput.classList.remove("errorInput");
	phoneInput.classList.remove("errorInput");
	for(let span of errorSpans){
		span.classList.remove("error");
	}
	
	// boolean for tracking validity of the form
	let isValid = true;
	
	// validate each input in the form
	if(fNameInput.value === ""){
		fNameInput.classList.add("errorInput");
		errorSpans[0].classList.add("error");
		isValid = false;
	}
	
	if(lNameInput.value === ""){
		lNameInput.classList.add("errorInput");
		errorSpans[1].classList.add("error");
		isValid = false;
	}
	
	if(emailRadio.checked){
		document.querySelector("label[for=\"myEmail\"]").children[0].classList.remove("hidden");
		document.querySelector("label[for=\"myPhone\"]").children[0].classList.add("hidden");
		if(emailInput.value === ""){
			emailInput.classList.add("errorInput");
			errorSpans[2].classList.add("error");
			isValid = false;
		}
	}
	
	if(phoneRadio.checked){
		document.querySelector("label[for=\"myPhone\"]").children[0].classList.remove("hidden");
		document.querySelector("label[for=\"myEmail\"]").children[0].classList.add("hidden");
		if(phoneInput.value === ""){
			phoneInput.classList.add("errorInput");
			errorSpans[3].classList.add("error");
			isValid = false;
		}
	}
	
	// if the form is valid, we can create the object and write to storage/display
	if(isValid){
		// the user object
		// TO DO
		let user = {};
		// determine what the user's contact preference is, and create the object based on that information
		if(emailRadio.checked){
			user = {
				// TO DO
				firstName: fNameInput.value, 
				lastName: lNameInput.value,
				contactPref: "email",
				email: emailInput.value,
				phone:phoneInput.value
			};
		}else{
			user = {
				// TO DO
				firstName: fNameInput.value, 
				lastName: lNameInput.value,
				contactPref: "phone",
				email: emailInput.value,
				phone:phoneInput.value
			};
		}
		
		// write the user to local storage
		
		// let's check to make sure that there isn't already a user written to local storage that we'd be trying to write over
		if(localStorage.getItem("newUser")){ // the user is already in storage, let's ask if the user wants to write over the information that's already there
			
			//display the modal that asks whether the user wants to leave the original user in storage or add a new one
			modal.classList.remove("hidden");
			
			// if they click confirm, remove the old user and add the new one
			document.getElementById("confirm2").addEventListener("click", function(){
				
				// first, we need to stringify the JSON
				// TO DO
				let userString = JSON.stringify(user);
				// remove the original object from storage
				// TO DO
				localStorage.removeItem("newUser");
				// write the new object to storage
				// TO DO
				localStorage.setItem("newUser", userString);
				// hide the modal
				modal.classList.add("hidden");
				
				// display the user to the page
				displayUser();
				
				// reset the form
				fNameInput.value = "";
				lNameInput.value = "";
				emailRadio.checked = true;
				phoneRadio.checked = false;
				emailInput.value = "";
				phoneInput.value = "";
			});
			
			// if they click cancel, hide the modal and do nothing with the new object
			document.getElementById("cancel2").addEventListener("click", function(){
				
				// hide the modal
				modal.classList.add("hidden");
				
			});
			
		}else{ // there is no user in storage, so we can add one
			
			// first, we need to stringify the JSON
			// TO DO
			let userString = JSON.stringify(user);
			//then we can write it to local storage with a key
			// TO DO
			localStorage.setItem("newUser", userString);
			//display the user to the screen 
			displayUser();
			
			// reset the form
			fNameInput.value = "";
			lNameInput.value = "";
			emailRadio.checked = true;
			phoneRadio.checked = false;
			emailInput.value = "";
			phoneInput.value = "";
		}
	}
}


// to display the user to the page
function displayUser(){
	// check to see if there is a user object in storage (we'll only display an object if one exists in storage)
	if(localStorage.getItem("newUser")){ // TO DO
		
		// get the paragraph on the page where we'll display output
		let outputP = document.getElementById("objectDisplay");
		
		// string for building output
		let output = "";
		
		// get the user from storage
		// TO DO
		let userString = localStorage.getItem("newUser");
		// parse the string into JSON
		// TO DO
		let user = JSON.parse(userString);
		// determine user contact preference before displaying their information to the screen
		// TO DO
		if (user.contactPref == "email"){
			//build the output string with email preference
			output += `<strong>Welcome Back!</strong><br>${user.firstName} ${user.lastName} <br> ${user.email}`;
		}else{
			//building the output string with phone preference
			output += `<strong>Welcome Back!</strong><br>${user.firstName} ${user.lastName} <br> ${user.phone}`;
		}
		// display object properties to the page
		outputP.innerHTML = output;
	}
}



// ---------------------------------------------------------
// EVENT LISTENERS
document.getElementById("basicSubmit").addEventListener("click", storeFname);
document.getElementById("itemSubmit").addEventListener("click", addToList);
window.onload = function(){
	displayList();
	displayUser();
};
document.getElementById("objSubmit").addEventListener("click", createUser);