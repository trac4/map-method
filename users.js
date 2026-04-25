/* Hello, future software developer! In this exercise, you will practice an array method: **`filter`**. 🥳

You are provided with an array of users where each user has **`firstName`**, **`lastName`**, and **`points`**.

Your task is to iterate over this array using the **`map`** method and return a new array with new properties **`fullName`** and **`membershipStatus`**, where **`fullName`** is a combination of **`firstName`** and **`lastName`**, and **`membershipStatus`** is **`Premium`** if the user's points are more than 100, and **`Standard`** otherwise. Print the new array. */

const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];


const checkStatus = users.map(member => 
	(
		{ fullName: member.firstName + ' ' + member.lastName,
		  membershipStatus: member.points > 100? 'Premium': 'Standard',
		}
	)
);

console.log(checkStatus);