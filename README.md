# FSWD-MERN-Nov-2026-AM

## ES6 

[React ES6](https://www.w3schools.com/react/react_es6.asp)


## Install node 

[Download Node](https://nodejs.org/en/download)

- Verfiy if the node and NPM is installed 

```
node -v 
```


```
npm -v
npm --version
```
- or 
```
npm view npm version
```
- if NPM not found, install npm
- 


```
npm install -g npm@latest
```


## Create the hello world react app 

```
npm create vite@latest hello-world
```

## Install the VS Code extension for React snippets

- ES7+ React/Redux/React-Native snippets

## Install React Developer Tools Extension 

[React Developer Tools](https://react.dev/learn/react-developer-tools)

[Chrome](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)


### Useful Resources
[React Learn](https://react.dev/learn)

[React W3School](https://www.w3schools.com/react/default.asp)

[Node](https://nodejs.org/en)

### Videos
[REACT](https://m.youtube.com/watch?v=8pDqJVdNa44&t=1522s&pp=ygURY3JlYXRvcnMgb2YgcmVhY3Q%3D#)
[Node](https://www.youtube.com/watch?v=LB8KwiiUGy0&t=3s&ab_channel=Honeypot)


### To Check the node and NPM version 

![](/Assets/version-check.png)

### To Create a React App using Vite

![](/Assets/0.png)

>cd your-path

![](/Assets/create-vite-project.png)

> npm create vite@latest app-name

> cd app-name

> ![](/Assets/npm-install.png)

> npm install

> ![](/Assets/npm-run-dev.png)

> npm run dev 
>
> https://www.npmjs.com/package/react-icons
> npm i react-icons
>
> https://www.npmjs.com/package/json-server
> npm i json-server
> 
>--create a folder data and create list.json file in that folder
> npx json-server -p 3500 -w .\data\list.json
>

## NPM for Json Server
[json-server](https://www.npmjs.com/package/json-server)

- Install
```
npm install json-server
```
- Usage
- Create a list.json or list.json5 file

```

{
  "$schema": "./node_modules/json-server/schema.json",
  "list": 
  [
  {
    "id": 1,
    "checked": false,
    "item": "Buy some milk"
  },
  {
    "id": 2,
    "checked": false,
    "item": "Pick up fresh bread"
  },
  {
    "id": 3,
    "checked": true,
    "item": "Buy a dozen eggs"
  },
  {
    "id": 4,
    "checked": true,
    "item": "Clean the kitchen"
  },
  {
    "id": 5,
    "checked": false,
    "item": "Pay the electricity bill"
  },
  {
    "id": 6,
    "checked": true,
    "item": "Water the plants"
  },
  {
    "id": 7,
    "checked": false,
    "item": "Pick up laundry"
  },
  {
    "id": 8,
    "checked": false,
    "item": "Book a dentist appointment"
  },
  {
    "id": 9,
    "checked": true,
    "item": "Reply to pending emails"
  },
  {
    "id": 10,
    "checked": false,
    "item": "Go for a 30-minute walk"
  },
  {
    "id": 11,
    "checked": false,
    "item": "Prepare dinner"
  },
  {
    "id": 12,
    "checked": true,
    "item": "Organize the study desk"
  },
  {
    "id": 13,
    "checked": false,
    "item": "Complete React assignment"
  },
  {
    "id": 14,
    "checked": false,
    "item": "Push project to GitHub"
  },
  {
    "id": 15,
    "checked": true,
    "item": "Read 10 pages of a book"
  }
]
}
```

- Start JSON Server

```
npx json-server list.json
```

- This starts the server at http://localhost:3000. You should see:

```
JSON Server started on PORT :3000
http://localhost:3000
```
 
 
 ```
 //Important the latest version of the json-server doesn't support the numeric id 

  //npm list json-server
  //npm uninstall json-server
  //So revert to json-server@0.17.4 version
  //npm install json-server@0.17.4 --save-dev
  //npx json-server --watch list.json --port 3000
 ``` 
  




## HTTP Status Codes

[HTTP Response Status Codes](https://www.w3schools.com/tags/ref_httpmessages.asp)

[HTTP Request Methods](https://www.w3schools.com/tags/ref_httpmethods.asp)

[HTTP Request Methods – Get vs Put vs Post](https://www.freecodecamp.org/news/http-request-methods-explained/)