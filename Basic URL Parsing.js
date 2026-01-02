const { parse } = require('path');
const url = require('url');

const address ='http://localhost:3000/about?name=Ajay&age=17';

const parseUrl = url.parse(address,true);

console.log(parseUrl.hostname);
console.log(parseUrl.pathname);
console.log(parseUrl.query);
console.log(parseUrl.query.name);