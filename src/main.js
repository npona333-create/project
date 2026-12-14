import './style.css'
import { Homepage } from "./pages/home";
import { profilepage } from "./pages/profile";

function render(){
    const path = window.location.pathname
    console.log(path)
    if(path=='/'){
      Homepage()
    }else if(path == '/profile'){
        profilepage()
    }else{
        document.querySelector('#app').innerHTML = '<h1>ไม่พบหน้า</h1>'
    }
}

render()