const {URL} = require('url');

const myUrl = new URL('http://localhost:3000/about?name=Ajay&age=17');

console.log(myUrl.hostname);
console.log(myUrl.pathname);
console.log(myUrl.searchParams.get('name'));
console.log(myUrl.searchParams.get('age'));

myUrl.searchParams.append('city','Kathmandu');
console.log(myUrl.toString());