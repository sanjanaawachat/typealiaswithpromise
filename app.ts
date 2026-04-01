//1. with object with type alias using Promise

type Ttodo = {
  ////objectType Alias with  Object
  name: string;
  city: string;
  state: string;
};
//Object Creation
let todo: Ttodo = {
  name: "sanjana",
  city: "Pune",
  state: "Maharashtra",
};
//Function Returning Promise
function fetchtodos(): Promise<Ttodo> {
  return Promise.resolve(todo);
}

//Accessing Data
fetchtodos().then((data) => {
  console.log(data.name);
});
/////////////////////////////////////////////

//2. with nested object with type alias using Promise

type Tuser = {
  ////nested objectType Alias with Nested Object
  name: string;
  address: {
    city: string;
    state: string;
  };
};
//Object Creation
let user: Tuser = {
  name: "John",
  address: {
    city: "Pune",
    state: "Maharashtra",
  },
};
//Function Returning Promise
function fetchusers(): Promise<Tuser> {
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
//////////////////////////////////////////////////////////////////
///3.Array of objects
type Tskills = {
  name: string;
  address: {
    city: string;
    state: string;
  };
};

let skills: Tskills[] = [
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

function fetchSkills(): Promise<Tskills[]> {
  return Promise.resolve(skills);
}

fetchSkills().then((data) => {
  data.forEach((user) => {
    console.log(user.name);
    console.log(user.address.city);
  });
}); /////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////
//4. Array of objects
type Tdata = {
  name: string;
  address: {
    city: string;
    state: string;
  };
};

let data: Tdata[] = [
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
function fetchdata(): Promise<Tdata[]> {
  return Promise.resolve(data);
}

fetchdata().then((data: Tdata[]) => {
  data.forEach((user) => {
    console.log(user.name);
    console.log(user.address.city);
  });
});
//
//5.Simple String with Promise

let message: string = "Welcome to tuc institute";

function fetchMessage(): Promise<string> {
  return Promise.resolve(message);
}

fetchMessage().then((data) => {
  console.log(data);
});
