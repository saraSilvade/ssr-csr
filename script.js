
import {userData}from "./data.js"
const wrapper = document.getElementById('wrapper')



wrapper.innerHTML = `
<div> 
<h1>${userData.h1}</h1>
<p>${userData.p}</p>
</div>
<form>
<h2>${userData.h2}</h2>
<label for="first-name">${userData.firstname}</label>
<input  type="text" id="firs-name" class="input-group" placeholder="John"/>
<br/>
<label for="last-name" > ${userData.lastname}</label>
<input type="text" id="last-name" class="input-group" placeholder="Doe" />
<br/>
<label for="email">${userData.email}</label>
<input type="email" id="email"   class="input-group" placeholder="JohnDoe@hotmail.com" />
<br/>

<input type="submit"  id="submit" class="submit-btn" />

</form>
`


