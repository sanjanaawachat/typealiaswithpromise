"use strict";
//1. with object with type alias using Promise
//Object Creation
let todo = {
    name: "sanjana",
    city: "Pune",
    state: "Maharashtra",
};
//Function Returning Promise
function fetchtodos() {
    return Promise.resolve(todo);
}
//Accessing Data
fetchtodos().then((data) => {
    console.log(data.name);
});
//Object Creation
let user = {
    name: "John",
    address: {
        city: "Pune",
        state: "Maharashtra",
    },
};
//Function Returning Promise
function fetchusers() {
    return Promise.resolve({
        name: "John",
        address: {
            city: "Pune",
            state: "Maharashtra",
        },
    });
}
//Accessing Nested Data
fetchusers().then((data) => {
    console.log(data.address.city);
});
let skills = [
    {
        name: "acvx",
        address: {
            city: "Pune",
            state: "Maharashtra",
        },
    },
    {
        name: "rahul",
        address: {
            city: "Mumbai",
            state: "Maharashtra",
        },
    },
];
function fetchSkills() {
    return Promise.resolve(skills);
}
fetchSkills().then((data) => {
    data.forEach((user) => {
        console.log(user.name);
        console.log(user.address.city);
    });
}); /////////////////////////////////////
let data = [
    {
        name: "sakshi",
        address: {
            city: "Pune",
            state: "Maharashtra",
        },
    },
    {
        name: "Sanjana",
        address: {
            city: "Nashik",
            state: "Maharashtra",
        },
    },
];
// Function returning Promise
function fetchdata() {
    return Promise.resolve(data);
}
fetchdata().then((data) => {
    data.forEach((user) => {
        console.log(user.name);
        console.log(user.address.city);
    });
});
//
//5.Simple String with Promise
let message = "Welcome to tuc institute";
function fetchMessage() {
    return Promise.resolve(message);
}
fetchMessage().then((data) => {
    console.log(data);
});
