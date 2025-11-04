export const BASEURL = "http://localhost:5000/";

import React from 'react'

export default function callApi(reqMethod,url,data,responseHandler) {
  let options;
  if(reqMethod === 'GET' || reqMethod === 'DELETE'){
    options = {method:reqMethod , headers:{"Content-Type":"application/json"}};
  }
  else{
    options = {method:reqMethod , headers:{"Content-Type":"application/json"}, body:data};
  }
  fetch(url,options)
  .then(res => {
    if(!res.ok) throw new Error(res.status + " :" + res.statusText);
    return res.text();
  })
  .then((res) => responseHandler(res))
  .catch(err => alert(err));
}