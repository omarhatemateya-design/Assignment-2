const path = require("path");
const fs = require("node:fs");
const Os = require("node:os");
const EventEmitter = require("node:events");
const Emitter = new EventEmitter();
//1.
let mypath1;
function fire(mypath1) {
  const resolved = path.resolve(mypath1);
  console.log({
    File: path.resolve(mypath1),

    Dir: path.dirname(resolved),
  });
}
fire("index.Js");

//2.
console.log(
  path.basename("C:/Users/omarh/OneDrive/Desktop/Asssignment 2/index.js"),
);

//3.?



///4.
console.log(
  path.extname("C:/Users/omarh/OneDrive/Desktop/Asssignment 2/index.js"),
);

//5.
let mypath;
function namext(mypath) {
  const parsedpath = path.parse(mypath);
  console.log({
    Name: parsedpath.name,
    etx: parsedpath.ext,
  });
}
namext("C:/Users/omarh/OneDrive/Desktop/Asssignment 2/index.js");

//6.
console.log(path.isAbsolute("/home/user/file.txt"));

//7.
console.log(path.join("Src", "Components", "App.Js"));

//8.
console.log(path.resolve("index.js"));

//9.?
console.log(path.relative("User/omar/One", "/Desktop/Asssignment 2"));

//10.
fs.unlink("./notes.txt", (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("deleted successfuly");
});

//11.
try {
  const folder = fs.mkdirSync("./laaa");
  console.log(folder);
  console.log("Succcess");
} catch (err) {
  console.log(err);
}

//12.
Emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
Emitter.emit("start");

//13.
const user = {
  Name: "Ahmed",
};
Emitter.on("Logging", (user) => {
  console.log(user.Name);
});
Emitter.emit("Logging", user);

//14.
try {
  const data = fs.readFileSync("./async.txt", "utf8");
  console.log(data);
} catch (error) {
  console.log(error);
}

//15.
fs.writeFile("./async.txt", "Async save", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(data);
});

//16.
console.log(fs.existsSync("./async.txt"));

//17.
const objos = {
  Platform: Os.platform(),
  Arch: Os.arch(),
};
console.log(objos);
